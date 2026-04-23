import { Target, Eye, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'HH Consulting is driven by a passion for automated project management solutions with architectural and civil engineering services. We implement innovative ideas across multiple services to contribute towards promoting efficient and economical project management and quality control solutions.',
  },
  {
    icon: Eye,
    title: 'Vision',
    description: 'We strive to achieve innovative project management and quality control solutions for the local construction industry. We implement proper contract administration and design supervision methods by creating a partnership and creative working environment.',
  },
  {
    icon: Star,
    title: 'Values',
    description: 'Appropriate usage of time, developing the behavioral qualities of a good entrepreneurship, and serving customers with kindness and dedication. We believe in excellence, integrity, sustainability, and community impact.',
  },
];

const expertise = [
  {
    category: 'Architectural & Engineering Design',
    items: ['Architectural Design', 'Structural Engineering', 'Electrical & Mechanical Systems', 'Sanitary & Plumbing'],
  },
  {
    category: 'Urban & Environmental Service',
    items: ['Urban & Regional Master Plans', 'Environmental Impact Assessments', 'Landscape Architecture', 'Topographic Surveys'],
  },
  {
    category: 'Feasibility & Planning',
    items: ['Feasibility Studies', 'Strategic Planning', 'Concept Development', 'Cost Estimations'],
  },
  {
    category: 'Construction Supervision & PM',
    items: ['Contract Administration', 'Quality Control', 'Site Supervision', 'Project Scheduling'],
  },
  {
    category: 'Infrastructure & Civil Engineering',
    items: ['Road & Highway Design', 'Bridge Structures', 'Irrigation Engineering', 'Infrastructure Planning'],
  },
];

function AnimatedBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, delay);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
    >
      {children}
    </div>
  );
}

export default function About() {
  return (
    <>
      <PageHeader
        title="About HH Consulting"
        subtitle="A multidisciplinary firm dedicated to innovative, sustainable, and integrated solutions in architecture and engineering."
        breadcrumbs={[{ label: 'About' }]}
        backgroundImage="https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <AnimatedBlock delay={0}>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="HH Consulting - Engineering Excellence"
                  className="w-full h-[500px] object-cover rounded-lg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/60 to-transparent rounded-lg" />
                <div className="absolute bottom-8 left-8 right-8 bg-[#0B0F19]/90 backdrop-blur-sm border border-[#F59E0B]/20 rounded-lg p-6">
                  <p className="text-[#F59E0B] font-heading font-bold text-sm tracking-widest uppercase mb-2">Our Identity</p>
                  <p className="text-white font-heading font-black text-xl leading-tight">
                    "We create with heart, and build with mind"
                  </p>
                </div>
              </div>
            </AnimatedBlock>

            <AnimatedBlock delay={200}>
              <p className="section-tag">Who We Are</p>
              <div className="gold-line" />
              <h2 className="font-heading font-black text-3xl md:text-4xl text-white mb-6 leading-tight">
                Building Ethiopia's Future,{' '}
                <span className="text-gradient">One Project at a Time</span>
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  HH Consulting Architects and Engineers PLC is a multidisciplinary firm based in Ethiopia, dedicated to providing innovative, sustainable, and integrated solutions in architecture and engineering.
                </p>
                <p>
                  We combine visionary design with technical excellence to deliver impactful and resilient projects across Ethiopia and beyond. Our approach balances aesthetics, function, and environmental responsibility.
                </p>
                <p>
                  We work closely with clients, stakeholders, and communities to ensure every project meets technical, regulatory, and social expectations. For any international projects, we are your dedicated global partner.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 mt-8">
                {[
                  { value: '15+', label: 'Years Experience' },
                  { value: '100+', label: 'Projects Completed' },
                  { value: '50+', label: 'Team Members' },
                  { value: '5', label: 'Countries Served' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-4">
                    <div className="font-heading font-black text-3xl text-[#F59E0B] mb-1">{stat.value}</div>
                    <div className="text-white/50 text-sm font-heading">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedBlock>
          </div>

          <div className="mb-24">
            <AnimatedBlock>
              <div className="text-center mb-16">
                <p className="section-tag">Our Foundation</p>
                <h2 className="section-title">
                  Mission, Vision &{' '}
                  <span className="text-gradient">Values</span>
                </h2>
              </div>
            </AnimatedBlock>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((val, i) => (
                <AnimatedBlock key={i} delay={i * 150}>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-8 hover:border-[#F59E0B]/30 transition-all duration-300 h-full">
                    <div className="w-14 h-14 bg-[#1E3A8A]/40 border border-[#1E3A8A] rounded-sm flex items-center justify-center mb-6">
                      <val.icon size={26} className="text-[#F59E0B]" />
                    </div>
                    <h3 className="font-heading font-bold text-white text-xl mb-4">{val.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{val.description}</p>
                  </div>
                </AnimatedBlock>
              ))}
            </div>
          </div>

          <div className="mb-24">
            <AnimatedBlock>
              <div className="text-center mb-16">
                <p className="section-tag">Our Expertise</p>
                <h2 className="section-title">
                  Areas of <span className="text-gradient">Excellence</span>
                </h2>
              </div>
            </AnimatedBlock>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {expertise.map((area, i) => (
                <AnimatedBlock key={i} delay={i * 100}>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6 hover:border-[#F59E0B]/20 transition-all duration-300">
                    <h3 className="font-heading font-bold text-[#F59E0B] text-sm tracking-widest uppercase mb-4">
                      {area.category}
                    </h3>
                    <ul className="space-y-2">
                      {area.items.map((item, j) => (
                        <li key={j} className="flex items-center gap-2 text-white/50 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]/60 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedBlock>
              ))}
            </div>
          </div>

          <AnimatedBlock>
            <div className="bg-[#1E3A8A]/20 border border-[#1E3A8A]/40 rounded-xl p-10 md:p-16 text-center">
              <p className="section-tag mb-4">Our Approach</p>
              <h2 className="font-heading font-black text-3xl md:text-4xl text-white mb-6 leading-tight">
                Committed to Excellence,<br />
                <span className="text-gradient">Sustainability & Innovation</span>
              </h2>
              <p className="text-white/50 max-w-2xl mx-auto leading-relaxed mb-8">
                Our designs balance aesthetics, function, and environmental responsibility. We work closely with clients, stakeholders, and communities to ensure every project meets technical, regulatory, and social expectations.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2 group">
                Partner With Us
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedBlock>
        </div>
      </section>

      <CTASection />
    </>
  );
}
