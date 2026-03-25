export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'skin' | 'makeup' | 'spa';
  image: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    title: 'Hair Transformation',
    category: 'hair',
    image: '/images/gallery-01.jpg'
  },
  {
    id: '2',
    title: 'Makeup Artistry',
    category: 'makeup',
    image: '/images/gallery-02.jpg'
  },
  {
    id: '3',
    title: 'Spa Sanctuary',
    category: 'spa',
    image: '/images/gallery-03.jpg'
  },
  {
    id: '4',
    title: 'Bridal Elegance',
    category: 'hair',
    image: '/images/gallery-04.jpg'
  },
  {
    id: '5',
    title: 'Nail Perfection',
    category: 'skin',
    image: '/images/gallery-05.jpg'
  },
  {
    id: '6',
    title: 'Facial Glow',
    category: 'skin',
    image: '/images/gallery-06.jpg'
  }
];

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin', label: 'Skin' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'spa', label: 'Spa' }
];
