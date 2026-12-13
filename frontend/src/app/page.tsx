import { Navbar } from '@/components/landing/navbar';
import { Hero } from '@/components/landing/hero';
import { ScrollShowcase } from '@/components/landing/scroll-showcase';
import { FeatureBento } from '@/components/landing/feature-bento';
import { HowItWorks } from '@/components/landing/how-it-works';
import { ProductDemo } from '@/components/landing/product-demo';
import { BusinessSolutions } from '@/components/landing/business-solutions';
import { TrustSection } from '@/components/landing/trust-section';
import { FaqSection } from '@/components/landing/faq';
import { FinalCta } from '@/components/landing/final-cta';
import { Footer } from '@/components/landing/footer';
import { SITE_CONFIG } from '@/config/site';

export default function HomePage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_CONFIG.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationSchema, softwareSchema]),
        }}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <ScrollShowcase />
        <FeatureBento />
        <HowItWorks />
        <ProductDemo />
        <BusinessSolutions />
        <TrustSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
