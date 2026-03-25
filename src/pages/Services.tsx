import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceCard from '@/components/ServiceCard';
import { services, serviceCategories } from '@/data/services';
import type { Service } from '@/data/services';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredServices, setFilteredServices] = useState<Service[]>(services);

  useEffect(() => {
    if (activeCategory === 'all') {
      setFilteredServices(services);
    } else {
      setFilteredServices(services.filter(s => s.category === activeCategory));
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
          <span className="micro-label text-primary mb-4 block">What We Offer</span>
          <h1 className="heading-xl mb-6">Our Services</h1>
          <p className="body-text max-w-2xl text-lg">
            From precision cuts to relaxing spa treatments, we offer a complete range of 
            beauty services designed to help you look and feel your best.
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="reveal-up">
        <div className="w-full h-[40vh] md:h-[50vh]">
          <img
            src="/images/services-lifestyle.jpg"
            alt="Our services"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Services Filter */}
      <section className="py-16 md:py-24 section-padding">
        <div className="reveal-up mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {serviceCategories.map((category) => (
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="reveal-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No services found in this category.</p>
          </div>
        )}
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="text-center mb-16 reveal-up">
            <span className="micro-label text-primary mb-4 block">How It Works</span>
            <h2 className="heading-lg mb-4">Your Smooth Experience</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Book',
                description: 'Schedule your appointment online or by phone.'
              },
              {
                step: '02',
                title: 'Consult',
                description: 'Discuss your goals with our expert team.'
              },
              {
                step: '03',
                title: 'Experience',
                description: 'Relax and enjoy your personalized service.'
              },
              {
                step: '04',
                title: 'Shine',
                description: 'Leave feeling confident and beautiful.'
              }
            ].map((item, index) => (
              <div key={index} className="text-center reveal-up">
                <span className="font-serif text-5xl md:text-6xl text-primary/30 font-medium mb-4 block">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl font-medium mb-3">{item.title}</h3>
                <p className="body-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 section-padding text-center">
        <div className="reveal-up">
          <h2 className="heading-md mb-6">Ready to Book?</h2>
          <p className="body-text mb-8 max-w-xl mx-auto">
            Schedule your appointment today and experience the Smooth difference.
          </p>
          <a href="/booking" className="btn-primary">
            Book Appointment
          </a>
        </div>
      </section>
    </div>
  );
}
