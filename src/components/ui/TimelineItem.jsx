import RevealOnScroll from './RevealOnScroll';
import GlassCard from './GlassCard';

export default function TimelineItem({ experience, index = 0 }) {
  const isEven = index % 2 === 0;
  const direction = isEven ? 'left' : 'right';

  return (
    <div
      className={`relative flex items-start gap-6 md:gap-10 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Connector dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
        <div className="w-4 h-4 rounded-full bg-accent border-4 border-dark ring-2 ring-accent/30" />
      </div>

      {/* Mobile dot */}
      <div className="md:hidden absolute left-0 top-0">
        <div className="w-3 h-3 rounded-full bg-accent border-2 border-dark ring-2 ring-accent/30" />
      </div>

      {/* Content */}
      <div
        className={`w-full md:w-[calc(50%-2rem)] pl-8 md:pl-0 ${
          isEven ? 'md:pr-16' : 'md:pl-16'
        }`}
      >
        <RevealOnScroll direction={direction}>
          <GlassCard className="hover:border-accent/20">
            <span className="text-xs font-mono text-accent">{experience.period}</span>
            <h3 className="text-lg font-heading font-bold text-white mt-2">
              {experience.title}
            </h3>
            <p className="text-sm text-white/40 mt-1">{experience.org}</p>
            <p className="text-sm text-white/60 mt-3 leading-relaxed">
              {experience.description}
            </p>
          </GlassCard>
        </RevealOnScroll>
      </div>
    </div>
  );
}
