import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import type { PricingPlan } from '@/data/pricing';

interface PricingCardProps {
  plan: PricingPlan;
}

export default function PricingCard({ plan }: PricingCardProps) {
  return (
    <div
      className={`relative p-8 md:p-10 ${
        plan.popular
          ? 'bg-foreground text-background'
          : 'bg-secondary/30 text-foreground'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wide px-4 py-1">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="font-serif text-2xl font-medium mb-2">{plan.name}</h3>
        <p
          className={`text-sm mb-6 ${
            plan.popular ? 'text-background/70' : 'text-muted-foreground'
          }`}
        >
          {plan.description}
        </p>
        <div className="flex items-baseline justify-center gap-1">
          <span className="font-serif text-5xl font-medium">{plan.price}</span>
          <span
            className={`text-sm ${
              plan.popular ? 'text-background/70' : 'text-muted-foreground'
            }`}
          >
            {plan.period}
          </span>
        </div>
      </div>

      <ul className="space-y-4 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                plan.popular ? 'text-primary' : 'text-primary'
              }`}
            />
            <span
              className={`text-sm ${
                plan.popular ? 'text-background/80' : 'text-muted-foreground'
              }`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link
        to="/booking"
        className={`block text-center py-3 text-sm font-medium uppercase tracking-wide transition-all duration-300 ${
          plan.popular
            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
            : 'border border-foreground text-foreground hover:bg-foreground hover:text-background'
        }`}
      >
        Get Started
      </Link>
    </div>
  );
}
