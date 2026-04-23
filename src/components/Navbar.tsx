import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Building2 } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Team', path: '/team' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0B0F19]/95 backdrop-blur-md border-b border-white/5 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#1E3A8A] rounded-sm flex items-center justify-center group-hover:bg-[#F59E0B] transition-colors duration-300">
            <Building2 size={22} className="text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-white font-bold text-base font-heading tracking-wide">HH CONSULTING</span>
            <span className="text-[#F59E0B] text-[10px] tracking-widest uppercase">Architects & Engineers</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link text-sm font-medium tracking-wide transition-colors duration-200 font-heading ${
                location.pathname === link.path
                  ? 'text-[#F59E0B] active'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-[#F59E0B] text-[#0B0F19] font-bold px-5 py-2 text-sm rounded-sm
            hover:bg-[#fbbf24] transition-all duration-300 font-heading tracking-wider uppercase"
          >
            Get In Touch
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2 rounded-sm hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`lg:hidden fixed inset-0 top-0 bg-[#0B0F19]/98 backdrop-blur-xl z-40 flex flex-col transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1E3A8A] rounded-sm flex items-center justify-center">
              <Building2 size={22} className="text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-base font-heading">HH CONSULTING</span>
              <span className="text-[#F59E0B] text-[10px] tracking-widest uppercase">Architects & Engineers</span>
            </div>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white p-2 hover:bg-white/10 rounded-sm"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col justify-center flex-1 px-8 gap-2">
          {navLinks.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-2xl font-bold font-heading py-4 border-b border-white/10 transition-all duration-300
              hover:text-[#F59E0B] hover:pl-4 ${
                location.pathname === link.path ? 'text-[#F59E0B]' : 'text-white'
              }`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-6 bg-[#F59E0B] text-[#0B0F19] font-bold py-4 text-center text-lg
            rounded-sm hover:bg-[#fbbf24] transition-all duration-300 font-heading tracking-wider uppercase"
          >
            Get In Touch
          </Link>
        </div>

        <div className="px-8 py-6 text-white/40 text-sm font-heading">
          We create with heart, and build with mind
        </div>
      </div>
    </nav>
  );
}
