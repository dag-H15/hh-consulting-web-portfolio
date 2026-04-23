import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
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
    <section className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-[#0B0F19]/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/60 to-[#0B0F19]/80" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div
          ref={ref}
          style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}
        >
          <p className="section-tag mb-4">Ready to Build?</p>
          <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
            Let's Build Something{' '}
            <span className="text-gradient">Extraordinary</span>{' '}
            Together
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            For any international projects, we are your dedicated global partner in design and construction supervision. Contact us to start your project today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="group bg-[#F59E0B] text-[#0B0F19] font-bold px-10 py-4 text-sm
              font-heading tracking-wider uppercase rounded-sm hover:bg-[#fbbf24]
              transition-all duration-300 flex items-center justify-center gap-2"
            >
              Start Your Project
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <a
              href="tel:+251913592121"
              className="border border-white/40 text-white font-bold px-10 py-4 text-sm
              font-heading tracking-wider uppercase rounded-sm hover:border-[#F59E0B]
              hover:text-[#F59E0B] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
