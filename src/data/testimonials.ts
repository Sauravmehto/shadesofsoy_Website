/**
 * REAL customer reviews only — their own words, their own photo, shared with their permission.
 * Never add sample or made-up entries. While this list is empty the home page shows an
 * invitation to share a review instead.
 *
 * Example:
 *   { name: "…", location: "…", quote: "…", photo: "/images/testimonials/name.jpg" }
 */
export interface Testimonial {
  name: string;
  location?: string;
  quote: string;
  photo?: string;
}

export const testimonials: Testimonial[] = [];
