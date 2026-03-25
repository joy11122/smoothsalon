export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Healthy Hair: Tips from Our Experts',
    excerpt: 'Discover the secrets to maintaining luscious, healthy hair between salon visits.',
    content: `
      <p>Healthy hair starts with a consistent care routine. Our experts recommend washing your hair 2-3 times per week with sulfate-free products to maintain natural oils.</p>
      <h3>Key Tips for Healthy Hair</h3>
      <ul>
        <li>Use lukewarm water, not hot</li>
        <li>Apply conditioner from mid-lengths to ends</li>
        <li>Protect hair from heat styling</li>
        <li>Get regular trims every 6-8 weeks</li>
      </ul>
      <p>Remember, healthy hair is beautiful hair. Invest in quality products and treat your hair with care.</p>
    `,
    image: '/images/blog-01.jpg',
    date: '2024-03-15',
    author: 'Maya Chen',
    category: 'Hair Care',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Finding Your Calm: The Benefits of Regular Spa Treatments',
    excerpt: 'Learn how regular spa visits can transform both your skin and your mental wellbeing.',
    content: `
      <p>In our fast-paced world, taking time for self-care is essential. Regular spa treatments offer more than just pampering—they provide real health benefits.</p>
      <h3>Benefits of Regular Spa Visits</h3>
      <ul>
        <li>Reduced stress and anxiety</li>
        <li>Improved circulation</li>
        <li>Better sleep quality</li>
        <li>Healthier, glowing skin</li>
      </ul>
      <p>Make spa treatments a regular part of your wellness routine. Your body and mind will thank you.</p>
    `,
    image: '/images/blog-02.jpg',
    date: '2024-03-10',
    author: 'Ava Thompson',
    category: 'Wellness',
    readTime: '4 min read'
  },
  {
    id: '3',
    title: '2024 Hair Color Trends You Need to Know',
    excerpt: 'From lived-in balayage to bold fashion colors, explore the top trends for this year.',
    content: `
      <p>This year is all about natural-looking color with dimension and movement. Say goodbye to harsh lines and hello to seamless blends.</p>
      <h3>Top Trends</h3>
      <ul>
        <li>Lived-in balayage</li>
        <li>Face-framing highlights</li>
        <li>Rich chocolate browns</li>
        <li>Soft copper tones</li>
      </ul>
      <p>Book a consultation to find the perfect shade for your skin tone and lifestyle.</p>
    `,
    image: '/images/services-lifestyle.jpg',
    date: '2024-03-05',
    author: 'Ava Thompson',
    category: 'Trends',
    readTime: '6 min read'
  }
];
