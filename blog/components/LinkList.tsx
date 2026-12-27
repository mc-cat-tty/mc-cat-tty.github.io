import React from 'react';
import ExtLink from './ExtLink';

export interface LinkItem {
  label: string;
  href: string;
}

interface LinkListProps {
  items: LinkItem[];
}

// Bulleted list of "label: here." entries
const LinkList: React.FC<LinkListProps> = ({ items }) => (
  <ul className="list-disc list-outside space-y-2 my-6 ml-5 md:ml-6 text-stone-600 marker:text-stone-400">
    {items.map(({ label, href }) => (
      <li key={href}>
        {label}: <ExtLink href={href}>here</ExtLink>.
      </li>
    ))}
  </ul>
);

export default LinkList;
