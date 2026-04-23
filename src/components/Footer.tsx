import { Link } from 'react-router-dom';
import { Building2, MapPin, Phone, Mail, Globe, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Team', path: '/team' },
    { label: 'Projects', path: '/projects' },
    { label: 'Contact', path: '/contact' },
  ],
  services: [
    { label: 'Architectural Design', path: '/services' },
    { label: 'Infrastructure', path: '/services' },
    { label: 'Terminal Design', path: '/services' },
    { label: 'Road Works', path: '/services' },
    { label: 'Feasibility Studies', path: '/services' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0D1321] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#1E3A8A] rounded-sm flex items-center justify-center">
                <Building2 size={26} className="text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-base font-heading tracking-wide">HH CONSULTING</span>
                <span className="text-[#F59E0B] text-[10px] tracking-widest uppercase">Architects & Engineers</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              A multidisciplinary firm based in Ethiopia, dedicated to providing innovative, sustainable, and integrated solutions in architecture and engineering.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Youtube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-white/5 border border-white/10 rounded-sm flex items-center justify-center
                  hover:bg-[#F59E0B] hover:border-[#F59E0B] hover:text-[#0B0F19] text-white/60 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold font-heading text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#F59E0B]"></span>
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-white/50 text-sm hover:text-[#F59E0B] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-[#F59E0B] transition-all duration-300 overflow-hidden"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-heading text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#F59E0B]"></span>
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-white/50 text-sm hover:text-[#F59E0B] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-[#F59E0B] transition-all duration-300 overflow-hidden"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-heading text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#F59E0B]"></span>
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-[#F59E0B] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm leading-relaxed">
                  Ethiopia, Addis Ababa,<br />22 Mazoriya, Efrata Building, 3rd Floor
                </span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone size={16} className="text-[#F59E0B] mt-0.5 shrink-0" />
                <div className="text-white/50 text-sm space-y-0.5">
                  <div>011 8683830 / 011 6672951</div>
                  <div>+251 913 592 121</div>
                  <div>+251 966 935 979</div>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Mail size={16} className="text-[#F59E0B] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm break-all">
                  hhconsultingarchitectengineers@gmail.com
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Globe size={16} className="text-[#F59E0B] shrink-0" />
                <span className="text-white/50 text-sm">hhconsultinget.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} HH Consulting Architects & Engineers PLC. All rights reserved.
          </p>
          <p className="text-[#F59E0B]/60 text-sm font-heading italic">
            "We create with heart, and build with mind"
          </p>
        </div>
      </div>
    </footer>
  );
}
