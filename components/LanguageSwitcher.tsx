
import React from 'react';
import { Language } from '../types';

interface Props {
  current: Language;
  onSwitch: (lang: Language) => void;
}

const LanguageSwitcher: React.FC<Props> = ({ current, onSwitch }) => {
  return (
    <div className="flex gap-2">
      {(['en', 'fr', 'ar'] as Language[]).map((lang) => (
        <button
          key={lang}
          onClick={() => onSwitch(lang)}
          className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
            current === lang 
              ? 'bg-blue-900 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
