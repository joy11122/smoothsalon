export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  image: string;
  bio: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Maya Chen',
    role: 'Senior Stylist',
    specialty: 'Lived-in color and low-maintenance cuts',
    image: '/images/stylist-01.jpg',
    bio: 'With over 12 years of experience, Maya has trained in Paris and New York. She believes hair should look effortless and beautiful every day.'
  },
  {
    id: '2',
    name: 'Jordan Reyes',
    role: 'Barber & Grooming',
    specialty: 'Clean fades, beard shaping, and scalp care',
    image: '/images/stylist-02.jpg',
    bio: 'Jordan brings precision and artistry to every cut. His attention to detail and understanding of modern styles make him a client favorite.'
  },
  {
    id: '3',
    name: 'Ava Thompson',
    role: 'Colorist',
    specialty: 'Balayage, corrections, and healthy hair goals',
    image: '/images/stylist-03.jpg',
    bio: 'Ava is passionate about creating dimensional, natural-looking color. She specializes in transforming hair while maintaining its health.'
  }
];
