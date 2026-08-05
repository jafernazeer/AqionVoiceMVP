from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import httpx
import os

router = APIRouter()

# In a real app, this would use a Supabase client to insert records
SUPABASE_URL = os.environ.get("SUPABASE_URL", "http://db:5432")

class BookingRequest(BaseModel):
    customer_phone: str
    date_time: str
    service: str

@router.post("/book")
async def create_booking(booking: BookingRequest):
    """
    Creates an appointment in the database and triggers a WhatsApp 
    confirmation message via Unifonic.
    """
    # 1. Insert into Supabase (mocked)
    appointment_id = "mock-uuid"
    
    # 2. Trigger WhatsApp via internal webhook or direct Unifonic API
    # Here we simulate triggering our own WhatsApp webhook endpoint
    try:
        # We would use HTTPX to send a request, or call a local function
        return {
            "status": "success", 
            "appointment_id": appointment_id,
            "message": "Appointment booked and confirmation requested."
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/availability")
async def get_availability(date: str):
    """
    Queries agent schedule by date.
    """
    # Mocked availability
    return {
        "date": date,
        "available_slots": ["09:00", "11:30", "14:00", "16:00"]
    }
