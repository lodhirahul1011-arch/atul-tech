import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 500, suffix: '+', label: 'Candidates Placed', desc: 'Successfully placed across industries' },
  { value: 9, suffix: '+', label: 'Job Categories', desc: 'Covering diverse industry sectors' },
  { value: 100, suffix: '%', label: 'Placement Support', desc: 'End-to-end career assistance' },
  { value: 7, suffix: ' Days', label: 'Weekly Availability', desc: 'Open every day for your career needs' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 1500;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-primary-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-56 h-56 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            Our Impact in Numbers
          </h2>
          <p className="text-white/60 max-w-xl mx-auto" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Every number represents a career transformed, a life changed, and a goal achieved.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl lg:text-5xl font-extrabold text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-accent-400 font-semibold text-sm mb-1">{stat.label}</div>
              <div className="text-white/50 text-xs">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
