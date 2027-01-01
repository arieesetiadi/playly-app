import type { Metadata } from "next"
import { AuthCard, AuthShell } from "@/components/auth/auth-shell"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"

export const metadata: Metadata = {
  title: "Reset your password — Playly",
  description: "Request a link to reset your Playly password.",
}

export default function ResetPasswordPage() {
  return (
    <AuthShell backHref="/sign-in" backLabel="Back to sign in">
      <AuthCard>
        <header className="flex flex-col gap-1.5">
          <h1 className="type-headline-lg text-on-surface">
            Reset your password
          </h1>
          <p className="type-body-md text-on-surface-variant">
            Enter the email address associated with your Playly account and we
            will send you a link to reset your password.
          </p>
        </header>
        <ResetPasswordForm />
      </AuthCard>
    </AuthShell>
  )
}
