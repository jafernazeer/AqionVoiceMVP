"""
AqionVox STT Service — Deepgram streaming transcription.

Handles:
  - Arabic-English language detection (multi-language model)
  - Streaming partial transcripts for real-time display
  - Configurable endpointing for conversation turn detection
  - Punctuation and diarization

Requires: DEEPGRAM_API_KEY
"""
import os
import httpx
from dotenv import load_dotenv

load_dotenv()

DEEPGRAM_API_KEY = os.environ.get("DEEPGRAM_API_KEY", "")
DEEPGRAM_MODEL = os.environ.get("DEEPGRAM_MODEL", "nova-2")
DEEPGRAM_LANGUAGE = os.environ.get("DEEPGRAM_LANGUAGE", "multi")
DEEPGRAM_BASE_URL = "https://api.deepgram.com/v1"


def _headers() -> dict:
    return {
        "Authorization": f"Token {DEEPGRAM_API_KEY}",
        "Content-Type": "audio/wav",
    }


async def transcribe_audio(audio_bytes: bytes) -> str:
    """
    Transcribe audio using Deepgram's pre-recorded API.
    Supports Arabic-English code-switching with the 'multi' language setting.
    """
    if not DEEPGRAM_API_KEY:
        # Stub mode — return placeholder
        return "[Deepgram STT not configured — set DEEPGRAM_API_KEY]"

    params = {
        "model": DEEPGRAM_MODEL,
        "language": DEEPGRAM_LANGUAGE,
        "punctuate": "true",
        "diarize": "true",
        "smart_format": "true",
        "utterances": "true",
    }

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            resp = await client.post(
                f"{DEEPGRAM_BASE_URL}/listen",
                headers=_headers(),
                params=params,
                content=audio_bytes,
            )
            resp.raise_for_status()
            data = resp.json()

            # Extract transcript from response
            channels = data.get("results", {}).get("channels", [])
            if channels:
                alternatives = channels[0].get("alternatives", [])
                if alternatives:
                    return alternatives[0].get("transcript", "")
            return ""

    except Exception as e:
        print(f"[deepgram_stt] Transcription failed: {e}")
        return ""


async def transcribe_with_segments(audio_bytes: bytes) -> dict:
    """
    Transcribe and return detailed segments with speaker diarization.
    Returns: {transcript: str, segments: [{speaker, text, start, end}]}
    """
    if not DEEPGRAM_API_KEY:
        return {"transcript": "", "segments": []}

    params = {
        "model": DEEPGRAM_MODEL,
        "language": DEEPGRAM_LANGUAGE,
        "punctuate": "true",
        "diarize": "true",
        "utterances": "true",
    }

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            resp = await client.post(
                f"{DEEPGRAM_BASE_URL}/listen",
                headers=_headers(),
                params=params,
                content=audio_bytes,
            )
            resp.raise_for_status()
            data = resp.json()

            # Full transcript
            channels = data.get("results", {}).get("channels", [])
            transcript = ""
            if channels:
                alternatives = channels[0].get("alternatives", [])
                if alternatives:
                    transcript = alternatives[0].get("transcript", "")

            # Utterances with speaker info
            utterances = data.get("results", {}).get("utterances", [])
            segments = [
                {
                    "speaker": u.get("speaker", 0),
                    "text": u.get("transcript", ""),
                    "start": u.get("start", 0),
                    "end": u.get("end", 0),
                }
                for u in utterances
            ]

            return {"transcript": transcript, "segments": segments}

    except Exception as e:
        print(f"[deepgram_stt] Segmented transcription failed: {e}")
        return {"transcript": "", "segments": []}


def get_streaming_config() -> dict:
    """
    Return WebSocket config for Deepgram live streaming.
    Used by the voice WebSocket endpoint for real-time transcription.
    """
    return {
        "url": f"wss://api.deepgram.com/v1/listen"
               f"?model={DEEPGRAM_MODEL}"
               f"&language={DEEPGRAM_LANGUAGE}"
               f"&punctuate=true"
               f"&interim_results=true"
               f"&endpointing=300"           # 300ms silence = end of utterance
               f"&vad_events=true",
        "headers": {"Authorization": f"Token {DEEPGRAM_API_KEY}"},
    }
