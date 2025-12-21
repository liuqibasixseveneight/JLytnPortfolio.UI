import styled from 'styled-components';

export const HomeWrapper = styled.div`
  background: #fff;
  min-height: 100vh;
  overflow-x: hidden;
  width: 100vw;
`;

export const HomeInnerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: calc(140px + clamp(1.8rem, 3vw, 2.4rem)) max(1.8rem, 3vw)
    clamp(1.8rem, 3vw, 2.4rem);
  width: 100%;
`;

export const CanvasWrapper = styled.div`
  align-items: center;
  border-radius: 2rem;
  display: flex;
  height: calc(100vh - 140px - clamp(1.8rem, 3vw, 2.4rem) * 2);
  justify-content: center;
  margin-bottom: clamp(1.8rem, 3vw, 2.4rem);
  overflow: hidden;
  position: relative;
  will-change: transform height width;
  width: 100%;
`;
