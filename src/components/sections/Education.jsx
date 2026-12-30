import React from 'react';
import { GraduationCap, Award, Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { educationData, certificationsData } from '../../data/portfolioData';

export default function Education() {
  const primaryCredentials = educationData.filter((e) => e.featured);
  const schooling = educationData.filter((e) => !e.featured);

  return (
    <section id="education" className="py-8 md:py-10 relative bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-mono font-bold mb-1.5 uppercase tracking-wider shadow-xs">
            <GraduationCap className="w-3 h-3" />
            <span>CREDENTIALS</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Education & <span className="text-slate-500">Certifications</span>
          </h2>
        </div>

        {/* Equal-Tier Primary Credentials (B.Tech & Entri Data Science Program) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          {primaryCredentials.map((item, idx) => {
            const Icon = item.icon === 'GraduationCap' ? GraduationCap : Award;
            return (
              <div
                key={idx}
                className="minimal-card p-5 bg-slate-50 border-2 border-slate-900 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-2.5">
                      <div className="p-2 rounded-xl bg-slate-900 text-white shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-black text-slate-900 leading-snug">
                          {item.degree}
                        </h3>
                        <div className="text-xs font-semibold text-slate-700 mt-0.5">
                          {item.institution}
                        </div>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-mono font-bold shrink-0">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed mb-3">
                    {item.details}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-slate-700 flex items-center gap-1 font-bold">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    {item.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-bold">
                    {item.grade}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Certifications & Prior Schooling */}
        <div id="certifications" className="scroll-mt-24">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold mb-2.5">
            Certifications
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="minimal-card p-3.5 bg-white border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="text-[10px] font-mono text-slate-500 font-bold">{cert.year}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug mb-1">
                    {cert.title}
                  </h3>
                  <div className="text-[11px] text-slate-600 leading-snug">
                    {cert.issuer}
                  </div>
                </div>

                <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-emerald-700 font-bold truncate">
                    {cert.credential}
                  </span>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-slate-900"
                      aria-label={`Verify ${cert.title}`}
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {schooling.map((item, idx) => (
            <div
              key={idx}
              className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-slate-900">{item.degree}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600">{item.institution}, {item.location}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600 font-bold">
                <span>{item.grade}</span>
                <span className="text-slate-400">·</span>
                <span>{item.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
