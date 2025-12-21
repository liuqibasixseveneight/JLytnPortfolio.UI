import styled from 'styled-components';

export const TooltipWrapper = styled.div`
  display: inline-flex;
  position: relative;
  z-index: 1000;
`;

export const TooltipText = styled.span`
  align-items: center;
  background-color: ${({ theme }) => theme?.colors?.text || '#000'};
  border: 1px solid ${({ theme }) => theme?.colors?.background || '#fff'};
  border-bottom: none;
  border-radius: 0.375rem;
  bottom: calc(100% + 0.75rem);
  color: ${({ theme }) => theme?.colors?.background || '#fff'};
  display: flex;
  font-family: 'Geist Mono', monospace;
  font-size: clamp(0.625rem, 1.5vw, 0.75rem);
  font-weight: 700;
  justify-content: center;
  left: 50%;
  letter-spacing: 0.05em;
  opacity: 0;
  padding: 0.5rem 0.75rem;
  padding-bottom: 0.5rem;
  pointer-events: none;
  position: absolute;
  text-transform: uppercase;
  transform: translateX(-50%);
  white-space: nowrap;
  z-index: 1000;

  @media (max-width: 480px) {
    font-size: 0.625rem;
    padding: 0.375rem 0.5rem;
    padding-bottom: 0.375rem;
  }

  &::before {
    border-color: ${({ theme }) => theme?.colors?.background || '#fff'} transparent
      transparent transparent;
    border-style: solid;
    border-width: 0.5rem 0.5rem 0 0.5rem;
    bottom: -0.5rem;
    content: '';
    left: 50%;
    position: absolute;
    top: 100%;
    transform: translateX(-50%);
  }

  &::after {
    border-color: ${({ theme }) => theme?.colors?.text || '#000'} transparent transparent
      transparent;
    border-style: solid;
    border-width: 0.4375rem 0.4375rem 0 0.4375rem;
    bottom: -0.4375rem;
    content: '';
    left: 50%;
    position: absolute;
    top: 100%;
    transform: translateX(-50%);
  }
`;
