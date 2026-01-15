
import React from 'react';
import { Search, MapPin, Calendar, Users, ChevronRight, Globe, Star, Quote, ArrowUpRight } from 'lucide-react';
import { Translation, Language } from '../types';
import { PACKAGES } from '../constants';
import { Link } from 'react-router-dom';

interface Props {
  t: Translation;
  lang: Language;
}

const Home: React.FC<Props> = ({ t, lang }) => {
  const featured = PACKAGES.filter(p => p.featured);
  const isAr = lang === 'ar';

  return (
    <div className="space-y-24 pb-20 overflow-x-hidden">
      {/* Silicon Valley Grade Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&q=80&w=2000" 
            alt="Global Aviation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-950/40 to-transparent" />
        </div>

        <div className={`relative z-10 max-w-7xl mx-auto px-4 w-full ${isAr ? 'text-right' : 'text-left'}`}>
          <div className={`max-w-3xl ${isAr ? 'ml-auto' : ''}`}>
             <div className={`inline-flex items-center gap-2 px-4 py-2 bg-blue-900/30 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest text-blue-200 mb-8 border border-white/10 ${isAr ? 'flex-row-reverse' : ''}`}>
               <Globe size={14} className="animate-pulse" />
               Founded by Mrs. Marwa Grairi
             </div>
            <h1 className="font-serif text-6xl md:text-8xl text-white font-bold leading-tight mb-8">
              {t.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-12 leading-relaxed font-light max-w-2xl">
              {t.heroSub}
            </p>

            <div className={`bg-white/95 backdrop-blur-xl p-3 rounded-3xl shadow-2xl flex flex-col md:flex-row gap-3 max-w-5xl border border-white/20 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className={`flex-1 flex items-center gap-4 px-6 py-4 border-b md:border-b-0 md:border-r border-gray-100 ${isAr ? 'flex-row-reverse' : ''}`}>
                <MapPin className="text-blue-900" size={24} />
                <input 
                  type="text" 
                  placeholder={t.searchPlaceholder} 
                  className={`w-full bg-transparent outline-none text-base font-medium placeholder:text-gray-400 ${isAr ? 'text-right' : ''}`}
                />
              </div>
              <div className={`flex items-center gap-4 px-6 py-4 border-b md:border-b-0 md:border-r border-gray-100 ${isAr ? 'flex-row-reverse' : ''}`}>
                <Calendar className="text-blue-900" size={24} />
                <span className="text-base text-gray-500 font-medium">Schedule</span>
              </div>
              <button className="bg-blue-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/30">
                {t.exploreBtn}
              </button>
            </div>
          </div>
        </div>

        {/* Floating Social Proof */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 hidden md:flex justify-between items-center text-white/60">
           <div className="flex gap-12">
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-white">15K+</span>
               <span className="text-[10px] uppercase tracking-widest">Global Clients</span>
             </div>
             <div className="flex flex-col">
               <span className="text-2xl font-bold text-white">50+</span>
               <span className="text-[10px] uppercase tracking-widest">Target Hubs</span>
             </div>
           </div>
           <div className="flex gap-4">
              <div className="w-12 h-12 bg-white/5 backdrop-blur border border-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/10">
                <ArrowUpRight size={20} />
              </div>
           </div>
        </div>
      </section>

      {/* Featured Travel Modules */}
      <section className="max-w-7xl mx-auto px-4">
        <div className={`flex flex-col md:flex-row justify-between items-end gap-6 mb-16 ${isAr ? 'md:flex-row-reverse text-right' : ''}`}>
          <div className="max-w-2xl">
            <h2 className="font-serif text-5xl text-blue-950 font-bold mb-4">Strategic Destinations</h2>
            <p className="text-gray-500 text-lg leading-relaxed">Handpicked travel modules curated for international credibility and premium comfort.</p>
          </div>
          <Link to="/packages" className={`flex items-center gap-3 text-blue-900 font-bold text-sm uppercase tracking-widest hover:gap-5 transition-all ${isAr ? 'flex-row-reverse' : ''}`}>
             View Portfolio <ChevronRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featured.map((pkg) => (
            <div key={pkg.id} className="group relative">
              <div className="relative h-[500px] rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent opacity-60" />
                <div className="absolute top-6 left-6 flex gap-2">
                   <span className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-extrabold text-blue-950 uppercase tracking-widest shadow-lg">
                    {pkg.type}
                  </span>
                </div>
                <div className={`absolute bottom-8 left-8 right-8 ${isAr ? 'text-right' : ''}`}>
                  <h3 className="text-3xl font-bold text-white mb-2 leading-tight">{pkg.title}</h3>
                  <div className={`flex items-center gap-2 text-white/70 text-xs mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <MapPin size={14} /> {pkg.location}
                  </div>
                  <div className={`flex justify-between items-center ${isAr ? 'flex-row-reverse' : ''}`}>
                    <div>
                      <span className="block text-[10px] text-white/50 uppercase tracking-widest font-bold">Investment</span>
                      <span className="text-2xl font-bold text-white">{pkg.price} <span className="text-sm font-light text-white/60">{pkg.currency}</span></span>
                    </div>
                    <button className="bg-white text-blue-900 px-6 py-3 rounded-xl font-bold text-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Founder Identity Section */}
      <section className="bg-blue-950 text-white py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/20 skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
             <div className="absolute -top-12 -left-12 w-64 h-64 bg-blue-800/30 rounded-full blur-[100px]" />
             <div className={`relative z-10 border-l-8 border-blue-600 pl-12 ${isAr ? 'border-l-0 border-r-8 pl-0 pr-12 text-right' : ''}`}>
               <Quote className="text-blue-500 w-16 h-16 mb-8 opacity-40" />
               <p className="text-3xl md:text-4xl font-light italic leading-snug mb-12">
                "Our mission at Grairi Travel is not simply to facilitate movement, but to build the digital infrastructure for global connection. We treat every dossier with the precision of a high-tech audit and the care of a family heritage."
               </p>
               <div className={`flex items-center gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                 <div className="w-20 h-20 rounded-3xl bg-blue-800 border-2 border-white/20 overflow-hidden shadow-2xl">
                   <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" alt="Mrs. Marwa Grairi" />
                 </div>
                 <div>
                   <h4 className="text-2xl font-bold">Mrs. Marwa Grairi</h4>
                   <p className="text-blue-400 text-sm font-bold uppercase tracking-widest">Founder & Managing Director</p>
                 </div>
               </div>
             </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            {[
              { label: 'Strategic Partners', val: '250+' },
              { label: 'Successful Visas', val: '8.4K' },
              { label: 'Market Cap', val: '$2.4M' },
              { label: 'Global Offices', val: '4 Hubs' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all group">
                <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform origin-left">{stat.val}</div>
                <div className="text-blue-400 text-xs uppercase tracking-[0.2em] font-extrabold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Expansion CTA */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-[4rem] p-20 text-center text-white relative overflow-hidden shadow-3xl shadow-blue-900/40">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10">
            <h2 className="font-serif text-5xl md:text-7xl font-bold mb-8 leading-tight">Ready for a Global Strategy?</h2>
            <p className="text-blue-200 text-xl mb-14 max-w-2xl mx-auto font-light leading-relaxed">
              Join the hundreds of corporations and elite families who rely on Grairi Travel & Tourism for their international logistics and spiritual journeys.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact" className="bg-white text-blue-950 px-12 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all">
                Partner with Grairi
              </Link>
              <Link to="/visa" className="bg-blue-800/40 backdrop-blur border border-white/20 text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-blue-800 transition-all">
                Access Visa Portal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
