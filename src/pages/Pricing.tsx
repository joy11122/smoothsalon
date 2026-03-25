import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import PricingCard from '@/components/PricingCard';
import { pricingPlans, servicePricing } from '@/data/pricing';

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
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
          <span className="micro-label text-primary mb-4 block">Investment</span>
          <h1 className="heading-xl mb-6">Pricing</h1>
          <p className="body-text max-w-2xl text-lg">
            Transparent pricing for exceptional services. Choose from our range of 
            options or become a member for exclusive benefits.
          </p>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="text-center mb-16 reveal-up">
            <span className="micro-label text-primary mb-4 block">Membership</span>
            <h2 className="heading-lg mb-4">Join the Smooth Club</h2>
            <p className="body-text max-w-xl mx-auto">
              Regular care, simplified. Enjoy priority booking, member rates, and exclusive perks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div key={plan.id} className="reveal-up">
                <PricingCard plan={plan} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Pricing */}
      <section className="py-16 md:py-24 section-padding">
        <div className="text-center mb-16 reveal-up">
          <span className="micro-label text-primary mb-4 block">A La Carte</span>
          <h2 className="heading-lg mb-4">Service Menu</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {servicePricing.map((category, index) => (
            <div key={index} className="reveal-up">
              <h3 className="font-serif text-2xl font-medium mb-6 pb-4 border-b border-border">
                {category.category}
              </h3>
              <ul className="space-y-4">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex justify-between items-center">
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="font-serif text-lg font-medium text-primary">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Gift Cards */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0">
          <img
            src="/images/gift-card-scene.jpg"
            alt="Gift cards"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/70" />
        </div>

        <div className="relative section-padding text-center text-background">
          <div className="reveal-up">
            <span className="micro-label text-background/60 mb-4 block">Gifting</span>
            <h2 className="heading-lg mb-6">Smooth Gift Cards</h2>
            <p className="text-lg text-background/80 mb-8 max-w-2xl mx-auto">
              Give the gift of time and care. Delivered by email, ready in minutes. 
              Perfect for birthdays, holidays, or just because.
            </p>
            <Link to="/booking" className="btn-primary bg-background text-foreground hover:bg-background/90">
              Purchase Gift Card
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 section-padding">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 reveal-up">
            <span className="micro-label text-primary mb-4 block">Questions</span>
            <h2 className="heading-lg mb-4">Common Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'Do you offer consultations?',
                a: 'Yes! We offer complimentary 15-minute consultations for all new clients. Book online or call us to schedule.'
              },
              {
                q: 'What is your cancellation policy?',
                a: 'We ask for 24 hours notice for cancellations. Late cancellations may be subject to a fee.'
              },
              {
                q: 'Do you use organic products?',
                a: 'We offer a range of organic and natural product options. Ask your stylist about our eco-friendly choices.'
              },
              {
                q: 'Can I request a specific stylist?',
                a: 'Absolutely! You can request your preferred stylist when booking online or by phone.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-secondary/30 p-6 reveal-up">
                <h3 className="font-serif text-xl font-medium mb-3">{faq.q}</h3>
                <p className="body-text">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
