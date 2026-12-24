from groq import Groq

from config import GROQ_API_KEY, GROQ_MODEL, SYSTEM_PROMPT


class AIAssistant:
    def __init__(self):
        if not GROQ_API_KEY:
            raise ValueError("Set the required LLM_API_KEY environment variable.")

        self.client = Groq(api_key=GROQ_API_KEY)
        self.model = GROQ_MODEL
        self.history = []
        self.max_history = 20

    def chat(self, user_message):
        if not user_message:
            return "Enter a message."

        if len(self.history) >= self.max_history:
            self.summarize()

        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        messages.extend(self.history)
        messages.append({"role": "user", "content": user_message})

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.2,
            )
            ai_response = response.choices[0].message.content
            self.history.extend(
                [
                    {"role": "user", "content": user_message},
                    {"role": "assistant", "content": ai_response},
                ]
            )
            return ai_response
        except Exception as error:
            return f"Something went wrong: {error}"

    def summarize(self):
        conversation_text = "\n".join(
            f"{item['role'].upper()}: {item['content']}" for item in self.history
        )
        summary_prompt = [
            {
                "role": "system",
                "content": (
                    "Summarize the conversation, preserving important user facts "
                    "and preferences. Remove repetition, keep it concise, and do "
                    "not invent information."
                ),
            },
            {"role": "user", "content": conversation_text},
        ]

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=summary_prompt,
                temperature=0.2,
            )
            summary = response.choices[0].message.content
            if summary:
                self.history = [
                    {
                        "role": "assistant",
                        "content": f"Previous conversation summary:\n{summary}",
                    }
                ]
        except Exception as error:
            print(f"Summarization error: {error}")
