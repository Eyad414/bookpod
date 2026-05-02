import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Home from './pages/Home';
import Builder from './pages/Builder';
import './App.css';

export interface BookState {
  kidPhoto: string | null;
  kidName: string;
  bookName: string;
  ageGroup: string;
  subject: string;
  bookType: string;
}

const initialState: BookState = {
  kidPhoto: null,
  kidName: '',
  bookName: '',
  ageGroup: '3-5',
  subject: 'Animals', // Animals, School, Travel, etc.
  bookType: 'Color', // B/W, Color, Pro
};

function App() {
  const { t, i18n } = useTranslation();
  const [currentView, setCurrentView] = useState<'home' | 'builder'>('home');
  const [bookState, setBookState] = useState<BookState>(initialState);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Apply RTL direction when Arabic is selected
  useEffect(() => {
    document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode', !isDarkMode);
  };

  const startBuilding = () => setCurrentView('builder');

  const updateBookState = (updates: Partial<BookState>) => {
    setBookState(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : ''}`}>
      <header className="app-header glass-panel">
        <div className="logo" onClick={() => setCurrentView('home')} style={{ cursor: 'pointer' }}>
          ✨ {t('app.title')}
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button 
            onClick={toggleDarkMode} 
            className="btn btn-outline" 
            style={{ padding: '8px 16px', fontSize: '0.9rem' }}
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <button 
            onClick={toggleLanguage} 
            className="btn btn-outline" 
            style={{ padding: '8px 16px', fontSize: '0.9rem' }}
          >
            {i18n.language === 'ar' ? 'English' : 'عربي'}
          </button>
        </div>
      </header>
      
      <main className="main-content">
        {currentView === 'home' && <Home onStart={startBuilding} />}
        {currentView === 'builder' && (
          <Builder bookState={bookState} updateBookState={updateBookState} />
        )}
      </main>
    </div>
  )
}

export default App;
