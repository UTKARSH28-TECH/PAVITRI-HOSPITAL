import { SiteHeader } from '@/components/site-header';
import {
  AboutSection,
  AppointmentSection,
  ContactSection,
  DoctorSection,
  FeaturesSection,
  HeroSection,
  ServicesSection,
  SiteFooter,
  TestimonialsSection
} from '@/components/page-sections';

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <DoctorSection />
      <ServicesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <AppointmentSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}