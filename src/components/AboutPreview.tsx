import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

const highlights = [
  'Multidisciplinary firm based in Ethiopia',
  'Visionary design with technical excellence',
  'Delivering impactful projects across Ethiopia & beyond',
  'Innovation, sustainability, and integrity',
];

export default function AboutPreview() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [leftRef.current, rightRef.current];
    elements.forEach((el) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    });
  }, []);

  return (
    <section className="section-padding overflow-hidden">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            ref={leftRef}
            className="relative"
            style={{ opacity: 0, transform: 'translateX(-50px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}
          >
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="HH Consulting team at work"
                className="w-full h-[500px] object-cover rounded-lg"
                loading="lazy"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-[#0B0F19]/60 to-transparent" />

              <div className="absolute -bottom-8 -right-8 bg-[#1E3A8A] text-white p-6 rounded-lg shadow-2xl">
                <div className="font-black text-4xl font-heading mb-1">15<span className="text-[#F59E0B]">+</span></div>
                <div className="text-sm font-heading tracking-widest uppercase text-white/70">Years of Excellence</div>
              </div>

              <div className="absolute top-6 -left-6 bg-[#F59E0B] text-[#0B0F19] p-4 rounded-sm shadow-xl">
                <div className="font-black text-2xl font-heading">100<span className="">+</span></div>
                <div className="text-xs font-heading font-bold tracking-widest uppercase">Projects</div>
              </div>
            </div>
          </div>

          <div
            ref={rightRef}
            style={{ opacity: 0, transform: 'translateX(50px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}
          >
            <p className="section-tag">Who We Are</p>
            <div className="gold-line" />
            <h2 className="font-heading font-black text-3xl md:text-4xl text-white mb-6 leading-tight">
              A Global Partner in{' '}
              <span className="text-gradient">Design & Engineering</span>
            </h2>

            <p className="text-white/60 leading-relaxed mb-4">
              HH Consulting Architects and Engineers PLC is a multidisciplinary firm based in Ethiopia, dedicated to providing innovative, sustainable, and integrated solutions in architecture and engineering.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              We combine visionary design with technical excellence to deliver impactful and resilient projects across Ethiopia and beyond. Our designs are not merely buildings — they are dynamic narratives of culture, resilience, and progress.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-[#F59E0B] mt-0.5 shrink-0" />
                  <span className="text-white/70 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/about"
              className="group btn-primary flex items-center gap-2 w-fit"
            >
              Learn More About Us
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
