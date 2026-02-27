import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import DownloadButton from './components/DownloadButton';
import FadeInText from './components/FadeInText';
import Footer from './components/Footer';
import NavBar from './components/NavBar';
import WorkflowPanels from './components/WorkflowPanels';

const WAVE_FRAMES = [
  [
    '~~~~~|   |    |   |    |   |    |   |~~~~',
    '~~~~~ ~~~ ~~~~ ~~~ ~~~~ ~~~ ~~~~ ~~~ ~~~',
    '~~~~~   ~~~  ~~~  ~~~  ~~~  ~~~  ~~~  ~~',
  ],
  [
    '~~~~^|   |    |   |    |   |    |   |v~~~',
    '~~~~  ~~~  ~~~  ~~~  ~~~  ~~~  ~~~  ~~~~',
    '~~~~   ~~   ~~   ~~   ~~   ~~   ~~   ~~~',
  ],
  [
    '~~~~v|   |    |   |    |   |    |   |^~~~',
    '~~~   ~~   ~~   ~~   ~~   ~~   ~~   ~~~~',
    '~~~    ~    ~    ~    ~    ~    ~    ~~~~',
  ],
  [
    '~~~~~|   |    |   |    |   |    |   |~~~~',
    '~~~~  ~~~  ~~~  ~~~  ~~~  ~~~  ~~~  ~~~~',
    '~~~~   ~~   ~~   ~~   ~~   ~~   ~~   ~~~',
  ],
];

const sparkles = [
  { x: '10%', y: '20%', delay: 0 },
  { x: '80%', y: '15%', delay: 0.1 },
  { x: '30%', y: '70%', delay: 0.2 },
  { x: '60%', y: '80%', delay: 0.15 },
  { x: '90%', y: '50%', delay: 0.25 },
  { x: '20%', y: '40%', delay: 0.05 },
  { x: '70%', y: '30%', delay: 0.3 },
  { x: '45%', y: '60%', delay: 0.12 },
];

