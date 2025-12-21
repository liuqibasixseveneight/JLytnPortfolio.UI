import styled from 'styled-components';

export const HeaderWrapper = styled.header`
  align-items: flex-start;
  background: #fff;
  box-sizing: border-box;
  display: flex;
  height: 140px;
  justify-content: space-between;
  left: 0;
  padding: clamp(1.8rem, 3vw, 2.4rem) max(1.8rem, 3vw);
  position: fixed;
  right: 0;
  top: 0;
  width: 100vw;
  z-index: 100;
`;

export const Tagline = styled.div`
  align-items: flex-start;
  display: flex;
  font-size: clamp(1.2rem, 3vw, 2rem);
  font-weight: 600;
  justify-content: flex-start;
  letter-spacing: -0.05rem;
  line-height: 1;
  max-width: 40rem;
  text-align: left;
  text-transform: uppercase;

  @media (max-width: 1200px) {
    display: none;
  }
`;
