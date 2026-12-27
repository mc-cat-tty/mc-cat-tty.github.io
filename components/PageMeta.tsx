import React from 'react';
import { PERSONAL_INFO } from '../constants';

interface PageMetaProps {
  title?: string;  // Followed by my name, which is used alone when there is no title
  description: string;  // Shown by search engines below the title, keep it under 160 characters
}

// Title and description of a page. React moves these tags to the <head>
const PageMeta: React.FC<PageMetaProps> = ({ title, description }) => (
  <>
    <title>{title ? `${title} | ${PERSONAL_INFO.name}` : `${PERSONAL_INFO.name} | mec.cat`}</title>
    <meta name="description" content={description} />
  </>
);

export default PageMeta;