const CodePanel = () => {
  const [waveFrame, setWaveFrame] = useState(0);

  /**
   * @effect - Rotate through wave frames every 400ms
   */
  useEffect(() => {
    const interval = setInterval(() => {
      setWaveFrame((prev) => (prev + 1) % 4);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel mx-auto flex w-full max-w-7xl flex-col items-start justify-center gap-6 overflow-hidden py-12 text-left sm:h-[28rem] sm:flex-row sm:items-center sm:gap-0 sm:py-24">
      <div className="flex flex-col justify-center gap-4 px-8 text-foreground sm:w-1/2 sm:gap-6">
        <span className="type-heading-3 md:text-2xl lg:text-3xl">
          Rivet is a bridge to your codebase.
        </span>
        <span className="type-subtitle md:text-xl lg:text-2xl">
          It tracks your changes and publishes your work to GitHub when
          you&apos;re done.
        </span>
      </div>
      <div className="flex flex-col justify-center overflow-x-auto px-8 sm:w-1/2 sm:overflow-x-visible">
        <pre className="font-mono text-[0.6rem] leading-tight text-foreground sm:text-xs text-center">
          {`        |\\      /|      |\\      /|
        | \\    / |      | \\    / |
        |  \\  /  |      |  \\  /  |
        |   \\/   |      |   \\/   |
        |        |      |        |
     ___|________|______|________|__
    |_____________________________|
     |   |    |   |    |   |    |   |
     |   |    |   |    |   |    |   |
${WAVE_FRAMES[waveFrame][0]}
${WAVE_FRAMES[waveFrame][1]}
${WAVE_FRAMES[waveFrame][2]}`}
        </pre>
      </div>
    </div>
  );
};

const App = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const renderDownloadPanel = () => {
    return (
      <div className="hidden flex-col items-center gap-4 pb-24 sm:flex sm:pb-0">
        <h2 className="type-heading-2 text-center font-medium">
          Download Rivet for Mac
        </h2>
        <div className="w-full max-w-md">
          <DownloadButton className="type-label-lg w-full rounded-lg bg-primary px-3 py-3 text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50">
            Download
          </DownloadButton>
        </div>
      </div>
    );
  };

  const renderHeroText = () => {
    return (
      <div className="type-heading-3 flex w-full flex-col gap-4 text-left sm:gap-6 sm:text-2xl md:text-2xl">
        <FadeInText>
          <div className="flex items-center gap-2">
            <span className="type-overline relative rounded-full bg-green px-2 py-0.5 text-white">
              <span className="absolute inset-0 rounded-full bg-green opacity-20" />
              New
            </span>
            <span className="text-base text-black">
              Rivet is now in public beta
            </span>
          </div>
        </FadeInText>
        <FadeInText className="type-display text-black md:text-5xl md:leading-tight lg:text-5xl lg:leading-tight xl:text-6xl xl:leading-tight">
          Rivet is the visual editor{' '}
          <br className="hidden min-[800px]:inline" />
          built for design.
        </FadeInText>
        <FadeInText className="w-full" delay={0.3}>
          <span className="type-subtitle sm:text-xl md:text-xl lg:text-2xl xl:text-2xl">
            The missing visual layer for Claude Code. Built to help you craft
            a{' '}
          </span>
          <span
            className="type-subtitle relative inline-block whitespace-nowrap sm:text-xl md:text-xl lg:text-2xl xl:text-2xl"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <span className="whitespace-nowrap font-pixel font-bold">
              <span className="font-pixelTools">U</span>
              <span className="font-pixel"> pixel perfect UI </span>
              <span className="font-pixelTools">X</span>
            </span>
            {isHovering &&
              sparkles.map((sparkle, i) => (
                <motion.div
                  key={i}
                  className="absolute h-2 w-2 bg-primary"
                  style={{
                    left: sparkle.x,
                    top: sparkle.y,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1.5, 1, 0],
                  }}
                  transition={{
                    duration: 1,
                    delay: sparkle.delay,
                    times: [0, 0.2, 0.5, 1],
                  }}
                />
              ))}
          </span>
        </FadeInText>
        <FadeInText className="hidden sm:block" delay={0.5}>
          <div className="flex items-center gap-4">
            <a
              href="https://discord.gg/Eqn9Fcpuh4"
              target="_blank"
              rel="noopener noreferrer"
              className="type-label-lg rounded-lg bg-primary px-6 py-3 text-white transition-colors hover:bg-primary-hover sm:order-2 sm:bg-[#FFF0E6] sm:text-primary sm:hover:bg-[#FFE4D4]"
            >
              Join the community
            </a>
            <DownloadButton className="type-label-lg hidden rounded-lg bg-primary px-6 py-3 text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:inline-block">
              Download for Mac
            </DownloadButton>
          </div>
        </FadeInText>
      </div>
    );
  };
  return (
    <div 
      className="relative min-h-screen overflow-hidden bg-[#FEFFF3]"
      onMouseMove={handleMouseMove}
    >
      {/* Global Cursor Spotlight */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-50 mix-blend-overlay transition-opacity duration-300"
        animate={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.7), transparent 40%)`
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />

      {/* Fluid animated backgrounds */}
      <div className="glass-orb orb-1" />
      <div className="glass-orb orb-2" />
      <div className="glass-orb orb-3" />

      {/* Main Content Container with floating panels */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-4 py-8 sm:px-8 lg:px-12">
        <NavBar />
        
        <div className="glass-panel relative z-10 mt-8 flex w-full flex-col px-6 pt-12 pb-28 sm:px-12 sm:pt-24 sm:pb-48">
          {renderHeroText()}
        </div>

        <div className="relative z-20 -mt-16 flex flex-col sm:-mt-24 xl:-mt-32">
          <WorkflowPanels />
        </div>
        
        <div className="relative z-30 -mt-16 sm:-mt-24 xl:-mt-32">
          <CodePanel />
        </div>
        
        <div className="relative z-40 mt-12 sm:mt-16 xl:mt-24">
          {renderDownloadPanel()}
        </div>
        
        <div className="relative z-50 pb-24 sm:pb-0 pt-12">
          <Footer />
        </div>
      </div>

      {/* Mobile sticky button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-content-muted/20 bg-[#FEFFF3]/80 px-4 py-4 backdrop-blur-md sm:hidden">
        <a
          href="https://discord.gg/qccDTZDBgX"
          target="_blank"
          rel="noopener noreferrer"
          className="type-label-lg block w-full rounded-lg bg-primary px-3 py-3 text-center text-white transition-colors hover:bg-primary-hover"
        >
          Join the community
        </a>
      </div>
    </div>
  );
};

export default App;
