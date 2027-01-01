import type { Metadata } from "next"
import { AuthCard, AuthShell } from "@/components/auth/auth-shell"
import { SignInForm } from "@/components/auth/sign-in-form"

export const metadata: Metadata = {
  title: "Sign in — Playly",
  description:
    "Sign in to access your bookings, QR tickets, and player profile.",
}

export default function SignInPage() {
  return (
    <AuthShell backHref="/discover" backLabel="Browse events">
      <AuthCard>
        <header className="flex flex-col gap-1.5">
          <h1 className="type-headline-lg text-on-surface">Sign in to Playly</h1>
          <p className="type-body-md text-on-surface-variant">
            Access your bookings, QR tickets, and player profile.
          </p>
        </header>
        <SignInForm />
      </AuthCard>
    </AuthShell>
  )
}
