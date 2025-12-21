import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Contact, Footer, Header, HeroGradient } from '../../ui';
import { HomeContent } from './components';
import { HomeInnerWrapper, HomeWrapper, CanvasWrapper } from './Home.styles';

gsap.registerPlugin(ScrollTrigger);

export const Home = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    if (!canvasRef.current) return;

    const createAnimation = (isResize = false) => {
      if (!canvasRef.current) return;

      const setupAnimation = () => {
        if (!canvasRef.current) return;

        if (timelineRef.current) {
          const scrollTrigger = timelineRef.current.scrollTrigger;
          timelineRef.current.kill();
          if (scrollTrigger) {
            scrollTrigger.kill();
          }
        }

        if (isResize) {
          gsap.set(canvasRef.current, { clearProps: 'all' });
        }

        const initialWidth = canvasRef.current.offsetWidth;
        const initialHeight = canvasRef.current.offsetHeight;

        const scaleX = (initialWidth * 2) / 100;
        const scaleY = (initialHeight * 2) / 100;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '#home-wrapper',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            pin: true,
          },
        });

        timelineRef.current = tl;

        tl.to(
          canvasRef.current,
          {
            height: 100,
            width: 100,
            x: (initialWidth - 100) / 2,
            y: (initialHeight - 100) / 2,
            duration: 1,
            ease: 'power3.inOut',
          },
          '0'
        )
          .to(canvasRef.current, {
            rotation: 180,
            duration: 1,
            ease: 'power3.inOut',
          })
          .to(canvasRef.current, {
            scaleX,
            scaleY,
            transformOrigin: '50% 50%',
            duration: 2,
            ease: 'power3.inOut',
          });
      };

      if (isResize) {
        requestAnimationFrame(setupAnimation);
      } else {
        setupAnimation();
      }
    };

    createAnimation();

    const handleResize = () => {
      createAnimation(true);
      ScrollTrigger.refresh();
    };

    let resizeTimeout: NodeJS.Timeout;
    const debouncedResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(handleResize, 150);
    };

    window.addEventListener('resize', debouncedResize);
    return () => {
      window.removeEventListener('resize', debouncedResize);
      clearTimeout(resizeTimeout);

      if (timelineRef.current) {
        const scrollTrigger = timelineRef.current.scrollTrigger;
        gsap.set(canvasRef.current, { clearProps: 'all' });
        timelineRef.current.kill();

        if (scrollTrigger) {
          scrollTrigger.kill();
        }
      }
    };
  }, [{ scope: canvasRef }]);

  return (
    <>
      <HomeWrapper id='home-wrapper'>
        <Header />

        <HomeInnerWrapper>
          <CanvasWrapper ref={canvasRef}>
            <HeroGradient />
          </CanvasWrapper>
        </HomeInnerWrapper>
      </HomeWrapper>

      <HomeContent />

      <Contact />

      <Footer />
    </>
  );
};
