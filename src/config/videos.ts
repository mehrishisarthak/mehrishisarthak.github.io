/**
 * Centralized media asset configuration.
 *
 * To swap in a new clip later, drop the file into `/public/videos/`
 * (e.g. `/public/videos/hero-assembly.mp4`) and update its `src` below.
 * Current paths point directly to the attached studio assets.
 */

export interface VideoAssetConfig {
  id: string;
  src: string;
  poster?: string;
  fallbackEndPoster?: string;
  aspectRatio: '16/9' | '9/16';
  width: number;
  height: number;
  durationSec: number;
  label: string;
}

export const VIDEO_ASSETS: Record<'heroSequence' | 'manifestoPortrait', VideoAssetConfig> = {
  heroSequence: {
    id: 'hero-hardware-assembly',
    src: '/assets/aistudio/hf_20260405_113854_b02730e8-4285-4ab4-be89-1b1413d4aba8_8d502208.mp4',
    poster: '/assets/posters/hero-start.jpg',
    fallbackEndPoster: '/assets/posters/hero-end.jpg',
    aspectRatio: '16/9',
    width: 1928,
    height: 1076,
    durationSec: 3.04,
    label: 'Exploded programmable calculator hardware assembly converging into final enclosure',
  },
  manifestoPortrait: {
    id: 'manifesto-studio-portrait',
    src: '/assets/aistudio/hf_20260415_102813_ea206eee-9b67-46af-99d9-f34b0f4e6000_40add580.mp4',
    poster: '/assets/posters/manifesto.jpg',
    aspectRatio: '9/16',
    width: 1080,
    height: 1920,
    durationSec: 5.04,
    label: 'Sarthak Mehrishi working at a dark studio desk with warm tungsten rim lighting',
  },
};

export interface ResumeDocument {
  id: string;
  title: string;
  focus: string;
  pages: string;
  href: string;
  filename: string;
}

export const PAPER_TRAIL_DOCS: ResumeDocument[] = [
  {
    id: 'hardware-cv',
    title: 'Hardware, Embedded & Research CV',
    focus: 'nRF54L15 · ESP32 · Digital 8085 · KiCad · Firmware',
    pages: '2 pages',
    href: '/assets/aistudio/SarthakMehrishi_CV_a49834fe.pdf',
    filename: 'SarthakMehrishi_CV.pdf',
  },
  {
    id: 'product-cv',
    title: 'Product, Growth & Operations CV',
    focus: 'GTM · Hostel Governance · CalSci · Tuneix · Film',
    pages: '1 page',
    href: '/assets/aistudio/sarthak_mehrishi_a56b5c7d.pdf',
    filename: 'Sarthak_Mehrishi_Product_Growth_CV.pdf',
  },
];
