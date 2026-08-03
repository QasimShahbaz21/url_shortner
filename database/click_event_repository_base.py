from abc import ABC, abstractmethod


class ClickEventRepositoryAbstract(ABC):

    @abstractmethod
    def save_click_events(
        self,
        url_id: int,
        clicked_at: str,
        ip_address: str,
        user_agent: str,
        referrer: str,
        country: str,
        city: str,
        device: str,
        browser: str,
        os: str,
    ):
        pass

    @abstractmethod
    def read_click_events(self):
        pass

    @abstractmethod
    def delete_click_event(self, event_id: int):
        pass

    @abstractmethod
    def close(self):
        pass