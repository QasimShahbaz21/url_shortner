from fastapi import FastAPI, HTTPException, Request, Header, Depends, Response
from typing import Optional

from database.sqlite_qr_code_repository import SQLiteQRRepository
from database.sqlite_url_repository import SQLiteURLRepository
from database.click_event_repository import SQLiteClickEventRepository
from database.sqlite_contact_repository import ContactUS


from src.qr.qr_generator import QRGenerator
from src.qr.qr_manager import QRCodeManagerService
from src.schemas.qr_schema import QRRequest
from src.registration.signup import SignupService
from src.registration.login import LoginService

from src.schemas.url_schema import ShortenRequest
from src.schemas.contact import ContactRequest
from src.services.url_resolver import URLResolverService
from src.services.urlshortner_service import URLShortenerService
from src.services.contact import ContactUsService
from fastapi.middleware.cors import CORSMiddleware

from src.schemas.user_schema import SignupRequest
from database.sqlite_user_repository import SQLiteUserRepository
from src.utils.auth_helper import create_access_token, decode_access_token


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
qr_repo = SQLiteQRRepository("database/urls.db")
signup_service = SignupService(user_repo)
login_service = LoginService(user_repo)
contact_us_repo = ContactUS("database/urls.db")
contact_service = ContactUsService(contact_us_repo)



shortener = URLShortenerService(
    repository=url_repo,
    shortener_domain="http://localhost:8000"
)

resolver = URLResolverService(url_repo=url_repo, click_repo=click_repo,)

qr_generator = QRGenerator()
qr_manager = QRCodeManagerService(qr_repo=qr_repo,
    url_repo=url_repo,
    shortener_service=shortener,
    qr_generator=qr_generator)


# Authentication Helper Dependencies
def get_current_user(authorization: Optional[str] = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing authorization header.")
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid token type. Must be Bearer token.")
    
    token = authorization.split(" ")[1]
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token.")
    return payload

def get_optional_user(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        return None
    try:
        token = authorization.split(" ")[1]
        payload = decode_access_token(token)
        return payload
    except Exception:
        return None


@app.post("/shorten")
def shorten(request: ShortenRequest, user: Optional[dict] = Depends(get_optional_user)):
    user_id = user["user_id"] if user else None
    try:
        short_url = shortener.create_short_url(request.original_url, user_id=user_id)
        return {
            "short_url": short_url
        }
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )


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
    
    
@app.post("/qr")
def generate_qr(request: QRRequest):

    qr_image = qr_manager.create_qr_code(
        original_url=request.original_url,
        user_id=request.user_id
    )

    return Response(
        content=qr_image,
        media_type="image/png"
    )
    
@app.get("/qr/{qr_id}")
def get_qr(qr_id: int):
    try:
        qr_image = qr_manager.get_qr_code(qr_id)
        return Response(
            content=qr_image,
            media_type="image/png"
        )
    except ValueError as e:
        raise HTTPException(
            status_code=404,
            detail=str(e)
        )
    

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
        user = login_service.login_user(
            email = request.email,
            password = request.password
        )
        
        token_data = {
            "sub": user["email"],
            "user_id": user["id"]
        }
        token = create_access_token(token_data)
        
        return {
            "message": "Login successful.",
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": user["id"],
                "email": user["email"],
                "full_name": user["full_name"]
            }
        }
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )


@app.get("/dashboard/urls")
def get_dashboard_urls(current_user: dict = Depends(get_current_user)):
    user_id = current_user["user_id"]
    urls = url_repo.find_by_user_id(user_id)
    return urls

@app.post("/contact")
def contact_us(request: ContactRequest):
    print("[contact] Received payload:", request)
    try:
        result = contact_service.save(request)
        print("[contact] Service result:", result)
        return result
    except Exception as exc:
        print("[contact] Error while saving contact form:", exc)
        raise HTTPException(status_code=500, detail="Failed to submit contact message.") from exc


@app.delete("/dashboard/url/{short_code}")
def delete_url(short_code: str, current_user: dict = Depends(get_current_user)):
    user_id = current_user["user_id"]
    record = url_repo.find_by_short_code(short_code)
    if not record:
        raise HTTPException(status_code=404, detail="Short URL not found.")
    
    if record.get("user_id") != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this URL.")
    
    # Delete clicks first to preserve referential constraint
    click_repo.cursor.execute("DELETE FROM click_events WHERE url_id = ?", (record["id"],))
    click_repo.connection.commit()
    
    url_repo.delete(short_code)
    return {"message": "Short URL successfully deleted."}


@app.get("/dashboard/url/{short_code}/clicks")
def get_url_analytics(short_code: str, current_user: dict = Depends(get_current_user)):
    user_id = current_user["user_id"]
    record = url_repo.find_by_short_code(short_code)
    if not record:
        raise HTTPException(status_code=404, detail="Short URL not found.")
    
    if record.get("user_id") != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to view statistics for this URL.")
    
    click_repo.cursor.execute("SELECT * FROM click_events WHERE url_id = ?", (record["id"],))
    events = [dict(row) for row in click_repo.cursor.fetchall()]
    
    browsers = {}
    os_systems = {}
    devices = {}
    countries = {}
    
    for e in events:
        b = e.get("browser") or "Unknown"
        browsers[b] = browsers.get(b, 0) + 1
        
        o = e.get("os") or "Unknown"
        os_systems[o] = os_systems.get(o, 0) + 1
        
        d = e.get("device") or "Unknown"
        devices[d] = devices.get(d, 0) + 1
        
        c = e.get("country") or "Unknown"
        countries[c] = countries.get(c, 0) + 1
        
    return {
        "clicks_count": record["clicks"],
        "events": events,
        "stats": {
            "browser": browsers,
            "os": os_systems,
            "device": devices,
            "country": countries
        }
    }
