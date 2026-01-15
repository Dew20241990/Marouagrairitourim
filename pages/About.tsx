
import React from 'react';
import { Translation, Language } from '../types';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';

interface Props {
  t: Translation;
  lang: Language;
}

const About: React.FC<Props> = ({ t, lang }) => {
  const isAr = lang === 'ar';
  
  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-blue-950 py-24 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">{t.about}</h1>
          <p className="text-xl text-blue-200 font-light max-w-2xl mx-auto leading-relaxed">
            Elevating the travel experience for elite clients and spiritual seekers worldwide.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: t.mission, icon: Target, desc: "Delivering world-class travel with an Algerian heart." },
            { title: t.vision, icon: Eye, desc: "To be the #1 choice for the Algerian diaspora and international explorers." },
            { title: t.values, icon: ShieldCheck, desc: "Integrity, excellence, and personalized care in every journey." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-900 mx-auto mb-6">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Founder Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${isAr ? 'lg:flex-row-reverse' : ''}`}>
          <div className="relative">
             <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
               <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" alt="Mrs. Marwa Grairi" className="w-full h-full object-cover" />
             </div>
             <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl -z-10" />
          </div>
          
          <div className={isAr ? 'text-right' : 'text-left'}>
            <span className="text-blue-900 font-bold tracking-widest uppercase text-xs mb-4 block">The Founder</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-blue-950 mb-8 leading-tight">
              A Vision Led by Mrs. Marwa Grairi
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>{t.founderStory}</p>
              <p>
                Under the leadership of Mrs. Marwa Grairi, Frouj Travel & Tourism has transformed from a local agency into a hub of international connectivity. Her commitment to excellence ensures that every detail of your trip—from visa processing to hotel selection—is handled with professional care.
              </p>
              <div className="pt-8 flex items-center gap-6">
                <div className="bg-blue-950 p-4 rounded-2xl text-white">
                  <div className="text-2xl font-bold">12+</div>
                  <div className="text-[10px] uppercase tracking-widest text-blue-400">Years Experience</div>
                </div>
                <div className="bg-gray-100 p-4 rounded-2xl text-blue-950">
                   <Heart className="text-red-500 mb-1" size={20} />
                   <div className="text-[10px] uppercase tracking-widest font-bold">Passion Driven</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
