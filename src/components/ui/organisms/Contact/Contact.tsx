import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Button } from '../../atoms';
import type { ContactProps } from './types';
import {
  ContactButtonWrapper,
  ContactContent,
  ContactSubtitle,
  ContactTitle,
  ContactWrapper,
} from './Contact.styles';

gsap.registerPlugin(ScrollTrigger);

export const Contact = ({}: ContactProps) => {
  const contactContentRef = useRef<HTMLDivElement>(null);
  const contactCtaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!contactContentRef.current) return;

    gsap.fromTo(
      contactContentRef.current,
      {
        opacity: 0,
        x: -400,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contactContentRef.current,
          start: 'top bottom',
          end: 'top 60%',
          toggleActions: 'play none none none',
        },
      }
    );

    if (!contactCtaRef.current) return;
    gsap.fromTo(
      contactCtaRef.current,
      {
        opacity: 0,
        y: -40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contactCtaRef.current,
          start: 'top bottom',
          end: 'top 60%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const handleContactClick = () => {
    window.location.href =
      'mailto:joshua.riz.layton@gmail.com?subject=Getting%20in%20touch';
  };

  return (
    <ContactWrapper>
      <ContactContent ref={contactContentRef}>
        <ContactSubtitle>Get in touch</ContactSubtitle>

        <ContactTitle>
          Let's build <br /> something together
        </ContactTitle>

        <ContactButtonWrapper ref={contactCtaRef}>
          <Button
            id='contact-me-button'
            className='contact-button'
            onClick={handleContactClick}
            text='Contact Me'
            variant='secondary'
          />
        </ContactButtonWrapper>
      </ContactContent>
    </ContactWrapper>
  );
};
