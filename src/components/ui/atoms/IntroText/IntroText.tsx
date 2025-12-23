import type { ReactNode } from 'react';

import { IntroTextWrapper } from './IntroText.styles';

export type IntroTextProps = {
  children: ReactNode;
};

export const IntroText = ({ children }: IntroTextProps) => {
  return <IntroTextWrapper>{children}</IntroTextWrapper>;
};
