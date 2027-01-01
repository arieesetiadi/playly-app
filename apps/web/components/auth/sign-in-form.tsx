"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { OrDivider } from "@/components/auth/auth-shell"
import { OAuthButtons, type OAuthProvider } from "@/components/auth/oauth-buttons"
import { PasswordInput } from "@/components/auth/password-input"
import { submitDummyForm } from "@/lib/dummy-submit"

function SignInForm() {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [pendingProvider, setPendingProvider] = useState<OAuthProvider | null>(
    null
  )

  async function submit(provider?: OAuthProvider) {
    if (pending) return
    setPending(true)
    if (provider) setPendingProvider(provider)
    await submitDummyForm()
    router.push("/discover")
  }

  return (
    <div className="flex flex-col gap-6">
      <OAuthButtons
        pending={pending}
        pendingProvider={pendingProvider}
        onSelect={(provider) => {
          void submit(provider)
        }}
      />
      <OrDivider>or continue with email</OrDivider>
      <form
        className="flex flex-col gap-4"
        aria-busy={pending}
        onSubmit={(event) => {
          event.preventDefault()
          void submit()
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sign-in-email">Email address</Label>
          <Input
            id="sign-in-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="maya@example.com"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="sign-in-password">Password</Label>
            <Link
              href="/reset-password"
              className="type-label-md rounded text-primary transition-colors duration-100 ease-out hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="sign-in-password"
            name="password"
            required
            autoComplete="current-password"
            placeholder="Enter your password"
          />
        </div>
        <Button type="submit" className="mt-1 w-full" disabled={pending}>
          {pending && pendingProvider === null ? <Spinner /> : null}
          Sign in
        </Button>
      </form>
      <p className="type-body-sm border-t border-outline-variant pt-4 text-center text-on-surface-variant">
        New to Playly?{" "}
        <Link
          href="/sign-up"
          className="type-label-md rounded text-primary transition-colors duration-100 ease-out hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          Create an account
        </Link>
      </p>
    </div>
  )
}

export { SignInForm }
