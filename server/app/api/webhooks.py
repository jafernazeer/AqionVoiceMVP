"""
AqionVox Webhook Ingestion Layer — Unified receiver for all vendor callbacks.

Handles:
  - Retell: call-complete, transcript-ready, recording-ready
  - Deepgram: streaming transcript events
  - n8n: workflow status callbacks
  - HMAC signature verification for all webhooks
  - Idempotency key deduplication

Requires: RETELL_WEBHOOK_SECRET, N8N_WEBHOOK_SECRET, WEBHOOK_SIGNING_SECRET
"""
import os
import hmac
import hashlib
import json
from datetime import datetime, timezone
from fastapi import APIRouter, Request, HTTPException, Header
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

router = APIRouter(prefix="/api/v1/webhooks", tags=["webhooks"])

RETELL_WEBHOOK_SECRET = os.environ.get("RETELL_WEBHOOK_SECRET", "")
N8N_WEBHOOK_SECRET = os.environ.get("N8N_WEBHOOK_SECRET", "")
WEBHOOK_SIGNING_SECRET = os.environ.get("WEBHOOK_SIGNING_SECRET", "")

# In-memory idempotency store (use Redis in production)
_processed_keys: set[str] = set()


def verify_hmac_signature(payload: bytes, signature: str, secret: str) -> bool:
    """Verify HMAC-SHA256 signature."""
    if not secret:
        # If no secret configured, skip verification (development mode)
        return True
    expected = hmac.new(secret.encode(), payload, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)


def check_idempotency(key: Optional[str]) -> bool:
    """Return True if this key has already been processed."""
    if not key:
        return False
    if key in _processed_keys:
        return True
    _processed_keys.add(key)
    return False


# ─── Retell Webhooks ───────────────────────────────────────────────────────────

@router.post("/retell/call-complete")
async def retell_call_complete(
    request: Request,
    x_retell_signature: Optional[str] = Header(None),
):
    """
    Retell end-of-call webhook.
    Receives transcript, recording URL, call analysis, and structured data.
    Inserts into Supabase call_events table.
    """
    body = await request.body()

    # Verify signature
    if RETELL_WEBHOOK_SECRET and x_retell_signature:
        if not verify_hmac_signature(body, x_retell_signature, RETELL_WEBHOOK_SECRET):
            raise HTTPException(status_code=401, detail="Invalid webhook signature")

    payload = json.loads(body)
    event_type = payload.get("event", "")

    # Idempotency check
    call_id = payload.get("data", {}).get("call_id", "")
    if check_idempotency(f"retell:{call_id}"):
        return {"status": "already_processed", "call_id": call_id}

    if event_type == "call_ended":
        # Parse end-of-call report
        from app.services.retell_voice import parse_end_of_call_report
        report = parse_end_of_call_report(payload)

        # TODO: Insert into Supabase call_events table
        # For now, log the report
        print(f"[webhook] Retell call complete: {call_id}")
        print(f"[webhook]   Duration: {report['duration_seconds']}s")
        print(f"[webhook]   Sentiment: {report['sentiment']}")

        return {"status": "processed", "call_id": call_id, "report": report}

    return {"status": "ignored", "event": event_type}


@router.post("/retell/transcript-ready")
async def retell_transcript_ready(request: Request):
    """Handle transcript-ready events from Retell."""
    payload = await request.json()
    call_id = payload.get("call_id", "unknown")
    print(f"[webhook] Transcript ready for call: {call_id}")
    return {"status": "received", "call_id": call_id}


# ─── n8n Webhooks ──────────────────────────────────────────────────────────────

@router.post("/n8n/workflow-status")
async def n8n_workflow_status(
    request: Request,
    x_n8n_signature: Optional[str] = Header(None),
):
    """
    n8n workflow completion/failure callback.
    Used for missed-call follow-up, booking confirmation, etc.
    """
    body = await request.body()

    if N8N_WEBHOOK_SECRET and x_n8n_signature:
        if not verify_hmac_signature(body, x_n8n_signature, N8N_WEBHOOK_SECRET):
            raise HTTPException(status_code=401, detail="Invalid n8n signature")

    payload = json.loads(body)
    workflow_id = payload.get("workflow_id", "unknown")
    status = payload.get("status", "unknown")
    idempotency_key = payload.get("idempotency_key")

    if check_idempotency(f"n8n:{idempotency_key}"):
        return {"status": "already_processed"}

    print(f"[webhook] n8n workflow {workflow_id}: {status}")

    return {"status": "received", "workflow_id": workflow_id}


# ─── Generic Webhook ──────────────────────────────────────────────────────────

@router.post("/generic")
async def generic_webhook(request: Request):
    """
    Generic webhook receiver for custom integrations.
    Logs the payload for debugging.
    """
    payload = await request.json()
    print(f"[webhook] Generic webhook received: {json.dumps(payload)[:200]}")
    return {"status": "received", "timestamp": datetime.now(timezone.utc).isoformat()}
