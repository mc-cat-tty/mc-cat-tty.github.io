import React from 'react';
import ExtNavbar from '@/components/ExtNavbar';
import BlogHeader from '@/components/BlogHeader';
import PageMeta from '@/components/PageMeta';

interface BlogPostProps {
  title: string;
  description: string;  // Shown by search engines, keep it under 160 characters
  tags: string[];
  navTitle?: string;  // Shown in the navbar, defaults to title
  tabTitle?: string;  // Shown in the browser tab, defaults to title
  children: React.ReactNode;
}

// Common layout of every blog post: navbar, header (tags + title) and article body
const BlogPost: React.FC<BlogPostProps> = ({ title, description, tags, navTitle = title, tabTitle = title, children }) => {
  return (
    <>
      <PageMeta title={tabTitle} description={description} />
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
