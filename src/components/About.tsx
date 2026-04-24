import { Target, Eye, Award, Users } from 'lucide-react';

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To bridge the gap between skilled candidates and quality employers by providing result-oriented placement and training services.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    desc: 'To become the most trusted placement and training partner in Kushinagar and surrounding districts.',
  },
  {
    icon: Award,
    title: 'Our Commitment',
    desc: 'We are committed to delivering personalized career support so every candidate gets an opportunity that matches their potential.',
  },
  {
    icon: Users,
    title: 'Our Community',
    desc: 'A growing network of students, professionals, and employers across multiple industries working toward shared success.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team at work"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
              <div className="text-3xl font-extrabold text-primary-900">1+</div>
              <div className="text-sm text-gray-500 font-medium">Years of Excellence</div>
            </div>

            {/* Decorative */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-500/10 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-900 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              About Us
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
              Your Trusted Career Partner in{' '}
              <span className="text-primary-900">Hata, Kushinagar</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Atul Technical Test & Training Centre is a professionally managed placement
              and training institute located at NH-28 Overbridge, Hata. We serve job
              seekers and employers across multiple industries — from education and finance
              to construction and BPO.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Our end-to-end recruitment process handles everything from resume
              preparation and interview coaching to final placement. We work 7 days a week,
              9 AM to 5 PM, to ensure no opportunity is missed.
            </p>

            {/* Pillars */}
            <div className="grid sm:grid-cols-2 gap-4">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors group"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-900 rounded-lg flex items-center justify-center group-hover:bg-primary-700 transition-colors">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-1">{title}</div>
                    <div className="text-gray-500 text-xs leading-relaxed">{desc}</div>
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
