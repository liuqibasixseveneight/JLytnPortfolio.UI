import styled from 'styled-components';

export const ContentGrid = styled.div`
  background: #fff;
  column-gap: clamp(2vw);
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-rows: repeat(3, auto);
  height: 100vh;
  padding: clamp(1.8rem, 3vw, 2.4rem) max(1.8rem, 3vw);
  width: 100%;

  /* & > div {
    background: rgba(200, 80, 120, 0.1);

    &:nth-child(even) {
      background: rgba(200, 80, 120, 0.3);
    }
  } */
`;











