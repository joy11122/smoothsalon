import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GalleryGrid from '@/components/GalleryGrid';
import { galleryItems, galleryCategories } from '@/data/gallery';
import type { GalleryItem } from '@/data/gallery';

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredItems, setFilteredItems] = useState<GalleryItem[]>(galleryItems);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredItems(galleryItems);
    } else {
      setFilteredItems(galleryItems.filter(item => item.category === activeCategory));
    }
  }, [activeCategory]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="pt-24 md:pt-32">
      {/* Hero */}
      <section className="section-padding pb-16 md:pb-24">
        <div className="reveal-up">
          <span className="micro-label text-primary mb-4 block">Portfolio</span>
          <h1 className="heading-xl mb-6">Our Gallery</h1>
          <p className="body-text max-w-2xl text-lg">
            Browse our collection of transformations. From stunning hair makeovers 
            to relaxing spa experiences, see the Smooth difference.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="section-padding pb-8">
        <div className="reveal-up">
          <div className="flex flex-wrap gap-3 justify-center">
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 text-sm font-medium uppercase tracking-wide transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary/50 text-foreground hover:bg-secondary'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding pb-16 md:pb-24">
        <div className="reveal-up">
          <GalleryGrid items={filteredItems} />
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No images found in this category.</p>
          </div>
        )}
      </section>

      {/* Before/After Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="text-center mb-16 reveal-up">
            <span className="micro-label text-primary mb-4 block">Transformations</span>
            <h2 className="heading-lg mb-4">Before & After</h2>
            <p className="body-text max-w-xl mx-auto">
              See the dramatic results our expert team can achieve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="reveal-up">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/images/gallery-01.jpg"
                  alt="Hair transformation"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-center mt-4 font-serif text-lg">Hair Color Transformation</p>
            </div>
            <div className="reveal-up">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/images/gallery-06.jpg"
                  alt="Skin treatment"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-center mt-4 font-serif text-lg">Skin Rejuvenation</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 section-padding text-center">
        <div className="reveal-up">
          <h2 className="heading-md mb-6">Ready for Your Transformation?</h2>
          <p className="body-text mb-8 max-w-xl mx-auto">
            Book your appointment today and let us create your perfect look.
          </p>
          <a href="/booking" className="btn-primary">
            Book Appointment
          </a>
        </div>
      </section>
    </div>
  );
}
