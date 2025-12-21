import { type ReactElement } from 'react';

export type FooterProps = {};

export type FooterLinkItem = {
  id: number | string;
  name: string;
  href: string;
  icon: ReactElement;
  isFileToDownload?: boolean;
};
