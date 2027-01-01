import Link from "next/link"

function AppLogo({ href = "/discover" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded bg-primary text-on-primary"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M5.5 7.5c2.8 1.4 4.5 4.2 4.5 7.5" />
          <path d="M18.5 16.5c-2.8-1.4-4.5-4.2-4.5-7.5" />
        </svg>
      </span>
      <span className="type-headline-md text-on-surface">Playly</span>
    </Link>
  )
}

export { AppLogo }
