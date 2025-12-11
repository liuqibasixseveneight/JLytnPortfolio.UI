import styled from 'styled-components';

export const HeaderWrapper = styled.header`
  width: 100%;
  height: 140px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

export const Tagline = styled.div`
  font-size: clamp(1.2rem, 3vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.05rem;
  text-transform: uppercase;
  display: flex;
  align-items: flex-start;
  max-width: 40rem;
  justify-content: flex-start;
  text-align: left;
  line-height: 1;

  @media (max-width: 1200px) {
    display: none;
  }
`;
