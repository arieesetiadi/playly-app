import * as React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AppLogo } from "@/components/brand/logo"

type AuthShellProps = {
  backHref: string
  backLabel: string
  children: React.ReactNode
}

function AuthShell({ backHref, backLabel, children }: AuthShellProps) {
  return (
    <div className="flex min-h-dvh flex-col justify-between gap-8 bg-background px-4 py-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <AppLogo />
        <Link
          href={backHref}
          className="type-label-md inline-flex items-center gap-1 rounded text-on-surface-variant transition-colors duration-100 ease-out hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {backLabel}
        </Link>
      </div>

      <main className="mx-auto w-full max-w-md">{children}</main>

      <footer className="mx-auto w-full max-w-md text-center">
        <p className="type-body-sm text-on-surface-variant">
          Playly · Sports event discovery &amp; booking
        </p>
      </footer>
    </div>
  )
}

function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6 rounded-lg border border-outline-variant bg-surface-container-lowest p-6 sm:p-8">
      {children}
    </section>
  )
}

function OrDivider({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="h-px flex-1 bg-outline-variant" />
      <span className="type-body-sm text-on-surface-variant">{children}</span>
      <span aria-hidden className="h-px flex-1 bg-outline-variant" />
    </div>
  )
}

export { AuthShell, AuthCard, OrDivider }
