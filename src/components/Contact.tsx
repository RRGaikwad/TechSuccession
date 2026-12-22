import { useState, useEffect } from 'react';
import { Send, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';

export default function Contact() {
  const { contactInfo } = usePortfolio();
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    requirement: '',
    budget: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  useEffect(() => {
    const checkAvailability = () => {
      const now = new Date();
      const currentTime = now.getHours() * 60 + now.getMinutes();

      const parseTime = (timeStr: string) => {
        const [time, period] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        return hours * 60 + minutes;
      };

      const startTime = parseTime(contactInfo.workHoursStart);
      const endTime = parseTime(contactInfo.workHoursEnd);

      if (startTime <= endTime) {
        setIsAvailable(currentTime >= startTime && currentTime <= endTime);
      } else {
        setIsAvailable(currentTime >= startTime || currentTime <= endTime);
      }
    };

    checkAvailability();
    const interval = setInterval(checkAvailability, 60000);
    return () => clearInterval(interval);
  }, [contactInfo.workHoursStart, contactInfo.workHoursEnd]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    const cleanName = formData.name.trim().slice(0, 80);
    const cleanBusiness = formData.business.trim().slice(0, 100);
    const cleanReq = formData.requirement.trim().slice(0, 1000);
    if (!cleanName || !cleanBusiness || !cleanReq) return;

    trackEvent('form_submit', { label: `Requirement Form - ${cleanBusiness}` });
    const message = `Hi! I'm ${cleanName} from ${cleanBusiness}.\n\nRequirement: ${cleanReq}\nBudget: ${formData.budget || 'Not specified'}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/91${contactInfo.whatsapp}?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="pt-20 md:pt-28 pb-32 md:pb-36 relative bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full pill-badge text-brand text-sm font-semibold mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ink mb-4 tracking-tight">
            Let's Build <span className="text-brand">Something Great</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-2xl mx-auto">
            Tell us about your project and we'll get back to you within {contactInfo.responseTime}.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="card-surface rounded-3xl p-6 md:p-10">
              <h3 className="text-2xl font-bold text-ink font-heading mb-6">
                Send Us Your Requirement
              </h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/15 flex items-center justify-center mb-4">
                    <span className="text-4xl">✅</span>
                  </div>
                  <h4 className="text-xl font-bold text-ink mb-2">Message Sent!</h4>
                  <p className="text-ink-muted">We'll get back to you within {contactInfo.responseTime} via WhatsApp.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-2">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        maxLength={80}
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-canvas border border-border-warm rounded-xl text-ink placeholder-ink-subtle focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-2">Business Name *</label>
                      <input
                        type="text"
                        name="business"
                        required
                        maxLength={100}
                        value={formData.business}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-canvas border border-border-warm rounded-xl text-ink placeholder-ink-subtle focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
                        placeholder="Your Business"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-ink mb-2">Your Requirement *</label>
                    <textarea
                      name="requirement"
                      required
                      maxLength={1000}
                      rows={4}
                      value={formData.requirement}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-canvas border border-border-warm rounded-xl text-ink placeholder-ink-subtle focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all resize-none"
                      placeholder="Tell us about your project — what do you need?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-ink mb-3">Budget Range</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        'Under ₹10,000',
                        '₹10,000 - ₹25,000',
                        '₹25,000 - ₹50,000',
                        '₹50,000 - ₹1L',
                        '₹1L+',
                        'Not sure yet'
                      ].map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: range })}
                          className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all border cursor-pointer ${
                            formData.budget === range
                              ? 'bg-brand border-brand text-white shadow-md shadow-brand/20'
                              : 'bg-canvas border-border-warm text-ink-muted hover:bg-sand hover:border-brand/30 hover:text-ink'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand hover:bg-brand-hover text-white font-bold rounded-2xl shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/25 transition-all text-base cursor-pointer"
                  >
                    <Send className="w-5 h-5" />
                    Send via WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card-surface rounded-2xl p-6">
              <h3 className="text-lg font-bold text-ink font-heading mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <a
                  href={`https://wa.me/91${contactInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { label: 'Contact Section' })}
                  className="flex items-center gap-3 text-ink hover:text-[#128C4A] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/12 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#16A34A]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">WhatsApp</div>
                    <div className="text-xs text-ink-muted">+91 {contactInfo.whatsapp}</div>
                  </div>
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  onClick={() => trackEvent('cta_click', { label: 'Email Link' })}
                  className="flex items-center gap-3 text-ink hover:text-brand transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-brand" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Email</div>
                    <div className="text-xs text-ink-muted">{contactInfo.email}</div>
                  </div>
                </a>
                <a
                  href={`tel:${contactInfo.phone.startsWith('+') ? contactInfo.phone.replace(/\s+/g, '') : `+91${contactInfo.phone.replace(/\s+/g, '')}`}`}
                  className="flex items-center gap-3 text-ink hover:text-brand transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-warm/12 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-amber-warm" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Phone</div>
                    <div className="text-xs text-ink-muted">{contactInfo.phone}</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-ink">
                  <div className="w-10 h-10 rounded-xl bg-sand flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-ink-muted" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Location</div>
                    <div className="text-xs text-ink-muted">{contactInfo.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-surface rounded-2xl p-6">
              <h3 className="text-lg font-bold text-ink font-heading mb-3">⏰ Response Time</h3>
              <p className="text-ink-muted text-sm leading-relaxed mb-4">
                We typically respond within <span className="text-ink font-semibold">{contactInfo.responseTime}</span> during our working hours (<span className="text-ink font-semibold">{contactInfo.workHoursStart}</span> to <span className="text-ink font-semibold">{contactInfo.workHoursEnd}</span>).
              </p>
              <div className="flex items-center gap-2 text-sm">
                <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${isAvailable ? 'bg-emerald-500' : 'bg-ink-subtle'}`} />
                <span className={`font-semibold ${isAvailable ? 'text-emerald-700' : 'text-ink-subtle'}`}>
                  {isAvailable ? 'Currently Available' : 'Currently Offline'}
                </span>
              </div>
            </div>

            <div className="rounded-2xl p-6 bg-emerald-50 border border-emerald-200">
              <h3 className="text-lg font-bold text-ink font-heading mb-3">💬 Prefer WhatsApp?</h3>
              <p className="text-ink-muted text-sm leading-relaxed mb-4">
                Most of our clients prefer chatting on WhatsApp. Quick, easy, and no formalities!
              </p>
              <a
                href={`https://wa.me/91${contactInfo.whatsapp}?text=Hi%2C%20I%20need%20a%20business%20app`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#1FB857] shadow-sm transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
