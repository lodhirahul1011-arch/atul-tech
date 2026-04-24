import {
  GraduationCap,
  HardHat,
  Monitor,
  Banknote,
  Car,
  Zap,
  Building2,
  Headphones,
  BookOpen,
} from 'lucide-react';

const categories = [
  { icon: GraduationCap, label: 'Education Field', color: 'from-blue-500 to-blue-700', bg: 'bg-blue-50' },
  { icon: HardHat, label: 'Construction', color: 'from-amber-500 to-amber-700', bg: 'bg-amber-50' },
  { icon: Monitor, label: 'Computer Operator', color: 'from-sky-500 to-sky-700', bg: 'bg-sky-50' },
  { icon: Banknote, label: 'Finance Companies', color: 'from-green-500 to-green-700', bg: 'bg-green-50' },
  { icon: Car, label: 'Driver Jobs', color: 'from-slate-500 to-slate-700', bg: 'bg-slate-50' },
  { icon: Zap, label: 'Electrical Industry', color: 'from-yellow-500 to-yellow-700', bg: 'bg-yellow-50' },
  { icon: Building2, label: 'Civil Industry', color: 'from-orange-500 to-orange-700', bg: 'bg-orange-50' },
  { icon: Headphones, label: 'BPO Jobs', color: 'from-teal-500 to-teal-700', bg: 'bg-teal-50' },
  { icon: BookOpen, label: 'Teachers', color: 'from-rose-500 to-rose-700', bg: 'bg-rose-50' },
];

export default function JobCategories() {
  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="jobs" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-accent-500/10 text-accent-600 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Job Opportunities
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
            We Place Candidates Across{' '}
            <span className="text-primary-900">9+ Job Categories</span>
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Whether you are a fresher or an experienced professional, we have opportunities
            tailored to your skills and aspirations.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {categories.map(({ icon: Icon, label, color, bg }) => (
            <button
              key={label}
              onClick={scrollToContact}
              className={`group ${bg} rounded-2xl p-5 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-gray-200`}
            >
              <div
                className={`w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-gray-800 text-sm font-semibold leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
                {label}
              </div>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-primary-900 text-white rounded-2xl px-8 py-6">
            <div className="text-left">
              <div className="font-bold text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                Don't see your field? We can still help!
              </div>
              <div className="text-white/70 text-sm mt-0.5">
                Contact us and we'll find the right opportunity for you.
              </div>
            </div>
            <button
              onClick={scrollToContact}
              className="flex-shrink-0 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
