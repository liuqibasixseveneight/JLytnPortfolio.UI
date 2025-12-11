import { useRef } from 'react';

import { AppInnerWrapper, AppWrapper, CanvasWrapper } from './App.styles';
import { Header, HeroGradient } from './components/ui';

export const App = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  return (
    <>
      <AppWrapper>
        <AppInnerWrapper>
          <Header />

          <CanvasWrapper ref={canvasRef}>
            <HeroGradient />
          </CanvasWrapper>
        </AppInnerWrapper>
      </AppWrapper>
    </>
  );
};
