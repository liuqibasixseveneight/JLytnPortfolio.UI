import { forwardRef, type RefObject, useImperativeHandle, useRef } from 'react';

import { RollContent } from '../RollContent';
import { ButtonWrapper } from './Button.styles';
import type { ButtonProps } from './types';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      text,
      variant = 'primary',
      size = 'medium',
      hasDropShadow = false,
      ...props
    },
    ref
  ) => {
    const internalRef = useRef<HTMLButtonElement>(null);

    useImperativeHandle(ref, () => internalRef.current as HTMLButtonElement);

    return (
      <ButtonWrapper
        ref={internalRef}
        $variant={variant}
        $size={size}
        $hasDropShadow={hasDropShadow}
        {...props}
      >
        <RollContent triggerRef={internalRef as RefObject<HTMLElement>}>
          {text}
        </RollContent>
      </ButtonWrapper>
    );
  }
);

Button.displayName = 'Button';
