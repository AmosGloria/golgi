import React from 'react'
import Link from 'next/link'
import Logo from './logo'


function SiteNav() {
  return (
    <nav className='max-w-480 shadow py-3 bg-white'>
      <div className='w-[90%] mx-auto flex justify-between items-center'>
            <Link href="/">
          <Logo/>
        </Link>
        <div className="hidden items-center gap-6 text-sm font-semibold text-foreground sm:flex lg:gap-8">
          <Link href="/about" className="transition hover:text-primary-dark">About</Link>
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