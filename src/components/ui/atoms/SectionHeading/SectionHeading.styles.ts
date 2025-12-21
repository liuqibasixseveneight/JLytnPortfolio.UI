import styled from 'styled-components';

export type SectionHeadingWrapperProps = {
  $justifyContent: 'center' | 'flex-start' | 'flex-end';
};

export const SectionHeadingWrapper = styled.div<SectionHeadingWrapperProps>`
  align-items: center;
  display: flex;
  justify-content: ${(props) => props.$justifyContent};

  h4 {
    font-size: clamp(3rem, 8vw, 9rem);
    font-weight: 500;
    line-height: 1;
  }
`;

