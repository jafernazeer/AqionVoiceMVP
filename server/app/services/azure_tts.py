import os
import httpx

AZURE_TTS_KEY = os.environ.get("AZURE_TTS_KEY", "dummy_key")
AZURE_REGION = os.environ.get("AZURE_REGION", "uaenorth")
VOICE_NAME = "ar-AE-FatimaNeural"

async def synthesize_speech(text: str) -> bytes:
    url = f"https://{AZURE_REGION}.tts.speech.microsoft.com/cognitiveservices/v1"
    headers = {
        "Ocp-Apim-Subscription-Key": AZURE_TTS_KEY,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "riff-24khz-16bit-mono-pcm",
        "User-Agent": "AqionVoxVoiceServer"
    }
    
    ssml = f"""
    <speak version='1.0' xml:lang='ar-AE'>
        <voice xml:lang='ar-AE' name='{VOICE_NAME}'>
            {text}
        </voice>
    </speak>
    """
    
    async with httpx.AsyncClient() as client:
        # Dummy response if no API key is provided
        if AZURE_TTS_KEY == "dummy_key":
            return b"dummy_audio_bytes"
            
        response = await client.post(url, headers=headers, content=ssml)
        response.raise_for_status()
        return response.content
