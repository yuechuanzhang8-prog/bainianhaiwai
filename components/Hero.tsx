import React from 'react';
import { COMPANY_NAME, SLOGAN } from '../constants';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover transform scale-105"
        />
        {/* Complex Gradient Overlay for Depth */}
        <div className="absolute inset-0 bg-navy-900/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 via-transparent to-navy-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto flex flex-col items-center">
        {/* Removed Logo/Icon as requested */}
        
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white tracking-wide drop-shadow-lg">
            {COMPANY_NAME}
          </h1>
          
          <div className="h-1 w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto rounded-full"></div>

          <p className="text-2xl md:text-3xl text-gold-100 font-light tracking-[0.2em] uppercase text-shadow-gold">
            {SLOGAN}
          </p>

          <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl font-light leading-relaxed mt-6">
            专注海外资产保全、教育规划与企业全球化。<br className="hidden md:block" />为您开启通往世界的无限可能。
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
          <a href="#services" className="group px-10 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white text-lg font-medium rounded-sm shadow-lg shadow-gold-900/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2">
            探索服务
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="px-10 py-4 bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 text-white text-lg font-medium rounded-sm transition-all duration-300 flex items-center justify-center">
            立即咨询
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/30">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;