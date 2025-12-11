import styled from 'styled-components';

export interface ButtonWrapperProps {
  $variant?: 'primary' | 'secondary' | 'outline';
  $size?: 'small' | 'medium' | 'large';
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
        return '0.5rem 1rem';
      case 'large':
        return '0.875rem 1.75rem';
      default:
        return '0.75rem 1.5rem';
    }
  }};
  border: none;
  border-radius: 2rem;
  cursor: pointer;
  text-transform: uppercase;
  transition: all 0.2s ease;

  ${(props) => {
    switch (props.$variant) {
      case 'secondary':
        return `
          background: #f3f4f6;
          color: #1f2937;
          &:hover {
            background: #e5e7eb;
          }
        `;
      case 'outline':
        return `
          background: transparent;
          color: #1f2937;
          border: 1px solid #d1d5db;
          &:hover {
            background: #f9fafb;
            border-color: #9ca3af;
          }
        `;
      default:
        return `
          background: #1f2937;
          color: #ffffff;
          &:hover {
            background: #111827;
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
