from dataclasses import dataclass
from typing import Optional

@dataclass(slots=True)
class QRCodeModel:
    id: int
    url_id: int
    user_id: Optional[int]
    created_at: str
    expiry_date: str
    scans: int = 0