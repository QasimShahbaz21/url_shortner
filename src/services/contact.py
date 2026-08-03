from database.sqlite_contact_repository import ContactUS


class ContactUsService:

    def __init__(self, contact_database: ContactUS):
        self.contact_database = contact_database

    def save(self, request):
        print("[contact_service] Received request:", request)

        payload = {
            "name": request.name,
            "email": request.email,
            "message": request.message,
        }
        print("[contact_service] Prepared payload:", payload)

        self.contact_database.save(payload)

        return {
            "message": "Message Submitted successfully.",
            "info": {
                "name": payload["name"],
                "email": payload["email"],
                "message": payload["message"],
            }
        }