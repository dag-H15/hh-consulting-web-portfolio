import { Building2, Map, HardHat, Plane, ClipboardCheck, BarChart3, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';
import { useEffect, useRef } from 'react';

const iconMap: Record<string, React.ElementType> = {
  Building2, Map, Construction: HardHat, Plane, ClipboardCheck, BarChart3,
};

const services = [
  {
    id: 1,
    title: 'Architectural & Engineering Design',
    description: 'At HH Consulting, we transcend conventional aesthetics by seamlessly weaving Ethiopian heritage, innovative sustainability, and human-centric functionality into every structure. Our designs are not merely buildings — they are dynamic narratives of culture, resilience, and progress.',
    icon: 'Building2',
    features: [
      'Architectural Design (all typologies)',
      'Structural Engineering',
      'Electrical & Mechanical Systems Design',
      'Sanitary and Plumbing Systems',
      'Urban Design and Planning Works',
      'Topography Survey',
      'Landscape Design and Specification',
    ],
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Urban & Environmental Services',
    description: 'We develop comprehensive urban and environmental strategies that balance growth with ecological responsibility. Our multidisciplinary approach ensures that every plan serves communities while preserving natural systems.',
    icon: 'Map',
    features: [
      'Urban and Regional Master Plans',
      'Environmental Impact Assessments (EIA)',
      'Landscape Architecture and Design',
      'Topographic Surveys',
      'Environmental Policy Drafting',
      'Stakeholder Consultation Services',
    ],
    image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Infrastructure & Civil Engineering',
    description: 'We design infrastructure that powers progress while honoring Ethiopia\'s cultural and environmental legacy. Our projects are more than functional systems — they are lifelines that connect communities, drive economies, and safeguard the future.',
    icon: 'Construction',
    features: [
      'Road and Highway Design',
      'Bridge and Transportation Structures',
      'Irrigation and Water Resource Engineering',
      'Infrastructure Master Planning',
      'Drainage Design',
      'Geotechnical Investigation',
    ],
    image: 'https://images.pexels.com/photos/1797393/pexels-photo-1797393.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    title: 'Terminal Design',
    description: 'We redefine transportation terminals as gateways to Ethiopia\'s past, present, and future. Our airplane and bus terminal designs blend cultural storytelling, cutting-edge functionality, and sustainable innovation to create spaces that inspire travelers and empower communities.',
    icon: 'Plane',
    features: [
      'Airport Terminal Design',
      'Bus Terminal Design & Planning',
      'Airfield Design',
      'Facility Building Design',
      'Maintenance Planning',
      'Transportation Hub Consulting',
    ],
    image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 5,
    title: 'Construction Supervision & Project Management',
    description: 'Our experienced project management team ensures your project is delivered on time, within budget, and to the highest quality standards. We implement rigorous quality control and contract administration methods to protect your investment.',
    icon: 'ClipboardCheck',
    features: [
      'Contract Administration',
      'Quality Control and Assurance',
      'Site Supervision',
      'Project Scheduling and Monitoring',
      'Bid Document Preparation',
      'Progress Reporting',
    ],
    image: 'https://images.pexels.com/photos/1159039/pexels-photo-1159039.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 6,
    title: 'Feasibility Study & Environmental Impact Assessment',
    description: 'Our resident engineers oversee comprehensive feasibility studies and environmental impact assessments, providing data-driven insights that inform sound project decisions and regulatory compliance.',
    icon: 'BarChart3',
    features: [
      'Feasibility Studies for Public & Private Projects',
      'Strategic Planning and Site Analysis',
      'Concept Development and Cost Estimations',
      'Environmental Impact Assessments',
      'Policy and Position Paper Drafting',
      'Regulatory Compliance Review',
    ],
    image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

function ServiceBlock({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = iconMap[service.icon] || Building2;
  const isEven = index % 2 === 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}
      style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}
    >
      <div className={`relative ${!isEven ? 'lg:col-start-2' : ''}`}>
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-80 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/60 to-transparent rounded-lg" />
          <div className="absolute top-6 left-6 w-14 h-14 bg-[#F59E0B] rounded-sm flex items-center justify-center shadow-xl">
            <Icon size={28} className="text-[#0B0F19]" />
          </div>
        </div>
      </div>

      <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[#F59E0B] font-heading font-bold text-xs tracking-widest uppercase">
            0{service.id}
          </span>
          <span className="w-8 h-px bg-[#F59E0B]/50" />
        </div>
        <h2 className="font-heading font-black text-2xl md:text-3xl text-white mb-4 leading-tight">
          {service.title}
        </h2>
        <p className="text-white/50 leading-relaxed mb-6">{service.description}</p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {service.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle size={15} className="text-[#F59E0B] mt-0.5 shrink-0" />
              <span className="text-white/60 text-sm">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive architectural and engineering solutions for complex projects across Ethiopia and beyond."
        breadcrumbs={[{ label: 'Services' }]}
        backgroundImage="https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-20">
            <p className="section-tag">Our Expertise</p>
            <h2 className="section-title mb-4">
              What We <span className="text-gradient">Deliver</span>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              From visionary concept to successful completion, our expert teams deliver exceptional results across all disciplines of architecture and engineering.
            </p>
          </div>

          <div className="space-y-24">
            {services.map((service, i) => (
              <ServiceBlock key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
