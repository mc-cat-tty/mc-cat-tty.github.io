import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './views/Home';
import Projects from './views/Projects';
import Notes from './views/Notes';
import { SITE_PATHS } from './routes';

// Wrapper to help with scroll restoration or layout specific logic if needed
const ContentWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  // Simple fade-in effect keying on location path
  return (
    <main key={location.pathname} className="flex-grow max-w-4xl mx-auto w-full px-6 pb-12 transition-opacity duration-300">
      {children}
    </main>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans selection:bg-stone-300 selection:text-ink">
        <Navbar />
        <ContentWrapper>
          <Routes>
            <Route path={SITE_PATHS.home} element={<Home />} />
            <Route path={SITE_PATHS.projects} element={<Projects />} />
            <Route path={SITE_PATHS.notes} element={<Notes />} />
          </Routes>
        </ContentWrapper>
      </div>
    </BrowserRouter>
  );
};

export default App;