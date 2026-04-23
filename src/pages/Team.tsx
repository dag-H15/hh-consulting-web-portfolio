import { useEffect, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';
import { teamMembers } from '../data/team';

function TeamCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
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
          }, (index % 3) * 120);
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
      className="group bg-white/5 border border-white/10 rounded-lg overflow-hidden
      hover:border-[#F59E0B]/30 hover:shadow-2xl hover:shadow-[#F59E0B]/5
      transition-all duration-500"
      style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.3s' }}
    >
      <div className="relative overflow-hidden h-72">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-[#0B0F19]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <span className="bg-[#F59E0B] text-[#0B0F19] text-xs font-bold px-3 py-1 rounded-sm font-heading tracking-wider uppercase">
            {member.department}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-heading font-bold text-white text-lg mb-1 group-hover:text-[#F59E0B] transition-colors duration-300">
          {member.name}
        </h3>
        <p className="text-[#F59E0B] text-sm font-heading font-semibold tracking-wide mb-3">
          {member.role}
        </p>
        <p className="text-white/40 text-sm leading-relaxed">
          {member.bio}
        </p>
      </div>
    </div>
  );
}

export default function Team() {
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageHeader
        title="Our Team"
        subtitle="Meet the talented architects, engineers, and specialists who bring our projects to life."
        breadcrumbs={[{ label: 'Team' }]}
        backgroundImage="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="section-padding">
        <div className="container-max">
          <div
            ref={headerRef}
            className="text-center mb-16"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
          >
            <p className="section-tag">Our People</p>
            <h2 className="section-title mb-4">
              The Minds Behind Our{' '}
              <span className="text-gradient">Excellence</span>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              Our diverse team of over 50 professionals brings together expertise in architecture, structural engineering, MEP, project management, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {teamMembers.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} />
            ))}
          </div>

          <div className="bg-[#1E3A8A]/20 border border-[#1E3A8A]/40 rounded-xl p-10 text-center">
            <div className="max-w-2xl mx-auto">
              <p className="section-tag mb-4">Our Culture</p>
              <h3 className="font-heading font-black text-2xl md:text-3xl text-white mb-4">
                We Build More Than Structures
              </h3>
              <p className="text-white/50 leading-relaxed mb-2">
                At HH Consulting, we don't just build structures — we build relationships, inspire creativity, and nurture a family-like environment where every team member thrives.
              </p>
              <p className="text-white/40 text-sm italic leading-relaxed">
                Our annual team events reflect our commitment to work-life balance, employee well-being, and a vibrant company culture.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
