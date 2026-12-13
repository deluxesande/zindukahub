import type { ImageMetadata } from 'astro';
import aiesec from '../assets/logos/aiesec-logo.png';

/** Cap height of a logo on the partners wall. */
export type PartnerSize = 'max-h-16' | 'max-h-20' | 'max-h-24';

export interface Partner {
  name: string;
  logo: ImageMetadata;
  href?: string;
  /**
   * Cap height on the partners wall, set by eye: a wordmark with heavy
   * letterforms carries more weight than a mark with a light frame, so a few
   * of these want to run smaller or larger than the default.
   */
  size?: PartnerSize;
}

export const partners: Partner[] = [
  // A wide mark that sits comfortably at the default height.
  { name: 'AIESEC', logo: aiesec },
];
