import React from 'react';

export default function MarqueeTicker() {
  const techItems = [
    { name: 'Python', category: 'Core' },
    { name: 'YOLO11', category: 'Vision' },
    { name: 'RAG', category: 'Gen AI' },
    { name: 'Groq API', category: 'LLM' },
    { name: 'PyTorch', category: 'Deep Learning' },
    { name: 'OpenCV', category: 'Vision' },
    { name: 'Streamlit', category: 'Apps' },
    { name: 'Scikit-Learn', category: 'ML' },
    { name: 'Power BI', category: 'BI' },
    { name: 'SQL', category: 'Data' }
  ];

  return (
    <div className="w-full py-2.5 bg-white border-y border-slate-200 overflow-hidden relative shadow-xs">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

      <div className="flex animate-marquee-minimal whitespace-nowrap">
        {[...techItems, ...techItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-2.5 mx-5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-900"></span>
            <span className="text-[11px] font-extrabold font-mono text-slate-800 tracking-wider uppercase">
              {item.name}
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-semibold">
              {item.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
