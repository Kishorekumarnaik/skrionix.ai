from src.llm_manager import AIAssistant
from src.email_manager import EmailManager


def show_latest_emails():
    try:
        emails = EmailManager().get_latest_emails(5)
    except Exception as error:
        print(f"Gmail unavailable: {error}")
        return

    print("\n===== LATEST EMAILS =====")
    for index, mail in enumerate(emails, start=1):
        print(f"\nEmail {index}")
        print("From:", mail["sender"])
        print("Subject:", mail["subject"])
        print("Date:", mail["date"])
        print("Message:", mail["snippet"])


def main():
    print("=" * 50)
    try:
        ai = AIAssistant()
    except Exception as error:
        print(f"ERROR: {error}")
        return

    show_latest_emails()

    while True:
        user_message = input("You: ").strip()
        if user_message.lower() == "exit":
            print("\nThank you!")
            break
        if user_message:
            print(f"AI: {ai.chat(user_message)}")


if __name__ == "__main__":
    main()
