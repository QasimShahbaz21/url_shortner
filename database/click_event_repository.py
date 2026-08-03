import sqlite3
from dataclasses import asdict
from typing import Optional

from database.click_event_repository_base import ClickEventRepositoryAbstract


class SQLiteClickEventRepository(ClickEventRepositoryAbstract):

    def __init__(self, db_path: str):
        self.connection = sqlite3.connect(db_path, check_same_thread=False)
        self.connection.row_factory = sqlite3.Row
        self.cursor = self.connection.cursor()
        
        self.cursor.execute("""
        CREATE TABLE IF NOT EXISTS click_events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            url_id INTEGER NOT NULL,
            clicked_at TEXT NOT NULL,
            ip_address TEXT,
            user_agent TEXT,
            referrer TEXT,
            country TEXT,
            city TEXT,
            device TEXT,
            browser TEXT,
            os TEXT,
            FOREIGN KEY (url_id) REFERENCES urls(id)
        )
        """)

        self.connection.commit()
        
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
                os: str
            ) -> None:
                self.cursor.execute("""
                    INSERT INTO click_events (
                        url_id,
                        clicked_at,
                        ip_address,
                        user_agent,
                        referrer,
                        country,
                        city,
                        device,
                        browser,
                        os
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    url_id,
                    clicked_at,
                    ip_address,
                    user_agent,
                    referrer,
                    country,
                    city,
                    device,
                    browser,
                    os
                ))
        
                self.connection.commit(
            )
        
        
    def read_click_events(self) -> list[dict]:
                    self.cursor.execute("SELECT * FROM click_events")
            
                    rows = self.cursor.fetchall()
            
                    return [dict(row) for row in rows]

    def delete_click_event(self, event_id: int) -> None:
            self.cursor.execute(
                """
                DELETE FROM click_events
                WHERE id = ?
                """,
                (event_id,)
            )
            self.connection.commit()


    def close(self) -> None:
            self.connection.close()