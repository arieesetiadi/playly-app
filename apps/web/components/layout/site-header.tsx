"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Compass, Menu, Sparkles, X } from "lucide-react"
import { cn } from "cn"
import { AppLogo } from "@/components/brand/logo"

const NAV_LINK_CLASS =
  "type-label-lg inline-flex h-9 items-center gap-2 rounded-full px-3 transition-colors duration-100 ease-out"

function NavItems({ itemClassName }: { itemClassName?: string }) {
  return (
    <>
      <Link
        href="/discover"
        aria-current="page"
        className={cn(
          NAV_LINK_CLASS,
          "bg-primary-container text-on-primary-container",
          itemClassName
        )}
      >
        <Compass aria-hidden className="size-4" />
        Discover
      </Link>
      {/* AI Concierge and the account menu are not built yet. */}
      <span
        aria-disabled="true"
        className={cn(NAV_LINK_CLASS, "text-on-surface-variant", itemClassName)}
      >
        <Sparkles aria-hidden className="size-4" />
        AI Concierge
      </span>
    </>
  )
}

function SiteHeader() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface-container-lowest">
      <div className="page-shell flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <AppLogo />
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            <NavItems />
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest p-1 pr-3 sm:pr-3">
            <span
              aria-hidden
              className="type-label-md flex size-7 items-center justify-center rounded-full bg-surface-container text-on-surface"
            >
              MC
            </span>
            <span className="type-label-lg hidden text-on-surface sm:inline">
              Maya Chen
            </span>
            <ChevronDown
              aria-hidden
              className="hidden size-4 text-on-surface-variant sm:inline"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen((current) => !current)}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-nav"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            className="inline-flex size-9 items-center justify-center rounded text-on-surface-variant transition-colors duration-100 ease-out hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:hidden"
          >
            {mobileNavOpen ? (
              <X aria-hidden className="size-5" />
            ) : (
              <Menu aria-hidden className="size-5" />
            )}
          </button>
        </div>
      </div>

      {mobileNavOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="border-t border-outline-variant md:hidden"
        >
          <div className="page-shell flex flex-col gap-1 py-3">
            <NavItems itemClassName="w-full" />
          </div>
        </nav>
      ) : null}
    </header>
  )
}

export { SiteHeader }
