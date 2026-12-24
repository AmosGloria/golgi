import Image from "next/image"
import Link from "next/link"
import SkillsOutreach from "@/assets/images/skills-acquisition/skills1.jpeg"

function About() {
  return (
    <section className="bg-white lg:py-16 py-20">
      <div className="mx-auto w-[90%] max-w-480">
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 xl:gap-16">
          <div className="relative min-h-96 sm:min-h-125 lg:min-h-140">
            <div className="absolute inset-y-0 right-0 w-[92%] rounded-(--radius-feature) bg-primary-light" />
            <div className="absolute inset-5 right-5 overflow-hidden rounded-[calc(var(--radius-feature)-0.25rem)] shadow-[0_24px_70px_rgba(36,36,36,0.16)] sm:inset-7 sm:right-7">
              <Image
                src={SkillsOutreach}
                alt="Young people receiving skills and educational support from GOLGI"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-t from-secondary/35 via-transparent to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 w-[58%] rounded-(--radius-control) border border-white/70 bg-white p-4 shadow-[0_16px_40px_rgba(36,36,36,0.14)] sm:w-64 sm:p-5">
              <p className="text-3xl font-bold leading-none text-primary-dark sm:text-4xl">Youth</p>
              <p className="mt-2 text-sm font-semibold leading-5 text-secondary">
                Empowered for meaningful impact
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:py-4">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
              Who We Are
            </p>
            <h2 className="max-w-2xl text-3xl font-bold leading-[1.08] text-secondary sm:text-4xl lg:text-5xl">
              Building stronger futures,
              <span className="block text-primary-dark">one community at a time.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Glory of All Land Grassroot Initiative (GOLGI) is a youth-focused organisation committed to empowering young people to become productive, educated and self-reliant members of society.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Through educational support, vocational training, humanitarian services, social advocacy and community development, we address real challenges and create meaningful opportunities for lasting change.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="rounded-(--radius-control) border border-primary/20 bg-primary-light p-5 sm:p-6">
                <div className="mb-4 h-1 w-10 rounded-full bg-primary" />
                <h3 className="text-lg font-bold text-primary-dark">Our Mission</h3>
                <p className="mt-2 text-sm leading-6 text-foreground/75">
                  Empower young people through practical support, skills and community opportunities.
                </p>
              </article>
              <article className="rounded-(--radius-control) border border-secondary/10 bg-secondary-light p-5 sm:p-6">
                <div className="mb-4 h-1 w-10 rounded-full bg-secondary" />
                <h3 className="text-lg font-bold text-secondary">Our Vision</h3>
                <p className="mt-2 text-sm leading-6 text-foreground/75">
                  Equip a generation that contributes positively to sustainable development and nation-building.
                </p>
              </article>
            </div>

            <Link
              href="/our-impact"
              className="mt-8 inline-flex w-fit items-center gap-3 rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(40,107,53,0.18)] transition hover:-translate-y-0.5 hover:bg-secondary"
            >
              Explore Our Work
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About