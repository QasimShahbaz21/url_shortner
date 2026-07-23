
from dataclasses import asdict
from pathlib import Path
import json
import sqlite3
from database.repo import URLRepository

class SQLiteURLRepository(URLRepository):
    def __init__(self, file_path: str):
        self.path = Path(file_path)
    
    def save(self, data: dict) -> None:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            with self.path.open("a", encoding="utf-8") as file:
                file.write(json.dumps(asdict(data)) + "\n")
                
    def read(self) -> list:
            if not self.path.exists():
                return []
            
            data_list = []
            with self.path.open("r", encoding="utf-8") as file:
                for line in file:
                    data = json.loads(line)
                    data_list.append(data)
            return data_list
        
    def find_by_short_code(self, short_code: str):
            records = self.read()

            for record in records:
                if record["short_code"] == short_code:
                    return record

            return None