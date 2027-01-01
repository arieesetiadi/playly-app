import type { Metadata } from "next"
import { ResetPasswordScreen } from "@/features/auth"

export const metadata: Metadata = {
  title: "Reset your password — Playly",
  description: "Request a link to reset your Playly password.",
}

export default function ResetPasswordPage() {
  return <ResetPasswordScreen />
}
