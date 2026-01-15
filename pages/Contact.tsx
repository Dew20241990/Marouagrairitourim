
import React, { useState } from 'react';
import { Translation, Language } from '../types';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle } from 'lucide-react';

interface Props {
  t: Translation;
  lang: Language;
}

const Contact: React.FC<Props> = ({ t, lang }) => {
  const [submitted, setSubmitted] = useState(false);
  const isAr = lang === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-white py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${isAr ? 'lg:flex-row-reverse' : ''}`}>
            
            <div className={isAr ? 'text-right' : 'text-left'}>
              <h1 className="font-serif text-5xl font-bold text-blue-950 mb-6">{t.contact}</h1>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed">
                Whether you have a specific destination in mind or need inspiration, our experts are here to help.
              </p>
              
              <div className="space-y-10">
                {[
                  { icon: Phone, title: 'Call Us', detail: '+213 (0) 555 123 456', sub: 'Sun - Thu, 9am - 6pm' },
                  { icon: Mail, title: 'Email Us', detail: 'contact@froujtravel.com', sub: '24/7 Support' },
                  { icon: MapPin, title: 'Visit Us', detail: '123 Boulevard des Martyrs, Algiers', sub: 'Central Office' }
                ].map((item, idx) => (
                  <div key={idx} className={`flex items-start gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <div className="p-4 bg-blue-900 text-white rounded-2xl shadow-lg">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-blue-950 mb-1">{item.title}</h3>
                      <p className="text-lg text-blue-900 font-semibold">{item.detail}</p>
                      <p className="text-sm text-gray-400">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 relative">
              {submitted ? (
                <div className="py-20 text-center animate-in zoom-in-95">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-950 mb-2">Message Sent!</h3>
                  <p className="text-gray-500">{t.successMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className={`block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 ${isAr ? 'text-right' : ''}`}>{t.fullName}</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl outline-none focus:ring-2 ring-blue-100" />
                    </div>
                    <div>
                      <label className={`block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 ${isAr ? 'text-right' : ''}`}>{t.email}</label>
                      <input required type="email" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl outline-none focus:ring-2 ring-blue-100" />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 ${isAr ? 'text-right' : ''}`}>{t.phone}</label>
                    <input type="tel" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl outline-none focus:ring-2 ring-blue-100" />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 ${isAr ? 'text-right' : ''}`}>{t.message}</label>
                    <textarea required rows={4} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl outline-none focus:ring-2 ring-blue-100" />
                  </div>
                  <button className="w-full bg-blue-900 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-blue-800 transition-all hover:shadow-xl">
                    <Send size={20} />
                    {t.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-gray-200 overflow-hidden relative">
        <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest">
           Google Maps Integration Area
        </div>
        <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover opacity-30 grayscale" />
      </section>
    </div>
  );
};

export default Contact;
