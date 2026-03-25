export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Essential',
    price: '$89',
    period: 'per month',
    description: 'Perfect for those who want regular maintenance.',
    features: [
      'One haircut per month',
      '10% off all products',
      'Priority booking',
      'Complimentary bang trim'
    ]
  },
  {
    id: '2',
    name: 'Premium',
    price: '$159',
    period: 'per month',
    description: 'Our most popular plan for complete care.',
    features: [
      'One haircut per month',
      'One color service per month',
      '15% off all products',
      'Priority booking',
      'Complimentary treatments',
      'Guest pass (1 per month)'
    ],
    popular: true
  },
  {
    id: '3',
    name: 'Luxury',
    price: '$299',
    period: 'per month',
    description: 'The ultimate pampering experience.',
    features: [
      'Unlimited hair services',
      'One spa treatment per month',
      '20% off all products',
      'VIP booking priority',
      'Complimentary treatments',
      'Monthly guest pass',
      'Exclusive event access'
    ]
  }
];

export const servicePricing = [
  {
    category: 'Hair Services',
    items: [
      { name: 'Women\'s Cut & Style', price: '$65+' },
      { name: 'Men\'s Cut', price: '$45+' },
      { name: 'Blowout', price: '$45+' },
      { name: 'Root Touch-Up', price: '$85+' },
      { name: 'Full Color', price: '$120+' },
      { name: 'Balayage', price: '$200+' },
      { name: 'Highlights', price: '$150+' },
      { name: 'Smooth Treatment', price: '$180+' }
    ]
  },
  {
    category: 'Skin Care',
    items: [
      { name: 'Classic Facial', price: '$75+' },
      { name: 'Anti-Aging Facial', price: '$150+' },
      { name: 'Deep Cleansing', price: '$95+' },
      { name: 'Microdermabrasion', price: '$125+' }
    ]
  },
  {
    category: 'Grooming',
    items: [
      { name: 'Beard Trim', price: '$25+' },
      { name: 'Beard Grooming', price: '$35+' },
      { name: 'Hot Towel Shave', price: '$45+' },
      { name: 'Gentlemen\'s Package', price: '$85+' }
    ]
  },
  {
    category: 'Spa & Relaxation',
    items: [
      { name: 'Swedish Massage (60min)', price: '$120+' },
      { name: 'Swedish Massage (90min)', price: '$170+' },
      { name: 'Hot Stone Therapy', price: '$160+' },
      { name: 'Manicure', price: '$35+' },
      { name: 'Pedicure', price: '$55+' },
      { name: 'Manicure & Pedicure', price: '$85+' }
    ]
  }
];
