"use client"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import AboutOutreachOne from "@/assets/images/skills-acquisition/skills1.jpeg"
import AboutOutreachTwo from "@/assets/images/girls-outreach/girls1.jpeg"
import AboutOutreachThree from "@/assets/images/outreach-to-elderly/elderly1.jpeg"

const coreValues = [
  {
    number: "01",
    title: "Empowerment",
    text: "Equipping individuals with knowledge, skills and opportunities.",
  },
  {
    number: "02",
    title: "Education",
    text: "Promoting learning and intellectual development.",
  },
  {
    number: "03",
    title: "Self-reliance",
    text: "Encouraging independence and sustainable livelihoods.",
  },
  {
    number: "04",
    title: "Inclusivity",
    text: "Providing opportunities without discrimination.",
  },
  {
    number: "05",
    title: "Compassion",
    text: "Supporting vulnerable individuals and communities.",
  },
  {
    number: "06",
    title: "Integrity",
    text: "Maintaining transparency and ethical conduct.",
  },
]

export default function AboutPage() {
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
                Who We Are
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] text-secondary sm:text-5xl lg:text-6xl">
                Building stronger futures,
                <span className="block text-primary-dark">one community at a time.</span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Glory of All Land Grassroot Initiative (GOLGI) is a youth-focused organisation
                committed to empowering young people to become independent, productive, educated
                and self-reliant members of society.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary"
                >
                  Get involved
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
                  src={AboutOutreachOne}
                  alt="Young woman receiving a certificate through a GOLGI skills programme"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="rounded-(--radius-feature) object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-4 max-w-70 rounded-(--radius-control) bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(36,36,36,0.12)] backdrop-blur-sm sm:bottom-6 sm:left-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  Youth-led and community-focused
                </p>
                <p className="mt-1 text-sm leading-5 text-muted">
                  Practical opportunities for lasting change.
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
                Why we exist
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                We connect purpose with practical community action.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-muted">
                GOLGI works where education, skills, wellbeing and opportunity intersect. We respond
                to real needs through programmes that help young people and underserved communities
                take informed, confident steps forward.
              </p>
              <p className="text-base leading-7 text-muted">
                Our work is grounded in direct engagement. We listen to local priorities, create
                meaningful participation and focus on results that support sustainable development.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Purpose",
                text: "We exist to open developmental opportunities for young people and the communities around them.",
              },
              {
                number: "02",
                title: "Participation",
                text: "We involve people directly through education, skills, advocacy, service and community programmes.",
              },
              {
                number: "03",
                title: "Progress",
                text: "We measure success by stronger confidence, practical capacity and lasting social impact.",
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

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-[90%] max-w-480">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-(--radius-feature) bg-white shadow-[0_16px_50px_rgba(36,36,36,0.10)]">
              <div className="relative h-80 sm:h-117.5">
                <Image
                  src={AboutOutreachTwo}
                  alt="GOLGI girls development programme participants"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover [clip-path:inset(3%_0_6%_0)]"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Our mission
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Empower people through practical support and opportunity.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted">
                To empower young people through education, skill acquisition, mentorship,
                humanitarian support, social awareness and community engagement.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                We create opportunities for personal development and economic independence while
                encouraging young people to contribute positively to the society around them.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Mission</p>
                  <p className="mt-1 text-sm text-muted">Empowerment through action</p>
                </div>
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Vision</p>
                  <p className="mt-1 text-sm text-muted">A productive and responsible generation</p>
                </div>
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
                What guides us
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Our core values shape every decision.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              GOLGI is committed to credible, inclusive and lasting action in every community
              where we work.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((item) => (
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

          <div className="mt-10 overflow-hidden rounded-(--radius-feature) bg-primary-light">
            <div className="relative h-72 sm:h-96">
              <Image
                src={AboutOutreachThree}
                alt="GOLGI community members gathered during humanitarian outreach"
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-480">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Become part of the work
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Help us build a generation equipped to make a difference.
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
