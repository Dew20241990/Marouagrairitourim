
import React from 'react';
import { Translation, Language } from '../types';
import { PACKAGES } from '../constants';
import { Moon, Star, MapPin, CheckCircle2, ShieldCheck, HeartPulse } from 'lucide-react';

interface Props {
  t: Translation;
  lang: Language;
}

const Umrah: React.FC<Props> = ({ t, lang }) => {
  const isAr = lang === 'ar';
  const umrahPkgs = PACKAGES.filter(p => p.type === 'umrah');

  return (
    <div className="pb-32 bg-gray-50">
      {/* Spiritual Heritage Header */}
      <section className="relative py-40 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="https://images.unsplash.com/photo-1564767609342-620cb19b2357?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-900/50 rounded-full text-blue-300 font-bold text-xs uppercase tracking-widest mb-10 border border-blue-800">
            <HeartPulse size={16} /> 
            Elite Spiritual Management
          </div>
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-8 leading-tight">{t.umrahHajjTitle}</h1>
          <p className="text-xl md:text-2xl text-blue-200 font-light max-w-3xl mx-auto leading-relaxed">
            {t.umrahHajjSub}
          </p>
        </div>
      </section>

      {/* Structured Packages */}
      <section className="max-w-7xl mx-auto px-4 -mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {umrahPkgs.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-[4rem] p-12 shadow-3xl border border-blue-50 flex flex-col xl:flex-row gap-12 group hover:border-blue-200 transition-all">
              <div className="xl:w-1/2 aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative">
                <img src={pkg.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={pkg.title} />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-2xl text-blue-900 font-black text-sm shadow-xl">
                  {pkg.currency} {pkg.price}
                </div>
              </div>
              <div className={`xl:w-1/2 flex flex-col justify-center ${isAr ? 'text-right' : ''}`}>
                <h3 className="text-4xl font-bold text-blue-950 mb-6 leading-tight">{pkg.title}</h3>
                <div className={`flex items-center gap-2 text-blue-600 font-extrabold text-sm uppercase tracking-widest mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <MapPin size={20} /> {pkg.location}
                </div>
                <div className="space-y-4 mb-10">
                  {[
                    "Grairi Verified Accommodation (5-Star)",
                    "Biometric Visa Processing Hub",
                    "Elite Spiritual Concierge",
                    "Private VIP Terminal Transport"
                  ].map((f, idx) => (
                    <div key={idx} className={`flex items-center gap-4 text-gray-600 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                         <CheckCircle2 className="text-emerald-600" size={14} />
                      </div>
                      <span className="text-base font-medium">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="bg-blue-900 text-white w-full py-5 rounded-2xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/20">
                  Initialize Inquiry
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trusted Legacy */}
      <section className="max-w-4xl mx-auto px-4 py-32 text-center">
        <div className="inline-block p-6 bg-blue-100 text-blue-900 rounded-[2rem] mb-10 shadow-lg shadow-blue-100">
          <ShieldCheck size={40} />
        </div>
        <h2 className="text-4xl font-bold text-blue-950 mb-8 leading-tight">Sacred Journeys, Professional Standards.</h2>
        <p className="text-gray-500 text-xl mb-12 leading-relaxed font-light">
          Mrs. Marwa Grairi’s specialized Umrah & Hajj unit provides the logistical excellence required for modern pilgrimage. We manage everything so you can focus on your spiritual connection.
        </p>
        <div className="flex justify-center gap-8">
           <div className="text-left">
             <p className="text-4xl font-bold text-blue-900">100%</p>
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Visa Success</p>
           </div>
           <div className="w-[1px] bg-gray-200" />
           <div className="text-left">
             <p className="text-4xl font-bold text-blue-900">24/7</p>
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Ground Support</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Umrah;
