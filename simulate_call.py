import os
import asyncio
from supabase import create_client, Client

# Use the local Supabase instance credentials
SUPABASE_URL = os.environ.get("VITE_SUPABASE_URL", "http://127.0.0.1:54321")
SUPABASE_KEY = os.environ.get("VITE_SUPABASE_ANON_KEY", "your-anon-key-here")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def simulate_incoming_call():
    print(f"Connecting to Supabase at {SUPABASE_URL}...")
    
    # Mock call data
    new_call = {
        "customer_name": "Ahmed Al-Mansoori",
        "phone": "+971509998888",
        "direction": "inbound",
        "status": "in-progress"
    }
    
    try:
        # Insert into the 'calls' table
        response = supabase.table("calls").insert(new_call).execute()
        print("\n✅ Successfully simulated an incoming call!")
        print(f"Inserted Record: {response.data}")
        print("Check your React Dashboard—it should have updated instantly without a refresh.")
    except Exception as e:
        print(f"\n❌ Error inserting call: {e}")
        print("Note: Make sure your local Supabase instance is running and the 'calls' table exists.")

if __name__ == "__main__":
    simulate_incoming_call()
