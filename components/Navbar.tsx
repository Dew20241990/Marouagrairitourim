
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Menu, X, ShieldCheck, Globe } from 'lucide-react';
import { Language, Translation } from '../types';
import LanguageSwitcher from './LanguageSwitcher';

interface Props {
  lang: Language;
  onLangChange: (lang: Language) => void;
  t: Translation;
}

const Navbar: React.FC<Props> = ({ lang, onLangChange, t }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: t.home, path: '/' },
    { name: t.packages, path: '/packages' },
    { name: t.umrah, path: '/umrah' },
    { name: t.visa, path: '/visa' },
    { name: t.customTrip, path: '/smart-planner' },
    { name: t.about, path: '/about' },
  ];

  const isAr = lang === 'ar';

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center h-20 ${isAr ? 'flex-row-reverse' : ''}`}>
          <Link to="/" className={`flex items-center space-x-3 group ${isAr ? 'space-x-reverse' : ''}`}>
            <div className="p-2.5 bg-blue-900 rounded-2xl group-hover:rotate-12 transition-all shadow-xl shadow-blue-900/20">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div className={`flex flex-col ${isAr ? 'items-end' : 'items-start'}`}>
              <span className="font-serif text-2xl font-bold tracking-tight text-blue-950 uppercase">Grairi</span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-blue-700 font-bold -mt-1 leading-none">Travel & Tourism</span>
            </div>
          </Link>

          <div className={`hidden lg:flex items-center space-x-6 ${isAr ? 'space-x-reverse' : ''}`}>
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                className={`text-[11px] font-extrabold uppercase tracking-widest transition-all py-2 border-b-2 ${
                  location.pathname === link.path 
                    ? 'border-blue-900 text-blue-900' 
                    : 'border-transparent text-gray-400 hover:text-blue-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="h-6 w-[1px] bg-gray-200 mx-2" />
            <LanguageSwitcher current={lang} onSwitch={onLangChange} />
            <Link to="/admin" className="ml-4 flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-900 rounded-xl hover:bg-blue-900 hover:text-white transition-all font-bold text-xs uppercase tracking-widest">
              <ShieldCheck size={16} />
              {t.dashboard}
            </Link>
          </div>

          <div className="lg:hidden">
             <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2 hover:bg-gray-100 rounded-xl transition-colors">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 py-8 px-6 space-y-8 animate-in slide-in-from-top-4 shadow-2xl">
          <div className={`flex justify-between items-center ${isAr ? 'flex-row-reverse' : ''}`}>
            <LanguageSwitcher current={lang} onSwitch={onLangChange} />
            <Link to="/admin" className="p-3 bg-blue-50 text-blue-900 rounded-2xl" onClick={() => setIsOpen(false)}>
              <ShieldCheck size={24} />
            </Link>
          </div>
          <div className={`flex flex-col gap-6 ${isAr ? 'items-end' : ''}`}>
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block text-xl font-bold text-blue-950 hover:text-blue-700 transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
