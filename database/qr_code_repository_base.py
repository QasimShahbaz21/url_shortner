from abc import ABC, abstractmethod
from typing import Optional


class QrCodeRepositoryBase(ABC):

    @abstractmethod
    def save(self, data):
        pass

    @abstractmethod
    def get_next_id(self):
        pass

    # @abstractmethod
    # def find_by_id(self, qr_id):
    #     pass

    @abstractmethod
    def find_by_url_id(self, url_id):
        pass

    @abstractmethod
    def update_scans(self, qr_id):
        pass

    @abstractmethod
    def delete(self, qr_id):
        pass

    @abstractmethod
    def read(self):
        pass

    @abstractmethod
    def close(self):
        pass