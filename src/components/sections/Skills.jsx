import React from 'react';
import { Code2, BarChart3, BrainCircuit, Terminal, Cpu } from 'lucide-react';
import { skillCategories } from '../../data/portfolioData';

export default function Skills() {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-slate-800" />;
      case 'BarChart3':
        return <BarChart3 className="w-4 h-4 text-slate-800" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-4 h-4 text-slate-800" />;
      case 'Terminal':
        return <Terminal className="w-4 h-4 text-slate-800" />;
      default:
        return <Cpu className="w-4 h-4 text-slate-800" />;
    }
  };

  return (
    <section id="skills" className="py-8 md:py-10 relative bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-mono font-bold mb-1.5 uppercase tracking-wider shadow-xs">
            <BrainCircuit className="w-3 h-3" />
            <span>TECH STACK</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Skills & <span className="text-slate-500">Tools</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="minimal-card p-4 sm:p-5 bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5 mb-3 pb-2.5 border-b border-slate-200">
                <div className="p-1.5 rounded-lg bg-white border border-slate-200 shadow-xs">
                  {getCategoryIcon(category.icon)}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-800 shadow-2xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
