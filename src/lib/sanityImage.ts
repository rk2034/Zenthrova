import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityClient } from './sanity'

const builder = createImageUrlBuilder(sanityClient)

/**
 * Returns a Sanity image URL builder instance for the given source.
 * Usage: urlFor(image).width(800).auto('format').url()
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  return builder.image(source)
}
