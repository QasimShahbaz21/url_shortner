import bcrypt
from database.user_repository_base import UserRepository



class LoginService:
    
    def __init__(self, user_repo: UserRepository):
        self.user_repo = user_repo
        
    def validate_email(self , email:str) -> str:
        email = email.strip().lower()
        if not email or "@" not in email:
            raise ValueError("Invalid email address.")
        return email
    
    def validate_password(self, password: str) -> None:
            if len(password) < 6:
                raise ValueError(
                    "Password must contain at least 6 characters."
                )

        
    def login_user(self, email: str, password: str):
        email = self.validate_email(email)
        self.validate_password(password)
        user =  self.user_repo.find_by_email(email)
        if not user:
            raise ValueError("Invalid email or password.")
        if bcrypt.checkpw(
            password.encode(),
            user["password_hash"].encode()
        ):
            return user
        
        raise ValueError("Invalid email or password.")
        