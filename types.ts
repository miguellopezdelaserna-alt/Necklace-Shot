import type { ReactNode } from 'react';

export interface SlideData {
  id: number;
  layout: 'title' | 'split-left' | 'split-right' | 'full-bg' | 'four-quadrant';
  title?: string | ReactNode;
  subtitle?: string;
  content?: ReactNode;
  image?: {
    src: string;
    alt: string;
  };
  bgColor?: string;
}
