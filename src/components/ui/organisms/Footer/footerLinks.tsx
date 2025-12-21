import { FaEnvelope, FaFilePdf, FaGithub, FaLinkedin } from 'react-icons/fa';

import { type FooterLinkItem } from './types';

export const footerLinks: FooterLinkItem[] = [
  {
    id: 0,
    name: 'github',
    href: 'https://github.com/liuqibasixseveneight',
    icon: <FaGithub />,
  },
  {
    id: 1,
    name: 'linkedin',
    href: 'https://www.linkedin.com/in/developer-joshua-layton/',
    icon: <FaLinkedin />,
  },
  {
    id: 2,
    name: 'email',
    href: 'mailto:joshua.riz.layton@gmail.com?subject=Getting%20in%20touch',
    icon: <FaEnvelope />,
  },
  {
    id: 3,
    name: 'resume',
    href: '/jLytn-resume.pdf',
    icon: <FaFilePdf />,
    isFileToDownload: true,
  },
];
