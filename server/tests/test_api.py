import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app

@pytest.mark.asyncio
async def test_health_check():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}

@pytest.mark.asyncio
async def test_booking_endpoint():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        payload = {
            "customer_phone": "+971501234567",
            "date_time": "2026-05-20T10:00:00Z",
            "service": "Consultation"
        }
        response = await ac.post("/api/v1/book", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert "appointment_id" in data

@pytest.mark.asyncio
async def test_whatsapp_webhook():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        payload = {
            "message": "Hello",
            "from": "+971501234567"
        }
        response = await ac.post("/api/v1/whatsapp/webhook", json=payload)
    assert response.status_code == 200
    assert response.json() == {"status": "received"}

@pytest.mark.asyncio
async def test_availability_endpoint():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        response = await ac.get("/api/v1/availability?date=2026-05-20")
    assert response.status_code == 200
    data = response.json()
    assert data["date"] == "2026-05-20"
    assert "available_slots" in data
