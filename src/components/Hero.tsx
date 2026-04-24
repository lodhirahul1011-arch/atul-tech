import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';

const highlights = [
  'Free Career Counselling',
  'Industry-Ready Training',
  '100% Placement Support',
];

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Professional training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/90 via-primary-900/80 to-primary-800/60" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-8 w-64 h-64 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Trusted Placement & Training Institute · Hata, Kushinagar
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Build Your Career With{' '}
            <span className="text-sky-400">Expert Training</span>
            {' & '}
            <span className="text-accent-400">Placement Support</span>
          </h1>

          <p className="text-lg text-white/80 leading-relaxed mb-8" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            We help students and professionals land the right job with proper guidance,
            skill development, and end-to-end placement assistance. Open 7 days a week.
          </p>

          {/* Highlights */}
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-white/90 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-accent-400 flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 text-base"
            >
              Enquire Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollTo('#services')}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 text-base"
            >
              <Play className="w-5 h-5" />
              Our Services
            </button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '500+', label: 'Candidates Placed' },
            { value: '9+', label: 'Job Categories' },
            { value: '1 Year', label: 'In Business' },
            { value: '7 Days', label: 'Open Per Week' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-white/70 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
