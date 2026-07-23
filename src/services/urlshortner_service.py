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
    
    def create_short_url(self, original_url: str) -> str:
        self.validate_url(original_url)
        existing_url = self.repo.find_by_original_url(original_url)
        if existing_url:
            return self.build_short_url(existing_url["short_code"])
        
        next_id = self.repo.get_next_id()
        short_code = self.generate_short_code(next_id)
        
         # 5. Create timestamps
        created_at = datetime.now()
        expiry_date = created_at + timedelta(days=30)
        
        # 6. Create model
        url_model = UrlModel(
            id=next_id,
            original_url=original_url,
            short_code=short_code,
            created_at=created_at.isoformat(),
            clicks=0,
            expiry_date=expiry_date.isoformat(),
        )
        
        self.repo.save(url_model)
        
        return self.build_short_url(short_code)



        
        
    
    