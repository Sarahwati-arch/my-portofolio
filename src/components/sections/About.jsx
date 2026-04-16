import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillBar from '@/components/ui/SkillBar';
import GlassCard from '@/components/ui/GlassCard';
import { skillCategories } from '@/data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const handleMouseMove = (e) => {
      const rect = imageRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      gsap.to(imageRef.current, {
        rotateY: x,
        rotateX: -y,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(imageRef.current, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    const img = imageRef.current;
    img.addEventListener('mousemove', handleMouseMove);
    img.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      img.removeEventListener('mousemove', handleMouseMove);
      img.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading label="About Me" title="Get to Know Me" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Photo with 3D tilt */}
          <div className="relative flex justify-center lg:justify-start">
            <div
              ref={imageRef}
              className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden"
              style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
            >
              {/* Gradient placeholder for profile image */}
              <div className="w-full h-full bg-gradient-to-br from-accent/40 via-purple-500/30 to-indigo-500/40 flex items-center justify-center">
                <span className="text-6xl font-heading font-bold text-white/80">S</span>
              </div>
              {/* Border glow */}
              <div className="absolute inset-0 rounded-2xl border border-accent/20" />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 glass-strong rounded-xl px-4 py-2">
                <span className="text-sm font-mono text-accent">GPA 3.80</span>
              </div>
            </div>
          </div>

          {/* Bio + Skills */}
          <div className="space-y-8">
            {/* Bio */}
            <div className="space-y-4">
              <p className="text-white/70 leading-relaxed">
                I'm an <span className="text-white font-medium">Informatics student</span> at{' '}
                <span className="text-white font-medium">President University</span> with a deep
                passion for software development. I thrive on turning complex problems into
                elegant, user-friendly solutions.
              </p>
              <p className="text-white/70 leading-relaxed">
                With experience spanning <span className="gradient-text font-medium">25+ projects</span>{' '}
                across IoT, web, mobile, and 3D development, I bring a versatile skill set
                and a relentless drive to learn and build.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4">
              <GlassCard className="text-center py-4">
                <div className="text-2xl font-heading font-bold gradient-text">25+</div>
                <div className="text-xs text-white/40 mt-1">Projects</div>
              </GlassCard>
              <GlassCard className="text-center py-4">
                <div className="text-2xl font-heading font-bold gradient-text">3.80</div>
                <div className="text-xs text-white/40 mt-1">GPA</div>
              </GlassCard>
              <GlassCard className="text-center py-4">
                <div className="text-2xl font-heading font-bold gradient-text">5+</div>
                <div className="text-xs text-white/40 mt-1">Leadership Roles</div>
              </GlassCard>
            </div>

            {/* Skills */}
            <div className="space-y-8">
              {skillCategories.map((category) => (
                <div key={category.title}>
                  <h3 className="text-sm font-mono text-accent uppercase tracking-wider mb-4">
                    {category.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {category.skills.map((skill) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        percentage={skill.percentage}
                        color={skill.color}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
