import Link from "next/link"

export default function GirlChildDevelopment() {
  return (
    <section className="bg-primary-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-[90%] max-w-480">
        <Link href="/#programmes" className="text-sm font-bold text-primary-dark">← Back to programmes</Link>
        <div className="mt-10 max-w-4xl rounded-(--radius-feature) bg-white p-6 shadow-[0_20px_60px_rgba(36,36,36,0.10)] sm:p-10 lg:p-14">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-dark">Health &amp; Dignity</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-secondary sm:text-5xl">Girl Child Development</h1>
          <p className="mt-6 text-lg leading-8 text-muted">GOLGI supports girls through menstrual hygiene education, dignity-focused resources and programmes that promote confidence and continued participation in school.</p>
          <p className="mt-4 text-base leading-7 text-muted">The Pad Up a Girl Child programme provides practical support while creating informed, respectful conversations about health and wellbeing.</p>
          <Link href="/get-involved" className="mt-8 inline-flex rounded-(--radius-control) bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary">Get Involved</Link>
        </div>
      </div>
    </section>
  )
}