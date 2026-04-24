import {
  FileText,
  MessageSquare,
  Search,
  DollarSign,
  CheckSquare,
  Cpu,
  Lightbulb,
  Mic,
} from 'lucide-react';

const placementServices = [
  { icon: FileText, title: 'Resume Preparation', desc: 'Professionally crafted resumes that highlight your strengths and get noticed by employers.' },
  { icon: MessageSquare, title: 'Interview Coaching', desc: 'One-on-one mock interviews with feedback to build your confidence and communication skills.' },
  { icon: Search, title: 'Job Search Assistance', desc: 'We match your profile with relevant job openings across multiple industries and locations.' },
  { icon: DollarSign, title: 'Salary Negotiation', desc: 'Expert guidance to help you negotiate the best possible compensation package.' },
  { icon: CheckSquare, title: 'Reference Checks', desc: 'Thorough reference verification to support your placement process professionally.' },
];

const trainingServices = [
  { icon: Cpu, title: 'Technical Training', desc: 'Hands-on training in computer operations, electrical work, and industry-specific technical skills.' },
  { icon: Lightbulb, title: 'Skill Development', desc: 'Soft skills, communication, and aptitude programs designed for the modern workplace.' },
  { icon: Mic, title: 'Mock Interviews', desc: 'Simulated interview sessions under real-world conditions to sharpen your performance.' },
];

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  desc: string;
  accent?: boolean;
}

function ServiceCard({ icon: Icon, title, desc, accent }: ServiceCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/0 to-primary-900/0 group-hover:from-primary-900/3 group-hover:to-primary-900/5 transition-all duration-300" />
      <div
        className={`relative w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 ${
          accent
            ? 'bg-accent-500/10 group-hover:bg-accent-500'
            : 'bg-primary-900/10 group-hover:bg-primary-900'
        }`}
      >
        <Icon
          className={`w-6 h-6 transition-colors duration-300 ${
            accent
              ? 'text-accent-600 group-hover:text-white'
              : 'text-primary-900 group-hover:text-white'
          }`}
        />
      </div>
      <h3 className="relative font-semibold text-gray-900 mb-2 text-base" style={{ fontFamily: 'Inter, sans-serif' }}>
        {title}
      </h3>
      <p className="relative text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
        {desc}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-900 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            What We Offer
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
            Comprehensive Placement &amp;{' '}
            <span className="text-primary-900">Training Services</span>
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            From your first resume to your final offer letter — we support every step of your career journey.
          </p>
        </div>

        {/* Placement Services */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm font-semibold text-primary-900 bg-primary-50 px-4 py-1 rounded-full">
              Placement Services
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {placementServices.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>

        {/* Training Services */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm font-semibold text-accent-600 bg-accent-500/10 px-4 py-1 rounded-full">
              Training Services
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trainingServices.map((s) => (
              <ServiceCard key={s.title} {...s} accent />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
