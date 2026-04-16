import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function SectionHeading({ label, title, align = 'center' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el.querySelectorAll('.heading-line'),
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, []);

  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div ref={ref} className={`mb-16 max-w-2xl ${alignment}`}>
      {label && (
        <span className="heading-line inline-block text-sm font-mono font-medium text-accent tracking-wider uppercase mb-4">
          {label}
        </span>
      )}
      <h2 className="heading-line text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
        {title}
      </h2>
    </div>
  );
}
