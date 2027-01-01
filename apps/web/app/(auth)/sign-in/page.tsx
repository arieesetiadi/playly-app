import type { Metadata } from "next"
import { SignInScreen } from "@/features/auth"

export const metadata: Metadata = {
  title: "Sign in — Playly",
  description:
    "Sign in to access your bookings, QR tickets, and player profile.",
}

export default function SignInPage() {
  return <SignInScreen />
}
