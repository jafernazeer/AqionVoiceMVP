from fastapi import APIRouter, Request
from pydantic import BaseModel
import os

router = APIRouter()

UNIFONIC_API_KEY = os.environ.get("UNIFONIC_API_KEY", "dummy_key")

class MessagePayload(BaseModel):
    phone_number: str
    message: str

@router.post("/send")
async def send_whatsapp_message(payload: MessagePayload):
    """
    Sends a WhatsApp message via the Unifonic BSP API.
    """
    # Stub for sending message via Unifonic
    # In reality, this posts to https://apis.unifonic.com/v1/messages
    print(f"Sending WA to {payload.phone_number}: {payload.message}")
    return {"status": "message queued", "provider": "unifonic"}

@router.post("/webhook")
async def whatsapp_webhook(request: Request):
    """
    Receives incoming WhatsApp messages from customers via Unifonic.
    """
    payload = await request.json()
    # 1. Parse incoming message
    # 2. Store in Supabase 'whatsapp_messages' table
    # 3. Trigger n8n or LLM auto-reply if applicable
    
    return {"status": "received"}
