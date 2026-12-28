"use client"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import AdvocacyOutreachOne from "@/assets/images/no-to-violence/no-violence1.jpeg"
import AdvocacyOutreachTwo from "@/assets/images/no-to-violence/no-violence2.jpeg"
import AdvocacyOutreachThree from "@/assets/images/no-to-violence/no-violence3.jpeg"
import AdvocacyOutreachFour from "@/assets/images/no-to-violence/no-violence4.jpeg"

export default function SocialAdvocacy() {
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
                Community Awareness
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] text-secondary sm:text-5xl lg:text-6xl">
                Informed voices
                <span className="block text-primary-dark">build safer communities.</span>
              </h1>
              <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                GOLGI creates informed conversations around social vices and inspires young people
                and communities to make safer, healthier choices.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary"
                >
                  Support an awareness campaign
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
                  src={AdvocacyOutreachOne}
                  alt="GOLGI advocate speaking at a Say No to Drugs community campaign"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="rounded-(--radius-feature) object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-4 max-w-70 rounded-(--radius-control) bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(36,36,36,0.12)] backdrop-blur-sm sm:bottom-6 sm:left-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  Say no to harmful choices
                </p>
                <p className="mt-1 text-sm leading-5 text-muted">
                  Prevention begins with honest, accessible conversations.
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
                Prevention works when people feel informed and heard.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <p className="text-base leading-7 text-muted">
                Social pressure, misinformation and limited awareness can leave young people
                vulnerable to harmful behaviours. GOLGI creates opportunities to discuss these
                realities openly and without judgment.
              </p>
              <p className="text-base leading-7 text-muted">
                Our campaigns combine clear information, practical guidance and positive
                community role models so people can make responsible choices and support others.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Community education",
                text: "Clear conversations help young people understand the risks of harmful behaviour and the consequences of avoidable choices.",
              },
              {
                number: "02",
                title: "Positive influence",
                text: "We encourage peer support, responsible leadership and everyday examples that make healthy choices easier to follow.",
              },
              {
                number: "03",
                title: "Advocacy for change",
                text: "Our Say No to Drugs and Other Social Vices campaign promotes prevention, accountability and stronger community engagement.",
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
                  src={AdvocacyOutreachTwo}
                  alt="GOLGI community advocates sharing anti-social-vices campaign materials"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
                Raising awareness together
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Lasting change starts in the community.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted">
                People are most likely to act on what they understand and feel able to discuss.
                GOLGI brings prevention messages into public spaces, schools and community
                gatherings where awareness can become shared responsibility.
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                We encourage families, young people and local leaders to protect positive
                relationships, challenge harmful norms and create safer places to grow.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Aware</p>
                  <p className="mt-1 text-sm text-muted">Communities equipped with accurate information</p>
                </div>
                <div className="rounded-(--radius-control) border-l-4 border-primary-dark bg-white p-5">
                  <p className="text-2xl font-bold text-secondary">Engaged</p>
                  <p className="mt-1 text-sm text-muted">People united against harmful social vices</p>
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
                Voices for prevention
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.12] text-secondary sm:text-4xl">
                Awareness becomes action through shared commitment.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              Every conversation, public message and supportive choice helps strengthen a healthier
              community.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={AdvocacyOutreachThree}
                  alt="A GOLGI anti-social-vices peace walk campaign"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <figure className="overflow-hidden rounded-(--radius-feature) bg-primary-light">
              <div className="relative h-72 sm:h-96">
                <Image
                  src={AdvocacyOutreachFour}
                  alt="Community members gathered during a GOLGI advocacy outreach"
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
                Help spread a message of prevention
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                One informed community is a stronger community.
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