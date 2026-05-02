import React, { useState } from 'react';
import type { BookState } from '../App';
import { useTranslation } from 'react-i18next';

interface BuilderProps {
  bookState: BookState;
  updateBookState: (updates: Partial<BookState>) => void;
}

const Builder: React.FC<BuilderProps> = ({ bookState, updateBookState }) => {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);

  const STEPS = [
    { id: 1, name: t('builder.step1') },
    { id: 2, name: t('builder.step2') },
    { id: 3, name: t('builder.step3') },
    { id: 4, name: t('builder.step4') }
  ];

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="builder-container animate-fade-in flex flex-col md:flex-row gap-10 flex-1">
      <aside className="builder-sidebar glass-panel w-full md:w-72 p-6 flex flex-row md:flex-col gap-4 overflow-x-auto">
        <h2 className="text-2xl font-bold mb-4 whitespace-nowrap">{t('builder.yourBook')}</h2>
        {STEPS.map((step) => (
          <div 
            key={step.id} 
            className={`step-indicator whitespace-nowrap ${currentStep === step.id ? 'active' : ''}`}
            onClick={() => setCurrentStep(step.id)}
          >
            {step.id}: {step.name}
          </div>
        ))}
      </aside>

      <div className="builder-content glass-panel flex-1 p-10 flex flex-col relative w-full overflow-hidden">
        {currentStep === 1 && (
          <div className="step-form animate-fade-in flex flex-col gap-6">
            <h2 className="text-3xl font-bold">{t('builder.starOfBook')}</h2>
            
            <div className="form-group flex flex-col">
              <label className="mb-2 font-bold">{t('builder.kidPhoto')}</label>
              <div className="photo-upload-area relative">
                <span className="option-icon block text-4xl mb-2">📸</span>
                <p>{t('builder.uploadPhoto')}</p>
              </div>
            </div>

            <div className="form-group flex flex-col">
              <label className="mb-2 font-bold">{t('builder.kidName')}</label>
              <input 
                type="text" 
                placeholder={t('builder.kidNamePlaceholder')} 
                value={bookState.kidName} 
                onChange={(e) => updateBookState({ kidName: e.target.value })} 
                className="p-4 border-2 rounded-xl border-gray-200 focus:border-blue-500 focus:outline-none w-full"
              />
            </div>
            
            <div className="form-group flex flex-col">
              <label className="mb-2 font-bold">{t('builder.bookName')}</label>
              <input 
                type="text" 
                placeholder={t('builder.bookNamePlaceholder')} 
                value={bookState.bookName} 
                onChange={(e) => updateBookState({ bookName: e.target.value })} 
                className="p-4 border-2 rounded-xl border-gray-200 focus:border-blue-500 focus:outline-none w-full"
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="step-form animate-fade-in flex flex-col gap-6">
            <h2 className="text-3xl font-bold">{t('builder.shapeStory')}</h2>
            
            <div className="form-group flex flex-col">
              <label className="mb-2 font-bold">{t('builder.ageGroup')}</label>
              <div className="options-grid grid grid-cols-2 lg:grid-cols-3 gap-4">
                {['3-5', '6-8', '8-10'].map(age => (
                  <div 
                    key={age}
                    className={`option-card ${bookState.ageGroup === age ? 'selected' : ''}`}
                    onClick={() => updateBookState({ ageGroup: age })}
                  >
                    <span className="option-icon block text-4xl mb-2">{age === '3-5' ? '🍼' : age === '6-8' ? '🎒' : '📚'}</span>
                    <span>{age} {t('builder.years')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group flex flex-col">
              <label className="mb-2 font-bold">{t('builder.subject')}</label>
              <div className="options-grid grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { id: 'Animals', icon: '🦁' },
                  { id: 'School', icon: '🏫' },
                  { id: 'Travel', icon: '✈️' },
                  { id: 'Space', icon: '🚀' }
                ].map(sub => (
                  <div 
                    key={sub.id}
                    className={`option-card ${bookState.subject === sub.id ? 'selected' : ''}`}
                    onClick={() => updateBookState({ subject: sub.id })}
                  >
                    <span className="option-icon block text-4xl mb-2">{sub.icon}</span>
                    <span>{sub.id}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="step-form animate-fade-in flex flex-col gap-6">
            <h2 className="text-3xl font-bold">{t('builder.bookType')}</h2>
            <p className="text-gray-500 mb-4">{t('builder.bookTypeDesc')}</p>
            
            <div className="options-grid grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div 
                className={`option-card ${bookState.bookType === 'B/W' ? 'selected' : ''}`}
                onClick={() => updateBookState({ bookType: 'B/W' })}
              >
                <span className="option-icon block text-4xl mb-2">🖍️</span>
                <span className="font-bold">{t('builder.bw')}</span>
                <span className="text-sm font-normal text-gray-500 text-center">{t('builder.bwDesc')}</span>
              </div>

              <div 
                className={`option-card ${bookState.bookType === 'Color' ? 'selected' : ''}`}
                onClick={() => updateBookState({ bookType: 'Color' })}
              >
                <span className="option-icon block text-4xl mb-2">🌈</span>
                <span className="font-bold">{t('builder.color')}</span>
                <span className="text-sm font-normal text-gray-500 text-center">{t('builder.colorDesc')}</span>
              </div>

              <div 
                className={`option-card relative ${bookState.bookType === 'Pro' ? 'selected border-yellow-400' : ''}`}
                onClick={() => updateBookState({ bookType: 'Pro' })}
              >
                <span className="pro-badge absolute -top-3 -right-3">PRO</span>
                <span className="option-icon block text-4xl mb-2">👑</span>
                <span className="font-bold">{t('builder.pro')}</span>
                <span className="text-sm font-normal text-gray-500 text-center">{t('builder.proDesc')}</span>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="step-form animate-fade-in flex flex-col gap-6">
            <h2 className="text-3xl font-bold">{t('builder.almostReady')}</h2>
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-right rtl:text-right ltr:text-left">
              <h3 className="text-xl font-bold mb-6">{t('builder.summary')}</h3>
              <ul className="flex flex-col gap-4 text-lg">
                <li><strong className="text-blue-900">{t('builder.heroNameLable')}</strong> {bookState.kidName || t('builder.notSet')}</li>
                <li><strong className="text-blue-900">{t('builder.bookTitleLable')}</strong> {bookState.bookName || t('builder.notSet')}</li>
                <li><strong className="text-blue-900">{t('builder.ageGroupLable')}</strong> {bookState.ageGroup} {t('builder.years')}</li>
                <li><strong className="text-blue-900">{t('builder.themeLable')}</strong> {bookState.subject}</li>
                <li>
                  <strong className="text-blue-900">{t('builder.printTypeLable')}</strong> {bookState.bookType} 
                  {bookState.bookType === 'Pro' && <span className="pro-badge ml-3 mr-3">PRO</span>}
                </li>
              </ul>
            </div>
            
            <p className="mt-4 text-green-600 font-bold rtl:text-right ltr:text-left">
              {t('builder.bookPodMsg')}
            </p>
          </div>
        )}

        <div className="wizard-footer mt-10 pt-6 border-t border-gray-100 flex justify-between items-center w-full">
          <button className="btn btn-outline" onClick={prevStep} disabled={currentStep === 1}>
            {t('builder.btnBack')}
          </button>
          
          {currentStep < 4 ? (
            <button className="btn btn-primary" onClick={nextStep}>
              {t('builder.btnNext')}
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={() => alert('Order sent!')}>
              {t('builder.btnComplete')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Builder;
