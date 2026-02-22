from fastapi import APIRouter
from pydantic import BaseModel
from services.stock_api import fetch_stock_quote, fetch_stock_time_series
from services.ollama_agent import analyze_stock_data, chat_with_agent, analyze_portfolio

router = APIRouter()

class AnalyzeRequest(BaseModel):
    ticker: str

class ChatRequest(BaseModel):
    message: str
    context: dict = None

class PortfolioRequest(BaseModel):
    description: str


@router.post("/analyze")
async def analyze_stock(request: AnalyzeRequest):
    try:
        # Fetch data
        quote = await fetch_stock_quote(request.ticker)
        
        # Analyze with Ollama
        analysis = await analyze_stock_data(request.ticker, quote)
        
        return {
            "status": "success",
            "data": {
                "quote": quote,
                "analysis": analysis
            }
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

@router.post("/chat")
async def chat(request: ChatRequest):
     try:
         reply = await chat_with_agent(request.message, request.context)
         return {"status": "success", "reply": reply}
     except Exception as e:
         return {"status": "error", "message": str(e)}

@router.post("/portfolio_check")
async def check_portfolio(request: PortfolioRequest):
    try:
        feedback = await analyze_portfolio(request.description)
        return {"status": "success", "feedback": feedback}
    except Exception as e:
        return {"status": "error", "message": str(e)}
