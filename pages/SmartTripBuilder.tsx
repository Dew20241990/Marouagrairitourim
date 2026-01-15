
import React, { useState } from 'react';
import { Wand2, Loader2, PlaneTakeoff, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import { generateSmartItinerary } from '../services/geminiService';
import { Translation } from '../types';

interface Props {
  t: Translation;
}

const SmartTripBuilder: React.FC<Props> = ({ t }) => {
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<any>(null);
  const [formData, setFormData] = useState({
    destination: '',
    duration: '5',
    budget: 'Luxury',
    travelers: '2 Adults'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await generateSmartItinerary(
        formData.destination,
        formData.budget,
        formData.duration,
        formData.travelers
      );
      setItinerary(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Input Form */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-blue-900 text-white p-10 rounded-[2.5rem] shadow-2xl">
            <h2 className="font-serif text-3xl font-bold mb-4 flex items-center gap-3">
              <Sparkles className="text-blue-400" />
              {t.smartPlanner}
            </h2>
            <p className="text-blue-200 text-sm mb-8">
              Let our AI engine craft the perfect journey for you. Professional, efficient, and tailored to your tastes.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Destination</label>
                <input 
                  required
                  type="text" 
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  placeholder="e.g. Kyoto, Japan"
                  className="w-full bg-blue-950 border border-blue-800 text-white p-4 rounded-xl outline-none focus:ring-2 ring-blue-500 transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Days</label>
                  <select 
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    className="w-full bg-blue-950 border border-blue-800 text-white p-4 rounded-xl outline-none"
                  >
                    {[3,5,7,10,14,21].map(d => <option key={d} value={d}>{d} Days</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Budget</label>
                  <select 
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full bg-blue-950 border border-blue-800 text-white p-4 rounded-xl outline-none"
                  >
                    <option>Premium</option>
                    <option>Luxury</option>
                    <option>Elite</option>
                  </select>
                </div>
              </div>
              <button 
                disabled={loading}
                className="w-full bg-white text-blue-900 font-bold py-5 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
                Generate My Itinerary
              </button>
            </form>
          </div>

          <div className="bg-gray-100 p-8 rounded-[2rem] border border-gray-200">
             <div className="flex items-center gap-3 mb-4 text-blue-900 font-bold">
               <ShieldCheck size={24} />
               <span>Frouj Guarantee</span>
             </div>
             <p className="text-gray-600 text-sm">
               All generated itineraries can be refined by our human travel experts for legal compliance and visa assistance.
             </p>
          </div>
        </div>

        {/* Results View */}
        <div className="lg:col-span-8">
          {!itinerary && !loading && (
            <div className="h-full min-h-[500px] border-2 border-dashed border-gray-200 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <PlaneTakeoff className="text-gray-300 w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-gray-400">Your dream trip is one click away</h3>
              <p className="text-gray-400 max-w-sm mt-2">Fill in the details to the left and our AI consultant will build a custom luxury itinerary for you.</p>
            </div>
          )}

          {loading && (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center p-12">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-blue-900 border-t-transparent rounded-full animate-spin" />
                <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-900" />
              </div>
              <p className="mt-8 text-xl font-medium text-blue-900 animate-pulse">Designing your global adventure...</p>
            </div>
          )}

          {itinerary && !loading && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="font-serif text-4xl font-bold text-blue-950 mb-2">{itinerary.tripName}</h2>
                    <div className="flex gap-4 text-blue-900 text-sm font-semibold uppercase tracking-widest">
                      <span className="flex items-center gap-1"><MapPin size={14}/> {formData.destination}</span>
                      <span>• {formData.duration} Days</span>
                      <span>• {formData.budget}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg border-l-4 border-blue-100 pl-6 mb-10">
                  {itinerary.summary}
                </p>

                <div className="space-y-10">
                  {itinerary.dailyItinerary.map((day: any) => (
                    <div key={day.day} className="relative pl-12">
                      <div className="absolute left-0 top-0 w-8 h-8 bg-blue-900 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                        {day.day}
                      </div>
                      <div className="border-l-2 border-gray-100 absolute left-4 top-10 bottom-0" />
                      
                      <h4 className="text-xl font-bold text-blue-950 mb-4">{day.title}</h4>
                      <ul className="space-y-3 mb-6">
                        {day.activities.map((act: string, i: number) => (
                          <li key={i} className="flex items-start gap-3 text-gray-600">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                            {act}
                          </li>
                        ))}
                      </ul>
                      {day.luxuryTouch && (
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                          <Sparkles className="text-blue-600 shrink-0" size={18} />
                          <p className="text-blue-900 text-sm italic font-medium">{day.luxuryTouch}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
                   <div className="text-center md:text-left">
                     <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-1">Estimated Budget</p>
                     <p className="text-3xl font-bold text-blue-900">{itinerary.estimatedTotalCost}</p>
                   </div>
                   <button className="bg-blue-900 text-white px-12 py-5 rounded-2xl font-bold hover:shadow-xl transition-all">
                     Confirm & Consult with Agent
                   </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartTripBuilder;
