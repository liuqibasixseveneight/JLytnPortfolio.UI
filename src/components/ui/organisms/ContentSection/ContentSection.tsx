import { IntroText, SectionHeading } from '../../atoms';

import { ContentGrid } from './ContentSection.styles';

export const ContentSection = () => {
  return (
    <ContentGrid>
      <SectionHeading
        gridColumn='1/13'
        gridRow='1'
        justifyContent='center'
        text='Frontend Developer'
      />

      <IntroText gridColumn='6/13' gridRow='2'>
        Hi 👋 I build clean, thoughtful frontends and love turning ideas into
        interfaces people actually enjoy using. I care about good design, good
        code, and making the web a bit more fun.
      </IntroText>

      <SectionHeading
        gridColumn='1/13'
        gridRow='4'
        justifyContent='flex-start'
        text='Projects'
      />
    </ContentGrid>
  );
};











