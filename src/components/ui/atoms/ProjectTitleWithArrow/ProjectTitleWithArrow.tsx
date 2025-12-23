import { forwardRef, type RefObject } from 'react';
import { FiArrowRight } from 'react-icons/fi';

import { ProjectTitleWithArrowWrapper, ProjectTitle } from './ProjectTitleWithArrow.styles';

export type ProjectTitleWithArrowProps = {
  arrowRef: RefObject<HTMLSpanElement | null>;
  title: string;
  titleRef: RefObject<HTMLDivElement | null>;
};

export const ProjectTitleWithArrow = forwardRef<HTMLDivElement, ProjectTitleWithArrowProps>(
  ({ arrowRef, title, titleRef }, ref) => {
    return (
      <ProjectTitleWithArrowWrapper ref={ref}>
        <span
          ref={arrowRef}
          style={{
            display: 'inline-flex',
            flexShrink: 0,
            marginRight: '0.5rem',
            marginTop: '8px',
            opacity: 0,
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



