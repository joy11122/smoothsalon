import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/data/testimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-secondary/30 p-8 md:p-10 relative">
      <Quote className="w-10 h-10 text-primary/30 absolute top-6 right-6" />
      
      <div className="flex gap-1 mb-6">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
        ))}
      </div>
      
      <blockquote className="font-serif text-xl md:text-2xl leading-relaxed mb-6">
        "{testimonial.quote}"
      </blockquote>
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-primary/20 flex items-center justify-center">
          <span className="font-serif text-lg font-medium text-primary">
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-medium text-sm">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">{testimonial.service}</p>
        </div>
      </div>
    </div>
  );
}
