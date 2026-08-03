from datetime import datetime,timedelta

from src.utils.base62 import encode
from urllib.parse import urlparse
from src.models.models import UrlModel



class URLShortenerService:
    __ID_OFFSET = 100000
    
    def __init__(self, repository, shortener_domain):
        self.repo = repository
        self.shortener_domain = shortener_domain.rstrip("/")


    def validate_url(self, original_url: str) -> None:
        parsed = urlparse(original_url)

        if parsed.scheme not in ("http", "https") or not parsed.netloc:
            raise ValueError("Invalid URL")

    def generate_short_code(self, next_id: int) -> str:
        return encode(next_id + self.__ID_OFFSET)

    def build_short_url(self, short_code: str) -> str:
        return f"{self.shortener_domain}/{short_code}"
    
    def create_short_url(self, original_url: str, user_id: int = None) -> str:
        self.validate_url(original_url)
        existing_url = self.repo.find_by_original_url(original_url)
        
        if existing_url:
            existing_owner = existing_url.get("user_id")
            
            if existing_owner == user_id:
                # Same user (or both anonymous) — return the existing short URL
                return self.build_short_url(existing_url["short_code"])
            
            if user_id is not None and existing_owner is None:
                # Logged-in user is claiming an anonymous URL — assign ownership
                self.repo.cursor.execute(
                    "UPDATE urls SET user_id = ? WHERE id = ?",
                    (user_id, existing_url["id"])
                )
                self.repo.connection.commit()
                return self.build_short_url(existing_url["short_code"])
            
            # URL exists but belongs to a DIFFERENT user — create a new entry for this user
            # (fall through to create a new short URL record below)
        
        next_id = self.repo.get_next_id()
        short_code = self.generate_short_code(next_id)
        
        # Create timestamps
        created_at = datetime.now()
        expiry_date = created_at + timedelta(days=30)
        
        # Create model
        url_model = UrlModel(
            id=next_id,
            original_url=original_url,
            short_code=short_code,
            created_at=created_at.isoformat(),
            clicks=0,
            expiry_date=expiry_date.isoformat(),
            user_id=user_id
        )
        
        self.repo.save(url_model)
        
        return self.build_short_url(short_code)



        
        
    
    