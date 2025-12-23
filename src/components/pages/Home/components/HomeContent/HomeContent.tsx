import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  Button,
  GridItem,
  GridLayout,
  IntroText,
  ProjectsGrid,
  SectionHeading,
} from '../../../../ui';

import {
  HomeContentWrapper,
  IntroSectionWrapper,
  ProjectsSectionWrapper,
} from './HomeContent.styles';
import { projects } from './projects';

gsap.registerPlugin(ScrollTrigger);

export const HomeContent = () => {
  const homeContentRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (!imgRef.current || !homeContentRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: homeContentRef.current,
        start: 'top 10%',
        end: 'bottom bottom',
      },
    });

    tl.fromTo(
      imgRef.current,
      {
        scale: 0.5,
        ease: 'power3.inOut',
      },
      {
        scale: 1,
        duration: 2,
        ease: 'power3.inOut',
      }
    );
  });

  return (
    <HomeContentWrapper ref={homeContentRef}>
      <GridLayout columnCount={12} rows='repeat(5, auto)'>
        {/* INTRO */}
        <GridItem
          $gridColumn='1/13'
          $gridRow='1'
          style={{ marginBottom: '2rem' }}
        >
          <SectionHeading
            justifyContent='flex-start'
            text='Developing frontends for the web'
          />
        </GridItem>

        <GridItem $gridColumn='6/13' $gridRow='2'>
          <IntroSectionWrapper>
            <IntroText>
              Hi 👋 I build clean, thoughtful frontends and love turning ideas
              into interfaces people actually enjoy using. I care about good
              design, good code, and making the web a bit more fun.
            </IntroText>
            <Button
              text='Get in touch'
              style={{ marginTop: '4rem' }}
              variant='outline'
              hasDropShadow
            />
          </IntroSectionWrapper>
        </GridItem>

        <GridItem $gridColumn='1/6' $gridRow='3'>
          <img
            ref={imgRef}
            src='https://images.unsplash.com/photo-1762417108285-3dcef5ae3dc7?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
            alt='Frontend Developer placeholder'
            style={{
              display: 'block',
              height: 'auto',
              maxWidth: '90%',
              marginTop: '-7rem',
              borderRadius: '2rem',
            }}
          />
        </GridItem>

        {/* PROJECTS */}
        <GridItem $gridColumn='1/13' $gridRow='4' style={{ margin: '8rem 0' }}>
          <SectionHeading justifyContent='flex-start' text='Projects' />
        </GridItem>

        <GridItem $gridColumn='1/13' $gridRow='5'>
          <div
            style={{
              alignItems: 'flex-start',
              display: 'flex',
              gap: '4rem',
              minHeight: '200vh',
              width: '100%',
            }}
          >
            <div
              style={{
                alignSelf: 'flex-start',
                flex: '0 0 auto',
                fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                height: 'fit-content',
                lineHeight: '1.6',
                maxWidth: '300px',
                position: 'sticky',
                top: 0,
                width: '100%',
              }}
            >
              Check out my projects. Let me know what you think, or if you have
              any questions!
            </div>
            <ProjectsSectionWrapper>
              <ProjectsGrid projects={projects} />
            </ProjectsSectionWrapper>
          </div>
        </GridItem>
      </GridLayout>
    </HomeContentWrapper>
  );
};
