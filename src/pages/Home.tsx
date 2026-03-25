import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star, Award, Heart, Sparkles } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import TestimonialCard from '@/components/TestimonialCard';
import TeamCard from '@/components/TeamCard';
import BlogCard from '@/components/BlogCard';
import { services } from '@/data/services';
import { testimonials } from '@/data/testimonials';
import { teamMembers } from '@/data/team';
import { blogPosts } from '@/data/blog';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroBlockRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const studioRef = useRef<HTMLDivElement>(null);
  const studioBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animation
      const heroTl = gsap.timeline();
      
      heroTl
        .fromTo(
          heroBlockRef.current,
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
        )
        .fromTo(
          heroContentRef.current?.querySelectorAll('.animate-item') || [],
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
          '-=0.5'
        );

      // Hero scroll animation
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress > 0.7) {
            const exitProgress = (progress - 0.7) / 0.3;
            gsap.set(heroBlockRef.current, {
              x: -55 * exitProgress + 'vw',
              opacity: 1 - exitProgress * 0.75
            });
            gsap.set(heroContentRef.current, {
              y: 10 * exitProgress + 'vh',
              opacity: 1 - exitProgress * 0.65
            });
          }
        }
      });

      // Studio section animation
      ScrollTrigger.create({
        trigger: studioRef.current,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          
          if (progress <= 0.3) {
            const enterProgress = progress / 0.3;
            gsap.set(studioBlockRef.current, {
              x: 60 * (1 - enterProgress) + 'vw',
              opacity: enterProgress
            });
          } else if (progress > 0.7) {
            const exitProgress = (progress - 0.7) / 0.3;
            gsap.set(studioBlockRef.current, {
              x: 55 * exitProgress + 'vw',
              opacity: 1 - exitProgress * 0.75
            });
          } else {
            gsap.set(studioBlockRef.current, {
              x: 0,
              opacity: 1
            });
          }
        }
      });

      // Scroll animations for flowing sections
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

      gsap.utils.toArray<HTMLElement>('.stagger-children').forEach((container) => {
        const children = container.querySelectorAll('.stagger-item');
        gsap.fromTo(
          children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const featuredServices = services.slice(0, 4);
  const featuredTestimonials = testimonials.slice(0, 3);
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen w-full overflow-hidden"
        style={{ zIndex: 10 }}
      >
        <div className="absolute inset-0">
          <img
            src="/images/hero-salon.jpg"
            alt="Smooth Salon Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
        </div>

        <div className="relative h-full flex items-center section-padding">
          <div
            ref={heroBlockRef}
            className="bg-background p-8 md:p-12 lg:p-16 max-w-xl"
          >
            <div ref={heroContentRef}>
              <span className="micro-label text-muted-foreground mb-4 block animate-item">
                EST. 2012
              </span>
              <h1 className="heading-xl mb-6 animate-item">
                Smooth Salon
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-item">
                Hair, skin & grooming—done with care.
              </p>
              <div className="flex flex-wrap gap-4 animate-item">
                <Link to="/booking" className="btn-primary">
                  Book an Appointment
                </Link>
                <Link to="/services" className="btn-secondary">
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section
        ref={studioRef}
        className="relative h-screen w-full overflow-hidden"
        style={{ zIndex: 20 }}
      >
        <div className="absolute inset-0">
          <img
            src="/images/studio-interior.jpg"
            alt="Smooth Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/30 to-transparent" />
        </div>

        <div className="relative h-full flex items-center justify-end section-padding">
          <div
            ref={studioBlockRef}
            className="bg-background p-8 md:p-12 lg:p-16 max-w-xl ml-auto"
            style={{ opacity: 0 }}
          >
            <h2 className="heading-lg mb-6">Smooth Studio</h2>
            <p className="text-lg text-muted-foreground mb-8">
              A quiet space designed for focus—clean lines, soft light, and a team that listens.
            </p>
            <Link to="/about" className="btn-secondary inline-flex items-center gap-2">
              Meet the Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 md:py-32 section-padding">
        <div className="reveal-up mb-12 md:mb-16">
          <span className="micro-label text-primary mb-4 block">What We Offer</span>
          <h2 className="heading-lg mb-4">Our Services</h2>
          <p className="body-text max-w-xl">
            Cut, color, care, and finish—tailored to you. Experience our range of premium beauty services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
          {featuredServices.map((service) => (
            <div key={service.id} className="stagger-item">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center reveal-up">
          <Link to="/services" className="btn-secondary inline-flex items-center gap-2">
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-secondary/20">
        <div className="section-padding">
          <div className="text-center mb-16 reveal-up">
            <span className="micro-label text-primary mb-4 block">Why Smooth</span>
            <h2 className="heading-lg mb-4">The Smooth Difference</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 stagger-children">
            {[
              {
                icon: Star,
                title: 'Expert Stylists',
                description: 'Our team brings years of experience and ongoing education.'
              },
              {
                icon: Heart,
                title: 'Personalized Care',
                description: 'Every service is tailored to your unique needs and goals.'
              },
              {
                icon: Award,
                title: 'Premium Products',
                description: 'We use only the finest professional-grade products.'
              },
              {
                icon: Sparkles,
                title: 'Relaxing Atmosphere',
                description: 'Unwind in our calm, beautifully designed space.'
              }
            ].map((item, index) => (
              <div key={index} className="text-center stagger-item">
                <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-3">{item.title}</h3>
                <p className="body-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32 section-padding">
        <div className="reveal-up mb-12 md:mb-16">
          <span className="micro-label text-primary mb-4 block">Our Team</span>
          <h2 className="heading-lg mb-4">Meet the Stylists</h2>
          <p className="body-text max-w-xl">
            Experienced hands. Thoughtful advice. Our team is here to help you look and feel your best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
          {teamMembers.map((member) => (
            <div key={member.id} className="stagger-item">
              <TeamCard member={member} />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center reveal-up">
          <Link to="/about" className="btn-secondary inline-flex items-center gap-2">
            View Full Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 bg-secondary/20">
        <div className="section-padding">
          <div className="text-center mb-16 reveal-up">
            <span className="micro-label text-primary mb-4 block">Testimonials</span>
            <h2 className="heading-lg mb-4">What Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
            {featuredTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="stagger-item">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 md:py-32 section-padding">
        <div className="reveal-up mb-12 md:mb-16">
          <span className="micro-label text-primary mb-4 block">From the Blog</span>
          <h2 className="heading-lg mb-4">Latest Insights</h2>
          <p className="body-text max-w-xl">
            Tips, trends, and inspiration from our team of beauty experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
          {featuredPosts.map((post) => (
            <div key={post.id} className="stagger-item">
              <BlogCard post={post} />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center reveal-up">
          <Link to="/blog" className="btn-secondary inline-flex items-center gap-2">
            View All Posts
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 md:py-48">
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
            <h2 className="heading-lg mb-6">Ready to Transform?</h2>
            <p className="text-lg md:text-xl text-background/80 mb-8 max-w-2xl mx-auto">
              Book your appointment today and experience the Smooth difference. 
              Our team is ready to help you look and feel your best.
            </p>
            <Link to="/booking" className="btn-primary bg-background text-foreground hover:bg-background/90">
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
