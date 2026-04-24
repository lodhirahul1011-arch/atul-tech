import { GraduationCap, MapPin, Phone, Clock, ArrowRight } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Job Categories', href: '#jobs' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const placementServices = [
  'Resume Preparation',
  'Interview Coaching',
  'Job Search Assistance',
  'Salary Negotiation',
  'Reference Checks',
];

const jobCategories = [
  'Education Field',
  'Construction',
  'Computer Operator',
  'Finance Companies',
  'Driver Jobs',
  'Electrical Industry',
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-900 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-sm text-white leading-tight">Atul Technical</div>
                <div className="text-sky-400 text-xs leading-tight">Test & Training Centre</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Professional placement and training services in Hata, Kushinagar. Helping
              candidates and employers connect since our founding.
            </p>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5 flex-shrink-0" />
                <span>NH-28 Overbridge, Hata, Kushinagar – 274203</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Clock className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>Mon–Sun: 9:00 AM – 5:00 PM</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>Available on Call & WhatsApp</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="flex items-center gap-1.5 text-gray-400 text-sm hover:text-white transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {placementServices.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="flex items-center gap-1.5 text-gray-400 text-sm hover:text-white transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Job Categories */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              Job Categories
            </h4>
            <ul className="space-y-2.5">
              {jobCategories.map((c) => (
                <li key={c}>
                  <button
                    onClick={() => scrollTo('#jobs')}
                    className="flex items-center gap-1.5 text-gray-400 text-sm hover:text-white transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    {c}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => scrollTo('#jobs')}
                  className="text-sky-400 text-sm hover:text-sky-300 transition-colors"
                >
                  + More categories
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            &copy; {new Date().getFullYear()} Atul Technical Test & Training Centre. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Hata, Kushinagar, Uttar Pradesh – 274203
          </p>
        </div>
      </div>
    </footer>
  );
}
