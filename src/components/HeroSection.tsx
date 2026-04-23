import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 parallax-hero"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2096578/pexels-photo-2096578.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
        }}
      />

      <div className="absolute inset-0 hero-overlay" />

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute border border-white/5 rounded-full"
            style={{
              width: `${400 + i * 200}px`,
              height: `${400 + i * 200}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: `pulse ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div
          className="transition-all duration-1000"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#F59E0B]"></span>
            <span className="text-[#F59E0B] text-sm font-semibold tracking-widest uppercase font-heading">
              HH Consulting Architects & Engineers PLC
            </span>
            <span className="w-8 h-px bg-[#F59E0B]"></span>
          </div>

          <h1 className="font-heading text-5xl md:text-6xl lg:text-8xl font-black text-white mb-4 leading-none tracking-tight">
            ENGINEERED
            <br />
            <span className="text-gradient">EXCELLENCE</span>
          </h1>

          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-4 font-light leading-relaxed">
            Worldwide Consulting. For any international projects, we are your dedicated global partner in design and construction supervision.
          </p>

          <p className="text-[#F59E0B]/80 text-base font-heading italic mb-10 tracking-wide">
            "We create with heart, and build with mind"
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/projects"
              className="group bg-[#F59E0B] text-[#0B0F19] font-bold px-8 py-4 text-sm
              font-heading tracking-wider uppercase rounded-sm hover:bg-[#fbbf24]
              transition-all duration-300 flex items-center justify-center gap-2"
            >
              Explore Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              to="/contact"
              className="border border-white/40 text-white font-bold px-8 py-4 text-sm
              font-heading tracking-wider uppercase rounded-sm hover:border-[#F59E0B]
              hover:text-[#F59E0B] transition-all duration-300 flex items-center justify-center"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div
          className="flex justify-center mt-16"
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 0.8s',
          }}
        >
          <a
            href="#services"
            className="flex flex-col items-center gap-2 text-white/40 hover:text-[#F59E0B] transition-colors duration-300 group"
          >
            <span className="text-xs tracking-widest uppercase font-heading">Scroll Down</span>
            <ChevronDown size={20} className="animate-bounce" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0B0F19] to-transparent" />
    </section>
  );
}
