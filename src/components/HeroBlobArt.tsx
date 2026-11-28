import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

interface HeroBlobArtProps {
  onStartLearning: () => void;
  onOpenPlayground: () => void;
}

// Smooth cubic-bezier closed loops with matching command structure for silky 60fps SVG path morphing
const TOP_RIGHT_PATHS = [
  'M 920,-80 C 1100,-100 1320,-40 1340,160 C 1360,360 1200,450 1050,390 C 900,330 850,210 820,100 C 790,-10 780,-60 920,-80 Z',
  'M 940,-90 C 1140,-80 1340,-10 1330,190 C 1320,390 1160,440 1020,375 C 880,310 870,190 835,85 C 800,-20 790,-100 940,-90 Z',
  'M 905,-75 C 1080,-110 1310,-30 1350,150 C 1390,330 1230,470 1070,400 C 910,330 835,230 810,110 C 785,-10 770,-50 905,-75 Z',
  'M 920,-80 C 1100,-100 1320,-40 1340,160 C 1360,360 1200,450 1050,390 C 900,330 850,210 820,100 C 790,-10 780,-60 920,-80 Z',
];

const BOTTOM_LEFT_PATHS = [
  'M -60,440 C 80,410 250,435 320,545 C 390,655 310,810 160,835 C 10,860 -110,790 -130,650 C -150,510 -140,460 -60,440 Z',
  'M -50,455 C 100,405 275,455 335,565 C 395,675 290,825 145,840 C 0,855 -105,775 -125,635 C -145,495 -135,480 -50,455 Z',
  'M -75,430 C 70,425 235,420 305,530 C 375,640 325,800 175,830 C 25,860 -120,795 -135,660 C -150,525 -150,435 -75,430 Z',
  'M -60,440 C 80,410 250,435 320,545 C 390,655 310,810 160,835 C 10,860 -110,790 -130,650 C -150,510 -140,460 -60,440 Z',
];

const PEBBLE_PATHS = [
  'M 540,615 C 610,605 685,622 695,672 C 705,722 650,762 565,758 C 480,754 445,718 450,670 C 455,622 485,623 540,615 Z',
  'M 548,612 C 622,608 692,630 692,676 C 692,722 638,765 555,756 C 472,747 442,710 454,664 C 466,618 485,615 548,612 Z',
  'M 532,620 C 602,602 680,618 698,668 C 716,718 658,760 572,760 C 486,760 446,722 448,674 C 450,626 475,635 532,620 Z',
  'M 540,615 C 610,605 685,622 695,672 C 705,722 650,762 565,758 C 480,754 445,718 450,670 C 455,622 485,623 540,615 Z',
];

export const HeroBlobArt: React.FC<HeroBlobArtProps> = ({
  onStartLearning,
  onOpenPlayground,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [pointerEnabled, setPointerEnabled] = useState(true);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 18 });

  const blob1X = useTransform(smoothX, [-1, 1], [-18, 18]);
  const blob1Y = useTransform(smoothY, [-1, 1], [-14, 14]);
  const blob2X = useTransform(smoothX, [-1, 1], [16, -16]);
  const blob2Y = useTransform(smoothY, [-1, 1], [14, -14]);
  const pebbleX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const pebbleY = useTransform(smoothY, [-1, 1], [10, -10]);
  const circleX = useTransform(smoothX, [-1, 1], [22, -22]);
  const circleY = useTransform(smoothY, [-1, 1], [-20, 20]);

  useEffect(() => {
    setPointerEnabled(!prefersReducedMotion);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!pointerEnabled) return;
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
        mouseX.set(Math.max(-1, Math.min(1, e.gamma / 30)));
        mouseY.set(Math.max(-1, Math.min(1, (e.beta - 35) / 30)));
      }
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [pointerEnabled, mouseX, mouseY]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!pointerEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className="mx-auto max-w-[1360px] px-4 sm:px-6 pt-5 pb-10"
      aria-label="Hero"
    >
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden rounded-[24px] border-[1.5px] border-black bg-white min-h-[560px] md:min-h-[650px] flex flex-col items-center justify-center px-6 py-20"
      >
        {/* Organic Monochrome Blob Art SVG Layer */}
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            {/* Halftone dot pattern for bottom-left blob */}
            <pattern
              id="hero-halftone"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <rect width="12" height="12" fill="#000000" />
              <circle cx="6" cy="6" r="2.2" fill="#FFFFFF" />
            </pattern>
          </defs>

          {/* Top-right large solid black blob bleeding off edge */}
          <motion.g
            style={
              prefersReducedMotion
                ? undefined
                : { x: blob1X, y: blob1Y }
            }
          >
            <motion.path
              d={TOP_RIGHT_PATHS[0]}
              fill="#000000"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { d: TOP_RIGHT_PATHS }
              }
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.g>

          {/* Bottom-left large halftone textured blob */}
          <motion.g
            style={
              prefersReducedMotion
                ? undefined
                : { x: blob2X, y: blob2Y }
            }
          >
            <motion.path
              d={BOTTOM_LEFT_PATHS[0]}
              fill="url(#hero-halftone)"
              stroke="#000000"
              strokeWidth="2"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { d: BOTTOM_LEFT_PATHS }
              }
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.g>

          {/* Bottom-center medium white pebble blob with thick black outline */}
          <motion.g
            style={
              prefersReducedMotion
                ? undefined
                : { x: pebbleX, y: pebbleY }
            }
          >
            <motion.path
              d={PEBBLE_PATHS[0]}
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth="3"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { d: PEBBLE_PATHS }
              }
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.g>

          {/* Upper-left floating solid black circle */}
          <motion.g
            style={
              prefersReducedMotion
                ? undefined
                : { x: circleX, y: circleY }
            }
          >
            <motion.circle
              cx="155"
              cy="145"
              r="34"
              fill="#000000"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      cy: [145, 162, 138, 145],
                      cx: [155, 168, 148, 155],
                    }
              }
              transition={{
                duration: 11,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.g>
        </svg>

        {/* Center Crisp White Space with Poster Typography */}
        <div className="relative z-10 max-w-2xl mx-auto text-center rounded-[24px] bg-white/95 px-6 py-8 sm:px-10 sm:py-10">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="text-[13px] font-semibold tracking-[0.22em] uppercase text-black mb-4"
          >
            SYSTEM MODELING
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="text-4xl sm:text-5xl md:text-[64px] font-bold tracking-[-0.035em] leading-[1.04] text-black text-balance"
          >
            Software Engineering
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-5 text-[17px] sm:text-[19px] text-black leading-relaxed max-w-xl mx-auto"
          >
            Learn 5 diagrams the easy way. Visual, simple, interactive.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Button size="lg" onClick={onStartLearning}>
              Start Learning
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={onOpenPlayground}>
              Open Playground
            </Button>
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.a
          href="#five-diagrams"
          aria-label="Scroll to the 5 diagrams"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: [0, 6, 0] }
          }
          transition={{
            opacity: { delay: 0.5, duration: 0.4 },
            y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-[14px] border-[1.5px] border-black bg-white px-3.5 py-1.5 text-[13px] font-medium text-black hover:bg-black hover:text-white transition-colors"
        >
          <span>Explore 5 diagrams</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.a>
      </div>
    </section>
  );
};
