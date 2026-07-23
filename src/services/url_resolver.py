from database.sqlite_repository import SQLiteURLRepository
import datetime
class URLResolverService:

    def __init__(self, repository: SQLiteURLRepository):
        self.repo = repository

    def resolve_url(self, shortened_url: str) -> str:
        record = self.repo.find_by_short_code(shortened_url)
        if record is None:
            return None
        expiry = datetime.datetime.fromisoformat(record["expiry_date"])
        if expiry < datetime.datetime.now():
            print(f"URL with short code '{shortened_url}' has expired.")
            return None
        self.repo.update_clicks(shortened_url)
        return record["original_url"]
    
        