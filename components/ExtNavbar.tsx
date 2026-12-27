import React from 'react';

interface ExtNavbarProps {
  title: string;
}

const ExtNavbar: React.FC<ExtNavbarProps> = ({title}) => (
  <nav className="sticky top-0 z-[100] w-full bg-paper/95 backdrop-blur-sm py-6 border-b border-stone-300/30 print:hidden">
      <div className="max-w-4xl mx-auto px-6 relative flex items-center">
          <a href="/" className="inline-flex items-center text-stone-500 hover:text-ink transition-colors font-semibold text-sm group shrink-0 relative z-20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Home
          </a>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <span className="font-sans font-bold text-ink text-sm md:text-base truncate sm:block max-w-md px-4 pointer-events-auto">
                  {title}
              </span>
          </div>
      </div>
  </nav>
);

export default ExtNavbar;