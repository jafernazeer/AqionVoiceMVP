"""
AqionVox TTS Service — ElevenLabs voice synthesis.

Handles:
  - Gulf Arabic and English synthesis
  - Vertical-specific voice selection (clinic, real estate, concierge)
  - Streaming audio for low-latency playback
  - Voice stability and similarity tuning

Requires: ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID_*
"""
import os
import httpx
from dotenv import load_dotenv

load_dotenv()

ELEVENLABS_API_KEY = os.environ.get("ELEVENLABS_API_KEY", "")
ELEVENLABS_BASE_URL = "https://api.elevenlabs.io/v1"

# Vertical-specific voice IDs (configured per customer)
VOICE_IDS = {
    "clinic":      os.environ.get("ELEVENLABS_VOICE_ID_CLINIC", ""),
    "realestate":  os.environ.get("ELEVENLABS_VOICE_ID_REALESTATE", ""),
    "concierge":   os.environ.get("ELEVENLABS_VOICE_ID_CONCIERGE", ""),
    "default":     os.environ.get("ELEVENLABS_VOICE_ID_DEFAULT", ""),
}


def _headers() -> dict:
    return {
        "xi-api-key": ELEVENLABS_API_KEY,
        "Content-Type": "application/json",
    }


def get_voice_id(vertical: str = "default") -> str:
    """Resolve voice ID by vertical, falling back to default."""
    return VOICE_IDS.get(vertical, "") or VOICE_IDS.get("default", "")


async def synthesize_speech(
    text: str,
    vertical: str = "default",
    model_id: str = "eleven_multilingual_v2",
) -> bytes:
    """
    Synthesize text to speech using ElevenLabs.
    Returns raw audio bytes (mp3).
    """
    if not ELEVENLABS_API_KEY:
        print("[elevenlabs_tts] No API key — returning empty audio")
        return b""

    voice_id = get_voice_id(vertical)
    if not voice_id:
        print(f"[elevenlabs_tts] No voice ID for vertical '{vertical}' — using default")
        voice_id = get_voice_id("default")
        if not voice_id:
            return b""

    payload = {
        "text": text,
        "model_id": model_id,
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.8,
            "style": 0.3,
            "use_speaker_boost": True,
        },
    }

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            resp = await client.post(
                f"{ELEVENLABS_BASE_URL}/text-to-speech/{voice_id}",
                headers=_headers(),
                json=payload,
            )
            resp.raise_for_status()
            return resp.content

    except Exception as e:
        print(f"[elevenlabs_tts] Synthesis failed: {e}")
        return b""


async def synthesize_streaming(
    text: str,
    vertical: str = "default",
    model_id: str = "eleven_multilingual_v2",
):
    """
    Stream synthesized audio chunks for low-latency playback.
    Yields raw audio bytes as they arrive.
    """
    if not ELEVENLABS_API_KEY:
        return

    voice_id = get_voice_id(vertical)
    if not voice_id:
        return

    payload = {
        "text": text,
        "model_id": model_id,
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.8,
        },
    }

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            async with client.stream(
                "POST",
                f"{ELEVENLABS_BASE_URL}/text-to-speech/{voice_id}/stream",
                headers=_headers(),
                json=payload,
            ) as resp:
                resp.raise_for_status()
                async for chunk in resp.aiter_bytes(chunk_size=4096):
                    yield chunk

    except Exception as e:
        print(f"[elevenlabs_tts] Streaming synthesis failed: {e}")


async def list_voices() -> list[dict]:
    """List available ElevenLabs voices for configuration."""
    if not ELEVENLABS_API_KEY:
        return []

    try:
        async with httpx.AsyncClient() as client:
            resp = await client.get(
                f"{ELEVENLABS_BASE_URL}/voices",
                headers=_headers(),
            )
            resp.raise_for_status()
            data = resp.json()
            return [
                {
                    "voice_id": v["voice_id"],
                    "name": v["name"],
                    "labels": v.get("labels", {}),
                    "preview_url": v.get("preview_url", ""),
                }
                for v in data.get("voices", [])
            ]
    except Exception as e:
        print(f"[elevenlabs_tts] Failed to list voices: {e}")
        return []
