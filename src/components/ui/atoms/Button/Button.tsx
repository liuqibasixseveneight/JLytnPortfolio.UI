import { ButtonWrapper } from './Button.styles';
import type { ButtonProps } from './types';

export const Button = ({
  text,
  variant = 'primary',
  size = 'medium',
  ...props
}: ButtonProps) => {
  return (
    <ButtonWrapper $variant={variant} $size={size} {...props}>
      {text}
    </ButtonWrapper>
  );
};
