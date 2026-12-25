import Link from "next/link"

const programmes = [
  {
    title: "Youth Empowerment",
    description: "Vocational training and practical skill acquisition that help young people build confidence and pursue economic independence.",
    label: "Skills & Training",
    slug: "youth-empowerment",
  },
  {
    title: "Education",
    description: "Books, writing materials and academic encouragement that support learning and intellectual development.",
    label: "Learning Support",
    slug: "education",
  },
  {
    title: "Girl Child Development",
    description: "Menstrual hygiene education and dignity-focused support designed to help girls stay healthy, informed and in school.",
    label: "Health & Dignity",
    slug: "girl-child-development",
  },
  {
    title: "Social Advocacy",
    description: "Community awareness campaigns that challenge harmful behaviours and encourage positive, responsible choices.",
    label: "Community Awareness",
    slug: "social-advocacy",
  },
  {
    title: "Humanitarian Services",
    description: "Targeted support for vulnerable people and communities through compassionate outreach and practical assistance.",
    label: "Care & Inclusion",
    slug: "humanitarian-services",
  },
  {
    title: "Sports & Recreation",
    description: "Recreational and sporting activities that promote teamwork, wellbeing and positive engagement among young people.",
    label: "Wellbeing & Teamwork",
    slug: "sports-and-recreation",
  },
]

function Program() {
  return (
    <section id="programmes" className="bg-primary-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-[90%] max-w-480">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark sm:text-sm">
              Our Programmes
            </p>
            <h2 className="text-3xl font-bold leading-[1.08] text-secondary sm:text-4xl lg:text-5xl">
              Turning purpose into
              <span className="block text-primary-dark">lasting community impact.</span>
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme, index) => (
            <article
              key={programme.title}
              className="group overflow-hidden rounded-(--radius-feature) border border-white/80 bg-white shadow-[0_16px_50px_rgba(36,36,36,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(36,36,36,0.13)]"
            >
              <div className="p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  {programme.label}
                </p>
                <h3 className="mt-3 text-xl font-bold leading-tight text-secondary">
                  {programme.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {programme.description}
                </p>
                <Link
                  href={`/programs/${programme.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-dark transition group-hover:text-secondary"
                >
                  Learn more
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Program