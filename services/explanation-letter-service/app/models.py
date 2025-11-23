from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ExplanationWithCases(BaseModel):
    passed_cases: Optional[str] = None
    failed_cases: Optional[str] = None
    result: Optional[str] = None

class ExplanationDetails(BaseModel):
    rule_explanation: ExplanationWithCases
    ml_explanation: ExplanationWithCases
    fairness_explanation: str

class GenerateRequest(BaseModel):
    status: str
    explanation: ExplanationDetails

class EditRequest(BaseModel):
    letter_id: int
    letter_text: str