import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import AnimatedText from '@/components/ui/AnimatedText';
import MagneticButton from '@/components/ui/MagneticButton';
import { useMousePosition } from '@/hooks/useMousePosition';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const Scene = lazy(() => import('@/components/three/Scene'));

function HeroFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-64 h-64 rounded-full bg-gradient-to-br from-accent/30 via-purple-500/20 to-indigo-500/30 blur-3xl animate-float" />
    </div>
  );
}

export default function Hero() {
  const { normalized } = useMousePosition();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0A0A0F_70%)]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding pt-32 md:pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="order-2 md:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-white/60">Available for opportunities</span>
            </motion.div>

            <AnimatedText
              text="Hi, I'm Sarahwati"
              as="h1"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-2"
              delay={0.2}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-xl md:text-2xl lg:text-3xl font-heading gradient-text-wide mb-6"
            >
              Software Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-base md:text-lg text-white/50 max-w-lg leading-relaxed mb-10"
            >
              Informatics student at President University crafting digital experiences
              with code, creativity, and a passion for building impactful software.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                {({ hovering }) => (
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-300 shadow-lg shadow-accent/25 hover:shadow-accent/40"
                  >
                    View My Work
                  </a>
                )}
              </MagneticButton>

              <MagneticButton>
                {({ hovering }) => (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-7 py-3.5 glass hover:bg-white/10 text-white font-medium rounded-xl transition-all duration-300"
                  >
                    Get in Touch
                  </a>
                )}
              </MagneticButton>

              <div className="flex items-center gap-3 ml-2">
                <a
                  href="https://github.com/sarahwati"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 glass rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/sarahwati"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 glass rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
                >
                  <FaLinkedinIn size={20} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* 3D Canvas / Fallback */}
          <div className="order-1 md:order-2 relative h-[400px] md:h-[500px] lg:h-[600px]">
            {isDesktop ? (
              <Suspense fallback={<HeroFallback />}>
                <Scene mouse={normalized} />
              </Suspense>
            ) : (
              <HeroFallback />
            )}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <HiArrowDown className="text-white/30" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
