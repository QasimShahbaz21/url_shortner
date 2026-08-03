from dataclasses import dataclass
from datetime import datetime
from typing import Optional

@dataclass(slots=True)
class UrlModel:
    # URL Information
    id : int
    original_url: str
    short_code: str
    created_at: datetime
    clicks: int
    expiry_date: datetime
    user_id: Optional[int] = None
    