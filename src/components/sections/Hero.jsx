import React from 'react';
import { Mail, FileText, ArrowRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../SocialIcons';
import { personalInfo } from '../../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-24 pb-10 md:pt-28 md:pb-12 overflow-hidden bg-minimal-grid bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Profile Avatar Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative order-1 lg:order-2">
            <div className="relative group">
              <div className="absolute -inset-3 rounded-full bg-slate-200/50 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-52 h-52 sm:w-68 sm:h-68 lg:w-[340px] lg:h-[340px] rounded-full bg-white p-2 border-4 border-slate-200/90 shadow-xl overflow-hidden transition-transform duration-500 group-hover:scale-102">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center font-bold text-4xl font-mono text-slate-700 bg-slate-100 rounded-full">
                  HP
                </div>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest font-bold mb-1.5">
              {personalInfo.headline}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-2 leading-none">
              {personalInfo.name}
            </h1>

            <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-slate-700 mb-4 leading-snug">
              {personalInfo.title}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5 max-w-xl">
              {personalInfo.bio}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resumePath}
                download="Harigovind_P_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-xs sm:text-sm transition-all transform hover:-translate-y-0.5 shadow-sm"
              >
                <FileText className="w-4 h-4 text-slate-600" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 border-t border-slate-200/80 w-full">
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 transition-all"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.social.emailLink}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 transition-all"
                  aria-label="Email Contact"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 border-l border-slate-200 pl-4">
                <MapPin className="w-3.5 h-3.5 text-slate-700" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
