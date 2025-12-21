import styled from 'styled-components';

export const FooterWrapper = styled.footer`
  background-color: #000;
  color: #fff;
  grid-area: footer;
  padding: 0.5rem 0;
  width: 100vw;
`;

export const FooterContainer = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: space-between;
  margin: 0 auto;
  max-width: 1280px;
  padding: 0 1rem;
  width: 100%;

  @media (min-width: 768px) {
    flex-direction: row;
    gap: 1rem;
    padding: 0 2rem;
  }
`;

export const FooterCopyright = styled.p`
  display: flex;
  flex-wrap: wrap;
  font-size: 0.875rem;
  gap: 0.25rem;
  justify-content: center;
  position: relative;
  text-align: center;
  z-index: 1;

  @media (max-width: 480px) {
    padding-bottom: 0.75rem;
  }

  @media (min-width: 768px) {
    flex-wrap: nowrap;
    justify-content: flex-start;
    padding-bottom: 0;
    text-align: left;
  }
`;

export const FooterCopyrightLine = styled.span`
  display: inline;

  @media (max-width: 480px) {
    &:last-child {
      flex-basis: 100%;
    }
  }
`;

export const FooterBrand = styled.span`
  font-weight: 700;
  letter-spacing: 0.1rem;
  margin-left: 0.1rem;
  text-transform: uppercase;
`;

export const FooterLinksWrapper = styled.div`
  align-items: center;
  display: flex;
  gap: 1rem;
  justify-content: center;
  position: relative;
  z-index: 10;

  @media (min-width: 768px) {
    justify-content: flex-start;
  }
`;

export const FooterLink = styled.a`
  align-items: center;
  color: #fff;
  display: flex;
  font-size: 1.1rem;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  outline: none;
  transition: color 0.5s ease-in-out;

  &:focus-visible {
    border-radius: 4px;
    outline: 3px solid #000;
    outline-offset: 2px;
  }
`;
