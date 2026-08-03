from abc import ABC, abstractmethod
from typing import Optional


class UserRepository(ABC):

    @abstractmethod
    def save(self, user) -> None:
        pass

    @abstractmethod
    def find_by_id(self, user_id: int) -> Optional[dict]:
        pass

    @abstractmethod
    def find_by_email(self, email: str) -> Optional[dict]:
        pass

    @abstractmethod
    def read(self) -> list[dict]:
        pass

    @abstractmethod
    def delete(self, user_id: int) -> None:
        pass

    @abstractmethod
    def close(self) -> None:
        pass