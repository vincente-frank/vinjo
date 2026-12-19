import type Lenis from 'lenis';

export {};

declare global {
  interface Window {
    pageLenis?: Lenis;
  }
}
