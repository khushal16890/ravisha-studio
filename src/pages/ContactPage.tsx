import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  Linkedin,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { servicesData } from '../data/services';

interface FormValues {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  website: string; // Honeypot
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface EnquiryApiResponse {
  ok?: boolean;
  savedToDatabase?: boolean;
  emailDelivered?: boolean;
  smtpConfigured?: boolean;
  id?: number;
  message?: string;
  error?: string;
}

const budgetOptions = [
  'Under ₹40,000 / $500',
  '₹40,000 – ₹1,25,000 / $500 – $1,500',
  '₹1,25,000 – ₹2,50,000 / $1,500 – $3,000',
  '₹2,50,000+ / $3,000+',
  'Monthly Retainer — Open to Discuss',
];

const serviceOptions = [
  ...servicesData.map((s) => s.name),
  'Multiple Services / Full Growth Package',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [values, setValues] = useState<FormValues>({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    service: serviceOptions.includes(initialService) ? initialService : '',
    budget: '',
    description: '',
    website: '',
  });

  useEffect(() => {
    if (initialService && serviceOptions.includes(initialService)) {
      setValues((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!data.businessName.trim()) nextErrors.businessName = 'Please enter your business name.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digits = data.phone.replace(/\D/g, '');
    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (digits.length < 7 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    if (!data.service) nextErrors.service = 'Please select the service you require.';
    if (!data.budget) nextErrors.budget = 'Please select an estimated budget range.';

    if (!data.description.trim()) {
      nextErrors.description = 'Please describe your project goals briefly.';
    } else if (data.description.trim().length < 20) {
      nextErrors.description =
        'Please provide at least 20 characters so we can understand your needs.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setSubmitMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (values.website.trim() !== '') {
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setSubmitMessage('');

    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          businessName: values.businessName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service,
          budget: values.budget,
          description: values.description.trim(),
          website: values.website,
        }),
      });

      let data: EnquiryApiResponse = {};
      try {
        data = (await response.json()) as EnquiryApiResponse;
      } catch {
        data = {};
      }

      if (!response.ok || data.ok === false || data.emailDelivered === false) {
        setStatus('error');
        setSubmitMessage(
          data.error ||
            'We could not complete email delivery right now. Please try again or reach us directly on WhatsApp or Email.'
        );
        return;
      }

      setStatus('success');
      setSubmitMessage(
        data.id
          ? `Thank you for reaching out. Your enquiry (Ref #${data.id}) has been saved and delivered to our team—we will reply shortly.`
          : 'Thank you for reaching out. Your project enquiry has been received—we will reply shortly.'
      );
      setValues({
        name: '',
        businessName: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        description: '',
        website: '',
      });
    } catch {
      setStatus('error');
      setSubmitMessage(
        'We could not reach the enquiry server right now. Please try again or send your enquiry directly via WhatsApp or Email below.'
      );
    }
  };

  const buildDirectSummary = () =>
    `Hello Ravisha Studios,\nName: ${values.name || '-'}\nBusiness: ${
      values.businessName || '-'
    }\nPhone: ${values.phone || '-'}\nEmail: ${values.email || '-'}\nService: ${
      values.service || '-'
    }\nBudget: ${values.budget || '-'}\nProject: ${
      values.description || 'I would like to discuss a new project.'
    }`;

  const inputBaseClass =
    'w-full rounded-[0.625rem] bg-[#2A1B17] border px-4 py-3 text-sm text-[#F7F1E8] placeholder:text-[#CFC2B2]/60 focus:outline-none focus:ring-2 focus:ring-[#D8C4A5] transition-colors duration-250';

  return (
    <>
      <SEO
        title="Contact Us"
        description="Start a project or request a consultation with Ravisha Studios. Reach us via our project enquiry form, email, phone or WhatsApp."
        path="/contact"
      />

      {/* Page Header */}
      <Section tone="primary" spacing="normal" className="border-b border-[#D8C4A5]/15">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
            <span className="h-px w-4 bg-[#D8C4A5]" aria-hidden="true" />
            Contact &amp; Enquiries
          </p>
          <h1 className="font-heading text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-semibold text-[#F7F1E8] leading-[1.12]">
            Let&apos;s Discuss Your Brand &amp; Growth Goals
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-[1.65] text-[#CFC2B2] max-w-[60ch]">
            Share a few details about your business and what you want to achieve. We review every
            enquiry personally and respond with clear next steps.
          </p>
        </div>
      </Section>

      {/* Form & Direct Channels */}
      <Section tone="secondary" spacing="normal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Form (Visually Dominant) */}
          <div className="lg:col-span-7">
            <div className="rounded-[0.75rem] bg-[#2A1B17] border border-[#D8C4A5]/25 p-6 sm:p-8">
              <h2 className="font-heading text-[1.625rem] sm:text-[2rem] font-semibold text-[#F7F1E8]">
                Project Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-[#CFC2B2]">
                Fields marked with <span className="text-[#D8C4A5]">*</span> are required.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                  />
                </div>

                {/* Logical Group 1: Contact Details */}
                <fieldset className="space-y-4">
                  <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8C4A5] pb-2 border-b border-[#F7F1E8]/10 w-full">
                    Your Contact Details
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F1E8] mb-2"
                    >
                      Name <span className="text-[#D8C4A5]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`${inputBaseClass} ${
                        errors.name ? 'border-red-400' : 'border-[#F7F1E8]/18'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F1E8] mb-2"
                    >
                      Business Name <span className="text-[#D8C4A5]">*</span>
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      required
                      maxLength={160}
                      value={values.businessName}
                      onChange={(e) => handleChange('businessName', e.target.value)}
                      placeholder="Company or brand name"
                      aria-invalid={Boolean(errors.businessName)}
                      className={`${inputBaseClass} ${
                        errors.businessName ? 'border-red-400' : 'border-[#F7F1E8]/18'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.businessName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F1E8] mb-2"
                    >
                      Email <span className="text-[#D8C4A5]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-red-400' : 'border-[#F7F1E8]/18'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F1E8] mb-2"
                    >
                      Phone Number <span className="text-[#D8C4A5]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      maxLength={40}
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 9088559797"
                      aria-invalid={Boolean(errors.phone)}
                      className={`${inputBaseClass} ${
                        errors.phone ? 'border-red-400' : 'border-[#F7F1E8]/18'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.phone}</p>
                    )}
                  </div>
                </div>
                </fieldset>

                {/* Logical Group 2: Project Scope */}
                <fieldset className="space-y-4">
                  <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8C4A5] pb-2 border-b border-[#F7F1E8]/10 w-full">
                    Project Scope
                  </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F1E8] mb-2"
                    >
                      Service Required <span className="text-[#D8C4A5]">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className={`${inputBaseClass} ${
                        errors.service ? 'border-red-400' : 'border-[#F7F1E8]/18'
                      }`}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.service}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F1E8] mb-2"
                    >
                      Estimated Budget <span className="text-[#D8C4A5]">*</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      required
                      value={values.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      aria-invalid={Boolean(errors.budget)}
                      className={`${inputBaseClass} ${
                        errors.budget ? 'border-red-400' : 'border-[#F7F1E8]/18'
                      }`}
                    >
                      <option value="">Select budget range</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.budget && (
                      <p className="mt-1.5 text-xs text-red-300">{errors.budget}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F1E8] mb-2"
                  >
                    Project Description <span className="text-[#D8C4A5]">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    required
                    maxLength={5000}
                    value={values.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Tell us about your business, goals, timeline and any current website or social links."
                    aria-invalid={Boolean(errors.description)}
                    className={`${inputBaseClass} resize-y ${
                      errors.description ? 'border-red-400' : 'border-[#F7F1E8]/18'
                    }`}
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-red-300">{errors.description}</p>
                  )}
                </div>
                </fieldset>

                {/* Submission Feedback (Never shows success on failure) */}
                {status === 'success' && (
                  <div
                    role="status"
                    className="rounded-[0.625rem] bg-emerald-950/60 border border-emerald-400/40 p-4 flex items-start gap-3 text-sm text-emerald-100"
                  >
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{submitMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-[0.625rem] bg-amber-950/60 border border-[#D8C4A5]/50 p-4 space-y-3 text-sm text-[#F7F1E8]"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-[#D8C4A5] shrink-0 mt-0.5" />
                      <span>{submitMessage}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:pl-8">
                      <Button
                        href={getWhatsAppUrl(buildDirectSummary())}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="sm"
                      >
                        Send via WhatsApp
                      </Button>
                      <Button
                        href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                          `Project Enquiry — ${values.businessName || 'Ravisha Studios'}`
                        )}&body=${encodeURIComponent(buildDirectSummary())}`}
                        variant="outline"
                        size="sm"
                      >
                        Send via Email
                      </Button>
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto"
                  >
                    {status === 'submitting' ? 'Sending Enquiry...' : 'Submit Project Enquiry'}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <Button
                    href={getWhatsAppUrl(buildDirectSummary())}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D8C4A5]" aria-hidden="true" />
                    Send on WhatsApp
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Direct Contact & Consultation (Secondary Information) */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8C4A5]">
                Direct Enquiry
              </p>
              <h2 className="mt-2 font-heading text-[1.375rem] font-semibold text-[#F7F1E8]">
                Prefer a Quick Conversation?
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-[#CFC2B2]">
                Reach out directly on WhatsApp or email to book a discovery consultation and talk
                through your requirements.
              </p>

              <div className="mt-6 space-y-3">
                <Button
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4 text-[#D8C4A5]" aria-hidden="true" />
                  Chat on WhatsApp (+91 9088559797)
                </Button>

                <Button
                  href={`mailto:${siteConfig.contact.email}`}
                  variant="outline"
                  size="md"
                  className="w-full break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </Button>
              </div>
            </Card>

            <Card className="p-5 sm:p-7">
              <h3 className="font-heading text-xl font-semibold text-[#F7F1E8]">
                Studio Details
              </h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C4A5]">
                    Business Email
                  </dt>
                  <dd className="mt-1 text-[#F7F1E8] break-all">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="hover:text-[#D8C4A5] transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C4A5]">
                    Phone &amp; WhatsApp Numbers
                  </dt>
                  <dd className="mt-2 space-y-2">
                    {siteConfig.contact.phones.map((phone) => (
                      <div key={phone.href} className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={phone.href}
                          className="inline-flex items-center gap-2 text-[#F7F1E8] hover:text-[#D8C4A5] transition-colors font-medium"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#D8C4A5]" aria-hidden="true" />
                          <span>{phone.display}</span>
                        </a>
                        <span className="text-xs text-[#CFC2B2]">{phone.label}</span>
                      </div>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C4A5]">
                    Social Channels
                  </dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[0.5rem] bg-[#2A1B17] border border-[#D8C4A5]/25 px-3.5 py-2 text-xs font-medium text-[#F7F1E8] hover:border-[#D8C4A5] hover:text-[#D8C4A5] transition-colors"
                    >
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      Instagram
                    </a>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[0.5rem] bg-[#2A1B17] border border-[#D8C4A5]/25 px-3.5 py-2 text-xs font-medium text-[#F7F1E8] hover:border-[#D8C4A5] hover:text-[#D8C4A5] transition-colors"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </dd>
                </div>
              </dl>
            </Card>

            <Card className="p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#D8C4A5] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#F7F1E8]">
                    Book a Consultation
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CFC2B2]">
                    Every engagement starts with a focused discovery conversation to understand
                    your brand, timeline and growth priorities—with zero obligation.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
