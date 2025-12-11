import styled from 'styled-components';

export const AppWrapper = styled.div`
  background: #fff;
  height: 100vh;
  width: 100vw;
`;

export const AppInnerWrapper = styled.div`
  height: 100%;
  padding: clamp(1.8rem, 3vw, 2.4rem) max(1.8rem, 3vw);
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const CanvasWrapper = styled.div`
  flex: 1;
  width: 100%;
  border-radius: 2rem;
  position: relative;
  overflow: hidden;
  min-height: 0;
`;
