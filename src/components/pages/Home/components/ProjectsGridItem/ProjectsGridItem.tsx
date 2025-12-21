// import { useRef } from 'react';
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';

// import { ProjectImageFrame } from '../ProjectImageFrame';
// import { ProjectTags } from '../ProjectTags';
// import { ProjectTitleWithArrow } from '../ProjectTitleWithArrow';

// import { ProjectsGridItemWrapper } from './ProjectsGridItem.styles';
// import type { ProjectsGridItemProps } from './types';

// export const ProjectsGridItem = ({
//   imageSrc,
//   tags,
//   title,
// }: ProjectsGridItemProps) => {
//   const wrapperRef = useRef<HTMLDivElement>(null);
//   const arrowRef = useRef<HTMLSpanElement>(null);
//   const titleRef = useRef<HTMLDivElement>(null);

//   useGSAP(() => {
//     if (!wrapperRef.current || !arrowRef.current || !titleRef.current) return;

//     const wrapper = wrapperRef.current;
//     const arrow = arrowRef.current;
//     const title = titleRef.current;

//     gsap.set(arrow, { x: -60 });
//     gsap.set(title, { x: -56 });

//     const onEnter = () => {
//       gsap.to(arrow, {
//         x: 0,
//         opacity: 1,
//         duration: 0.3,
//         ease: 'power3.out',
//       });
//       gsap.to(title, {
//         x: 0,
//         duration: 0.3,
//         ease: 'power3.out',
//       });
//     };

//     const onLeave = () => {
//       gsap.to(arrow, {
//         x: -60,
//         opacity: 0,
//         duration: 0.3,
//         ease: 'power3.in',
//       });
//       gsap.to(title, {
//         x: -56,
//         duration: 0.3,
//         ease: 'power3.in',
//       });
//     };

//     wrapper.addEventListener('mouseenter', onEnter);
//     wrapper.addEventListener('mouseleave', onLeave);

//     return () => {
//       wrapper.removeEventListener('mouseenter', onEnter);
//       wrapper.removeEventListener('mouseleave', onLeave);
//     };
//   }, []);

//   return (
//     <ProjectsGridItemWrapper ref={wrapperRef}>
//       <ProjectImageFrame imageSrc={imageSrc} />
//       <ProjectTags tags={tags} />
//       <ProjectTitleWithArrow
//         arrowRef={arrowRef}
//         title={title}
//         titleRef={titleRef}
//       />
//     </ProjectsGridItemWrapper>
//   );
// };

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { ProjectImageFrame } from '../ProjectImageFrame';
import { ProjectTags } from '../ProjectTags';
import { ProjectTitleWithArrow } from '../ProjectTitleWithArrow';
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

    /* -----------------------------
     * INITIAL STATE (HIDDEN)
     * ----------------------------- */

    gsap.set(wrapper, {
      opacity: 0,
      scale: 0.85,
      rotateX: -15,
      rotateY: 5,
      transformPerspective: 1000,
      transformOrigin: 'center center',
    });

    gsap.set(arrow, { x: -60, opacity: 0 });
    gsap.set(titleEl, { x: -56 });

    /* -----------------------------
     * SCROLL TRIGGER
     * ----------------------------- */

    let currentTween: gsap.core.Tween | null = null;

    const animateIn = () => {
      if (currentTween) currentTween.kill();
      currentTween = gsap.fromTo(
        wrapper,
        {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
        },
        {
          opacity: 0,
          scale: 0.85,
          rotateX: -15,
          rotateY: 5,
          duration: 0.8,
          ease: 'power3.in',
        }
      );
    };

    const animateOut = () => {
      if (currentTween) currentTween.kill();
      currentTween = gsap.fromTo(
        wrapper,
        {
          opacity: 0,
          scale: 0.85,
          rotateX: -15,
          rotateY: 5,
        },
        {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          duration: 1.1,
          ease: 'power4.out',
          delay: (index % 4) * 0.08,
        }
      );
    };

    const animateOutDelayed = () => {
      if (currentTween) currentTween.kill();
      currentTween = gsap.fromTo(
        wrapper,
        {
          opacity: 0,
          scale: 0.85,
          rotateX: -15,
          rotateY: 5,
        },
        {
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          duration: 1.1,
          ease: 'power4.out',
          delay: 0.3 + (index % 4) * 0.08,
        }
      );
    };

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top 85%',
      end: 'bottom 15%',
      onEnter: animateIn,
      onLeave: animateOut,
      onEnterBack: animateIn,
      onLeaveBack: animateOutDelayed,
      // onEnter: animateOut,
      // onLeave: animateIn,
      // onEnterBack: animateOut,
      // onLeaveBack: animateIn,
      once: false,
    });

    /* -----------------------------
     * HOVER INTERACTIONS
     * ----------------------------- */

    const onHoverEnter = () => {
      gsap.to(arrow, {
        x: 0,
        opacity: 1,
        duration: 0.3,
        ease: 'power3.out',
      });

      gsap.to(titleEl, {
        x: 0,
        duration: 0.3,
        ease: 'power3.out',
      });
    };

    const onHoverLeave = () => {
      gsap.to(arrow, {
        x: -60,
        opacity: 0,
        duration: 0.3,
        ease: 'power3.in',
      });

      gsap.to(titleEl, {
        x: -56,
        duration: 0.3,
        ease: 'power3.in',
      });
    };

    wrapper.addEventListener('mouseenter', onHoverEnter);
    wrapper.addEventListener('mouseleave', onHoverLeave);

    /* -----------------------------
     * CLEANUP
     * ----------------------------- */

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
