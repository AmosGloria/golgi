"use client"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import GirlsOutreachOne from "@/assets/images/girls-outreach/girls1.jpeg"
import GirlsOutreachTwo from "@/assets/images/girls-outreach/girls2.jpeg"
import GirlsOutreachThree from "@/assets/images/girls-outreach/girls3.jpeg"
import GirlsOutreachFour from "@/assets/images/girls-outreach/girls4.jpeg"

export default function GirlChildDevelopment() {
  const router = useRouter()
  return (
    <main>
      <section className="overflow-hidden bg-primary-light py-4 lg:px-6">
        <div className="mx-auto w-[90%] max-w-480">
          <button
            onClick={()=>{router.back()}}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-primary-dark transition hover:text-secondary"
          >
            <span aria-hidden="true">←</span>
            Go Back
          </button>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="max-w-xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Health &amp; Dignity
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] text-secondary sm:text-5xl lg:text-6xl">
                A girl&apos;s wellbeing
                <span className="block text-primary-dark">belongs in every future.</span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                GOLGI supports girls through respectful menstrual hygiene education, practical
                resources and open conversations that strengthen confidence at home and in school.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary"
                >
                  Support a girl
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
                    src={GirlsOutreachOne}
                    alt="Schoolgirls taking part in a GOLGI community programme"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover [clip-path:inset(3%_0_6%_0)]"
                    priority
                  />
                </div>
            
              <div className="absolute bottom-4 left-4 max-w-70 rounded-(--radius-control) bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(36,36,36,0.12)] backdrop-blur-sm sm:bottom-6 sm:left-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  Confidence and care
                </p>
                <p className="mt-1 text-sm leading-5 text-muted">
                  Support that helps girls stay seen and included.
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
                Support should protect dignity, not create shame.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-muted">
                Menstrual health is a normal part of growing up, yet misinformation and limited access
                to supplies can make school attendance and daily life difficult for girls.
              </p>
              <p className="text-base leading-7 text-muted">
                GOLGI brings clear information and practical support into the community, in a setting
                that respects privacy and allows girls to ask questions with confidence.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Pad Up a Girl Child",
                text: "We provide sanitary products and guidance to reduce avoidable barriers that can interrupt a girl's participation in school.",
              },
              {
                number: "02",
                title: "Menstrual health education",
                text: "Age-appropriate conversations replace myths with accurate information, helping girls make informed choices about their bodies.",
              },
              {
                number: "03",
                title: "Confidence and belonging",
                text: "Our outreach encourages girls to speak up, seek support and know that they deserve to learn, grow and be heard.",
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
                  src={GirlsOutreachTwo}
                  alt="GOLGI volunteer speaking to girls during a community session"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Building healthy support
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Listening is part of the programme.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted">
                Girls face different circumstances depending on their family, community and school.
                Our response begins by understanding those circumstances and treating every participant
                with patience and respect.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                We combine information, access to essential supplies and encouragement so that a girl
                can remain engaged in her studies and feel supported as she grows.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Informed</p>
                  <p className="mt-1 text-sm text-muted">Girls with clear, respectful health information</p>
                </div>
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Included</p>
                  <p className="mt-1 text-sm text-muted">Young people supported to remain in school</p>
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
                Seen, heard and encouraged
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Community care helps young girls thrive.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              A supportive community sends a clear message: a girl&apos;s health, education and
              ambition matter.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={GirlsOutreachThree}
                  alt="GOLGI team sharing resources with girls in the community"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={GirlsOutreachFour}
                  alt="Girls and GOLGI volunteers gathered during an outreach programme"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-480">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Help keep a girl supported
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Dignity, knowledge and access can change her next step.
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