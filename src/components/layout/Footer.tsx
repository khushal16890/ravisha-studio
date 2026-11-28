import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { Wordmark } from '../ui/Wordmark';
import { servicesData } from '../../data/services';
import { siteConfig, getWhatsAppUrl } from '../../config/siteConfig';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1430] border-t border-[#D4AF65]/20 text-[#AAB2C5]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Wordmark />
            <p className="text-sm leading-relaxed max-w-sm text-[#AAB2C5]">
              Rivisha Studio is a creative and digital growth agency helping businesses build
              distinctive brands, purposeful content, high-performing campaigns and modern
              websites.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rivisha Studio on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[0.5rem] border border-[#D4AF65]/25 text-[#F5F1E8] hover:border-[#D4AF65] hover:text-[#D4AF65] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rivisha Studio on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[0.5rem] border border-[#D4AF65]/25 text-[#F5F1E8] hover:border-[#D4AF65] hover:text-[#D4AF65] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF65]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#AAB2C5] hover:text-[#F5F1E8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF65]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[#AAB2C5] hover:text-[#F5F1E8] transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF65]">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-[#F5F1E8] hover:text-[#D4AF65] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D4AF65]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2 text-[#F5F1E8] hover:text-[#D4AF65] transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#D4AF65]" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li className="text-xs text-[#AAB2C5]">{siteConfig.contact.location}</li>
              <li className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4AF65] hover:text-[#e0be78] transition-colors"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F5F1E8]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#AAB2C5] text-center sm:text-left">
          <p>&copy; {currentYear} {siteConfig.brandName}. All rights reserved.</p>
          <p>Creative &amp; Digital Growth Agency</p>
        </div>
      </div>
    </footer>
  );
}
