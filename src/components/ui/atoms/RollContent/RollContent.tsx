import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import type { RollContentProps } from './types';
import {
  RollContentContainer,
  RollContentWrapper,
  RollContentLine,
} from './RollContent.styles';

export const RollContent = ({
  children,
  className = '',
  duration = 0.5,
  ease = 'power3.inOut',
  stagger = 0.008,
  triggerRef,
}: RollContentProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const child1Ref = useRef<HTMLDivElement>(null);
  const child2Ref = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      if (!child1Ref.current || !child2Ref.current) return;

      timelineRef.current = gsap
        .timeline({ paused: true })
        .to(child1Ref.current, {
          duration,
          yPercent: -100,
          ease,
        })
        .from(
          child2Ref.current,
          {
            duration,
            yPercent: 100,
            ease,
          },
          stagger
        );
    },
    {
      scope: containerRef,
      dependencies: [duration, ease, stagger, children],
    }
  );

  useEffect(() => {
    const handleMouseEnter = () => {
      timelineRef.current?.play();
    };

    const handleMouseLeave = () => {
      timelineRef.current?.reverse();
    };

    const element = triggerRef?.current || containerRef.current;
    if (!element) return;

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [triggerRef]);

  return (
    <RollContentContainer ref={containerRef} className={className}>
      <RollContentWrapper>
        <RollContentLine ref={child1Ref}>{children}</RollContentLine>
        <RollContentLine ref={child2Ref}>{children}</RollContentLine>
      </RollContentWrapper>
    </RollContentContainer>
  );
};
