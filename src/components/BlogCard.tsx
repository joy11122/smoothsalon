import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import type { BlogPost } from '@/data/blog';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <article className="group card-hover">
      <div className="image-hover aspect-video mb-6">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="micro-label text-primary">{post.category}</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readTime}
          </span>
        </div>
        
        <h3 className="heading-sm group-hover:text-primary transition-colors duration-300">
          {post.title}
        </h3>
        
        <p className="body-text line-clamp-2">
          {post.excerpt}
        </p>
        
        <Link
          to={`/blog/${post.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wide transition-all duration-300 group-hover:text-primary"
        >
          Read More
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
