import { sanityClient } from './sanity'
import type { Project, Milestone, Service, AboutContent } from './types'

// ─── Projects ────────────────────────────────────────────────────────────────

const projectsQuery = `*[_type == "project"] | order(order asc) {
  _id,
  title,
  slug,
  description,
  mainImage { asset, alt, hotspot },
  tags,
  liveUrl,
  githubUrl,
  order
}`

export async function getProjects(): Promise<Project[]> {
  return sanityClient.fetch<Project[]>(projectsQuery, {}, { next: { revalidate: 60 } })
}

// ─── Milestones ──────────────────────────────────────────────────────────────

const milestonesQuery = `*[_type == "milestone"] | order(order asc) {
  _id,
  role,
  company,
  period,
  description,
  order
}`

export async function getMilestones(): Promise<Milestone[]> {
  return sanityClient.fetch<Milestone[]>(milestonesQuery, {}, { next: { revalidate: 60 } })
}

// ─── Services ────────────────────────────────────────────────────────────────

const servicesQuery = `*[_type == "service"] | order(order asc) {
  _id,
  title,
  description,
  iconName,
  order
}`

export async function getServices(): Promise<Service[]> {
  return sanityClient.fetch<Service[]>(servicesQuery, {}, { next: { revalidate: 60 } })
}

// ─── About ───────────────────────────────────────────────────────────────────

const aboutQuery = `*[_type == "about"][0] {
  _id,
  tagline,
  heading,
  body,
  frontendSkills,
  backendSkills,
  toolSkills
}`

export async function getAbout(): Promise<AboutContent | null> {
  return sanityClient.fetch<AboutContent | null>(aboutQuery, {}, { next: { revalidate: 60 } })
}
