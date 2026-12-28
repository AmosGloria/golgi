import Link from "next/link"
import Logo from "./logo"

const socialLinks = [
  {
    label: "Facebook",
    href: "https://web.facebook.com/Gen.Ajoko",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14.2 8.2V6.8c0-.7.5-.9.9-.9h2.3V2.3L14.2 2c-3.4 0-4.2 2.5-4.2 4.2v2H7.8v4H10V22h4.2v-9.8h3.1l.4-4h-3.5Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.2l7.2-8.3L2.8 2h6.4l4.4 5.8L18.9 2Zm-1.1 17.8h1.7L8 4.1H6.2l11.6 15.7Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M5.3 7.8H2V22h3.3V7.8ZM3.7 2A2 2 0 1 0 3.7 6a2 2 0 0 0 0-4ZM22 13.8c0-4.3-2.3-6.3-5.3-6.3a4.6 4.6 0 0 0-4.2 2.3V7.8H9.2V22h3.3v-7c0-1.8.3-3.6 2.6-3.6 2.2 0 2.3 2.1 2.3 3.7V22h3.3l1.3-8.2Z" />
      </svg>
    ),
  },
]

const programmes = [
  { title: "Youth Empowerment", href: "/programs/youth-empowerment" },
  { title: "Education", href: "/programs/education" },
  { title: "Girl Child Development", href: "/programs/girl-child-development" },
  { title: "Social Advocacy", href: "/programs/social-advocacy" },
  { title: "Humanitarian Services", href: "/programs/humanitarian-services" },
  { title: "Sports & Recreation", href: "/programs/sports-and-recreation" },
]

function SiteFooter() {
  return (
    <footer className="bg-secondary text-white">
      <div className="mx-auto w-[90%] max-w-480 py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr_0.75fr] lg:gap-16">
          <div>
            <Link href="/" aria-label="GOLGI home" className="inline-flex text-white">
              <Logo />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
              Glory of All Land Grassroot Initiative empowers young people and underserved
              communities through education, skills, advocacy and compassionate service.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target={social.href === "#" ? undefined : "_blank"}
                  rel={social.href === "#" ? undefined : "noopener noreferrer"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-secondary"
                >
                  <span className="h-5 w-5">{social.icon}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Explore
            </p>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col gap-3 text-sm">
              <Link href="/" className="text-white/80 transition hover:text-white">Home</Link>
              <Link href="/about" className="text-white/80 transition hover:text-white">About GOLGI</Link>
              <Link href="/our-impact" className="text-white/80 transition hover:text-white">Our Impact</Link>
              <Link href="/get-involved" className="text-white/80 transition hover:text-white">Get Involved</Link>
              <Link href="/blog" className="text-white/80 transition hover:text-white">News &amp; Updates</Link>
            </nav>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Our programmes
            </p>
            <nav aria-label="Footer programmes" className="mt-5 flex flex-col gap-3 text-sm">
              {programmes.map((programme) => (
                <Link
                  key={programme.href}
                  href={programme.href}
                  className="text-white/80 transition hover:text-white"
                >
                  {programme.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Glory of All Land Grassroot Initiative.</p>
          <div className="flex items-center gap-5">
            <Link href="#" className="transition hover:text-white">Privacy Policy</Link>
            <Link href="#" className="transition hover:text-white">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter