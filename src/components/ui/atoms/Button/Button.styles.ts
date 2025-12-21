import styled from 'styled-components';

export interface ButtonWrapperProps {
  $variant?: 'primary' | 'secondary' | 'outline';
  $size?: 'small' | 'medium' | 'large';
  $hasDropShadow?: boolean;
}

export const ButtonWrapper = styled.button<ButtonWrapperProps>`
  font-family: 'Montserrat', sans-serif;
  font-size: ${(props) => {
    switch (props.$size) {
      case 'small':
        return '0.875rem';
      case 'large':
        return '1.125rem';
      default:
        return '1rem';
    }
  }};
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1;
  padding: ${(props) => {
    switch (props.$size) {
      case 'small':
        return '0.75rem 1rem';
      case 'large':
        return '1.125rem 1.75rem';
      default:
        return '1rem 1.5rem';
    }
  }};
  border: none;
  border-radius: 2rem;
  box-shadow: ${(props) =>
    props.$hasDropShadow ? '0 8px 16px rgba(0, 0, 0, 0.25)' : 'none'};
  cursor: pointer;
  text-transform: uppercase;
  transition: all 0.2s ease;

  ${(props) => {
    switch (props.$variant) {
      case 'secondary':
        return `
        background: #fff;
        color: #000;
        &:hover {
          background: #e5e5e5;    
        }
      `;
      case 'outline':
        return `
        background: transparent;
        color: #000;              
        border: 1px solid #000;   

        &:hover {
          background: #000;       
          color: #fff;            
        }
      `;
      default:
        return `
        background: #000;         
        color: #fff;              
        &:hover {
          background: #333;       
        }
      `;
    }
  }}

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    &:active {
      transform: none;
    }
  }
`;
