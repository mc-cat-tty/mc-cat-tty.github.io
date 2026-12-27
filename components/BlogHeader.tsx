import React from 'react';

interface BlogHeaderProps {
  title: string;
  tags: string[];
}

const BlogHeader: React.FC<BlogHeaderProps> = ({title, tags}) => (
    <header className="mb-12 border-b-2 border-stone-800 pb-4">
      <div className="mb-4 flex flex-wrap gap-2">
        {
          tags.map(
            tag => (
              <span key={tag} className="px-2 py-1 text-xs font-bold font-sans uppercase tracking-wider border border-stone-300 rounded-md text-stone-500 bg-paper/50">
                {tag}
              </span>
            )
          )
        }
      </div>
      <h1 className="font-sans text-4xl md:text-5xl font-bold text-ink leading-tight">
          {title}
      </h1>
  </header>
);

export default BlogHeader;