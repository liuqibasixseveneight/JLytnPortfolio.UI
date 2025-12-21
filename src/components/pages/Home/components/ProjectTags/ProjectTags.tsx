import { ProjectTagsWrapper, ProjectTagSeparator } from './ProjectTags.styles';

export type ProjectTagsProps = {
  tags: string[];
};

export const ProjectTags = ({ tags }: ProjectTagsProps) => {
  return (
    <ProjectTagsWrapper>
      {tags.flatMap((tag, index) => [
        <span key={`${tag}-${index}`}>{tag}</span>,
        ...(index < tags.length - 1
          ? [
              <ProjectTagSeparator key={`separator-${index}`}>
                {' + '}
              </ProjectTagSeparator>,
            ]
          : []),
      ])}
    </ProjectTagsWrapper>
  );
};







