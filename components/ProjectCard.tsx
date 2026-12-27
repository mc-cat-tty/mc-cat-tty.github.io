import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const imageFit = project.imageFit || 'cover';
  const imageContainerClass = imageFit === 'contain' ? 'bg-white' : 'bg-stone-200';
  const imageClass = imageFit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <div className="h-full">
      <div className="group relative flex flex-col h-full bg-card border border-stone-300/50 rounded-lg overflow-hidden transition-all duration-200 active:scale-[0.98] hover:scale-[0.993] active:border-stone-400">
        <div className={`h-48 overflow-hidden ${imageContainerClass}`}>
          <img
            src={project.imageUrl}
            alt={project.title}
            className={`w-full h-full ${imageClass}`}
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          {project.date && (
            <span className="mb-1 text-xs font-sans font-semibold text-stone-500 uppercase tracking-wide">
              {project.date}
            </span>
          )}
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-serif font-bold text-xl text-ink group-hover:text-stone-600 transition-colors">
              {project.link ? (
                // The ::after pseudo-element makes the whole card clickable
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0"
                >
                  {project.title}
                </a>
              ) : project.title}
            </h3>
            {project.link && (
               <svg 
               xmlns="http://www.w3.org/2000/svg" 
               className="h-5 w-5 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity" 
               fill="none" 
               viewBox="0 0 24 24" 
               stroke="currentColor"
             >
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
             </svg>
            )}
          </div>
          <p className="font-sans text-stone-600 mb-4 flex-grow leading-relaxed">
            {project.description}
            {project.readMore && (
            <a 
              href={project.readMore}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link relative z-10 inline-flex items-center ml-2 px-2 py-1 text-xs font-sans rounded bg-[#121211] text-[#faf8f5] hover:bg-[#474743] transition-colors align-middle"
              aria-label={`Read more about ${project.title}`}
            >
              Read more
              <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          )}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs font-bold font-sans uppercase tracking-wider border border-stone-300 rounded-md text-stone-500 bg-paper/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;