import React from 'react';
import { useTranslation } from 'react-i18next';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  const { t } = useTranslation();

  return (
    <div className="home-container animate-fade-in glass-panel flex flex-col items-center text-center p-8 md:p-12 w-full max-w-5xl mx-auto mt-8">
      <h1 className="hero-title text-5xl md:text-7xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 mb-6 drop-shadow-sm">
        {t('app.bookFor')}
      </h1>
      <p className="hero-subtitle text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl font-medium leading-relaxed">
        {t('home.subtitle')}
      </p>
      
      <button className="btn btn-primary text-xl md:text-2xl py-4 px-14 rounded-full shadow-xl hover:shadow-pink-500/40 hover:-translate-y-2 hover:scale-105 active:scale-95 transition-all duration-300 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-extrabold border-4 border-white/20" onClick={onStart}>
        {t('home.startBtn')}
      </button>

      <div className="mt-24 flex flex-col md:flex-row gap-8 justify-center items-center w-full">
         <div className="option-card group flex-1 max-w-xs p-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:bg-orange-50 hover:border-orange-300 transition-all duration-500 border-2 border-gray-100 flex flex-col items-center cursor-pointer">
            <span className="option-icon text-6xl mb-6 drop-shadow-md group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-300">🦁</span>
            <span className="font-extrabold text-2xl mb-3 text-gray-800">{t('home.feature1Title')}</span>
            <p className="text-base text-gray-600 font-medium leading-relaxed">{t('home.feature1Desc')}</p>
         </div>
         <div className="option-card group flex-1 max-w-xs p-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:bg-purple-50 hover:border-purple-300 transition-all duration-500 border-2 border-gray-100 flex flex-col items-center cursor-pointer">
            <span className="option-icon text-6xl mb-6 drop-shadow-md group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">🎨</span>
            <span className="font-extrabold text-2xl mb-3 text-gray-800">{t('home.feature2Title')}</span>
            <p className="text-base text-gray-600 font-medium leading-relaxed">{t('home.feature2Desc')}</p>
         </div>
         <div className="option-card group flex-1 max-w-xs p-8 bg-white/90 backdrop-blur-sm rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:bg-pink-50 hover:border-pink-300 transition-all duration-500 border-2 border-gray-100 flex flex-col items-center cursor-pointer">
            <span className="option-icon text-6xl mb-6 drop-shadow-md group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-300">🎁</span>
            <span className="font-extrabold text-2xl mb-3 text-gray-800">{t('home.feature3Title')}</span>
            <p className="text-base text-gray-600 font-medium leading-relaxed">{t('home.feature3Desc')}</p>
         </div>
      </div>
    </div>
  );
};

export default Home;