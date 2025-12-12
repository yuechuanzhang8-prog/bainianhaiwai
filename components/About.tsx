import React from 'react';
import { STATS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle Background Texture */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Heading */}
          <h2 className="text-sm font-bold tracking-[0.2em] text-gold-600 uppercase mb-3">About Us</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-8 leading-tight">
            专注出海服务 <br/>
            <span className="relative inline-block mt-2">
              <span className="relative z-10">十余年</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-gold-200/60 -z-0"></span>
            </span>
          </h3>
          
          {/* Description */}
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light max-w-3xl mx-auto">
            <p>
              <strong className="text-navy-900 font-semibold">【百年海外】</strong> 自2010年在深圳成立以来，始终秉持“专业、诚信”的服务理念。我们不仅仅是咨询顾问，更是您全球化进程中的长期伙伴。
            </p>
            <p>
              应众多企业客户的深度需求，我们逐步发展成为一家提供全方位出海服务的综合性机构。无论是资产保全、教育规划，还是企业全球化拓展，我们提供一站式解决方案。
            </p>
          </div>
          
          {/* Stats Grid - Centered & Enhanced */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16 border-t border-gray-100 pt-10">
            {STATS.map((stat, index) => (
              <div key={index} className="flex flex-col items-center justify-center group p-4 rounded-xl hover:bg-slate-50 transition-colors duration-300">
                <div className="text-4xl md:text-5xl font-serif font-bold text-navy-900 group-hover:text-gold-500 transition-colors duration-300 mb-3">{stat.value}</div>
                <div className="text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;