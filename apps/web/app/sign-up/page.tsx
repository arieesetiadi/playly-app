import type { Metadata } from "next"
import { AuthCard, AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/sign-up-form"

export const metadata: Metadata = {
  title: "Create your account — Playly",
  description:
    "Join local tennis, padel, and recreational sports events in minutes.",
}

export default function SignUpPage() {
  return (
    <AuthShell backHref="/discover" backLabel="Browse events">
      <AuthCard>
        <header className="flex flex-col gap-1.5">
          <h1 className="type-headline-lg text-on-surface">
            Create your account
          </h1>
          <p className="type-body-md text-on-surface-variant">
            Join local tennis, padel, and recreational sports events in minutes.
          </p>
        </header>
        <SignUpForm />
      </AuthCard>
    </AuthShell>
  )
}
