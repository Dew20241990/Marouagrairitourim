
import React from 'react';
import { Translation, Language } from '../types';
import { BLOG_POSTS } from '../constants';
import { Calendar, User, ChevronRight } from 'lucide-react';

interface Props {
  t: Translation;
  lang: Language;
}

const Blog: React.FC<Props> = ({ t, lang }) => {
  const isAr = lang === 'ar';

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <section className="bg-blue-900 py-20 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-serif text-5xl font-bold mb-4">{t.blog}</h1>
          <p className="text-blue-200 text-lg font-light">Stay updated with travel insights, guides, and agency news.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-8 space-y-10">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                <div className="aspect-video overflow-hidden">
                  <img src={post.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt={post.title} />
                </div>
                <div className={`p-10 ${isAr ? 'text-right' : ''}`}>
                  <div className={`flex items-center gap-4 text-xs font-bold text-blue-600 uppercase tracking-widest mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span className="bg-blue-50 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="flex items-center gap-1 text-gray-400"><Calendar size={14}/> {post.date}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-blue-950 mb-4">{post.title}</h2>
                  <p className="text-gray-500 text-lg mb-8 leading-relaxed">{post.excerpt}</p>
                  <button className={`flex items-center gap-2 text-blue-900 font-bold hover:gap-4 transition-all ${isAr ? 'flex-row-reverse' : ''}`}>
                    {t.readMore} <ChevronRight size={20} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <h3 className={`text-xl font-bold text-blue-950 mb-6 ${isAr ? 'text-right' : ''}`}>Categories</h3>
              <ul className="space-y-4">
                {['Umrah Guides', 'Travel Tips', 'Destinations', 'Agency News'].map((cat) => (
                  <li key={cat} className={`flex justify-between items-center group cursor-pointer ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span className="text-gray-600 group-hover:text-blue-900 transition-colors font-medium">{cat}</span>
                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-[10px] text-gray-400 group-hover:bg-blue-900 group-hover:text-white transition-all">5</div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-blue-950 p-8 rounded-[2.5rem] text-white">
              <h3 className={`text-xl font-bold mb-4 ${isAr ? 'text-right' : ''}`}>Newsletter</h3>
              <p className={`text-blue-300 text-sm mb-6 ${isAr ? 'text-right' : ''}`}>Get the best travel deals sent directly to your inbox.</p>
              <div className="space-y-3">
                <input type="email" placeholder="Your Email" className="w-full bg-white/10 border border-white/10 p-4 rounded-xl text-sm outline-none" />
                <button className="w-full bg-blue-600 font-bold py-4 rounded-xl hover:bg-blue-500 transition-all">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
