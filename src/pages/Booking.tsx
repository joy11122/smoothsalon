import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Phone, Mail, MapPin } from 'lucide-react';
import BookingForm from '@/components/BookingForm';

gsap.registerPlugin(ScrollTrigger);

export default function Booking() {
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
          <span className="micro-label text-primary mb-4 block">Reservations</span>
          <h1 className="heading-xl mb-6">Book Your Appointment</h1>
          <p className="body-text max-w-2xl text-lg">
            Choose your service, pick a time, and we'll handle the rest. 
            We look forward to seeing you at Smooth.
          </p>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2 reveal-up">
              <BookingForm />
            </div>

            {/* Info Sidebar */}
            <div className="space-y-8 reveal-up">
              <div>
                <h3 className="font-serif text-2xl font-medium mb-6">Contact Info</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      120 Rue de la Paix<br />
                      75002 Paris, France
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <a href="tel:+33142600000" className="text-muted-foreground hover:text-primary transition-colors">
                      +33 1 42 60 00 00
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                    <a href="mailto:hello@smoothsalon.com" className="text-muted-foreground hover:text-primary transition-colors">
                      hello@smoothsalon.com
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium mb-6">Opening Hours</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                    <div>
                      <span className="block text-sm">Monday – Friday</span>
                      <span className="text-muted-foreground">9:00 AM – 8:00 PM</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                    <div>
                      <span className="block text-sm">Saturday</span>
                      <span className="text-muted-foreground">9:00 AM – 6:00 PM</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                    <div>
                      <span className="block text-sm">Sunday</span>
                      <span className="text-muted-foreground">Closed</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-foreground text-background p-6">
                <h3 className="font-serif text-xl font-medium mb-3">Need Help?</h3>
                <p className="text-sm text-background/70 mb-4">
                  Not sure which service is right for you? Book a complimentary consultation.
                </p>
                <a href="tel:+33142600000" className="text-sm font-medium underline hover:no-underline">
                  Call us for assistance
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-16 md:py-24 section-padding">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal-up">
            <span className="micro-label text-primary mb-4 block">Policies</span>
            <h2 className="heading-lg mb-4">Booking Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Cancellation Policy',
                description: 'We require 24 hours notice for cancellations. Late cancellations may be subject to a 50% service fee.'
              },
              {
                title: 'Late Arrivals',
                description: 'If you arrive more than 15 minutes late, we may need to reschedule or modify your service.'
              },
              {
                title: 'Consultations',
                description: 'New clients are encouraged to book a complimentary 15-minute consultation before color services.'
              },
              {
                title: 'Payment',
                description: 'We accept all major credit cards, cash, and Smooth gift cards. Gratuities are not included.'
              }
            ].map((policy, index) => (
              <div key={index} className="reveal-up">
                <h3 className="font-serif text-xl font-medium mb-3">{policy.title}</h3>
                <p className="body-text">{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
