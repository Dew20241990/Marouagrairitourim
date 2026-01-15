
import React, { useState } from 'react';
import { Translation, Language } from '../types';
import { PACKAGES } from '../constants';
import { MapPin, Search, Filter, Calendar, DollarSign } from 'lucide-react';

interface Props {
  t: Translation;
  lang: Language;
}

const Packages: React.FC<Props> = ({ t, lang }) => {
  const [filter, setFilter] = useState<'all' | 'local' | 'international' | 'umrah'>('all');
  const isAr = lang === 'ar';
  
  const filtered = filter === 'all' ? PACKAGES : PACKAGES.filter(p => p.type === filter);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white border-b border-gray-100 py-12 mb-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className={`font-serif text-4xl font-bold text-blue-950 mb-8 ${isAr ? 'text-right' : ''}`}>
            {t.packages}
          </h1>
          
          <div className={`flex flex-wrap items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
            <div className="flex bg-gray-100 p-1 rounded-xl">
              {(['all', 'local', 'international', 'umrah'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                    filter === type ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500 hover:text-blue-900'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            
            <div className="flex-1 flex items-center bg-gray-100 px-4 py-2 rounded-xl">
              <Search className="text-gray-400 mr-2" size={18} />
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                className="bg-transparent border-none outline-none text-sm w-full py-1"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100">
              <div className="relative h-64">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-blue-900 uppercase tracking-widest">
                  {pkg.type}
                </div>
              </div>
              <div className={`p-8 ${isAr ? 'text-right' : ''}`}>
                <div className={`flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-widest mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <MapPin size={14} /> {pkg.location}
                </div>
                <h3 className="text-2xl font-bold text-blue-950 mb-3">{pkg.title}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">{pkg.description || "Experience the finest luxury and comfort with our curated travel package."}</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div>
                    <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-widest">Starts from</span>
                    <span className="text-2xl font-bold text-blue-900">{pkg.price}</span>
                  </div>
                  <button className="bg-blue-950 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-800 transition-colors">
                    {t.viewDetails}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;
