"""
AqionVox LLM Service — powered by Core42 Jais (UAE-native, OpenAI-compatible).

Primary model: jais-30b-chat
  - Bilingual Arabic + English, optimized for Gulf Arabic
  - UAE-sovereign infrastructure via Core42 Compass API
  - OpenAI-compatible endpoint: https://api.core42.ai/v1

Falls back gracefully if env vars are not set.
"""
import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain.schema import HumanMessage, SystemMessage

load_dotenv()  # loads server/.env

# ─── Core42 Jais config (OpenAI-compatible) ───────────────────────────────────
CORE42_API_KEY  = os.environ.get("CORE42_API_KEY", "")
CORE42_BASE_URL = os.environ.get("CORE42_BASE_URL", "https://api.core42.ai/v1")
LLM_MODEL_NAME  = os.environ.get("LLM_MODEL_NAME", "jais-30b-chat")

# ─── Lazy LangChain client (deferred to avoid crash when key is missing) ──────
_llm = None

def _get_llm():
    global _llm
    if _llm is None:
        api_key = CORE42_API_KEY or "not-configured"
        _llm = ChatOpenAI(
            base_url=CORE42_BASE_URL,
            api_key=api_key,
            model=LLM_MODEL_NAME,
            temperature=0.3,
            max_tokens=1024,
        )
    return _llm

# ─── AqionVox system persona ──────────────────────────────────────────────────
SYSTEM_PROMPT = """\
أنت مساعد ذكاء اصطناعي لشركة AqionVox، متخصص في خدمة العملاء وتوفير البنية التحتية للمحادثات الذكية للشركات في الإمارات العربية المتحدة.
مهمتك: الإجابة على استفسارات العملاء، شرح منتجاتنا، والمساعدة في حجز العروض التوضيحية.
تحدث بلهجة إماراتية مهنية وودودة. يمكنك الرد بالعربية أو الإنجليزية حسب لغة السؤال.

You are AqionVox's AI assistant — a conversational AI infrastructure company based in the UAE.
Answer visitor questions, explain our voice AI products, and help book demos.
Be professional, warm, and concise. Respond in the same language as the user.
"""

async def get_jais_response(message: str) -> str:
    """Invoke Core42 Jais LLM and return the assistant's reply."""
    messages = [
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=message),
    ]
    try:
        response = await _get_llm().ainvoke(messages)
        return response.content
    except Exception as exc:
        print(f"[jais_llm] LLM call failed: {exc}")
        return "عذرًا، حدث خطأ في معالجة طلبك. يرجى المحاولة مرة أخرى."
