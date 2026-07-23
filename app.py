from fastapi import FastAPI, HTTPException

from database.sqlite_repository import SQLiteURLRepository
from src.schemas.url_schema import ShortenRequest
from src.services.url_resolver import URLResolverService
from src.services.urlshortner_service import URLShortenerService

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create once when the application starts
repo = SQLiteURLRepository("database/urls.db")

shortener = URLShortenerService(
    repository=repo,
    shortener_domain="https://qshort.ly"
)

resolver = URLResolverService(repo)


@app.post("/shorten")
def shorten(request: ShortenRequest):
    short_url = shortener.create_short_url(request.original_url)

    return {
        "short_url": short_url
    }


@app.get("/{short_code}")
def resolve(short_code: str):
    original_url = resolver.resolve_url(short_code)

    if original_url is None:
        raise HTTPException(
            status_code=404,
            detail="Short URL not found."
        )

    return {
        "original_url": original_url
    }