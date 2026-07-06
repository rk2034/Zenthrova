/**
 * TypeScript interfaces mirroring the Sanity schemas.
 * Keep these in sync with studio-portfolio/schemaTypes/*.ts
 */

// ─── Shared ─────────────────────────────────────────────────────────────────

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
}

export interface SanitySlug {
  _type: 'slug'
  current: string
}

/** Portable Text block shape (simplified) */
export interface PortableTextBlock {
  _type: 'block'
  _key: string
  style: string
  children: Array<{
    _type: 'span'
    _key: string
    text: string
    marks: string[]
  }>
  markDefs: unknown[]
}

// ─── Project ─────────────────────────────────────────────────────────────────

export interface Project {
  _id: string
  title: string
  slug: SanitySlug
  description?: string
  mainImage?: SanityImage
  tags?: string[]
  liveUrl?: string
  githubUrl?: string
  order?: number
}

// ─── Milestone ───────────────────────────────────────────────────────────────

export interface Milestone {
  _id: string
  role: string
  company?: string
  period: string
  description?: string
  order?: number
}

// ─── Service ─────────────────────────────────────────────────────────────────

export type ServiceIcon = 'code' | 'design' | 'ecommerce'

export interface Service {
  _id: string
  title: string
  description: string
  iconName?: ServiceIcon
  order?: number
}

// ─── About ───────────────────────────────────────────────────────────────────

export interface AboutContent {
  _id: string
  tagline?: string
  heading: string
  body?: PortableTextBlock[]
  frontendSkills?: string[]
  backendSkills?: string[]
  toolSkills?: string[]
}
