import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SkillBar({ name, percentage, color = '#8B5CF6' }) {
  const fillRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const fill = fillRef.current;
    const container = containerRef.current;
    if (!fill || !container) return;

    gsap.fromTo(
      fill,
      { width: '0%' },
      {
        width: `${percentage}%`,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 90%',
          once: true,
        },
      }
    );
  }, [percentage]);

  return (
    <div ref={containerRef} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white/80">{name}</span>
        <span className="text-sm font-mono text-white/50">{percentage}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          ref={fillRef}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            width: '0%',
          }}
        />
      </div>
    </div>
  );
}
