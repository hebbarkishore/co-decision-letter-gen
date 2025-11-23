import os
from openai import OpenAI
from logger import logger
from dotenv import load_dotenv

load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def call_llm(prompt: str, model: str = "gpt-3.5-turbo", temperature: float = 0.5) -> str:
    try:
        logger.info("Calling LLM with OPENAI_API_KEY: %s", os.getenv("OPENAI_API_KEY"))
        response = client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": "You are a helpful assistant that writes mortgage explanation letters."},
                {"role": "user", "content": prompt}
            ],
            temperature=temperature
        )
        return response.choices[0].message.content
    except Exception as e:
        print("❌ LLM call failed:", e)
        return "[LLM generation failed]"
    
if __name__ == "__main__":
    sample_prompt = "Generate a professional explanation letter for a mortgage application that was denied due to low credit score."
    letter = call_llm(sample_prompt)
    print("Generated Letter:\n", letter)