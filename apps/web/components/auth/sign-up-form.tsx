"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { OrDivider } from "@/components/auth/auth-shell"
import { OAuthButtons, type OAuthProvider } from "@/components/auth/oauth-buttons"
import { PasswordInput } from "@/components/auth/password-input"
import { submitDummyForm } from "@/lib/dummy-submit"

function SignUpForm() {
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
      <OrDivider>or sign up with email</OrDivider>
      <form
        className="flex flex-col gap-4"
        aria-busy={pending}
        onSubmit={(event) => {
          event.preventDefault()
          void submit()
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sign-up-name">Full name</Label>
          <Input
            id="sign-up-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Maya Chen"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sign-up-email">Email address</Label>
          <Input
            id="sign-up-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="maya@example.com"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sign-up-password">Password</Label>
          <PasswordInput
            id="sign-up-password"
            name="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Create a password"
            aria-describedby="sign-up-password-hint"
          />
          <p
            id="sign-up-password-hint"
            className="type-body-sm text-on-surface-variant"
          >
            At least 8 characters
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="sign-up-sport">Primary sport</Label>
          <Select id="sign-up-sport" name="sport" defaultValue="tennis">
            <option value="tennis">Tennis</option>
            <option value="padel">Padel</option>
            <option value="both">Both</option>
            <option value="undecided">Not sure yet</option>
          </Select>
        </div>
        <Button type="submit" className="mt-1 w-full" disabled={pending}>
          {pending && pendingProvider === null ? <Spinner /> : null}
          Create account
        </Button>
      </form>
      <p className="type-body-sm text-center text-on-surface-variant">
        By continuing, you agree to Playly&apos;s Terms of Service and Privacy
        Policy.
      </p>
      <p className="type-body-sm border-t border-outline-variant pt-4 text-center text-on-surface-variant">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="type-label-md rounded text-primary transition-colors duration-100 ease-out hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          Sign in
        </Link>
      </p>
    </div>
  )
}

export { SignUpForm }
