import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  Button,
  GridItem,
  GridLayout,
  IntroText,
  SectionHeading,
} from '../../../../ui';
import { ProjectsGrid } from '../ProjectsGrid';
import {
  HomeContentWrapper,
  IntroSectionWrapper,
  ProjectsSectionWrapper,
} from './HomeContent.styles';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    alt: 'CluedIn',
    imageSrc: '/assets/images/cluedin.webp',
    tags: ['WEB', 'DEVELOPMENT', 'DATA', 'PLATFORM'],
    title: 'CluedIn',
  },
  {
    alt: 'OneResponse',
    imageSrc:
      'https://images.unsplash.com/photo-1612574935301-af13ccce9258?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['WEB', 'MOBILE', 'DEVELOPMENT', 'HEALTHCARE'],
    title: 'OneResponse',
  },
  {
    alt: 'OneED',
    imageSrc:
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1612&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['WEB', 'MOBILE', 'DEVELOPMENT', 'HEALTHCARE'],
    title: 'OneED',
  },
  {
    alt: 'CV Host',
    imageSrc:
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['WEB', 'DEVELOPMENT', 'PLATFORM'],
    title: 'CV Host',
  },
  {
    alt: 'Codesplanation',
    imageSrc:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['WEB', 'DEVELOPMENT', 'PLATFORM', 'TOOL'],
    title: 'Codesplanation',
  },
  {
    alt: 'Portfolio',
    imageSrc:
      'https://images.unsplash.com/photo-1669295384050-a1d4357bd1d7?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tags: ['WEB', 'DEVELOPMENT', 'SHOWCASE'],
    title: 'Portfolio',
  },
];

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
            src='https://images4.alphacoders.com/136/thumb-1920-1369877.jpeg'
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
          <ProjectsSectionWrapper>
            <ProjectsGrid projects={projects} />
          </ProjectsSectionWrapper>
        </GridItem>
      </GridLayout>
    </HomeContentWrapper>
  );
};
