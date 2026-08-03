from datetime import datetime, timedelta
from typing import Optional

from src.models.qr_code_model import QRCodeModel
from src.services.urlshortner_service import URLShortenerService

class QRCodeManagerService:

    def __init__(
        self,
        qr_repo,
        url_repo,
        shortener_service: URLShortenerService,
        qr_generator
    ):
        self.qr_repo = qr_repo
        self.url_repo = url_repo
        self.shortener_service = shortener_service
        self.generator = qr_generator

    def create_qr_code(self, original_url: str, user_id: Optional[int] = None) -> bytes:

        short_url = self.shortener_service.create_short_url(
            original_url,
            user_id
        )
        
        short_code = short_url.split("/")[-1]
        
        url = self.url_repo.find_by_short_code(short_code)
        
        existing = self.qr_repo.find_by_url_id(url["id"])

        # QR already exists, just regenerate the PNG
        if existing:
            return self.generator.generate(short_url)
        
        created_at = datetime.now().isoformat()
        expiry_date = (datetime.now() + timedelta(days=30)).isoformat()

        qr = QRCodeModel(
            id=self.qr_repo.get_next_id(),
            url_id=url["id"],
            created_at=created_at,
            expiry_date=expiry_date,
            scans=0,
            user_id=user_id
        )

        self.qr_repo.save(qr)

        return self.generator.generate(short_url)

    def get_qr_code(self, qr_id: int) -> bytes:

        qr = self.qr_repo.find_by_id(qr_id)

        if qr is None:
            raise ValueError("QR Code not found.")

        url = self.url_repo.find_by_id(qr["url_id"])

        if url is None:
            raise ValueError("URL not found.")

        short_url = self.shortener_service.build_short_url(
            url["short_code"]
        )

        return self.generator.generate(short_url)

    def delete_qr_code(self, qr_id: int) -> None:

        qr = self.qr_repo.find_by_id(qr_id)

        if qr is None:
            raise ValueError("QR Code not found.")

        self.qr_repo.delete(qr_id)