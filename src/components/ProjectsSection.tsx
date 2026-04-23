import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, DollarSign } from 'lucide-react';
import { useEffect, useRef } from 'react';

const featuredProjects = [
  {
    name: 'Kebede Mixed Use G+34',
    location: 'Addis Ababa',
    category: 'Building Design',
    cost: '6.6 Billion ETB',
    image: 'https://images.pexels.com/photos/2096578/pexels-photo-2096578.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Dr. Ali Birra General Hospital',
    location: 'Haramaya, Ethiopia',
    category: 'Healthcare',
    cost: '2.83 Billion ETB',
    image: 'https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Churchill Hotel',
    location: 'Addis Ababa',
    category: 'Hospitality',
    cost: '1.3 Billion ETB',
    image: 'https://images.pexels.com/photos/1838640/pexels-photo-1838640.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Axum International Airport',
    location: 'Axum, Tigray',
    category: 'Terminal Design',
    cost: '290 Million ETB',
    image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Bule Hora Intl. Stadium',
    location: 'Bulehora, Oromia',
    category: 'Infrastructure',
    cost: '4 Billion ETB',
    image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Tiya-Suten Heritage Park',
    location: 'Tiya Town',
    category: 'UNESCO Heritage',
    cost: 'Government Contract',
    image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

function ProjectCard({ project, index }: { project: typeof featuredProjects[0]; index: number }) {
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
      className="project-card group relative overflow-hidden rounded-lg bg-white/5 border border-white/10 cursor-pointer"
      style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
    >
      <div className="relative overflow-hidden h-64">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700"
          loading="lazy"
        />
        <div
          className="project-overlay absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/60 to-transparent
          opacity-60 group-hover:opacity-90 transition-opacity duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-[#F59E0B] text-[#0B0F19] text-xs font-bold px-3 py-1 rounded-sm font-heading tracking-wider uppercase">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-heading font-bold text-white text-lg mb-3 group-hover:text-[#F59E0B] transition-colors duration-300 leading-tight">
          {project.name}
        </h3>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-white/50 text-sm">
            <MapPin size={13} className="text-[#F59E0B] shrink-0" />
            {project.location}
          </div>
          <div className="flex items-center gap-1 text-white/40 text-xs">
            <DollarSign size={11} />
            {project.cost}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[#F59E0B] text-sm font-semibold font-heading
        opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
          View Project
          <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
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
    <section className="section-padding bg-[#0D1321]">
      <div className="container-max">
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6"
          style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
        >
          <div>
            <p className="section-tag">Our Work</p>
            <h2 className="section-title">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <Link
            to="/projects"
            className="flex items-center gap-2 text-[#F59E0B] font-semibold font-heading text-sm
            hover:gap-4 transition-all duration-300 shrink-0"
          >
            View All Projects
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
