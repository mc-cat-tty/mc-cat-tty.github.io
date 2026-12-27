import React from 'react';
import BlogPost from '../components/BlogPost';
import Section from '../components/Section';
import LinkList, { LinkItem } from '../components/LinkList';

const RESOURCES: LinkItem[] = [
  {
    label: 'Standalone assignments',
    href: 'https://github.com/ent0n29/compilers-assignments',
  },
  {
    label: 'Assignments plugged into Clang codebase',
    href: 'https://github.com/mc-cat-tty/llvm-17.0.6-compilers',
  },
  {
    label: 'Data-flow Analysis (DFA) report',
    href: '/public/dfa_report.pdf',
  },
];

const LLVMBackendAssignments: React.FC = () => (
  <BlogPost
    title="LLVM Backend Assignments"
    description="Assignments of the Formal Languages and Compilers course: custom LLVM transformation passes and a report on data-flow analysis."
    tags={['C++', 'Clang', 'LLVM 16', 'LLVM IR', 'CMake']}
  >
    <Section title="Resources">
      <LinkList items={RESOURCES} />
    </Section>
  </BlogPost>
);

export default LLVMBackendAssignments;
