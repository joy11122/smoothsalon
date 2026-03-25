import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { Service } from '@/data/services';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group card-hover bg-secondary/30 p-6 md:p-8">
      <div className="flex items-start justify-between mb-4">
        <h3 className="heading-sm group-hover:text-primary transition-colors duration-300">
          {service.title}
        </h3>
        <span className="text-primary font-serif text-xl font-medium">
          {service.price}
        </span>
      </div>
      
      <p className="body-text mb-6 line-clamp-2">
        {service.description}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span className="text-xs">{service.duration}</span>
        </div>
        
        <Link
          to="/booking"
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wide transition-all duration-300 group-hover:text-primary"
        >
          Book
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
