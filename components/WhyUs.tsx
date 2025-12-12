import React from 'react';
import { PHILOSOPHY } from '../constants';

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-28 bg-navy-950 text-white relative overflow-hidden">
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-600/20 rounded-full blur-[120px] mix-blend-screen -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-navy-800 rounded-full blur-[100px] mix-blend-screen translate-y-1/2 -translate-x-1/2"></div>
        </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">为何选择我们</h2>
          <div className="flex justify-center gap-4 text-gold-400 text-lg font-light tracking-widest uppercase">
            <span>保守</span> • <span>安全</span> • <span>专业</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHILOSOPHY.map((item, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-lg p-10 rounded-xl border border-white/10 hover:border-gold-500/50 hover:bg-white/10 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <item.icon size={32} strokeWidth={2} className="text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 text-white group-hover:text-gold-400 transition-colors">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;