import Hero from '@/components/Hero';
import ServicesOverview from '@/components/ServicesOverview';
import WhyUs from '@/components/WhyUs';
import TechStack from '@/components/TechStack';
import CaseStudiesPreview from '@/components/CaseStudiesPreview';
import StatsCounter from '@/components/StatsCounter';
import Testimonials from '@/components/Testimonials';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Bharat Perpetual – IT Systems | Scalable IT Solutions for Modern Businesses',
  description:
    'Bharat Perpetual IT Systems delivers world-class web development, mobile apps, cloud, AI/ML, and DevOps services. Trusted by 85+ companies across India.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyUs />
      <TechStack />
      <CaseStudiesPreview />
      <StatsCounter />
      <Testimonials />
      <CTABanner />
    </>
  );
}
