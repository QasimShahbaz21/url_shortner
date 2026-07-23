from database.sqlite_repository import SQLiteURLRepository
from src.services.url_resolver import URLResolverService
from src.services.urlshortner_service import URLShortenerService
from fastapi import FastAPI


def main():
    repo = SQLiteURLRepository("database/urls.db")

    try:
        original_url = "https://qasim.portfolio.vercel/abc/123/smansun/etc/etc"

        shortener = URLShortenerService(
            repository=repo,
            shortener_domain="https://qshort.ly"
        )

        resolver = URLResolverService(repo)

        # Create Short URL
        short_url = shortener.create_short_url(original_url)

        # Extract short code from URL
        short_code = short_url.rsplit("/", 1)[-1]

        # Resolve
        found_url = resolver.resolve_url(short_code)

        print("-" * 50)
        print(f"Original URL : {original_url}")
        print(f"Short URL    : {short_url}")
        print(f"Resolved URL : {found_url}")
        print("-" * 50)

    finally:
        repo.close()


if __name__ == "__main__":
    main()