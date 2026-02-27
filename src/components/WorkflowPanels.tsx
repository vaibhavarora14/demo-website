import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useCallback, useRef, useState } from 'react';

const ASSET_BASE = 'https://pub-eed10ae7764348e2b0775fb6de2f56de.r2.dev';

interface WorkflowStep {
  videoUrl: string;
  title: string;
  description: string;
  textPosition: 'left' | 'right';
  backgroundColor: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    videoUrl: `${ASSET_BASE}/media/select_sq.mp4`,
    title: 'Select',
    description:
      'Click any element in your app to select it and start editing.',
    textPosition: 'right',
    backgroundColor: 'transparent',
  },
  {
    videoUrl: `${ASSET_BASE}/media/polish_sq.mp4`,
    title: 'Polish',
    description:
      'Change styles to the exact values you’d like, or prompt to iterate. ',
    textPosition: 'left',
    backgroundColor: 'transparent',
  },
  {
    videoUrl: `${ASSET_BASE}/media/publish_sq.mp4`,
    title: 'Publish',
    description:
      'Rivet pushes clean, reviewable code to your repo just like a frontend engineer would.',
    textPosition: 'right',
    backgroundColor: 'transparent',
  },
];

interface WorkflowPanelProps {
  step: WorkflowStep;
  index: number;
}

const WorkflowPanel = ({ step, index }: WorkflowPanelProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ['start end', 'end start'],
  });

  // First panel should be fully visible on load (no scroll-triggered fade-in)
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 1],
    index === 0 ? [1, 1, 1] : [0, 1, 1],
  );

  const isVideoLeft = step.textPosition === 'right';

  // 3D Tilt Effect State
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { damping: 30, stiffness: 200 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { damping: 30, stiffness: 200 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!panelRef.current) return;
      const rect = panelRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = x / rect.width - 0.5;
      const yPct = y / rect.height - 0.5;
      mouseX.set(xPct);
      mouseY.set(yPct);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  // Dynamic Glare Effect
  const glareX = useTransform(mouseX, [-0.5, 0.5], [100, 0]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], [100, 0]);
  const backgroundTransform = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.4) 0%, transparent 60%)`;

  return (
    <motion.div
      className="perspective-1000 w-full"
      style={{ opacity }}
    >
      <motion.div
        ref={panelRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="glass-panel relative flex w-full items-center justify-center p-6 md:p-8 overflow-hidden transition-shadow transition-transform duration-300 hover:shadow-2xl"
      >
        {/* Dynamic Glare Overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay"
          style={{ background: backgroundTransform }}
        />

        <div
          className={`relative z-20 flex w-full max-w-7xl flex-col gap-4 sm:gap-6 md:gap-8 ${isVideoLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
          style={{ transform: 'translateZ(50px)' }}
        >
        {/* Video */}
        <div className="flex flex-[2] items-center justify-center">
          <div className="relative w-full max-w-2xl">
            <div className="aspect-square w-full">
              {!isVideoLoaded && (
                <div className="absolute inset-0 animate-pulse rounded-lg bg-gray-700/50" />
              )}
              <video
                key={step.videoUrl}
                className="h-full w-full rounded-lg object-cover"
                src={step.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onLoadedData={() => setIsVideoLoaded(true)}
              />
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="flex flex-1 flex-col justify-center gap-4 text-foreground sm:gap-6">
          <h2 className="type-heading-2 font-bold sm:text-3xl md:text-4xl">
            {step.title}
          </h2>
          <p className="type-body sm:text-lg md:text-xl">{step.description}</p>
        </div>
      </div>
      </motion.div>
    </motion.div>
  );
};

const WorkflowPanels = () => {
  return (
    <div className="flex w-full flex-col">
      {WORKFLOW_STEPS.map((step, index) => (
        <div
          key={index}
          style={{ zIndex: index + 10 }}
          className={`relative ${index > 0 ? '-mt-16 sm:-mt-24 md:-mt-32' : ''}`}
        >
          <WorkflowPanel step={step} index={index} />
        </div>
      ))}
    </div>
  );
};

export default WorkflowPanels;
