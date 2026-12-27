import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ADAssignments from './posts/ADAssignments';
import LLVMBackendAssignments from './posts/LLVMBackendAssignments';
import { BLOG_PATHS } from '@/routes';

const Blog: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans selection:bg-stone-300 selection:text-ink">
        <Routes>
          <Route path={BLOG_PATHS.adAssignments} element={<ADAssignments />} />
          <Route path={BLOG_PATHS.llvmBackendAssignments} element={<LLVMBackendAssignments />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default Blog;