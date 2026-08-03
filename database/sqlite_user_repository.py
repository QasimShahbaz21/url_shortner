import sqlite3
from dataclasses import asdict
from typing import Optional

from database.user_repository_base import UserRepository


class SQLiteUserRepository(UserRepository):

    def __init__(self, db_path: str):

        self.connection = sqlite3.connect(
            db_path,
            check_same_thread=False
        )

        self.connection.row_factory = sqlite3.Row
        self.cursor = self.connection.cursor()

        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                full_name TEXT NOT NULL,

                email TEXT NOT NULL UNIQUE,

                password_hash TEXT NOT NULL,

                created_at TEXT NOT NULL

            )
        """)

        self.connection.commit()

    def save(self, user) -> None:

        user = asdict(user)

        self.cursor.execute("""
            INSERT INTO users(

                full_name,
                email,
                password_hash,
                created_at

            )
            VALUES (?, ?, ?, ?)
        """, (

            user["full_name"],
            user["email"],
            user["password_hash"],
            user["created_at"]

        ))

        self.connection.commit()

    def find_by_id(self, user_id: int) -> Optional[dict]:

        self.cursor.execute(
            "SELECT * FROM users WHERE id = ?",
            (user_id,)
        )

        row = self.cursor.fetchone()

        return dict(row) if row else None

    def find_by_email(self, email: str) -> Optional[dict]:

        self.cursor.execute(
            "SELECT * FROM users WHERE email = ?",
            (email,)
        )

        row = self.cursor.fetchone()

        return dict(row) if row else None

    def read(self) -> list[dict]:

        self.cursor.execute(
            "SELECT * FROM users"
        )

        rows = self.cursor.fetchall()

        return [dict(row) for row in rows]

    def delete(self, user_id: int):

        self.cursor.execute(
            "DELETE FROM users WHERE id = ?",
            (user_id,)
        )

        self.connection.commit()

    def close(self):

        self.connection.close()