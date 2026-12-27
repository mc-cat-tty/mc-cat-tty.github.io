import React, { useEffect } from 'react';
import ExtNavbar from '@/components/ExtNavbar';
import BlogHeader from '@/components/BlogHeader';

interface BlogPostProps {
  title: string;
  tags: string[];
  navTitle?: string;  // Shown in the navbar, defaults to title
  tabTitle?: string;  // Shown in the browser tab, defaults to title
  children: React.ReactNode;
}

// Common layout of every blog post: navbar, header (tags + title) and article body
const BlogPost: React.FC<BlogPostProps> = ({ title, tags, navTitle = title, tabTitle = title, children }) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${tabTitle} | mec.cat`;
    return () => { document.title = previousTitle; };
  }, [tabTitle]);

  return (
    <>
      <ExtNavbar title={navTitle} />
      <main className="flex-grow max-w-3xl mx-auto w-full px-6 py-12">
        <BlogHeader title={title} tags={tags} />
        <article className="font-sans text-stone-700 leading-relaxed text-lg">
          {children}
        </article>
      </main>
    </>
  );
};

export default BlogPost;
