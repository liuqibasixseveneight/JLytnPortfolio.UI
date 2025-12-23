import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { ProjectImageFrameWrapper } from './ProjectImageFrame.styles';
import type { ProjectImageFrameProps } from './types';

export const ProjectImageFrame = ({ imageSrc }: ProjectImageFrameProps) => {
  const frameRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!frameRef.current) return;

    const maxOffset = 12;

    const onMove = (e: MouseEvent) => {
      const frame = frameRef.current!;
      const rect = frame.getBoundingClientRect();

      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      const x = 50 - relX * maxOffset;
      const y = 50 - relY * maxOffset;

      gsap.to(frame, {
        backgroundPosition: `${x}% ${y}%`,
        duration: 0.35,
        ease: 'power3.out',
        overwrite: true,
      });
    };

    frameRef.current.addEventListener('mousemove', onMove);

    return () => {
      frameRef.current?.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <ProjectImageFrameWrapper
      ref={frameRef}
      style={{ backgroundImage: `url(${imageSrc})` }}
    />
  );
};



