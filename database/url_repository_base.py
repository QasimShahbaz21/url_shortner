from abc import ABC, abstractmethod
from typing import Optional


class URLRepository(ABC):

    @abstractmethod
    def save(self, data) -> None:
        pass

    @abstractmethod
    def read(self) -> list[dict]:
        pass

    @abstractmethod
    def find_by_short_code(self, short_code: str) -> Optional[dict]:
        pass

    @abstractmethod
    def get_next_id(self) -> int:
        pass

    @abstractmethod
    def update_clicks(self, short_code: str) -> None:
        pass

    @abstractmethod
    def delete(self, short_code: str) -> None:
        pass

    @abstractmethod
    def find_by_original_url(self, original_url: str) -> Optional[dict]:
        pass
    @abstractmethod
    def find_by_id(self, url_id: int) -> Optional[dict]:
        pass

    @abstractmethod
    def close(self) -> None:
        pass