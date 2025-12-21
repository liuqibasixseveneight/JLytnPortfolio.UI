import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

import type { TooltipProps } from './types';
import { TooltipText, TooltipWrapper } from './Tooltip.styles';

export const Tooltip = ({ text, children }: TooltipProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    wrapper.addEventListener('mouseenter', handleMouseEnter);
    wrapper.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      wrapper.removeEventListener('mouseenter', handleMouseEnter);
      wrapper.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const tooltip = tooltipRef.current;
    if (!tooltip) return;

    if (animationRef.current) {
      animationRef.current.kill();
      animationRef.current = null;
    }

    if (isVisible) {
      gsap.set(tooltip, { opacity: 0, y: 5 });
      animationRef.current = gsap.to(tooltip, {
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: 'power2.out',
      });
    } else {
      animationRef.current = gsap.to(tooltip, {
        opacity: 0,
        y: 5,
        duration: 0.15,
        ease: 'power2.in',
      });
    }

    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
        animationRef.current = null;
      }
    };
  }, [isVisible]);

  return (
    <TooltipWrapper ref={wrapperRef}>
      {children}
      <TooltipText ref={tooltipRef}>{text}</TooltipText>
    </TooltipWrapper>
  );
};
