import { useState, useRef, useEffect } from 'react';
import { MapPin, Phone, Mail, Globe, Send, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Office',
    lines: [
      'Ethiopia, Addis Ababa',
      '22 Mazoriya, Efrata Building, 3rd Floor',
    ],
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    lines: ['011 8683830', '011 6672951', '+251 913 592 121', '+251 966 935 979'],
  },
  {
    icon: Mail,
    title: 'Email Addresses',
    lines: ['hhconsultingarchitectengineers@gmail.com', 'haylah@yahoo.co'],
  },
  {
    icon: Globe,
    title: 'Website',
    lines: ['hhconsultinget.com'],
  },
];

function AnimatedBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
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
          }, delay);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
    >
      {children}
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass = `w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white text-sm
  placeholder-white/30 focus:outline-none focus:border-[#F59E0B] focus:bg-white/8
  transition-all duration-300`;

  return (
    <>
      <PageHeader
        title="Get In Touch"
        subtitle="Ready to start your next project? We'd love to hear from you. Let's create something extraordinary together."
        breadcrumbs={[{ label: 'Contact' }]}
        backgroundImage="https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <AnimatedBlock delay={0}>
              <p className="section-tag">Contact Us</p>
              <div className="gold-line" />
              <h2 className="font-heading font-black text-3xl md:text-4xl text-white mb-4 leading-tight">
                Let's Discuss Your{' '}
                <span className="text-gradient">Project</span>
              </h2>
              <p className="text-white/50 leading-relaxed mb-10">
                For any international projects, we are your dedicated global partner in design and construction supervision. Reach out today.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 bg-[#1E3A8A]/40 border border-[#1E3A8A] rounded-sm
                    flex items-center justify-center shrink-0 group-hover:bg-[#F59E0B]
                    group-hover:border-[#F59E0B] transition-all duration-300">
                      <item.icon size={20} className="text-[#F59E0B] group-hover:text-[#0B0F19] transition-colors duration-300" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white text-sm mb-1">{item.title}</h4>
                      {item.lines.map((line, j) => (
                        <p key={j} className="text-white/40 text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-lg">
                <p className="text-[#F59E0B] font-heading font-bold text-sm tracking-widest uppercase mb-2">
                  Worldwide Consulting
                </p>
                <p className="text-white/60 text-sm leading-relaxed">
                  For any international projects, we are your dedicated global partner in design and construction supervision. We serve clients across Ethiopia, Djibouti, and beyond.
                </p>
              </div>
            </AnimatedBlock>

            <AnimatedBlock delay={200}>
              <div className="bg-white/5 border border-white/10 rounded-xl p-8 md:p-10">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-[#F59E0B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} className="text-[#F59E0B]" />
                    </div>
                    <h3 className="font-heading font-black text-2xl text-white mb-3">Message Sent!</h3>
                    <p className="text-white/50 leading-relaxed">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' }); }}
                      className="mt-8 btn-primary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-heading font-black text-xl text-white mb-8">Send Us a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-white/50 text-xs font-heading font-semibold tracking-widest uppercase mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-white/50 text-xs font-heading font-semibold tracking-widest uppercase mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your@email.com"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-white/50 text-xs font-heading font-semibold tracking-widest uppercase mb-2">
                            Company
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your company"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-white/50 text-xs font-heading font-semibold tracking-widest uppercase mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+251..."
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-white/50 text-xs font-heading font-semibold tracking-widest uppercase mb-2">
                          Service of Interest
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`${inputClass} appearance-none`}
                        >
                          <option value="" className="bg-[#0B0F19]">Select a service...</option>
                          <option value="architectural" className="bg-[#0B0F19]">Architectural & Engineering Design</option>
                          <option value="urban" className="bg-[#0B0F19]">Urban & Environmental Services</option>
                          <option value="infrastructure" className="bg-[#0B0F19]">Infrastructure & Civil Engineering</option>
                          <option value="terminal" className="bg-[#0B0F19]">Terminal Design</option>
                          <option value="supervision" className="bg-[#0B0F19]">Construction Supervision & PM</option>
                          <option value="feasibility" className="bg-[#0B0F19]">Feasibility Study & EIA</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-white/50 text-xs font-heading font-semibold tracking-widest uppercase mb-2">
                          Message *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          placeholder="Tell us about your project..."
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#F59E0B] text-[#0B0F19] font-bold py-4 text-sm
                        font-heading tracking-wider uppercase rounded-sm hover:bg-[#fbbf24]
                        transition-all duration-300 flex items-center justify-center gap-2
                        disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <span className="w-4 h-4 border-2 border-[#0B0F19]/30 border-t-[#0B0F19] rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </AnimatedBlock>
          </div>
        </div>
      </section>
    </>
  );
}
