import React from 'react';
import Blog from './Blog.tsx';
import '@/index.css';
import { BLOG_HOME, BLOG_PATHS } from '@/routes';
import { mountApp } from '@/mountApp';
import { redirectLegacyHash } from '@/redirectLegacyHash';

redirectLegacyHash(BLOG_HOME, Object.values(BLOG_PATHS));
mountApp(<Blog />);
