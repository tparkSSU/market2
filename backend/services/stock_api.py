import os
from dotenv import load_dotenv
import httpx

load_dotenv()

TWELVE_DATA_API_KEY = os.getenv("TWELVE_DATA_API_KEY")

async def fetch_stock_quote(ticker: str) -> dict:
    """Fetches real-time quote data for a given ticker from Twelve Data."""
    if not TWELVE_DATA_API_KEY:
        # Return mock data if no key is provided for easier testing
        return {
            "symbol": ticker,
            "name": f"{ticker} Corporation",
            "price": "150.00",
            "open": "148.50",
            "high": "151.20",
            "low": "147.90",
            "previous_close": "149.00",
            "change": "+1.00",
            "percent_change": "+0.67%",
            "volume": "10000000"
        }

    url = f"https://api.twelvedata.com/quote?symbol={ticker}&apikey={TWELVE_DATA_API_KEY}"
    
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()

async def fetch_stock_time_series(ticker: str, interval: str = "1day") -> dict:
    """Fetches historical time series data for a given ticker."""
    if not TWELVE_DATA_API_KEY:
         return {
            "meta": {"symbol": ticker, "interval": interval},
            "values": [
                {"datetime": "2026-02-21", "open": "148.50", "high": "151.20", "low": "147.90", "close": "150.00"},
                {"datetime": "2026-02-20", "open": "145.00", "high": "149.00", "low": "144.50", "close": "149.00"},
            ]
         }
         
    url = f"https://api.twelvedata.com/time_series?symbol={ticker}&interval={interval}&apikey={TWELVE_DATA_API_KEY}"
    
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()
