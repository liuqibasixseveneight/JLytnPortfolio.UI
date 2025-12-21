import type { ReactNode, RefObject } from 'react';

export type RollContentProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  ease?: string;
  stagger?: number;
  triggerRef?: RefObject<HTMLElement>;
};
