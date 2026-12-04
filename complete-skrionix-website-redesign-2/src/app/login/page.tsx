import { redirect } from "next/navigation";
import { LOGIN_URL } from "@/lib/constants";

export default function LoginRedirectPage() {
  redirect(LOGIN_URL);
}
