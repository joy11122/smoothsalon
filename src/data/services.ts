export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  category: 'hair' | 'skin' | 'grooming' | 'spa';
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Cut & Style',
    description: 'A precise cut finished with a blowout that suits your routine. Includes consultation, shampoo, and styling.',
    price: 'From $65',
    duration: '60 min',
    category: 'hair'
  },
  {
    id: '2',
    title: 'Color & Gloss',
    description: 'Root touch-up, balayage, or all-over color with healthy shine. Ammonia-free options available.',
    price: 'From $95',
    duration: '90 min',
    category: 'hair'
  },
  {
    id: '3',
    title: 'Smooth Treatment',
    description: 'Frizz-reducing treatment that keeps hair manageable for weeks. Formaldehyde-free formula.',
    price: 'From $180',
    duration: '120 min',
    category: 'hair'
  },
  {
    id: '4',
    title: 'Bridal Styling',
    description: 'Trials and day-of styling for the whole party. On-location services available.',
    price: 'From $250',
    duration: '180 min',
    category: 'hair'
  },
  {
    id: '5',
    title: 'Skin Refresh',
    description: 'Cleansing facial tailored to your skin\'s needs. Includes exfoliation, mask, and hydration.',
    price: 'From $75',
    duration: '45 min',
    category: 'skin'
  },
  {
    id: '6',
    title: 'Anti-Aging Facial',
    description: 'Advanced treatment with peptides and antioxidants to reduce fine lines and restore radiance.',
    price: 'From $150',
    duration: '75 min',
    category: 'skin'
  },
  {
    id: '7',
    title: 'Beard Grooming',
    description: 'Shape, trim, and hot-towel finish. Includes beard oil treatment and styling tips.',
    price: 'From $35',
    duration: '30 min',
    category: 'grooming'
  },
  {
    id: '8',
    title: 'Gentlemen\'s Cut',
    description: 'Classic or modern men\'s haircut with precision edging and styling.',
    price: 'From $45',
    duration: '45 min',
    category: 'grooming'
  },
  {
    id: '9',
    title: 'Relaxation Massage',
    description: 'Full-body Swedish massage to release tension and promote deep relaxation.',
    price: 'From $120',
    duration: '60 min',
    category: 'spa'
  },
  {
    id: '10',
    title: 'Hot Stone Therapy',
    description: 'Heated basalt stones melt away muscle tension and improve circulation.',
    price: 'From $160',
    duration: '90 min',
    category: 'spa'
  },
  {
    id: '11',
    title: 'Manicure & Pedicure',
    description: 'Luxury nail care with exfoliation, massage, and polish of your choice.',
    price: 'From $85',
    duration: '75 min',
    category: 'spa'
  },
  {
    id: '12',
    title: 'Body Scrub',
    description: 'Exfoliating treatment with organic ingredients to reveal smooth, glowing skin.',
    price: 'From $110',
    duration: '60 min',
    category: 'spa'
  }
];

export const serviceCategories = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin', label: 'Skin Care' },
  { id: 'grooming', label: 'Grooming' },
  { id: 'spa', label: 'Spa' }
];
