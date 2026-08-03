import sqlite3
from dataclasses import asdict
from typing import Optional

from database.qr_code_repository_base import QrCodeRepositoryBase


class SQLiteQRRepository(QrCodeRepositoryBase):

    def __init__(self, db_path: str):
        self.connection = sqlite3.connect(db_path, check_same_thread=False)
        self.connection.row_factory = sqlite3.Row
        self.cursor = self.connection.cursor()

        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS qr_codes (

                id INTEGER PRIMARY KEY,

                url_id INTEGER NOT NULL UNIQUE,

                user_id INTEGER,

                created_at TEXT NOT NULL, 

                expiry_date TEXT NOT NULL,

                scans INTEGER DEFAULT 0,

                FOREIGN KEY(url_id) REFERENCES urls(id),

                FOREIGN KEY(user_id) REFERENCES users(id)

            )
        """)

        self.connection.commit()

    def save(self, data) -> None:
        data = asdict(data)
        self.cursor.execute("""
        INSERT INTO qr_codes(
            id,
            url_id,
            created_at,
            expiry_date,
            scans,
            user_id
        )
        VALUES (?, ?, ?, ?, ?, ?)
        """,(
            data["id"],
            data["url_id"],
            data["created_at"],
            data["expiry_date"],
            data["scans"],
            data["user_id"]
        ))

        self.connection.commit()
        

    def read(self) -> list[dict]:
        self.cursor.execute("SELECT * FROM qr_codes")

        rows = self.cursor.fetchall()

        return [dict(row) for row in rows]
    
    def get_next_id(self) -> int:
        self.cursor.execute("""
            SELECT MAX(id) AS max_id
            FROM qr_codes
        """)

        row = self.cursor.fetchone()

        if row["max_id"] is None:
            return 1

        return row["max_id"] + 1
    
    
    def find_by_url_id(self, url_id: int):

        self.cursor.execute("""
            SELECT *
            FROM qr_codes
            WHERE url_id = ?
        """,(url_id,))

        row = self.cursor.fetchone()

        if row is None:
            return None

        return dict(row)
    
    def find_by_id(self, qr_id: int):

        self.cursor.execute("""
            SELECT *
            FROM qr_codes
            WHERE id = ?
        """, (qr_id,))

        row = self.cursor.fetchone()

        if row is None:
            return None

        return dict(row)

    def update_scans(self, qr_id: int):

        self.cursor.execute("""
            UPDATE qr_codes
            SET scans=scans+1
            WHERE id=?
        """,(qr_id,))

        self.connection.commit()

    def delete(self, qr_id: int):

        self.cursor.execute("""
            DELETE FROM qr_codes
            WHERE id=?
        """,(qr_id,))

        self.connection.commit()
        

    def find_by_user_id(self, user_id: int) -> list[dict]:
        self.cursor.execute(
            """
            SELECT *
            FROM qr_codes
            WHERE user_id = ?
            ORDER BY created_at DESC
            """,
            (user_id,)
        )
        rows = self.cursor.fetchall()
        return [dict(row) for row in rows]

    def close(self) -> None:
        self.connection.close()