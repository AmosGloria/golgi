"use client"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import HumanitarianOutreachOne from "@/assets/images/outreach-to-elderly/elderly1.jpeg"
import HumanitarianOutreachTwo from "@/assets/images/outreach-to-elderly/elderly2.jpeg"
import HumanitarianOutreachThree from "@/assets/images/outreach-to-elderly/elderly3.jpeg"

export default function HumanitarianServices() {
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
                Care &amp; Inclusion
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] text-secondary sm:text-5xl lg:text-6xl">
                Compassion reaches
                <span className="block text-primary-dark">people where they are.</span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                GOLGI delivers compassionate community outreach that responds to immediate needs
                while promoting dignity, inclusion and shared responsibility.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary"
                >
                  Support vulnerable people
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
                  src={HumanitarianOutreachOne}
                  alt="GOLGI volunteers engaging older community members during an outreach"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="rounded-(--radius-feature) object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-4 max-w-70 rounded-(--radius-control) bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(36,36,36,0.12)] backdrop-blur-sm sm:bottom-6 sm:left-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  Seen, valued and supported
                </p>
                <p className="mt-1 text-sm leading-5 text-muted">
                  Compassion that restores dignity and belonging.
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
                Humanitarian care begins with listening and respect.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-muted">
                Vulnerability takes many forms: age, disability, illness or the loss of family
                and community support. GOLGI responds without reducing people to their circumstances.
              </p>
              <p className="text-base leading-7 text-muted">
                Our outreach combines practical assistance with personal connection, ensuring that
                support is offered in a way that preserves dignity and strengthens belonging.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Community outreach",
                text: "We respond to immediate needs through practical, person-centred support that brings care directly to vulnerable people.",
              },
              {
                number: "02",
                title: "Disability inclusion",
                text: "Our work promotes visibility and participation, helping people with disabilities receive support that respects their abilities.",
              },
              {
                number: "03",
                title: "Care for older people",
                text: "We engage older members of the community with attention, practical help and opportunities for connection.",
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
                  src={HumanitarianOutreachTwo}
                  alt="GOLGI volunteer meeting with older community members"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Dignity in practical action
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Small acts of care can change someone&apos;s day.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted">
                Effective humanitarian support depends on presence as much as provision. GOLGI
                volunteers listen, share information and respond to needs without stigma or
                embarrassment.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                We aim to make every encounter respectful and useful: a chance for people to be
                included, assisted and reminded that their welfare matters to the wider community.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Valued</p>
                  <p className="mt-1 text-sm text-muted">People treated with respect and care</p>
                </div>
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Included</p>
                  <p className="mt-1 text-sm text-muted">Support that strengthens community belonging</p>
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
                Care with community
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Compassion grows stronger when it is shared.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Humanitarian service is a shared responsibility: practical help, patient attention and
              a community willing to include every person.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={HumanitarianOutreachThree}
                  alt="GOLGI volunteers presenting support during an elderly outreach"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={HumanitarianOutreachOne}
                  alt="Community members receiving care and attention through GOLGI"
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
                Help reach someone in need
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Care, dignity and inclusion can transform a community.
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