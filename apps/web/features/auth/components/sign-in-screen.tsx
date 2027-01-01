import { AuthCard, AuthShell } from "./auth-shell"
import { SignInForm } from "./sign-in-form"

function SignInScreen() {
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

export { SignInScreen }
