import type { ComponentType } from "react"
import { notFound } from "next/navigation"
import YouthEmpowerment from "../components/youth-empowerment"
import Education from "../components/education"
import GirlChildDevelopment from "../components/girl-child-development"
import SocialAdvocacy from "../components/social-advocacy"
import HumanitarianServices from "../components/humanitarian-services"
import SportsAndRecreation from "../components/sports-and-recreation"

const programmeComponents: Record<string, ComponentType> = {
  "youth-empowerment": YouthEmpowerment,
education: Education,
  "girl-child-development": GirlChildDevelopment,
  "social-advocacy": SocialAdvocacy,
  "humanitarian-services": HumanitarianServices,
  "sports-and-recreation": SportsAndRecreation,
}

export function generateStaticParams() {
  return Object.keys(programmeComponents).map((slug) => ({ slug }))
}

type ProgrammePageProps = {
  params: Promise<{ slug: string }>
}

export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const { slug } = await params
  const ProgrammeComponent = programmeComponents[slug]

  if (!ProgrammeComponent) {
    notFound()
  }

  return <ProgrammeComponent />
}