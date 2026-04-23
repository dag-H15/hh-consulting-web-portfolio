import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import AboutPreview from '../components/AboutPreview';
import ClientsSection from '../components/ClientsSection';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ProjectsSection />
      <AboutPreview />
      <ClientsSection />
      <CTASection />
    </main>
  );
}
