// What clients say about working together. A quote goes in only once the
// client knows it will be published here; the section stays hidden while the
// list is empty.
export type Testimonial = {
  quote: string;
  name: string;
  // The project they are talking about, e.g. "Amarhte".
  project: string;
};

export const testimonials: Testimonial[] = [];
