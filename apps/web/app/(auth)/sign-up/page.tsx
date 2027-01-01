import type { Metadata } from "next"
import { SignUpScreen } from "@/features/auth"

export const metadata: Metadata = {
  title: "Create your account — Playly",
  description:
    "Join local tennis, padel, and recreational sports events in minutes.",
}

export default function SignUpPage() {
  return <SignUpScreen />
}
