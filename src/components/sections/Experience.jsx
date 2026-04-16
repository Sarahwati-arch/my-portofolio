import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import TimelineItem from '@/components/ui/TimelineItem';
import { experiences } from '@/data/experiences';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (!lineRef.current) return;

    const line = lineRef.current;
    const totalLength = line.getTotalLength ? line.getTotalLength() : 0;

    if (totalLength === 0) return;

    gsap.set(line, { strokeDasharray: totalLength, strokeDashoffset: totalLength });

    gsap.to(line, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionHeading label="Experience" title="My Journey" />

        <div className="relative">
          {/* SVG Timeline line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px">
            <svg
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              <line
                ref={lineRef}
                x1="50%"
                y1="0%"
                x2="50%"
                y2="100%"
                stroke="url(#timelineGradient)"
                strokeWidth="2"
              />
              <defs>
                <linearGradient id="timelineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                  <stop offset="20%" stopColor="#8B5CF6" stopOpacity="1" />
                  <stop offset="80%" stopColor="#6366f1" stopOpacity="1" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Mobile vertical line */}
          <div className="md:hidden absolute left-[5px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent" />

          {/* Timeline items */}
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <TimelineItem key={exp.id} experience={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
