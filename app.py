from fastapi import FastAPI, HTTPException, Request

from database.sqlite_repository import SQLiteURLRepository
from database.click_event_repository import SQLiteClickEventRepository

from src.registration.signup import SignupService
from src.registration.login import LoginService

from src.schemas.url_schema import ShortenRequest
from src.services.url_resolver import URLResolverService
from src.services.urlshortner_service import URLShortenerService
from fastapi.middleware.cors import CORSMiddleware

from src.schemas.user_schema import SignupRequest
from database.sqlite_user_repository import SQLiteUserRepository


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create once when the application starts
url_repo = SQLiteURLRepository("database/urls.db")
click_repo = SQLiteClickEventRepository("database/urls.db")
user_repo = SQLiteUserRepository("database/urls.db")
signup_service = SignupService(user_repo)
login_service = LoginService(user_repo)

shortener = URLShortenerService(
    repository=url_repo,
    shortener_domain="https://qshort.ly"
)

resolver = URLResolverService(url_repo=url_repo, click_repo=click_repo,)


@app.post("/shorten")
def shorten(request: ShortenRequest):
    short_url = shortener.create_short_url(request.original_url)

    return {
        "short_url": short_url
    }


@app.get("/{short_code}")
def resolve(short_code: str, request: Request):
    original_url = resolver.resolve_url(short_code, request)

    if original_url is None:
        raise HTTPException(
            status_code=404,
            detail="Short URL not found."
        )

    return {
        "original_url": original_url
    }
    
@app.post("/signup")
def signup(request: SignupRequest):

    try:
        signup_service.signup_user(
            email=request.email,
            password=request.password
        )

        return {
            "message": "User created successfully."
        }

    except ValueError as e:

        raise HTTPException(
            status_code=400,
            detail=str(e)
        )
        
@app.post("/login")
def login(request: SignupRequest):
    try:
        login_service.login_user(
            email = request.email,
            password = request.password
        )
        return {
            "message": "Login successful."
        }
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )
    