from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.services.jais_llm import get_jais_response
from app.services.azure_tts import synthesize_speech
from app.services.whisper_stt import transcribe_audio
from app.api.websocket import router as ws_router
from app.api.booking import router as booking_router
from app.api.whatsapp import router as whatsapp_router
from app.api.webhooks import router as webhooks_router

app = FastAPI(title="AqionVox Voice Orchestration Server")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ws_router)
app.include_router(booking_router, prefix="/api/v1")
app.include_router(whatsapp_router, prefix="/api/v1/whatsapp")
app.include_router(webhooks_router)

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/v1/voice/transcribe")
async def handle_transcription(request: Request):
    # Endpoint to receive audio buffer from WebRTC/SIP bridge, send to Whisper
    audio_data = await request.body()
    text = await transcribe_audio(audio_data)
    return {"text": text}

@app.post("/api/v1/voice/chat")
async def handle_chat(request: Request):
    # Takes transcribed text, sends to NVIDIA NIM LLM
    data = await request.json()
    message = data.get("message")
    response_text = await get_jais_response(message)
    return {"response": response_text}

@app.post("/api/v1/voice/synthesize")
async def handle_synthesis(request: Request):
    # Takes LLM text, streams back TTS audio
    data = await request.json()
    text = data.get("text")
    audio_bytes = await synthesize_speech(text)
    return {"status": "success", "audio_size": len(audio_bytes)}

@app.post("/api/v1/voice/web-call")
async def create_web_call():
    """Create a Retell web call for browser-based AI agent testing."""
    from app.services.retell_voice import create_web_call
    result = await create_web_call()
    return result

