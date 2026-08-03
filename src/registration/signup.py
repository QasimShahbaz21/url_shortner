import bcrypt
from datetime import datetime
from database.user_repository_base import UserRepository
from src.models.user import User


class SignupService:

    def __init__(self, user_repo: UserRepository):
        self.user_repo = user_repo

    def validate_email(self, email: str) -> str:
        email = email.strip().lower()

        if not email:
            raise ValueError("Email is required.")

        if "@" not in email:
            raise ValueError("Invalid email address.")

        return email

    def validate_password(self, password: str) -> None:
        if len(password) < 6:
            raise ValueError(
                "Password must contain at least 6 characters."
            )

    def hash_password(self, password: str) -> str:
        hashed = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        )

        return hashed.decode("utf-8")

    def signup_user(self, email: str, password: str) -> bool:

        email = self.validate_email(email)

        self.validate_password(password)

        existing_user = self.user_repo.find_by_email(email)

        if existing_user:
            raise ValueError("Email already exists.")

        hashed_password = self.hash_password(password)

        user = User(
            full_name="",
            email=email,
            password_hash=hashed_password,
            created_at=datetime.now().isoformat()
        )
        
        self.user_repo.save(user)

        return True