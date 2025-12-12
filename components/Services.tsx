import React from 'react';
import { SERVICES } from '../constants';
import { Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-gold-600 uppercase mb-3">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-navy-900">核心服务体系</h3>
          <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto font-light">
            全方位的管家式服务，助您无忧出海，开启全球化生活新篇章
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="group relative bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-300 to-gold-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              
              <div className="p-10">
                <div className="w-16 h-16 bg-navy-50 rounded-2xl flex items-center justify-center mb-8 text-navy-900 group-hover:bg-navy-900 group-hover:text-gold-400 transition-all duration-300 shadow-inner">
                  <service.icon size={32} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-navy-900 mb-4">{service.title}</h3>
                <p className="text-gray-500 mb-8 leading-relaxed text-sm">{service.description}</p>
                
                <div className="space-y-4 border-t border-gray-100 pt-6">
                  {service.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start group/item">
                      <div className="w-5 h-5 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5 group-hover/item:bg-gold-500 transition-colors">
                        <Check size={12} className="text-gold-600 group-hover/item:text-white" />
                      </div>
                      <span className="text-gray-700 text-sm leading-relaxed">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;