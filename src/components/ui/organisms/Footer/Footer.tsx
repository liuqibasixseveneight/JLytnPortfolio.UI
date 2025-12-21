import { useMemo, useRef, type RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { RollContent, Tooltip } from '../../atoms';
import { footerLinks } from './footerLinks';
import type { FooterProps } from './types';
import {
  FooterBrand,
  FooterContainer,
  FooterCopyright,
  FooterCopyrightLine,
  FooterLink,
  FooterLinksWrapper,
  FooterWrapper,
} from './Footer.styles';

gsap.registerPlugin(ScrollTrigger);

export const Footer = ({}: FooterProps) => {
  const date = new Date().getFullYear();
  const currentYear = date.toString();
  const footerCopyrightRef = useRef<HTMLParagraphElement>(null);
  const footerLinksRef = useRef<HTMLDivElement>(null);
  const linkRefs = useMemo(
    () =>
      footerLinks.reduce<Record<number, RefObject<HTMLElement | null>>>(
        (acc, _, index) => {
          acc[index] = { current: null };
          return acc;
        },
        {}
      ),
    []
  );

  useGSAP(() => {
    if (!footerCopyrightRef.current) return;

    gsap.fromTo(
      footerCopyrightRef.current,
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
          trigger: footerCopyrightRef.current,
          start: 'top bottom',
          end: 'top 60%',
          toggleActions: 'play none none none',
        },
      }
    );

    if (!footerLinksRef.current) return;

    const linkElements = Object.values(linkRefs)
      .map((ref) => ref.current)
      .filter((el): el is HTMLElement => el !== null) as HTMLAnchorElement[];

    if (linkElements.length === 0) return;

    gsap.fromTo(
      linkElements,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: footerLinksRef.current,
          start: 'top bottom',
          end: 'top 60%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <FooterWrapper>
      <FooterContainer>
        <FooterCopyright ref={footerCopyrightRef}>
          <FooterCopyrightLine>
            Copyright &copy; {currentYear} <FooterBrand>J-LYTN</FooterBrand>.
          </FooterCopyrightLine>
          <FooterCopyrightLine>All rights reserved.</FooterCopyrightLine>
        </FooterCopyright>

        <FooterLinksWrapper ref={footerLinksRef}>
          {footerLinks?.map((link, index) => (
            <Tooltip
              key={`${link?.id}-${link?.name}-${index}`}
              text={link?.name}
            >
              <FooterLink
                ref={(el) => {
                  if (linkRefs[index]) {
                    linkRefs[index].current = el as HTMLElement;
                  }
                }}
                href={link?.href}
                target='_blank'
                rel='noopener noreferrer'
                download={link?.isFileToDownload ? link?.href : undefined}
                aria-label={link?.name}
              >
                <RollContent
                  triggerRef={linkRefs[index] as RefObject<HTMLElement>}
                >
                  {link?.icon}
                </RollContent>
              </FooterLink>
            </Tooltip>
          ))}
        </FooterLinksWrapper>
      </FooterContainer>
    </FooterWrapper>
  );
};
