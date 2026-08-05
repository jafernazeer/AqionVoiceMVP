import os
import httpx

WHISPER_URL = os.environ.get("WHISPER_URL", "http://whisper:9000/asr")

async def transcribe_audio(audio_bytes: bytes) -> str:
    # Send raw audio buffer to the local Whisper webservice
    async with httpx.AsyncClient() as client:
        files = {'audio_file': ('audio.wav', audio_bytes, 'audio/wav')}
        data = {
            'task': 'transcribe',
            'language': 'ar',
            'output': 'json'
        }
        
        try:
            response = await client.post(WHISPER_URL, files=files, data=data)
            response.raise_for_status()
            result = response.json()
            return result.get("text", "")
        except httpx.RequestError as e:
            print(f"Error calling local Whisper STT: {e}")
            return ""
