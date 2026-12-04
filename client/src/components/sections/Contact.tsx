import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { PERSONAL_INFO } from '../../lib/constants';
import { Mail, Send, MapPin, Globe, CheckCircle2, Phone } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // TODO: To make this work, get your free access key from https://web3forms.com/
          // and replace the string below with your key.
          access_key: "30de3051-1d03-443a-bcf2-69efc84dffb6", 
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        reset();
      } else {
        alert("Something went wrong! Please try again.");
      }
    } catch (error) {
      alert("Something went wrong! Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="15 // GET IN TOUCH"
        title="Let's build something extraordinary together"
        subtitle="Have a vision for a new product, architectural consultation, or executive senior role? Drop me a message below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <RevealOnScroll>
            <GlassCard className="p-8 space-y-6 border border-indigo-500/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 font-mono">Direct Communication</h4>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-lg font-bold text-white hover:text-indigo-400 transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              {PERSONAL_INFO.phone && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-400 font-mono">Phone</h4>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-base font-bold text-white hover:text-rose-400 transition-colors">
                      +91 {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 font-mono">Location Base</h4>
                  <p className="text-base font-bold text-white">{PERSONAL_INFO.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 font-mono">Availability</h4>
                  <p className="text-base font-bold text-emerald-400">Open for Global Consulting &amp; Remote Roles</p>
                </div>
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7">
          <RevealOnScroll delay={0.2}>
            <GlassCard className="p-8 sm:p-10 border border-white/10">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out. Your message has been sent, and I will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full glass-card hover:bg-white/10 text-xs font-mono text-indigo-400 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">Your Name</label>
                      <input
                        {...register('name')}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                      {errors.name && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">Your Email</label>
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                      {errors.email && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">Subject</label>
                    <input
                      {...register('subject')}
                      placeholder="System Architecture / Consultation Request"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                    {errors.subject && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">Message</label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      placeholder="Tell me about your project scope, timeline, and architectural requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    />
                    {errors.message && <p className="text-xs text-rose-400 mt-1 font-mono">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Sending Message..." : "Send Message"}</span>
                  </button>
                </form>
              )}
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
