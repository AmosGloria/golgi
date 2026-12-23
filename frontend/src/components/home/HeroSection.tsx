"use client"

import React, { useEffect, useState } from 'react'
import Visioneer from "@/assets/images/visioneer/visioneer1.jpeg"
import AntiViolence from "@/assets/images/no-to-violence/no-violence6.jpeg"
import Image from 'next/image'
import Link from 'next/link'

const heroImages = [
    {
    src: AntiViolence,
    alt: "GOLGI Say No to Cultism and Hard Drugs campaign",
    position: "object-[center_72%]",
  },
  {
    src: Visioneer,
    alt: "GOLGI community gathering",
    position: "object-[center_68%]",
  },
]

function HeroSection() {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="bg-primary-light max-w-480 py-4 lg:py-8">
      <div className="w-[90%]  mx-auto grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-primary-dark">
            Glory of All Land Grassroot Initiative
          </p>
          <h1 className="text-3xl font-bold leading-tight text-secondary sm:text-5xl lg:text-6xl">
            Empowering Youth.
            <span className="block text-primary-dark">Transforming Communities.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
            We address societal challenges by empowering young people through education, skill acquisition, social advocacy and community development initiatives, equipping them to become independent, productive and self-reliant contributors to sustainable development and nation-building.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/our-impact"
              className="rounded-[var(--radius-control)] bg-primary-dark px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
            >
            Our Impact
            </Link>
            <Link
              href="/get-involved"
              className="rounded-[var(--radius-control)] border border-primary-dark px-6 py-3 text-sm font-semibold text-primary-dark transition hover:bg-primary-light"
            >
              Get Involved
            </Link>
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-[var(--radius-feature)] bg-white shadow-[0_20px_60px_rgba(36,36,36,0.16)]">
          <div className="relative h-80 sm:h-97.5 lg:h-125">
            {heroImages.map((image, index) => (
              <Image
                key={image.alt}
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={`object-cover ${image.position} transition-opacity duration-1000 ${
                  index === activeImage ? "opacity-100" : "opacity-0"
                }`}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection