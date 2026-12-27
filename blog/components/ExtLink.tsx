import React from 'react';

interface ExtLinkProps {
  href: string;
  children: React.ReactNode;
}

// Underlined link that opens in a new tab
const ExtLink: React.FC<ExtLinkProps> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-bold text-ink border-b-2 border-stone-400 hover:border-ink hover:bg-stone-200/50 transition-all duration-200"
  >
    {children}
  </a>
);

export default ExtLink;
