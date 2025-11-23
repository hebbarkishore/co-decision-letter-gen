from fastapi import UploadFile, File, APIRouter, HTTPException
from letter_explanation_service import generate_letter_logic, edit_letter_logic, get_letter_logic
from models import GenerateRequest, EditRequest


router = APIRouter()

@router.post("/generate_letter")
def generate_letter(req: GenerateRequest):
    return generate_letter_logic(req.status, req.explanation)

@router.put("/edit_letter")
def edit_letter(req: EditRequest):
    return edit_letter_logic(req.letter_id, req.letter_text)

@router.get("/get/{letter_id}")
def get_letter(letter_id: int):
    return get_letter_logic(letter_id)