import { useEffect, useRef } from 'react';

const clients = [
  'Ethiopian Airlines Group',
  'Haramaya University',
  'Ali Birra Foundation',
  'Bule Hora University',
  'Central Ethiopia Regional Govt',
  'Ramada Hotels',
  'Elsewedy Electric',
  'Institut Africain de Djibouti',
];

export default function ClientsSection() {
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 bg-[#0D1321] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
        >
          <p className="text-center text-white/30 text-xs font-heading tracking-widest uppercase mb-10">
            Trusted By Leading Organizations
          </p>
          <div className="overflow-hidden">
            <div className="flex gap-12 flex-wrap justify-center items-center">
              {clients.map((client, i) => (
                <div
                  key={i}
                  className="text-white/25 font-heading font-bold text-sm tracking-widest uppercase
                  hover:text-[#F59E0B] transition-colors duration-300 cursor-default whitespace-nowrap"
                >
                  {client}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
