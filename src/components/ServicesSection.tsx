import { Link } from 'react-router-dom';
import { Building2, Map, HardHat, Plane, ClipboardCheck, BarChart3, ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Map,
  Construction: HardHat,
  Plane,
  ClipboardCheck,
  BarChart3,
};

const services = [
  {
    title: 'Architectural & Engineering Design',
    description: 'Comprehensive building design integrating Ethiopian heritage with modern innovation.',
    icon: 'Building2',
    features: ['Architectural Design', 'Structural Engineering', 'MEP Systems', 'Sanitary Systems'],
  },
  {
    title: 'Urban & Environmental Services',
    description: 'Strategic planning and environmental solutions balancing development with ecology.',
    icon: 'Map',
    features: ['Urban Master Plans', 'Environmental Impact Assessment', 'Landscape Design', 'Topographic Surveys'],
  },
  {
    title: 'Infrastructure & Civil Engineering',
    description: 'Robust civil infrastructure connecting communities and powering economic growth.',
    icon: 'Construction',
    features: ['Road & Highway Design', 'Bridge Structures', 'Irrigation Systems', 'Infrastructure Planning'],
  },
  {
    title: 'Terminal Design',
    description: 'Airport and bus terminal designs blending cultural storytelling with functionality.',
    icon: 'Plane',
    features: ['Airport Terminal Design', 'Bus Terminal Design', 'Transportation Planning', 'Facility Management'],
  },
  {
    title: 'Construction Supervision & PM',
    description: 'End-to-end project management ensuring quality, compliance, and timely delivery.',
    icon: 'ClipboardCheck',
    features: ['Contract Administration', 'Quality Control', 'Site Supervision', 'Project Scheduling'],
  },
  {
    title: 'Feasibility Study & EIA',
    description: 'Rigorous analysis and environmental impact assessments for strategic decisions.',
    icon: 'BarChart3',
    features: ['Feasibility Studies', 'Strategic Planning', 'Cost Estimations', 'Environmental Policy'],
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = iconMap[service.icon] || Building2;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, index * 100);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="service-card group bg-white/5 border border-white/10 rounded-lg p-8
      hover:bg-white/8 hover:border-[#F59E0B]/30 hover:shadow-2xl hover:shadow-[#F59E0B]/5
      transition-all duration-500 cursor-pointer"
      style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.6s ease, transform 0.6s ease, background 0.3s, border-color 0.3s, box-shadow 0.3s' }}
    >
      <div
        className="service-icon-bg w-14 h-14 rounded-sm flex items-center justify-center mb-6
        bg-[#1E3A8A]/40 border border-[#1E3A8A] text-[#F59E0B]
        group-hover:bg-[#F59E0B] group-hover:border-[#F59E0B] group-hover:text-[#0B0F19]
        transition-all duration-300"
      >
        <Icon size={26} />
      </div>

      <h3 className="font-heading font-bold text-white text-lg mb-3 leading-tight group-hover:text-[#F59E0B] transition-colors duration-300">
        {service.title}
      </h3>

      <p className="text-white/50 text-sm leading-relaxed mb-5">
        {service.description}
      </p>

      <ul className="space-y-2 mb-6">
        {service.features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-white/40 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2 text-[#F59E0B] text-sm font-semibold font-heading
      opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
        Learn More
        <ArrowRight size={14} />
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="section-padding">
      <div className="container-max">
        <div
          ref={headerRef}
          className="text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
        >
          <p className="section-tag">What We Do</p>
          <h2 className="section-title mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            From visionary architectural design to complex civil engineering, we deliver comprehensive solutions that shape Ethiopia's built environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/services" className="btn-primary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
