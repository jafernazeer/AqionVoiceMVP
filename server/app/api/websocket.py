from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import json
import asyncio
import os
from supabase import create_client, Client
from app.services.whisper_stt import transcribe_audio
from app.services.jais_llm import get_jais_response
from app.services.azure_tts import synthesize_speech

router = APIRouter()

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

manager = ConnectionManager()

# Initialize Supabase client
SUPABASE_URL = os.environ.get("VITE_SUPABASE_URL", "http://127.0.0.1:54321")
SUPABASE_KEY = os.environ.get("VITE_SUPABASE_ANON_KEY", "dummy_key")
try:
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
except Exception:
    supabase = None

@router.websocket("/ws/voice")
async def voice_endpoint(websocket: WebSocket):
    """
    WebSocket endpoint for bidirectional audio streaming.
    Receives base64/binary audio from LiveKit WebRTC client,
    handles VAD, transcription, LLM processing, and synthesis.
    """
    await manager.connect(websocket)
    
    # Log incoming call to Supabase to update live dashboard
    if supabase and SUPABASE_KEY != "dummy_key":
        try:
            call_record = {
                "customer_name": "Web Visitor (Aqionlabs)",
                "phone": "WebRTC",
                "direction": "inbound",
                "status": "in-progress"
            }
            supabase.table("calls").insert(call_record).execute()
        except Exception as e:
            print(f"Error logging to Supabase: {e}")

    # Simple state for tracking utterances
    audio_buffer = bytearray()
    
    try:
        while True:
            # Receive audio chunk from client (LiveKit)
            data = await websocket.receive_bytes()
            audio_buffer.extend(data)
            
            # Simple VAD stub: In reality, we'd use Silero VAD here
            # to detect 150ms of silence. For the stub, we just process
            # every 10KB of audio
            if len(audio_buffer) > 10000:
                # 1. STT
                text = await transcribe_audio(bytes(audio_buffer))
                audio_buffer.clear()
                
                if text.strip():
                    await websocket.send_json({"type": "transcript", "text": text})
                    
                    # 2. LLM
                    ai_response = await get_jais_response(text)
                    await websocket.send_json({"type": "llm_response", "text": ai_response})
                    
                    # 3. TTS
                    audio_bytes = await synthesize_speech(ai_response)
                    
                    # 4. Stream back to client
                    await websocket.send_bytes(audio_bytes)
                    await websocket.send_json({"type": "tts_complete"})
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)
