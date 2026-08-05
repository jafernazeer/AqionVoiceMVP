"""
AqionVox Voice Service — Retell AI integration.

Production voice orchestrator handling:
  - Agent configuration and SIP endpoint
  - Call lifecycle management (create, transfer, end)
  - Webhook processing for call-complete events
  - End-of-call structured reports
  - Recording URL extraction

Requires: RETELL_API_KEY, RETELL_AGENT_ID
"""
import os
import httpx
from dotenv import load_dotenv

load_dotenv()

RETELL_API_KEY = os.environ.get("RETELL_API_KEY", "")
RETELL_AGENT_ID = os.environ.get("RETELL_AGENT_ID", "")
RETELL_BASE_URL = "https://api.retellai.com"


def _headers() -> dict:
    return {
        "Authorization": f"Bearer {RETELL_API_KEY}",
        "Content-Type": "application/json",
    }


async def create_phone_call(from_number: str, to_number: str) -> dict:
    """
    Initiate an outbound call via Retell.
    Returns the call object with call_id, status, etc.
    """
    if not RETELL_API_KEY:
        return {"error": "RETELL_API_KEY not configured", "status": "stub"}

    async with httpx.AsyncClient() as client:
        resp = await client.post(
            f"{RETELL_BASE_URL}/v2/create-phone-call",
            headers=_headers(),
            json={
                "agent_id": RETELL_AGENT_ID,
                "from_number": from_number,
                "to_number": to_number,
            },
        )
        resp.raise_for_status()
        return resp.json()


async def create_web_call() -> dict:
    """
    Create a web-based call (WebRTC) for browser testing.
    Returns access_token and call_id for the frontend CallWidget.
    """
    if not RETELL_API_KEY:
        return {"error": "RETELL_API_KEY not configured", "status": "stub"}

    async with httpx.AsyncClient() as client:
        resp = await client.post(
            f"{RETELL_BASE_URL}/v2/create-web-call",
            headers=_headers(),
            json={
                "agent_id": RETELL_AGENT_ID,
            },
        )
        resp.raise_for_status()
        return resp.json()


async def get_call(call_id: str) -> dict:
    """Retrieve call details including transcript and recording URL."""
    if not RETELL_API_KEY:
        return {"error": "RETELL_API_KEY not configured", "status": "stub"}

    async with httpx.AsyncClient() as client:
        resp = await client.get(
            f"{RETELL_BASE_URL}/v2/get-call/{call_id}",
            headers=_headers(),
        )
        resp.raise_for_status()
        return resp.json()


async def transfer_call(call_id: str, transfer_to: str) -> dict:
    """Transfer an active call to a human agent number."""
    if not RETELL_API_KEY:
        return {"error": "RETELL_API_KEY not configured", "status": "stub"}

    async with httpx.AsyncClient() as client:
        resp = await client.post(
            f"{RETELL_BASE_URL}/v2/transfer-call/{call_id}",
            headers=_headers(),
            json={"transfer_to": transfer_to},
        )
        resp.raise_for_status()
        return resp.json()


def parse_end_of_call_report(webhook_payload: dict) -> dict:
    """
    Parse Retell's end-of-call webhook into a structured report
    for Supabase CRM ingestion.
    """
    call_data = webhook_payload.get("data", {})
    return {
        "retell_call_id": call_data.get("call_id"),
        "direction": call_data.get("direction", "inbound"),
        "status": "completed",
        "caller_phone": call_data.get("from_number"),
        "duration_seconds": call_data.get("duration_ms", 0) // 1000,
        "transcript": call_data.get("transcript", ""),
        "transcript_segments": call_data.get("transcript_object", []),
        "summary": call_data.get("call_analysis", {}).get("call_summary", ""),
        "sentiment": call_data.get("call_analysis", {}).get("user_sentiment", "neutral"),
        "recording_url": call_data.get("recording_url", ""),
        "retell_end_report": call_data.get("call_analysis", {}),
    }
