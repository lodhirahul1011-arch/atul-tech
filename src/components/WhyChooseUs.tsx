import { ShieldCheck, Clock, Users, TrendingUp, Star, MapPin } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Trusted & Verified',
    desc: 'Claimed and verified listing on Justdial. Our process is transparent and professional from day one.',
  },
  {
    icon: Clock,
    title: 'Open 7 Days a Week',
    desc: 'We are available Monday to Sunday, 9 AM to 5 PM — so you never miss an opportunity.',
  },
  {
    icon: Users,
    title: 'Personalized Support',
    desc: 'Every candidate receives one-on-one guidance tailored to their specific skills, background, and career goals.',
  },
  {
    icon: TrendingUp,
    title: 'End-to-End Placement',
    desc: 'From resume writing to salary negotiation, we manage the entire recruitment lifecycle for you.',
  },
  {
    icon: Star,
    title: 'Industry-Relevant Training',
    desc: 'Our training programs are aligned with current industry requirements to give you a competitive edge.',
  },
  {
    icon: MapPin,
    title: 'Conveniently Located',
    desc: 'Located near NH-28 Overbridge in Hata, easily accessible by road from Kushinagar and nearby areas.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-900 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              Why Choose Us
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
              The Smarter Way to Start or Advance{' '}
              <span className="text-primary-900">Your Career</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-10" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              At Atul Technical Test & Training Centre, we go beyond just finding you a
              job. We invest in your growth, your skills, and your future.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {reasons.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-900 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {title}
                    </div>
                    <div className="text-gray-500 text-xs leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      {desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative lg:order-last">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional guidance"
                className="w-full h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/30 to-transparent" />
            </div>
            {/* Floating stat */}
            <div className="absolute -left-6 top-1/3 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
              <div className="text-3xl font-extrabold text-accent-500">9+</div>
              <div className="text-xs text-gray-500 font-medium">Industry Sectors</div>
            </div>
            <div className="absolute -right-6 bottom-1/3 bg-primary-900 rounded-2xl shadow-xl p-4">
              <div className="text-3xl font-extrabold text-white">500+</div>
              <div className="text-xs text-white/70 font-medium">Candidates Placed</div>
            </div>
            {/* Decorative */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent-500/10 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
