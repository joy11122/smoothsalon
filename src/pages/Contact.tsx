import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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

      gsap.utils.toArray<HTMLElement>('.reveal-left').forEach((el) => {
        gsap.fromTo(
          el,
          { x: -60, opacity: 0 },
          {
            x: 0,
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

      gsap.utils.toArray<HTMLElement>('.reveal-right').forEach((el) => {
        gsap.fromTo(
          el,
          { x: 60, opacity: 0 },
          {
            x: 0,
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
          <span className="micro-label text-primary mb-4 block">Get in Touch</span>
          <h1 className="heading-xl mb-6">Contact Us</h1>
          <p className="body-text max-w-2xl text-lg">
            We'd love to hear from you. Reach out with questions, feedback, or to book your appointment.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div className="reveal-left">
              <h2 className="heading-md mb-8">Visit Us</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium mb-2">Address</h3>
                    <p className="text-muted-foreground">
                      120 Rue de la Paix<br />
                      75002 Paris, France
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium mb-2">Phone</h3>
                    <a href="tel:+33142600000" className="text-muted-foreground hover:text-primary transition-colors">
                      +33 1 42 60 00 00
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium mb-2">Email</h3>
                    <a href="mailto:hello@smoothsalon.com" className="text-muted-foreground hover:text-primary transition-colors">
                      hello@smoothsalon.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium mb-2">Opening Hours</h3>
                    <ul className="text-muted-foreground space-y-1">
                      <li>Monday – Friday: 9:00 AM – 8:00 PM</li>
                      <li>Saturday: 9:00 AM – 6:00 PM</li>
                      <li>Sunday: Closed</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-medium mb-4">Follow Us</h3>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  @smoothsalon
                </a>
              </div>
            </div>

            {/* Map Image */}
            <div className="reveal-right">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/salon-exterior.jpg"
                  alt="Smooth Salon Location"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 md:py-24 section-padding">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 reveal-up">
            <span className="micro-label text-primary mb-4 block">Message Us</span>
            <h2 className="heading-lg mb-4">Send a Message</h2>
            <p className="body-text">
              Have a question or special request? Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="reveal-up">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0">
          <img
            src="/images/booking-chair.jpg"
            alt="Book your appointment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>

        <div className="relative section-padding text-center text-background">
          <div className="reveal-up">
            <h2 className="heading-lg mb-6">Ready to Book?</h2>
            <p className="text-lg text-background/80 mb-8 max-w-2xl mx-auto">
              Skip the form and book your appointment directly. We look forward to seeing you!
            </p>
            <a href="/booking" className="btn-primary bg-background text-foreground hover:bg-background/90">
              Book Appointment
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
