
import React, { useState } from 'react';
import { Translation, Language } from '../types';
import { ShieldCheck, FileText, Globe, CheckCircle, Search, ArrowRight, Upload } from 'lucide-react';

interface Props {
  t: Translation;
  lang: Language;
}

const VisaPortal: React.FC<Props> = ({ t, lang }) => {
  const isAr = lang === 'ar';
  const [step, setStep] = useState(1);

  const countries = [
    { name: 'Schengen Area', flag: '🇪🇺', fee: '€80', time: '15 Days' },
    { name: 'USA', flag: '🇺🇸', fee: '$185', time: '30 Days' },
    { name: 'United Kingdom', flag: '🇬🇧', fee: '£115', time: '10 Days' },
    { name: 'Saudi Arabia', flag: '🇸🇦', fee: '$120', time: '48 Hours' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Dynamic Header */}
      <section className="bg-blue-950 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-900/20 skew-x-12 transform translate-x-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className={`flex flex-col md:flex-row justify-between items-center gap-12 ${isAr ? 'md:flex-row-reverse' : ''}`}>
            <div className={`max-w-xl ${isAr ? 'text-right' : ''}`}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-800 rounded-full text-xs font-bold uppercase tracking-widest text-blue-300 mb-6">
                <ShieldCheck size={14} /> Secure Processing
              </div>
              <h1 className="font-serif text-5xl font-bold mb-6">{t.visaPortal}</h1>
              <p className="text-xl text-blue-200 font-light leading-relaxed">
                A digital-first approach to global mobility. Upload, track, and receive your visa through our encrypted gateway.
              </p>
            </div>
            
            <div className="w-full max-w-md bg-white p-8 rounded-[2.5rem] shadow-2xl text-gray-900">
               <h3 className="font-bold text-xl mb-6">Quick Status Check</h3>
               <div className="relative mb-4">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                 <input 
                  type="text" 
                  placeholder="Reference e.g. FRJ-8829" 
                  className="w-full bg-gray-100 p-4 pl-12 rounded-xl border-none outline-none focus:ring-2 ring-blue-500 transition-all"
                 />
               </div>
               <button className="w-full bg-blue-900 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-colors">
                 Track Application
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Country Grid */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {countries.map((c) => (
            <div key={c.name} className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 hover:-translate-y-2 transition-transform cursor-pointer group">
              <div className="text-4xl mb-4">{c.flag}</div>
              <h4 className="font-bold text-lg text-blue-950 mb-1">{c.name}</h4>
              <div className="flex justify-between items-center text-xs text-gray-400 font-bold uppercase tracking-widest">
                <span>Fee: {c.fee}</span>
                <span>~ {c.time}</span>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-50 flex justify-between items-center">
                <span className="text-blue-600 font-bold text-sm">Apply Now</span>
                <ArrowRight className="text-blue-600 group-hover:translate-x-2 transition-transform" size={18} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Application Workflow Simulation */}
      <section className="max-w-4xl mx-auto px-4 py-24">
        <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= s ? 'bg-blue-900 text-white scale-110 shadow-lg' : 'bg-gray-100 text-gray-400'
                }`}>
                  {step > s ? <CheckCircle size={20} /> : s}
                </div>
                {s < 3 && <div className={`h-1 w-20 md:w-32 mx-4 rounded ${step > s ? 'bg-blue-900' : 'bg-gray-100'}`} />}
              </div>
            ))}
          </div>

          <div className="space-y-8 animate-in fade-in duration-500">
            {step === 1 && (
              <div className={`space-y-6 ${isAr ? 'text-right' : ''}`}>
                <h2 className="text-3xl font-bold text-blue-950">Personal Identity</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Legal First Name" className="w-full bg-gray-50 p-4 rounded-xl border border-gray-100 outline-none focus:ring-2 ring-blue-100" />
                  <input type="text" placeholder="Legal Last Name" className="w-full bg-gray-50 p-4 rounded-xl border border-gray-100 outline-none focus:ring-2 ring-blue-100" />
                </div>
                <input type="text" placeholder="Passport Number" className="w-full bg-gray-50 p-4 rounded-xl border border-gray-100 outline-none focus:ring-2 ring-blue-100" />
                <button onClick={() => setStep(2)} className="bg-blue-900 text-white px-10 py-4 rounded-xl font-bold float-right">Next Stage</button>
              </div>
            )}

            {step === 2 && (
              <div className={`space-y-6 ${isAr ? 'text-right' : ''}`}>
                <h2 className="text-3xl font-bold text-blue-950">Document Repository</h2>
                <div className="border-2 border-dashed border-gray-200 p-12 rounded-[2rem] text-center space-y-4 hover:border-blue-300 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-900 group-hover:scale-110 transition-transform">
                    <Upload size={32} />
                  </div>
                  <p className="font-bold text-lg">Drop Digital Dossier</p>
                  <p className="text-gray-400 text-sm">Passport, Photos, and Financial Statements (PDF, JPG)</p>
                </div>
                <div className="flex justify-between items-center">
                  <button onClick={() => setStep(1)} className="text-gray-400 font-bold">Back</button>
                  <button onClick={() => setStep(3)} className="bg-blue-900 text-white px-10 py-4 rounded-xl font-bold">Finalize</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-10 space-y-6">
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                   <CheckCircle size={48} />
                </div>
                <h2 className="text-3xl font-bold text-blue-950">Dossier Initialized</h2>
                <p className="text-gray-500 max-w-sm mx-auto">Your application is now under review by our agents. Payment gateway will unlock upon document verification.</p>
                <button className="bg-blue-900 text-white px-10 py-4 rounded-xl font-bold">Go to Workspace</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VisaPortal;
