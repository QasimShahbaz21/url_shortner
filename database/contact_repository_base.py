from abc import ABC, abstractmethod


class ContactUSAbstract(ABC):

       @abstractmethod
       def save(self, user) -> None:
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