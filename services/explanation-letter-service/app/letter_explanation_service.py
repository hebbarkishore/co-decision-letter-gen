from fastapi import HTTPException
from db import get_connection
from llm_client import call_llm
import json
from logger import logger

from db import get_connection

def generate_letter_logic(decision: str, explanation: str):
    logger.info(f"Generating explanation letter for decision: {decision}")

    prompt = f"""
    A mortgage application has been {decision}.

    Below are the explanations from the automated underwriting system:

    Rule-Based Explanation:
    {explanation.rule_explanation}

    ML Model Explanation:
    {explanation.ml_explanation}

    Fairness & Bias Assessment:
    {explanation.fairness_explanation}

    Please generate a professional explanation letter to the borrower in clear and respectful English, suitable for inclusion in a mortgage communication. The tone should be empathetic, yet compliant, and explain the reasons for the decision in a way that a non-technical person can understand.
    """

    letter_text = call_llm(prompt)

    logger.info(f"Explanation letter generated successfully: {letter_text}")

    return {"letter_text": letter_text}


def edit_letter_logic(letter_id: int, letter_text: str):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        UPDATE explanation_letters
        SET letter_text = %s, updated_at = NOW()
        WHERE id = %s
    """, (letter_text, letter_id))
    conn.commit()
    cur.close()
    conn.close()

    return {"message": "Letter updated successfully"}


def get_letter_logic(letter_id: int):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT letter_text FROM explanation_letters WHERE id = %s
    """, (letter_id,))
    result = cur.fetchone()
    cur.close()
    conn.close()

    if not result:
        raise HTTPException(status_code=404, detail="Letter not found")

    return {"letter_id": letter_id, "letter_text": result[0]}


