import Hero from '@/components/Hero';
import PhilosophyTeaser from '@/components/PhilosophyTeaser';
import FeaturedWork from '@/components/FeaturedWork';
import ManifestoStrip from '@/components/ManifestoStrip';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PhilosophyTeaser />
      <FeaturedWork />
      <ManifestoStrip />
      <CTASection />
    </>
  );
}
