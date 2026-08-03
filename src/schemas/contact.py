# src/schemas/contact.py

from pydantic import BaseModel, EmailStr

class ContactRequest(BaseModel):
    email: EmailStr
    name: str
    message: str