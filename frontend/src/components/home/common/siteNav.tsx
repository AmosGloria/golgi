import React from 'react'
import Link from 'next/link'
import Logo from './logo'

const programmes = [
  { title: 'Youth Empowerment', slug: 'youth-empowerment', label: 'Skills & Training' },
  { title: 'Education', slug: 'education', label: 'Learning Support' },
  { title: 'Girl Child Development', slug: 'girl-child-development', label: 'Health & Dignity' },
  { title: 'Social Advocacy', slug: 'social-advocacy', label: 'Community Awareness' },
  { title: 'Humanitarian Services', slug: 'humanitarian-services', label: 'Care & Inclusion' },
  { title: 'Sports & Recreation', slug: 'sports-and-recreation', label: 'Wellbeing & Teamwork' },
]


function SiteNav() {
  return (
    <nav className='max-w-480 shadow py-3 bg-white'>
      <div className='w-[90%] mx-auto flex justify-between items-center'>
            <Link href="/">
          <Logo/>
        </Link>
        <div className="hidden items-center gap-6 text-sm font-semibold text-foreground sm:flex lg:gap-8">
          <Link href="/about" className="transition hover:text-primary-dark">About</Link>
          <div className="group relative">
            <Link
              href="/#programmes"
              className="flex items-center gap-1.5 py-5 transition hover:text-primary-dark"
              aria-haspopup="true"
            >
              Programs
              <span
                aria-hidden="true"
                className="text-[10px] transition-transform duration-200 group-hover:rotate-180"
              >
                ▼
              </span>
            </Link>

            <div className="invisible absolute right-1/2 top-full z-30 w-[560px] translate-x-1/2 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="grid grid-cols-2 gap-1 rounded-[var(--radius-feature)] border border-border/70 bg-white p-3 shadow-[0_24px_70px_rgba(36,36,36,0.18)]">
                {programmes.map((programme) => (
                  <Link
                    key={programme.slug}
                    href={`/programs/${programme.slug}`}
                    className="rounded-[var(--radius-control)] px-4 py-3 transition hover:bg-primary-light"
                  >
                    <span className="block text-sm font-bold text-secondary">{programme.title}</span>
                    <span className="mt-1 block text-xs font-medium leading-5 text-muted">
                      {programme.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/blog" className="transition hover:text-primary-dark">Blog</Link>
          <Link href="/contact" className="transition hover:text-primary-dark">Contact</Link>
          <Link
            href="/donate"
            className="rounded-(--radius-control) bg-primary-dark px-4 py-2 text-white transition hover:bg-secondary"
          >
            Donate
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default SiteNav