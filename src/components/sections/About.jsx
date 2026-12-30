import React from 'react';
import { User, Cpu, Database, Eye } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Eye className="w-4 h-4 text-slate-900" />,
      title: "Computer Vision",
      desc: "YOLO11 object detection, OpenCV & real-time video pipelines."
    },
    {
      icon: <Cpu className="w-4 h-4 text-slate-900" />,
      title: "RAG & ML Systems",
      desc: "TF-IDF retrieval, LLM integration (Groq API) & Scikit-learn models."
    },
    {
      icon: <Database className="w-4 h-4 text-slate-900" />,
      title: "Analytics & BI",
      desc: "SQL, Pandas EDA, Star Schema modeling & Power BI dashboards."
    }
  ];

  return (
    <section id="about" className="py-8 md:py-10 relative bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 text-[11px] font-mono font-bold mb-1.5 uppercase tracking-wider shadow-xs">
            <User className="w-3 h-3" />
            <span>ABOUT</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Background & <span className="text-slate-500">Focus</span>
          </h2>
        </div>

        <div className="minimal-card p-5 sm:p-6 bg-white shadow-sm border border-slate-200">
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-center max-w-3xl mx-auto mb-5">
            Computer Science graduate from LBS College of Engineering, Kerala, building end-to-end AI/ML systems—from data pipelines and modeling to computer vision and RAG applications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-slate-200">
            {highlights.map((item, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-white border border-slate-200 shrink-0 shadow-xs">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 mb-0.5">{item.title}</h3>
                  <p className="text-[11px] text-slate-600 leading-snug">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
