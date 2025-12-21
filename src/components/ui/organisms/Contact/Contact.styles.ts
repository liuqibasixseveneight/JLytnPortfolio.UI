import styled from 'styled-components';

export const ContactWrapper = styled.section`
  background-color: #fff;
  height: 425px;
  padding: 2rem;
  position: relative;
  width: 100vw;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

export const ContactContent = styled.div`
  align-items: center;
  background-color: #000;
  border-radius: 1rem;
  color: #fff;
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: center;
  padding: 2rem;
  position: relative;
  text-align: center;
  z-index: 10;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

export const ContactSubtitle = styled.p`
  font-size: clamp(0.75rem, 1.5vw, 0.875rem);
  text-transform: uppercase;
`;

export const ContactTitle = styled.p`
  font-size: clamp(1.75rem, 5vw, 4rem);
  font-weight: 600;
  line-height: 0.9;
  margin-top: 1rem;
  width: 100%;
  z-index: 10;
`;

export const ContactButtonWrapper = styled.div`
  margin-top: 4rem;

  @media (max-width: 768px) {
    margin-top: 3rem;
  }

  @media (max-width: 480px) {
    margin-top: 2rem;
  }
`;
