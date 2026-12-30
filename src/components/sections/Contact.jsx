import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MapPin, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../SocialIcons';
import confetti from 'canvas-confetti';
import { personalInfo } from '../../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, submitted: false, error: false });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus({ submitting: true, submitted: false, error: false });

    try {
      const isPlaceholder = personalInfo.formspreeEndpoint.includes('your_form_id');

      if (!isPlaceholder) {
        const response = await fetch(personalInfo.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          setStatus({ submitting: false, submitted: true, error: false });
          setFormData({ name: '', email: '', message: '' });
          confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
        } else {
          throw new Error('Submission failed');
        }
      } else {
        setTimeout(() => {
          setStatus({ submitting: false, submitted: true, error: false });
          setFormData({ name: '', email: '', message: '' });
          confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
        }, 600);
      }
    } catch {
      setStatus({ submitting: false, submitted: false, error: true });
    }
  };

  return (
    <section id="contact" className="py-8 md:py-10 relative bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 text-[11px] font-mono font-bold mb-1.5 uppercase tracking-wider shadow-xs">
            <Mail className="w-3 h-3" />
            <span>CONTACT</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Get in <span className="text-slate-500">Touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Direct Contact Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <p className="text-slate-600 text-xs leading-relaxed mb-2">
                Open to AI Engineer, ML Engineer, Data Science, and Data Analyst roles.
              </p>

              <a
                href={personalInfo.social.emailLink}
                className="minimal-card p-3 flex items-center gap-3 bg-white border border-slate-200 group"
              >
                <div className="p-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 font-bold">Email</div>
                  <div className="text-xs font-bold text-slate-900">{personalInfo.email}</div>
                </div>
              </a>

              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="minimal-card p-3 flex items-center gap-3 bg-white border border-slate-200 group"
              >
                <div className="p-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 font-bold">LinkedIn</div>
                  <div className="text-xs font-bold text-slate-900">harigovindp2004</div>
                </div>
              </a>

              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="minimal-card p-3 flex items-center gap-3 bg-white border border-slate-200 group"
              >
                <div className="p-2 rounded-lg bg-slate-50 text-slate-900 border border-slate-200 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 font-bold">GitHub</div>
                  <div className="text-xs font-bold text-slate-900">github.com/Haariiiii</div>
                </div>
              </a>
            </div>

            <div className="px-3 py-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 text-[11px] font-mono text-slate-600 font-bold">
              <MapPin className="w-3.5 h-3.5 text-slate-900 shrink-0" />
              <span>{personalInfo.location} · Open to Relocation</span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="minimal-card p-5 bg-white border border-slate-200">
              {status.submitted ? (
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center text-center space-y-2">
                  <CheckCircle2 className="w-9 h-9 text-emerald-600" />
                  <h3 className="text-base font-black text-slate-900">Message Sent!</h3>
                  <p className="text-xs text-slate-600 max-w-md font-mono">
                    Thank you for reaching out. I'll reply as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus({ submitting: false, submitted: false, error: false })}
                    className="text-xs font-mono text-slate-900 font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 text-xs transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 text-xs transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold mb-1">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Role opportunity, collaboration, or question..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 text-xs transition-all resize-none font-medium"
                    ></textarea>
                  </div>

                  {status.error && (
                    <div className="p-2 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Couldn't send message. Please email directly instead.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status.submitting}
                    className="w-full py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {status.submitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
