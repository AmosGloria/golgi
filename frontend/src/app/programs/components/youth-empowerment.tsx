"use client"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import SkillsOutreachOne from "@/assets/images/skills-acquisition/skills1.jpeg"

export default function YouthEmpowerment() {
  const router = useRouter()
  return (
    <main>
      <section className="overflow-hidden bg-primary-light py-4 lg:px-6">
        <div className="mx-auto w-[90%] max-w-480">
          <button
            onClick={() => router.back()}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-primary-dark transition hover:text-secondary"
          >
            <span aria-hidden="true">←</span>
            Go Back
          </button>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="max-w-xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Skills &amp; Training
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] text-secondary sm:text-5xl lg:text-6xl">
                Skills build confidence.
                <span className="block text-primary-dark">Opportunity builds futures.</span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                GOLGI provides practical learning opportunities that help young people develop
                marketable skills, strengthen confidence and prepare for economic independence.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary"
                >
                  Empower a young person
                </Link>
                <Link
                  href="/our-impact"
                  className="rounded-(--radius-control) border border-primary-dark px-6 py-3.5 text-sm font-semibold text-primary-dark transition hover:bg-white"
                >
                  See our impact
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-72 sm:h-107.5 lg:h-130">
                <Image
                  src={SkillsOutreachOne}
                  alt="Young woman receiving a certificate through a GOLGI skills programme"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="rounded-(--radius-feature) object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-4 max-w-70 rounded-(--radius-control) bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(36,36,36,0.12)] backdrop-blur-sm sm:bottom-6 sm:left-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  Practical skills, lasting confidence
                </p>
                <p className="mt-1 text-sm leading-5 text-muted">
                  Learning that prepares young people for what comes next.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-[90%] max-w-480">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Our approach
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Potential grows when young people are given useful tools.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-muted">
                Youth empowerment should be practical, accessible and connected to real opportunities.
                We listen to local needs and introduce learning that young people can apply in everyday
                life, work and enterprise.
              </p>
              <p className="text-base leading-7 text-muted">
                Our programmes combine skill development with guidance and encouragement, helping
                participants recognise their value and take their next step with greater confidence.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Vocational training",
                text: "Hands-on learning helps young people build practical abilities and become better prepared for employment or self-employment.",
              },
              {
                number: "02",
                title: "Skills acquisition",
                text: "Focused programmes introduce useful, marketable skills that participants can continue developing beyond the training session.",
              },
              {
                number: "03",
                title: "Entrepreneurship",
                text: "Participants learn to see possibilities, organise their ideas and take informed steps towards sustainable livelihoods.",
              },
            ].map((item) => (
              <article
                key={item.number}
                className="rounded-(--radius-feature) border border-border/70 bg-primary-light/40 p-6 sm:p-8"
              >
                <p className="text-sm font-bold text-primary-dark">{item.number}</p>
                <h3 className="mt-8 text-xl font-bold text-secondary">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-8 lg:py-12">
        <div className="mx-auto w-[90%] max-w-480">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                From learning to livelihood
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Training creates a stronger path forward.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted">
                Young people face the world with different levels of access and support. GOLGI
                responds by making skill development personal, relevant and achievable, with an
                emphasis on confidence as well as competence.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                We want every participant to leave better equipped to explore work, create an
                income opportunity or continue learning in a direction that matches their ability.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Prepared</p>
                  <p className="mt-1 text-sm text-muted">Young people equipped with practical knowledge</p>
                </div>
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Independent</p>
                  <p className="mt-1 text-sm text-muted">Skills that support personal and economic growth</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-[90%] max-w-480">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Potential in practice
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Empowerment becomes visible through action.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              A supported young person can shape a stronger future for themselves, their family
              and their community.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-480">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Help a young person move forward
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Skills, confidence and opportunity can change a life.
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/get-involved"
                className="rounded-(--radius-control) bg-white px-6 py-3.5 text-sm font-bold text-secondary transition hover:bg-primary-light"
              >
                Get involved
              </Link>
              <Link
                href="/our-impact"
                className="rounded-(--radius-control) border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                Explore our work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}