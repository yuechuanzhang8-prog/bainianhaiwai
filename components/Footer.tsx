import React from 'react';
import { COMPANY_NAME, SLOGAN } from '../constants';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-navy-950 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://i.postimg.cc/Lgtr8xFm/bai-nian-dan-biao-tou-ming-di-jin-long.png" 
                alt="百年海外 Logo" 
                className="h-10 w-auto object-contain"
              />
              <h3 className="text-2xl font-bold text-white">
                <span className="text-gold-500">百年</span>海外
              </h3>
            </div>
            
            <p className="text-gray-400 text-sm mb-6">{SLOGAN}</p>
            <p className="text-gray-500 text-sm leading-relaxed">
              自2010年起，为您提供专业、诚信的海外全方位服务。众多企业和家庭的一站式选择。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold-500">快速导航</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#about" className="hover:text-white transition-colors">关于我们</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">我们的服务</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">合作优势</a></li>
              <li><a href="#global" className="hover:text-white transition-colors">全球案例</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold-500">联系我们</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-600" />
                <span>+86 755 1234 5678 (深圳总部)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-600" />
                <span>contact@centuryoverseas.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-600 mt-1" />
                <span>中国深圳市福田区中心商务大厦</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;