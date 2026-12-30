import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Activity, Sparkles, Eye } from 'lucide-react';
import { GithubIcon } from '../SocialIcons';
import { projectsData } from '../../data/portfolioData';
import ProjectModal from '../ProjectModal';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Computer Vision', 'Generative AI & RAG', 'Data Science & ML', 'Data Analytics & BI'];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  const featuredProjects = filteredProjects.filter(p => p.featured);
  const otherProjects = filteredProjects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-8 md:py-10 relative bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 text-[11px] font-mono font-bold mb-1.5 uppercase tracking-wider shadow-xs">
            <FolderGit2 className="w-3 h-3" />
            <span>SELECTED WORK</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Featured <span className="text-slate-500">Projects</span>
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide transition-all ${
                activeFilter === cat
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Primary Project Spotlights */}
        {featuredProjects.length > 0 && (
          <div className="space-y-4 mb-5">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="minimal-card p-5 sm:p-6 border border-slate-300 shadow-sm bg-white"
              >
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 text-white flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {project.isNew ? 'PRIMARY • NEW' : 'PRIMARY'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-slate-100 border border-slate-200 text-slate-700 font-bold">
                    {project.category}
                  </span>
                  {project.date && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-white border border-slate-200 text-slate-500 font-bold">
                      {project.date}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  {/* Left Info */}
                  <div className="lg:col-span-7 flex flex-col">
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-3">
                      {project.tagline}
                    </p>

                    {project.spotlightMetrics && project.spotlightMetrics.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200 mb-3">
                        {project.spotlightMetrics.map((metric, mIdx) => (
                          <div key={mIdx}>
                            <div className="text-[10px] font-mono text-slate-500 font-bold">{metric.label}</div>
                            <div className={`text-sm font-extrabold font-mono ${metric.accent ? 'text-emerald-600' : 'text-slate-900'}`}>
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-mono font-bold text-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Breakdown</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-xs font-bold transition-all flex items-center gap-1.5"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-xs font-bold transition-all flex items-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Architecture Summary */}
                  {project.architecturePanel && (
                    <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200 p-4">
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 mb-2.5 pb-2 border-b border-slate-200 font-bold">
                        <span className="flex items-center gap-1 text-slate-900">
                          <Activity className="w-3.5 h-3.5 text-emerald-600" />
                          {project.architecturePanel.title}
                        </span>
                        <span className="text-emerald-600 font-extrabold">{project.architecturePanel.status}</span>
                      </div>

                      <div className="space-y-1.5 font-mono text-[11px] text-slate-700">
                        {project.architecturePanel.rows.map((row, rIdx) => (
                          <div key={rIdx} className="flex justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200">
                            <span className="text-slate-500">{row.label}</span>
                            <span className="text-slate-900 font-bold text-right">{row.value}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-600 font-bold">
                        <span>{project.architecturePanel.footerLeft}</span>
                        <span className="text-slate-900">{project.architecturePanel.footerRight}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Compact Secondary Projects Row */}
        {otherProjects.length > 0 && (
          <div>
            {activeFilter === 'All' && (
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold mb-2.5">
                More Projects
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherProjects.map((project) => (
                <div
                  key={project.id}
                  className="minimal-card p-4 flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-100 text-slate-700 border border-slate-200 font-bold">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 text-[11px] leading-relaxed mb-3">
                      {project.tagline}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.technologies.slice(0, 3).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700 font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-mono text-slate-500 font-semibold">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-[11px] font-extrabold text-slate-900 hover:text-slate-600 flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Details</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
                          title="GitHub Repository"
                        >
                          <GithubIcon className="w-3 h-3" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
