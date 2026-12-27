import Link from "next/link"
import Image from "next/image"
import BookOutreachOne from "@/assets/images/books-outreach/book1.jpeg"
import BookOutreachTwo from "@/assets/images/books-outreach/book2.jpeg"
import VisioneerOne from "@/assets/images/visioneer/visioneer1.jpeg"
import VisioneerTwo from "@/assets/images/visioneer/visioneer2.jpeg"

export default function Education() {
  return (
    <main>
      <section className="bg-primary-light py-4 lg:px-6">
        <div className="mx-auto w-[90%] max-w-480">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition hover:text-secondary"
          >
            <span aria-hidden="true">←</span>
            Back to home
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="max-w-xl">
              <p className="leading-10 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Learning Support
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] text-secondary sm:text-5xl lg:text-6xl">
                Education opens
                <span className="block text-primary-dark">room for possibility.</span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                GOLGI works directly with children and young people to make learning more accessible.
                Through books, writing materials and personal encouragement, we help students stay
                prepared, confident and engaged in their studies.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary"
                >
                  Support a learner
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
              <div className="overflow-hidden rounded-(--radius-feature) bg-white shadow-[0_20px_60px_rgba(36,36,36,0.16)]">
                <div className="relative h-72 lg:h-130">
                  <Image
                    src={BookOutreachOne}
                    alt="A GOLGI volunteer presenting books to a group of children"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 max-w-70 rounded-(--radius-control) bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(36,36,36,0.12)] backdrop-blur-sm sm:bottom-6 sm:left-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  Books reach the community
                </p>
                <p className="mt-1 text-sm leading-5 text-muted">
                  Practical support, shared face to face.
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
                Removing small barriers can change a child&apos;s school experience.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-muted">
                A child should not have to choose between lack of learning materials and taking part
                in class. We listen to local needs, identify learners who require support and distribute
                useful resources in communities where access is limited.
              </p>
              <p className="text-base leading-7 text-muted">
                Our work also goes beyond the supply of items. Volunteers create moments of conversation,
                encouragement and reassurance that help students believe their effort and their future matter.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Book distribution",
                text: "We provide educational books and reading resources that help learners study, practise and deepen their understanding.",
              },
              {
                number: "02",
                title: "Writing materials",
                text: "Exercise books, pens and other essential supplies give children the tools to participate confidently in lessons and assignments.",
              },
              {
                number: "03",
                title: "Student enlightenment",
                text: "Our outreach motivates young people to value discipline, stay curious and take responsibility for their academic progress.",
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
                  src={BookOutreachTwo}
                  alt="GOLGI team members engaging with schoolchildren during an education outreach"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Community by community
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Support that begins with listening.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted">
                Education outreach works best when it responds to a real need. GOLGI engages with
                communities and families to understand the challenges students face, then brings
                resources where they can make an immediate difference.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                We do not view a distributed book or a writing kit as the end of our work. It is a
                starting point: a way to encourage attendance, restore readiness and keep a young person
                connected to learning.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Prepared</p>
                  <p className="mt-1 text-sm text-muted">Students with the materials they need</p>
                </div>
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Supported</p>
                  <p className="mt-1 text-sm text-muted">Learners encouraged to keep going</p>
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
                Beyond the classroom
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Encouragement that stays with young people.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Learning is shaped by confidence as much as curriculum. Our sessions help students
              recognise their own capacity and take their next step seriously.
            </p>
          </div>

        </div>
      </section>

      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-480">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Help keep a learner equipped
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Every book, pen and moment of encouragement matters.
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
                href="/get-involved"
                className="rounded-(--radius-control) border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                Contact GOLGI
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}