import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { ProjectImageFrame, ProjectTags, ProjectTitleWithArrow } from '../../atoms';
import { ProjectsGridItemWrapper } from './ProjectsGridItem.styles';
import type { ProjectsGridItemProps } from './types';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsGridItem = ({
  imageSrc,
  tags,
  title,
  index,
}: ProjectsGridItemProps & { index: number }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!wrapperRef.current || !arrowRef.current || !titleRef.current) return;

    const wrapper = wrapperRef.current;
    const arrow = arrowRef.current;
    const titleEl = titleRef.current;

    gsap.set(wrapper, {
      opacity: 0,
      rotateX: -15,
      rotateY: 5,
      scale: 0.85,
      transformOrigin: 'center center',
      transformPerspective: 1000,
    });

    gsap.set(arrow, { opacity: 0, x: -60 });
    gsap.set(titleEl, { x: -56 });

    let currentTween: gsap.core.Tween | null = null;

    const animateIn = () => {
      if (currentTween) currentTween.kill();
      currentTween = gsap.fromTo(
        wrapper,
        {
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
        },
        {
          duration: 0.8,
          ease: 'power3.in',
          opacity: 0,
          rotateX: -15,
          rotateY: 5,
          scale: 0.85,
        }
      );
    };

    const animateOut = () => {
      if (currentTween) currentTween.kill();
      currentTween = gsap.fromTo(
        wrapper,
        {
          opacity: 0,
          rotateX: -15,
          rotateY: 5,
          scale: 0.85,
        },
        {
          delay: (index % 4) * 0.08,
          duration: 1.1,
          ease: 'power4.out',
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
        }
      );
    };

    const animateOutDelayed = () => {
      if (currentTween) currentTween.kill();
      currentTween = gsap.fromTo(
        wrapper,
        {
          opacity: 0,
          rotateX: -15,
          rotateY: 5,
          scale: 0.85,
        },
        {
          delay: 0.3 + (index % 4) * 0.08,
          duration: 1.1,
          ease: 'power4.out',
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
        }
      );
    };

    const trigger = ScrollTrigger.create({
      end: 'bottom 15%',
      onEnter: animateIn,
      onEnterBack: animateIn,
      onLeave: animateOut,
      onLeaveBack: animateOutDelayed,
      once: false,
      start: 'top 85%',
      trigger: wrapper,
    });

    const onHoverEnter = () => {
      gsap.to(arrow, {
        duration: 0.3,
        ease: 'power3.out',
        opacity: 1,
        x: 0,
      });

      gsap.to(titleEl, {
        duration: 0.3,
        ease: 'power3.out',
        x: 0,
      });
    };

    const onHoverLeave = () => {
      gsap.to(arrow, {
        duration: 0.3,
        ease: 'power3.in',
        opacity: 0,
        x: -60,
      });

      gsap.to(titleEl, {
        duration: 0.3,
        ease: 'power3.in',
        x: -56,
      });
    };

    wrapper.addEventListener('mouseenter', onHoverEnter);
    wrapper.addEventListener('mouseleave', onHoverLeave);

    return () => {
      wrapper.removeEventListener('mouseenter', onHoverEnter);
      wrapper.removeEventListener('mouseleave', onHoverLeave);
      if (currentTween) currentTween.kill();
      trigger.kill();
    };
  }, [index]);

  return (
    <ProjectsGridItemWrapper ref={wrapperRef} style={{ perspective: '1000px' }}>
      <ProjectImageFrame imageSrc={imageSrc} />
      <ProjectTags tags={tags} />
      <ProjectTitleWithArrow
        arrowRef={arrowRef}
        title={title}
        titleRef={titleRef}
      />
    </ProjectsGridItemWrapper>
  );
};



