"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

const programmes = [
  { title: "Youth Empowerment", slug: "youth-empowerment" },
  { title: "Education", slug: "education" },
  { title: "Girl Child Development", slug: "girl-child-development" },
  { title: "Social Advocacy", slug: "social-advocacy" },
  { title: "Humanitarian Services", slug: "humanitarian-services" },
  { title: "Sports & Recreation", slug: "sports-and-recreation" },
]

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [programmesOpen, setProgrammesOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-(--radius-control) border border-border/70 text-secondary transition hover:border-primary-dark hover:text-primary-dark"
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-white">
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="mx-auto w-[90%] max-w-480 py-6">
            <div className="flex flex-col border-t border-border/60">
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="border-b border-border/60 py-4 text-sm font-bold text-secondary"
              >
                ABOUT
              </Link>

              <button
                type="button"
                aria-expanded={programmesOpen}
                onClick={() => setProgrammesOpen((current) => !current)}
                className="flex cursor-pointer items-center justify-between border-b border-border/60 py-4 text-sm font-bold text-secondary"
              >
                PROGRAMMES
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`h-4 w-4 transition-transform ${programmesOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {programmesOpen && (
                <div className="grid gap-1 border-b border-border/60 bg-primary-light/40 px-3 py-3">
                  {programmes.map((programme) => (
                    <Link
                      key={programme.slug}
                      href={`/programs/${programme.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="rounded-(--radius-control) px-3 py-3 text-sm font-semibold text-secondary transition hover:bg-white"
                    >
                      {programme.title}
                    </Link>
                  ))}
                </div>
              )}

              <Link
                href="/blog"
                onClick={() => setIsOpen(false)}
                className="border-b border-border/60 py-4 text-sm font-bold text-secondary"
              >
                BLOG
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="border-b border-border/60 py-4 text-sm font-bold text-secondary"
              >
                CONTACT
              </Link>
              <Link
                href="/donate"
                onClick={() => setIsOpen(false)}
                className="mt-6 flex items-center justify-center rounded-(--radius-control) bg-primary-dark px-5 py-3.5 text-sm font-bold text-white transition hover:bg-secondary"
              >
                DONATE
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  )
}
