import React from 'react';
import { GLOBAL_REACH } from '../constants';
import { ArrowRight, Map } from 'lucide-react';

const GlobalReach: React.FC = () => {
  return (
    <section id="global" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-[0.2em] text-gold-600 uppercase mb-3">Global Presence</h2>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-6">
            业务覆盖 <span className="text-gold-600 underline decoration-gold-300/50 decoration-4 underline-offset-8">全球</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg">
            一张图看懂全球移民产品分布，为您提供多元化的身份规划方案
          </p>
        </div>

        {/* Map Image Container */}
        {/* 
            Borderless treatment:
            1. Removed shadow, border, bg-slate-50, rounded-2xl.
            2. Used mix-blend-multiply to blend the image white bg with section white bg.
        */}
        <div className="mb-16 relative flex justify-center">
          <div className="relative inline-block max-w-full">
            <div className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2 text-navy-900 text-xs font-medium border border-gray-100/50">
              <Map size={14} className="text-gold-500" />
              移民产品概览
            </div>
            
            <img 
              src="https://i.postimg.cc/KcNMQDrq/bai-nian-chan-pin-de-tu-202511.jpg" 
              alt="全球移民产品概览地图" 
              className="max-w-full h-auto object-contain mx-auto mix-blend-multiply"
            />
          </div>
        </div>

        {/* Grid List Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GLOBAL_REACH.map((item, index) => (
            <div key={index} className="group relative bg-white border border-gray-100 rounded-xl p-6 hover:border-gold-500/30 hover:shadow-lg hover:shadow-gold-500/5 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center">
              <h3 className="text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
           <a href="#contact" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-sm text-white bg-navy-900 hover:bg-gold-600 transition-colors duration-300 shadow-lg">
             获取详细方案 <ArrowRight size={18} className="ml-2" />
           </a>
        </div>
      </div>
    </section>
  );
};

export default GlobalReach;