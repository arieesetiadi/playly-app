"use client"

import { useState } from "react"
import Link from "next/link"
import { MailCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { submitDummyForm } from "../lib/dummy-submit"

function ResetPasswordForm() {
  const [pending, setPending] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)

  async function submit(email: string) {
    if (pending) return
    setPending(true)
    await submitDummyForm()
    setSubmittedEmail(email)
    setPending(false)
  }

  return (
    <div className="flex flex-col gap-6">
      {submittedEmail ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded border border-primary bg-primary-container p-4"
        >
          <MailCheck
            className="mt-0.5 size-5 shrink-0 text-on-primary-container"
            aria-hidden
          />
          <div className="flex flex-col gap-1">
            <p className="type-label-lg text-on-primary-container">
              Check your inbox
            </p>
            <p className="type-body-sm text-on-primary-container">
              If an account exists for{" "}
              <span className="font-medium">{submittedEmail}</span>, a reset
              link has been sent.
            </p>
          </div>
        </div>
      ) : null}
      <form
        className="flex flex-col gap-4"
        aria-busy={pending}
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const email = String(data.get("email") ?? "").trim()
          void submit(email)
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="reset-email">Email address</Label>
          <Input
            id="reset-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="maya@example.com"
          />
        </div>
        <Button type="submit" className="mt-1 w-full" disabled={pending}>
          {pending ? <Spinner /> : null}
          Send reset link
        </Button>
      </form>
      <p className="type-body-sm border-t border-outline-variant pt-4 text-center text-on-surface-variant">
        Remembered your password?{" "}
        <Link
          href="/sign-in"
          className="type-label-md rounded text-primary transition-colors duration-100 ease-out hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          Back to sign in
        </Link>
      </p>
    </div>
  )
}

export { ResetPasswordForm }
