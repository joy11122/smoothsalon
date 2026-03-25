import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlogCard from '@/components/BlogCard';
import { blogPosts } from '@/data/blog';

gsap.registerPlugin(ScrollTrigger);

export default function Blog() {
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

  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div className="pt-24 md:pt-32">
      {/* Hero */}
      <section className="section-padding pb-16 md:pb-24">
        <div className="reveal-up">
          <span className="micro-label text-primary mb-4 block">Insights</span>
          <h1 className="heading-xl mb-6">The Smooth Journal</h1>
          <p className="body-text max-w-2xl text-lg">
            Tips, trends, and inspiration from our team of beauty experts. 
            Discover the latest in hair, skin, and wellness.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-padding pb-16 md:pb-24">
        <div className="reveal-up">
          <a href={`/blog/${featuredPost.id}`} className="group block">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="image-hover aspect-video lg:aspect-[4/3]">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="micro-label text-primary mb-4">{featuredPost.category}</span>
                <h2 className="heading-md mb-4 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="body-text mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{featuredPost.author}</span>
                  <span>•</span>
                  <span>{new Date(featuredPost.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime}</span>
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="section-padding">
          <div className="mb-12 reveal-up">
            <h2 className="heading-lg">More Articles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherPosts.map((post) => (
              <div key={post.id} className="reveal-up">
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 md:py-24 section-padding">
        <div className="max-w-2xl mx-auto text-center reveal-up">
          <span className="micro-label text-primary mb-4 block">Stay Updated</span>
          <h2 className="heading-md mb-4">Subscribe to Our Newsletter</h2>
          <p className="body-text mb-8">
            Get the latest beauty tips, exclusive offers, and salon news delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-secondary/30 border border-border focus:border-primary focus:outline-none transition-colors"
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
