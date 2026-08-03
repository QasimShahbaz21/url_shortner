# src/schemas/qr_schema.py

from pydantic import BaseModel, HttpUrl
from typing import Optional


class QRRequest(BaseModel):
    original_url: str
    user_id: int | None = None