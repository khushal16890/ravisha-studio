import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { Wordmark } from '../ui/Wordmark';
import { servicesData } from '../../data/services';
import { siteConfig, getWhatsAppUrl } from '../../config/siteConfig';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#21140F] border-t border-[#D8C4A5]/20 text-[#CFC2B2]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Wordmark />
            <p className="text-sm leading-[1.65] max-w-sm text-[#CFC2B2]">
              Ravisha Studios is a creative and digital growth agency helping businesses build
              distinctive brands, purposeful content, high-performing campaigns and modern
              websites.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ravisha Studios on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[0.625rem] border border-[#D8C4A5]/25 text-[#F7F1E8] hover:border-[#D8C4A5] hover:text-[#D8C4A5] hover:-translate-y-0.5 transition-[color,border-color,transform] duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C4A5]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ravisha Studios on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[0.625rem] border border-[#D8C4A5]/25 text-[#F7F1E8] hover:border-[#D8C4A5] hover:text-[#D8C4A5] hover:-translate-y-0.5 transition-[color,border-color,transform] duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C4A5]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="footer-link text-[#CFC2B2] hover:text-[#F7F1E8] py-0.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="footer-link text-[#CFC2B2] hover:text-[#F7F1E8] py-0.5 inline-block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-[#F7F1E8] hover:text-[#D8C4A5] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D8C4A5]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2 text-[#F7F1E8] hover:text-[#D8C4A5] transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#D8C4A5]" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li className="text-xs text-[#CFC2B2]">{siteConfig.contact.location}</li>
              <li className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D8C4A5] hover:text-[#E6D7BF] transition-colors"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F7F1E8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CFC2B2] text-center sm:text-left">
          <p>&copy; {currentYear} {siteConfig.brandName}. All rights reserved.</p>
          <p>Creative &amp; Digital Growth Agency</p>
        </div>
      </div>
    </footer>
  );
}
