import sqlite3
from datetime import datetime
from typing import Optional

from database.contact_repository_base import ContactUSAbstract


class ContactUS(ContactUSAbstract):

    def __init__(self, db_path: str):
        self.connection = sqlite3.connect(
            db_path,
            check_same_thread=False
        )

        self.connection.row_factory = sqlite3.Row
        self.cursor = self.connection.cursor()

        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS contact_us (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)

        self.connection.commit()

    def save(self, data) -> None:
        if hasattr(data, "model_dump"):
            data = data.model_dump()
        elif hasattr(data, "dict"):
            data = data.dict()
        elif not isinstance(data, dict):
            raise TypeError("Contact data must be a dict or Pydantic model")

        print("[contact_repo] Saving data:", data)

        self.cursor.execute("""
            INSERT INTO contact_us(name, email, message, created_at)
            VALUES (?, ?, ?, ?)
        """, (
            data.get("name"),
            data.get("email"),
            data.get("message"),
            data.get("created_at") or datetime.utcnow().isoformat()
        ))

        self.connection.commit()
   
    def read(self):
        
        self.cursor.execute(
            "SELECT * FROM contact_us"
        )

        rows = self.cursor.fetchall()

        return [dict(row) for row in rows]
    
    def delete(self, id: int):
    
            self.cursor.execute(
                "DELETE FROM contact_us WHERE id = ?",
                (id,)
            )
    
            self.connection.commit()
    
    def close(self):
    
            self.connection.close()