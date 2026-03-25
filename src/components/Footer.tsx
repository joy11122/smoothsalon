import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Hair Services', href: '/services' },
    { label: 'Skin Care', href: '/services' },
    { label: 'Grooming', href: '/services' },
    { label: 'Spa', href: '/services' }
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Team', href: '/about' },
    { label: 'Careers', href: '/contact' },
    { label: 'Contact', href: '/contact' }
  ],
  support: [
    { label: 'Book Appointment', href: '/booking' },
    { label: 'Gift Cards', href: '/pricing' },
    { label: 'Membership', href: '/pricing' },
    { label: 'FAQ', href: '/contact' }
  ]
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="section-padding py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-3xl font-medium">Smooth</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Hair, skin & grooming—done with care. Experience the art of beauty in a calm, welcoming space.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-background/20 transition-all duration-300 hover:bg-background hover:text-foreground"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="micro-label text-background/50 mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="micro-label text-background/50 mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="micro-label text-background/50 mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-background/70">
                  120 Rue de la Paix<br />
                  75002 Paris, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+33142600000"
                  className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                >
                  +33 1 42 60 00 00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:hello@smoothsalon.com"
                  className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                >
                  hello@smoothsalon.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-background/70">
                  Mon–Fri: 9am–8pm<br />
                  Sat: 9am–6pm
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-background/50">
              © {new Date().getFullYear()} Smooth Salon. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="text-xs text-background/50 transition-colors duration-300 hover:text-background"
              >
                Privacy Policy
              </Link>
              <Link
                to="/"
                className="text-xs text-background/50 transition-colors duration-300 hover:text-background"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
