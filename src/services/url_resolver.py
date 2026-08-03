from fastapi import Request
from user_agents import parse
import geoip2.database
import geoip2.errors

from database.sqlite_url_repository import SQLiteURLRepository
from database.click_event_repository import SQLiteClickEventRepository

import datetime
class URLResolverService:

    def __init__(self, url_repo: SQLiteURLRepository, click_repo: SQLiteClickEventRepository,):
        self.url_repo = url_repo
        self.click_repo = click_repo
        self.geo_reader = geoip2.database.Reader(
            "geoip/GeoLite2-City.mmdb"
        )

    def resolve_url(self, shortened_url: str, request: Request) -> str:
        record = self.url_repo.find_by_short_code(shortened_url)
        if record is None:
            return None
        expiry = datetime.datetime.fromisoformat(record["expiry_date"])
        if expiry < datetime.datetime.now():
            print(f"URL with short code '{shortened_url}' has expired.")
            return None

        self.url_repo.update_clicks(shortened_url)
        
        
        ip = request.client.host

        country = "Unknown"
        city = "Unknown"

        if ip not in ("127.0.0.1", "::1"):
            try:
                response = self.geo_reader.city(ip)
                country = response.country.name or "Unknown"
                city = response.city.name or "Unknown"
            except geoip2.errors.AddressNotFoundError:
                pass

        user_agent = request.headers.get("User-Agent", "")
        ua = parse(user_agent)

        browser = ua.browser.family
        operating_system = ua.os.family

        if ua.is_mobile:
            device_type = "Mobile"
        elif ua.is_pc:
            device_type = "Desktop"
        else:
            device_type = "Other"
            
        print(f"Browser: {browser}, OS: {operating_system}, Device: {device_type}")

        self.click_repo.save_click_events(
            url_id=record["id"],
            clicked_at=datetime.datetime.now().isoformat(),
            ip_address=ip,
            user_agent=user_agent,
            referrer=request.headers.get("Referer"),
            country=country,
            city=city,
            device=device_type,
            browser=browser,
            os=operating_system,
        )
        # print(request.url)
        return record["original_url"]
    
        