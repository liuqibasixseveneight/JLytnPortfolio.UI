import { SectionHeadingWrapper } from './SectionHeading.styles';

export type SectionHeadingProps = {
  justifyContent?: 'center' | 'flex-start' | 'flex-end';
  text: string;
};

export const SectionHeading = ({
  justifyContent = 'center',
  text,
}: SectionHeadingProps) => {
  return (
    <SectionHeadingWrapper $justifyContent={justifyContent}>
      <h4>{text}</h4>
    </SectionHeadingWrapper>
  );
};
