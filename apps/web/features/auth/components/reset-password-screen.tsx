import { AuthCard, AuthShell } from "./auth-shell"
import { ResetPasswordForm } from "./reset-password-form"

function ResetPasswordScreen() {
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

export { ResetPasswordScreen }
