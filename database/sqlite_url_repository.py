import sqlite3
from dataclasses import asdict
from typing import Optional

from database.url_repository_base import URLRepository


class SQLiteURLRepository(URLRepository):

    def __init__(self, db_path: str):
        self.connection = sqlite3.connect(db_path, check_same_thread=False)
        self.connection.row_factory = sqlite3.Row
        self.cursor = self.connection.cursor()

        self.cursor.execute("""
        CREATE TABLE IF NOT EXISTS urls (
            id INTEGER PRIMARY KEY,
            original_url TEXT NOT NULL,
            short_code TEXT UNIQUE NOT NULL,
            created_at TEXT NOT NULL,
            clicks INTEGER DEFAULT 0,
            expiry_date TEXT NOT NULL,
            user_id INTEGER
        )
        """)

        # Dynamically add user_id column if the database existed previously without it
        try:
            self.cursor.execute("ALTER TABLE urls ADD COLUMN user_id INTEGER")
        except sqlite3.OperationalError:
            pass

        self.connection.commit()

    def save(self, data) -> None:
        data = asdict(data)
        user_id = data.get("user_id", None)

        self.cursor.execute("""
            INSERT INTO urls (
                id,
                original_url,
                short_code,
                created_at,
                clicks,
                expiry_date,
                user_id
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            data["id"],
            data["original_url"],
            data["short_code"],
            data["created_at"],
            data["clicks"],
            data["expiry_date"],
            user_id
        ))

        self.connection.commit()
        

    def read(self) -> list[dict]:
        self.cursor.execute("SELECT * FROM urls")

        rows = self.cursor.fetchall()

        return [dict(row) for row in rows]
    
    

    def find_by_short_code(self, short_code: str) -> Optional[dict]:
        self.cursor.execute(
            """
            SELECT *
            FROM urls
            WHERE short_code = ?
            """,
            (short_code,)
        )

        row = self.cursor.fetchone()

        if row is None:
            return None

        return dict(row)

    def get_next_id(self) -> int:
        self.cursor.execute("SELECT MAX(id) AS max_id FROM urls")

        row = self.cursor.fetchone()

        if row["max_id"] is None:
            return 1

        return row["max_id"] + 1
    def find_by_id(self, url_id: int) -> Optional[dict]:
        self.cursor.execute(
            """
            SELECT *
            FROM urls
            WHERE id = ?
            """,
            (url_id,)
        )

        row = self.cursor.fetchone()

        if row is None:
            return None

        return dict(row)

    def update_clicks(self, short_code: str) -> None:
        self.cursor.execute(
            """
            UPDATE urls
            SET clicks = clicks + 1
            WHERE short_code = ?
            """,
            (short_code,)
        )

        self.connection.commit()

    def delete(self, short_code: str) -> None:
        self.cursor.execute(
            """
            DELETE FROM urls
            WHERE short_code = ?
            """,
            (short_code,)
        )

        self.connection.commit()
        
    def find_by_original_url(self, original_url: str):
        self.cursor.execute(
            """
            SELECT *
            FROM urls
            WHERE original_url = ?
            """,
            (original_url,)
        )

        row = self.cursor.fetchone()

        if row is None:
            return None

        return dict(row)

    def find_by_user_id(self, user_id: int) -> list[dict]:
        self.cursor.execute(
            """
            SELECT *
            FROM urls
            WHERE user_id = ?
            ORDER BY created_at DESC
            """,
            (user_id,)
        )
        rows = self.cursor.fetchall()
        return [dict(row) for row in rows]

    def close(self) -> None:
        self.connection.close()