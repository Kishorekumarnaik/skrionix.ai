from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build


SCOPES = [
    "https://www.googleapis.com/auth/gmail.readonly"
]
BASE_DIR = Path(__file__).resolve().parent.parent


class EmailManager:

    def __init__(self):

        self.service = None
        self.authenticate()

    def authenticate(self):

        creds = None

        # Load previously saved credentials
        token_path = BASE_DIR / "token.json"
        credentials_path = BASE_DIR / "credentials.json"

        if token_path.exists():
            creds = Credentials.from_authorized_user_file(
                str(token_path), SCOPES
            )

        # Refresh or obtain new credentials
        if not creds or not creds.valid:
            if creds and creds.expired and creds.refresh_token:
                creds.refresh(Request())

            else:
                if not credentials_path.is_file():
                    raise FileNotFoundError(
                        "Google OAuth file not found: credentials.json"
                    )
                flow = InstalledAppFlow.from_client_secrets_file(
                    str(credentials_path),
                    SCOPES
                )

                creds = flow.run_local_server(port=0)

            # Save credentials
            with token_path.open("w", encoding="utf-8") as token:
                token.write(creds.to_json())

        self.service = build(
            "gmail",
            "v1",
            credentials=creds
        )
        print("Gmail connected successfully!")

    def get_latest_emails(self, max_results=5):

        results = self.service.users().messages().list(
            userId="me",
            maxResults=max_results
        ).execute()

        messages = results.get("messages", [])

        emails = []

        for message in messages:

            email_data = self.service.users().messages().get(
                userId="me",
                id=message["id"],
                format="full"
            ).execute()

            headers = email_data.get("payload", {}).get(
                "headers", []
            )

            email = {
                "id": message["id"],
                "sender": "",
                "subject": "",
                "date": "",
                "snippet": email_data.get("snippet", "")
            }

            for header in headers:

                name = header["name"].lower()

                if name == "from":
                    email["sender"] = header["value"]

                elif name == "subject":
                    email["subject"] = header["value"]

                elif name == "date":
                    email["date"] = header["value"]

            emails.append(email)

        return emails
