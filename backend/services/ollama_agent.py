import httpx
import json

OLLAMA_BASE_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "llama3:8b-instruct-q4_0" # You can change this to mistral or another loaded model

async def analyze_stock_data(ticker: str, stock_data: dict) -> str:
    """Sends stock data to Ollama for analysis."""
    
    prompt = f"""
    You are an expert financial analyst. Analyze the following stock data and give a brief assessment.
    
    Stock: {ticker}
    Current Price: {stock_data.get('price', 'N/A')}
    Daily High: {stock_data.get('high', 'N/A')}
    Daily Low: {stock_data.get('low', 'N/A')}
    Volume: {stock_data.get('volume', 'N/A')}
    
    Provide:
    1. Overall Sentiment (Bullish/Bearish/Neutral)
    2. Key Risks
    3. Key Opportunities
    4. A plain-English summary.
    
    Respond in a structured format.
    """
    
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False
    }
    
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(OLLAMA_BASE_URL, json=payload)
            response.raise_for_status()
            result = response.json()
            return result.get("response", "No response from Ollama.")
    except httpx.HTTPStatusError as e:
        error_details = e.response.json().get('error', str(e))
        return f"Ollama Error: {error_details}. Please ensure you've run 'ollama pull {OLLAMA_MODEL}' in your terminal."
    except Exception as e:
        return f"Error communicating with Ollama: {str(e)}"

async def analyze_portfolio(description: str) -> str:
    """Sends portfolio description to Ollama for rebalancing/diversification feedback."""
    prompt = f"""
    You are an expert financial advisor. Review the following portfolio description:
    
    "{description}"
    
    Provide feedback on:
    1. Concentration Risk
    2. Diversification Opportunities
    3. Potential Rebalancing Strategies
    
    Keep the explanations in plain-English. Note that this is for informational purposes only.
    """
    
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False
    }
    
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(OLLAMA_BASE_URL, json=payload)
            response.raise_for_status()
            result = response.json()
            return result.get("response", "No response from Ollama.")
    except httpx.HTTPStatusError as e:
        error_details = e.response.json().get('error', str(e))
        return f"Ollama Error: {error_details}. Please ensure you've run 'ollama pull {OLLAMA_MODEL}' in your terminal."
    except Exception as e:
        return f"Error communicating with Ollama: {str(e)}"

async def chat_with_agent(message: str, context: dict = None) -> str:
    """Answers plain-English questions about stocks/finance."""
    
    prompt = f"""
    You are a helpful, plain-English financial research assistant.
    Answer the following user query clearly and concisely.
    
    User Query: "{message}"
    """
    if context:
       prompt += f"\nContext: {json.dumps(context)}"
       
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False
    }
    
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(OLLAMA_BASE_URL, json=payload)
            response.raise_for_status()
            result = response.json()
            return result.get("response", "No response from Ollama.")
    except httpx.HTTPStatusError as e:
        error_details = e.response.json().get('error', str(e))
        return f"Ollama Error: {error_details}. Please ensure you've run 'ollama pull {OLLAMA_MODEL}' in your terminal."
    except Exception as e:
        return f"Error communicating with Ollama: {str(e)}"
