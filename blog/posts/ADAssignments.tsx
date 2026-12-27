import React from 'react';
import BlogPost from '../components/BlogPost';
import Section from '../components/Section';
import LinkList, { LinkItem } from '../components/LinkList';

const REPO_URL = 'https://github.com/mc-cat-tty/paav-assignments/blob/main';

const REPORTS: LinkItem[] = [
  {
    label: 'Particle filter',
    href: `${REPO_URL}/3-particle-filter/Report_Particle_Filter.pdf`,
  },
  {
    label: 'Vehicle Modeling',
    href: `${REPO_URL}/4-vehicles-modeling/results/(1)%20Report%20Vehicle%20Modeling.pdf`,
  },
  {
    label: 'Vehicle Controls',
    href: `${REPO_URL}/5-controls/results/(2)%20Report%20Vehicle%20Controls.pdf`,
  },
  {
    label: 'Planning',
    href: `${REPO_URL}/6-planning/results/(3)%20Report%20Planning.pdf`,
  },
];

const ADAssignments: React.FC = () => (
  <BlogPost
    title="Autonomous Driving Assignments"
    navTitle="AD Vehicles Assignments"
    tabTitle="Autonomous Driving Vehicles Assignments"
    description="Reports of the Autonomous Driving Vehicles course assignments: particle filter, vehicle modeling, vehicle controls and planning."
    tags={['Python3', 'C++', 'PCL', 'Eigen3', 'Numpy', 'Matplotlib']}
  >
    <Section title="Reports">
      <LinkList items={REPORTS} />
    </Section>
  </BlogPost>
);

export default ADAssignments;
