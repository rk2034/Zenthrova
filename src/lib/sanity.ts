import { createClient } from '@sanity/client'

/**
 * Sanity client for server-side data fetching.
 * Uses the read token for authenticated requests.
 * useCdn is enabled in production for faster edge delivery.
 */
export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'ry4ytc4f',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  // Server-only read token — never exposed to the browser
  token: process.env.SANITY_API_TOKEN,
  useCdn: process.env.NODE_ENV === 'production',
  apiVersion: '2024-01-01',
  perspective: 'published',
})
