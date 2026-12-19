import { useEffect } from 'react';
import { startGsapMotion } from '@/lib/motion/gsap';

export default function Motion() {
  useEffect(() => {
    return startGsapMotion();
  }, []);
  return null;
}
