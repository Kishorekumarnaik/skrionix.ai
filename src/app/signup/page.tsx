import { redirect } from "next/navigation";
import { SIGNUP_URL } from "@/lib/constants";

export default function SignupRedirectPage() {
  redirect(SIGNUP_URL);
}
