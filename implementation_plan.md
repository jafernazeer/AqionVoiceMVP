# Implementation Plan: Integrations Review, Testing, & Frontend Connection

This plan outlines the steps to accomplish the three follow-up objectives: generating an integration review PDF, writing endpoint validation tests, and enabling the live frontend timeline.

## User Review Required

> [!IMPORTANT]
> The PDF generation will rely on combining all the integration source files into a formatted Markdown document, and then converting that document into a PDF. Please confirm if this combined "code review" format works for your needs.

## Proposed Changes

### 1. Integration Modules PDF Generation
We will gather the source code and explanations for the following integration modules:
- Core42 Jais LLM (`jais_llm.py`)
- Azure Neural TTS (`azure_tts.py`)
- Local Whisper STT (`whisper_stt.py`)
- LiveKit/SIP Bridge (`sip_bridge.py`)
- Booking Service (`booking.py`)
- WhatsApp Webhooks (`whatsapp.py`)

I will write a Python script using the `fpdf2` or a Node script using `markdown-pdf` to compile these into a single `AqionVox_Integrations_Review.pdf` file in the root directory.

### 2. FastAPI Endpoint Test Scripts
I will create a comprehensive test suite using `pytest` and `httpx`.
- **File:** `server/tests/test_api.py`
- **Tests to include:**
  - `test_health_check`: Validate server is running.
  - `test_booking_endpoint`: Validate the `/api/v1/book` endpoint accepts a booking payload and returns success.
  - `test_whatsapp_webhook`: Validate `/api/v1/whatsapp/webhook` correctly receives incoming messages.
  - `test_voice_chat`: Validate the `/api/v1/voice/chat` endpoint correctly invokes the LLM logic.
- I will update `server/requirements.txt` to include `pytest`, `pytest-asyncio`, and `httpx`.

### 3. Frontend Live Timeline Integration
I will wire up the React Dashboard to listen for real-time events.
- **File:** `src/components/ConversationsPanel.tsx` (or `Overview.tsx` depending on the timeline UI).
- **Changes:**
  - Import the `subscribeToCalls` and `subscribeToWhatsAppMessages` hooks from `src/lib/supabase.ts`.
  - Add a `useEffect` hook to initialize the WebSocket connection to Supabase Realtime when the component mounts.
  - Create state variables (`const [events, setEvents] = useState([])`) to hold the timeline data.
  - Update the state dynamically when a new insert event payload arrives, ensuring the UI reflects live incoming calls or messages instantly without a page refresh.

## Verification Plan

### Automated Tests
- I will run the test suite by executing `pytest server/tests/` inside the virtual environment to ensure all FastAPI orchestration endpoints are passing.

### Manual Verification
- I will verify that `AqionVox_Integrations_Review.pdf` is successfully generated and exists in the root folder.
- I will run `npm run build` to ensure the frontend compiles without errors after the Supabase React changes are implemented.
