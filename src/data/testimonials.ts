export interface Testimonial {
  id: string;
  name: string;
  service: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya S.',
    service: 'Cut & Style',
    quote: 'The calmest salon experience I\'ve had—and the best blowout. Maya truly listens to what you want.',
    rating: 5
  },
  {
    id: '2',
    name: 'Leah T.',
    service: 'Color & Gloss',
    quote: 'Maya listened, then delivered exactly the color I wanted. My hair has never looked healthier.',
    rating: 5
  },
  {
    id: '3',
    name: 'Daniel R.',
    service: 'Grooming',
    quote: 'I finally have a barber who understands my hair. Jordan\'s attention to detail is unmatched.',
    rating: 5
  },
  {
    id: '4',
    name: 'Sarah M.',
    service: 'Bridal Styling',
    quote: 'The team made my wedding day absolutely perfect. My hair stayed beautiful from morning until midnight.',
    rating: 5
  },
  {
    id: '5',
    name: 'Emma K.',
    service: 'Smooth Treatment',
    quote: 'Life-changing treatment! My hair is finally manageable and frizz-free. Worth every penny.',
    rating: 5
  }
];
