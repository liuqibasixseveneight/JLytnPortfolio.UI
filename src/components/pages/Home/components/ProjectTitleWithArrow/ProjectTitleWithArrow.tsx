import { forwardRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';

import { ProjectTitleWithArrowWrapper, ProjectTitle } from './ProjectTitleWithArrow.styles';

export type ProjectTitleWithArrowProps = {
  arrowRef: React.RefObject<HTMLSpanElement | null>;
  title: string;
  titleRef: React.RefObject<HTMLDivElement | null>;
};

export const ProjectTitleWithArrow = forwardRef<HTMLDivElement, ProjectTitleWithArrowProps>(
  ({ arrowRef, title, titleRef }, ref) => {
    return (
      <ProjectTitleWithArrowWrapper ref={ref}>
        <span
          ref={arrowRef}
          style={{
            opacity: 0,
            display: 'inline-flex',
            marginRight: '0.5rem',
            marginTop: '8px',
            flexShrink: 0,
          }}
        >
          <FiArrowRight size={'3rem'} />
        </span>
        <ProjectTitle ref={titleRef}>{title}</ProjectTitle>
      </ProjectTitleWithArrowWrapper>
    );
  }
);

ProjectTitleWithArrow.displayName = 'ProjectTitleWithArrow';

