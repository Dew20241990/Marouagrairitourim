
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Packages from './pages/Packages';
import Umrah from './pages/Umrah';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import VisaPortal from './pages/VisaPortal';
import SmartTripBuilder from './pages/SmartTripBuilder';
import AdminDashboard from './pages/AdminDashboard';
import { Language } from './types';
import { TRANSLATIONS } from './constants';
import { Mail, Phone, Instagram, Facebook, Plane } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = ({ t, lang }: any) => {
  const isAr = lang === 'ar';
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className={`max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16 mb-10 ${isAr ? 'text-right' : ''}`}>
        <div className="space-y-6">
          <div className={`flex items-center space-x-2 ${isAr ? 'space-x-reverse' : ''}`}>
            <Plane className="w-8 h-8 text-blue-400" />
            <span className="font-serif text-3xl font-bold tracking-tight uppercase">Frouj</span>
          </div>
          <p className="text-gray-400 font-light leading-relaxed">
            Leading the TravelTech revolution from North Africa. Seamlessly connecting people, places, and spiritual destinations.
          </p>
          <div className={`flex gap-4 ${isAr ? 'justify-end' : ''}`}>
            <Instagram size={20} className="hover:text-blue-400 cursor-pointer" />
            <Facebook size={20} className="hover:text-blue-400 cursor-pointer" />
            <Mail size={20} className="hover:text-blue-400 cursor-pointer" />
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Product Suite</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="hover:text-white cursor-pointer">{t.packages}</li>
            <li className="hover:text-white cursor-pointer">{t.umrah}</li>
            <li className="hover:text-white cursor-pointer">{t.visaPortal}</li>
            <li className="hover:text-white cursor-pointer">{t.smartPlanner}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Global Ops</h4>
          <ul className="space-y-4 text-gray-400">
            <li className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
              <Phone size={16} className="text-blue-400" /> +213 (0) 555 123 456
            </li>
            <li className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
              <Mail size={16} className="text-blue-400" /> ops@froujtravel.com
            </li>
            <li className={isAr ? 'flex flex-row-reverse gap-3' : ''}>Operational Hub, Algiers, DZ</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Market Intel</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe to our TravelTech insights newsletter.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className={`bg-white/5 border border-white/10 px-4 py-2 rounded-lg flex-1 text-sm outline-none ${isAr ? 'text-right' : ''}`}
            />
            <button className="bg-blue-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-500 transition-colors">Join</button>
          </div>
        </div>
      </div>
      
      <div className={`max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
        <p>© {new Date().getFullYear()} Frouj TravelTech. All rights reserved.</p>
        <p className="font-semibold text-gray-400">{t.founder}</p>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <Router>
      <ScrollToTop />
      <div className={`min-h-screen flex flex-col ${lang === 'ar' ? 'font-arabic' : ''}`}>
        <Navbar lang={lang} onLangChange={setLang} t={t} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home t={t} lang={lang} />} />
            <Route path="/about" element={<About t={t} lang={lang} />} />
            <Route path="/packages" element={<Packages t={t} lang={lang} />} />
            <Route path="/umrah" element={<Umrah t={t} lang={lang} />} />
            <Route path="/blog" element={<Blog t={t} lang={lang} />} />
            <Route path="/contact" element={<Contact t={t} lang={lang} />} />
            <Route path="/visa" element={<VisaPortal t={t} lang={lang} />} />
            <Route path="/smart-planner" element={<SmartTripBuilder t={t} />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        <Footer t={t} lang={lang} />
      </div>
    </Router>
  );
};

export default App;
