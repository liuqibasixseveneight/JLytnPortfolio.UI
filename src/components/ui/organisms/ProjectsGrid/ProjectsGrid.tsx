import { ProjectsGridItem } from '../ProjectsGridItem';

import { ProjectsGridWrapper } from './ProjectsGrid.styles';
import type { ProjectsGridProps } from './types';

export const ProjectsGrid = ({ projects }: ProjectsGridProps) => {
  return (
    <ProjectsGridWrapper>
      {projects.map((project, index) => (
        <ProjectsGridItem key={index} {...project} index={index} />
      ))}
    </ProjectsGridWrapper>
  );
};



