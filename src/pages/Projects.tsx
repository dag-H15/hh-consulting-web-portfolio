import { useState, useEffect, useRef } from 'react';
import { MapPin, DollarSign, Calendar, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';
import { projects, categories } from '../data/projects';

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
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
          }, (index % 3) * 100);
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
      className="project-card group bg-white/5 border border-white/10 rounded-lg overflow-hidden
      hover:border-[#F59E0B]/30 hover:shadow-2xl hover:shadow-[#F59E0B]/5
      transition-all duration-500"
      style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.3s' }}
    >
      <div className="relative overflow-hidden h-56">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700"
          loading="lazy"
        />
        <div className="project-overlay absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-transparent opacity-60 transition-opacity duration-500" />
        <div className="absolute top-4 left-4">
          <span className="bg-[#F59E0B] text-[#0B0F19] text-xs font-bold px-3 py-1 rounded-sm font-heading tracking-wider uppercase">
            {project.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-[#0B0F19]/80 text-white text-xs px-2 py-1 rounded-sm font-heading">
            {project.year}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-heading font-bold text-white text-lg mb-3 leading-tight
        group-hover:text-[#F59E0B] transition-colors duration-300">
          {project.name}
        </h3>

        <p className="text-white/40 text-sm leading-relaxed mb-5 line-clamp-2">
          {project.description}
        </p>

        <div className="space-y-2 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <MapPin size={12} className="text-[#F59E0B] shrink-0" />
            <span>{project.location}, {project.country}</span>
          </div>
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <DollarSign size={12} className="text-[#F59E0B] shrink-0" />
            <span>Project Value: {project.cost}</span>
          </div>
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <Users size={12} className="text-[#F59E0B] shrink-0" />
            <span>Client: {project.client}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = filterRef.current;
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
        title="Our Projects"
        subtitle="Explore our diverse portfolio of landmark projects across Ethiopia and internationally."
        breadcrumbs={[{ label: 'Projects' }]}
        backgroundImage="https://images.pexels.com/photos/1838640/pexels-photo-1838640.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="section-padding">
        <div className="container-max">
          <div
            ref={filterRef}
            className="flex flex-wrap justify-center gap-3 mb-16"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-sm font-heading font-semibold tracking-wider uppercase rounded-sm
                transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#F59E0B] text-[#0B0F19]'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:border-[#F59E0B] hover:text-[#F59E0B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-white/40">
              <p className="font-heading text-xl">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
