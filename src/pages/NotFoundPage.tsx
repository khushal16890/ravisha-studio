import { SEO } from '../components/ui/SEO';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you are looking for could not be found on Ravisha Studios."
        path="/404"
        noindex
      />
      <Section tone="primary" spacing="generous">
        <div className="max-w-xl mx-auto text-center py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C4A5]">
            404 · Page Not Found
          </p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold text-[#F7F1E8]">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="mt-4 text-base text-[#CFC2B2]">
            The link may have moved or no longer exists. Return to the homepage or explore our
            services.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/" variant="primary" size="md">
              Return Home
            </Button>
            <Button to="/contact" variant="outline" size="md">
              Contact Us
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
