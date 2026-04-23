import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; path?: string }[];
  backgroundImage?: string;
}

export default function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  backgroundImage = 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1920',
}: PageHeaderProps) {
  return (
    <section className="relative pt-40 pb-24 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-[#0B0F19]/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/50 via-transparent to-[#0B0F19]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <nav className="flex items-center gap-2 text-white/40 text-sm font-heading mb-6">
          <Link to="/" className="hover:text-[#F59E0B] transition-colors">Home</Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              <ChevronRight size={14} />
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-[#F59E0B] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#F59E0B]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="w-12 h-0.5 bg-[#F59E0B] mb-4" />
        <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
          {title}
        </h1>
        <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
