"use client"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import SportsOutreachOne from "@/assets/images/sports/sports1.jpeg"
import SportsOutreachTwo from "@/assets/images/sports/sports2.jpeg"
import SportsOutreachThree from "@/assets/images/sports/sports3.jpeg"
import RecreationOutreach from "@/assets/images/recreational-activities/recreation1.jpeg"

export default function SportsAndRecreation() {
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
                Wellbeing &amp; Teamwork
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] text-secondary sm:text-5xl lg:text-6xl">
                Active communities
                <span className="block text-primary-dark">grow stronger together.</span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                GOLGI uses sporting and recreational activities to promote healthy engagement,
                strengthen teamwork and create safe opportunities for youth development.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary"
                >
                  Support a sports activity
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
                  src={SportsOutreachOne}
                  alt="Young people taking part in a GOLGI sports activity"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="rounded-(--radius-feature) object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-4 max-w-70 rounded-(--radius-control) bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(36,36,36,0.12)] backdrop-blur-sm sm:bottom-6 sm:left-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  Health, friendship and teamwork
                </p>
                <p className="mt-1 text-sm leading-5 text-muted">
                  Positive activity creates room for young people to connect.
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
                Recreation can teach skills that extend beyond the field.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-muted">
                Sport gives young people a constructive outlet for energy and a shared purpose.
                GOLGI creates welcoming activities that encourage participation, discipline and
                healthy movement.
              </p>
              <p className="text-base leading-7 text-muted">
                We use recreation to strengthen relationships and build confidence, while helping
                participants practise leadership, patience and cooperation in a safe community setting.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Community sport",
                text: "Group activities encourage physical wellbeing, friendly competition and meaningful interaction across generations.",
              },
              {
                number: "02",
                title: "Teamwork and leadership",
                text: "Shared challenges help young people practise communication, responsibility, resilience and respect for others.",
              },
              {
                number: "03",
                title: "Positive recreation",
                text: "Safe, structured programmes give young people alternatives for spending time, reducing isolation and building belonging.",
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
                  src={SportsOutreachTwo}
                  alt="GOLGI participants walking together during a community sports programme"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Active participation
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Movement becomes a place to belong.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted">
                A strong community programme does more than fill time. It helps young people feel
                included, recognise their abilities and build trust through repeated, positive
                interaction.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                GOLGI brings people together through accessible activities that support physical
                wellbeing, friendship and confidence at every stage of participation.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Healthy</p>
                  <p className="mt-1 text-sm text-muted">Young people encouraged towards active wellbeing</p>
                </div>
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Connected</p>
                  <p className="mt-1 text-sm text-muted">Friendships strengthened through shared activity</p>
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
                Recreation in action
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Shared activity builds confidence and connection.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Participation gives young people room to lead, learn, laugh and support one another.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={SportsOutreachThree}
                  alt="Young people warming up during a GOLGI sporting programme"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={RecreationOutreach}
                  alt="Community members gathered for a GOLGI recreational outreach"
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
                Help keep young people active
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Sport and recreation open doors to stronger connections.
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