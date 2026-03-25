import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Calendar, Heart } from 'lucide-react';
import TeamCard from '@/components/TeamCard';
import { teamMembers } from '@/data/team';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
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

  const stats = [
    { icon: Calendar, value: '12+', label: 'Years Experience' },
    { icon: Users, value: '50K+', label: 'Happy Clients' },
    { icon: Award, value: '15', label: 'Industry Awards' },
    { icon: Heart, value: '100%', label: 'Satisfaction' }
  ];

  return (
    <div className="pt-24 md:pt-32">
      {/* Hero */}
      <section className="section-padding pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="reveal-left">
            <span className="micro-label text-primary mb-4 block">About Us</span>
            <h1 className="heading-xl mb-6">The Smooth Story</h1>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2012, Smooth Salon began with a simple mission: to create a space 
                where beauty meets tranquility. We believe that self-care should be a serene 
                experience, not a stressful one.
              </p>
              <p>
                Our team of expert stylists and therapists are dedicated to helping you look 
                and feel your best. With years of training and a passion for their craft, 
                they bring artistry and precision to every service.
              </p>
              <p>
                From our carefully curated products to our thoughtfully designed space, 
                every detail at Smooth is chosen with your comfort and satisfaction in mind.
              </p>
            </div>
          </div>
          <div className="reveal-right">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="/images/hero-salon.jpg"
                alt="Smooth Salon"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="max-w-3xl mx-auto text-center reveal-up">
            <span className="micro-label text-primary mb-4 block">Our Mission</span>
            <h2 className="heading-lg mb-6">Beauty with Purpose</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              "To provide exceptional beauty services in a calm, welcoming environment, 
              where every guest feels valued, heard, and leaves feeling more confident 
              than when they arrived."
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 section-padding">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center reveal-up">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <span className="font-serif text-4xl md:text-5xl font-medium block mb-2">
                {stat.value}
              </span>
              <span className="micro-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="text-center mb-16 reveal-up">
            <span className="micro-label text-primary mb-4 block">Our Team</span>
            <h2 className="heading-lg mb-4">Meet the Experts</h2>
            <p className="body-text max-w-xl mx-auto">
              Our talented team brings together years of experience and a shared passion 
              for helping you look and feel your best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="reveal-up">
                <TeamCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 section-padding">
        <div className="text-center mb-16 reveal-up">
          <span className="micro-label text-primary mb-4 block">Our Values</span>
          <h2 className="heading-lg mb-4">What We Stand For</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Excellence',
              description: 'We strive for perfection in every service, using only the best techniques and products.'
            },
            {
              title: 'Care',
              description: 'Your comfort and satisfaction are our top priorities. We listen, we care, we deliver.'
            },
            {
              title: 'Innovation',
              description: 'We stay ahead of trends and continuously educate ourselves to bring you the latest.'
            }
          ].map((value, index) => (
            <div key={index} className="bg-secondary/30 p-8 reveal-up">
              <h3 className="font-serif text-2xl font-medium mb-4">{value.title}</h3>
              <p className="body-text">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-foreground text-background section-padding text-center">
        <div className="reveal-up">
          <h2 className="heading-md mb-6">Experience Smooth</h2>
          <p className="text-background/70 mb-8 max-w-xl mx-auto">
            Ready to discover why our clients keep coming back? Book your appointment today.
          </p>
          <Link to="/booking" className="btn-primary bg-background text-foreground hover:bg-background/90">
            Book Now
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
