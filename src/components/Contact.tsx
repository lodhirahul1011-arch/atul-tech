import { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const serviceTypes = [
  { value: 'placement', label: 'Placement Services' },
  { value: 'training', label: 'Training Services' },
  { value: 'general', label: 'General Enquiry' },
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  service_type: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service_type: 'placement',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Name and phone number are required.');
      return;
    }
    setLoading(true);
    const { error: dbError } = await supabase.from('enquiries').insert([form]);
    setLoading(false);
    if (dbError) {
      setError('Something went wrong. Please try again.');
    } else {
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', service_type: 'placement', message: '' });
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-accent-500/10 text-accent-600 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Contact Us
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
            Start Your Career Journey{' '}
            <span className="text-primary-900">Today</span>
          </h2>
          <p className="text-gray-500 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Fill out the form or visit us directly. We are open every day to help you take the next step.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Visit Us
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary-900" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-0.5">Address</div>
                    <div className="text-gray-500 text-sm leading-relaxed">
                      Hata Kaptanganj Moad, Nearby NH-28<br />
                      Hata Overbridge Ke Niche,<br />
                      Hata, Kushinagar – 274203, UP
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary-900" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-0.5">Working Hours</div>
                    <div className="text-gray-500 text-sm">Monday – Sunday</div>
                    <div className="text-accent-600 text-sm font-semibold">9:00 AM – 5:00 PM</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary-900" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-0.5">Phone / WhatsApp</div>
                    <a
                      href="tel:+919999999999"
                      className="text-primary-700 text-sm hover:underline font-medium"
                    >
                      Contact Us Directly
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary-900" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-0.5">Email</div>
                    <div className="text-gray-500 text-sm">atultechnical@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-52">
              <iframe
                title="Location Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU3DkY&q=Hata,Kushinagar,Uttar+Pradesh"
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="w-16 h-16 bg-accent-500/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-accent-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Enquiry Submitted!
                </h3>
                <p className="text-gray-500 text-sm max-w-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Thank you for reaching out. Our team will contact you within 24 hours to discuss your career goals.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-primary-900 font-semibold text-sm hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-gray-900 text-lg mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Send an Enquiry
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-900/20 focus:border-primary-900 text-sm transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-900/20 focus:border-primary-900 text-sm transition-colors"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com (optional)"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-900/20 focus:border-primary-900 text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Service Interested In
                    </label>
                    <select
                      name="service_type"
                      value={form.service_type}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-900/20 focus:border-primary-900 text-sm transition-colors bg-white"
                    >
                      {serviceTypes.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your background, skills, or what kind of job you are looking for..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-900/20 focus:border-primary-900 text-sm transition-colors resize-none"
                    />
                  </div>
                  {error && (
                    <p className="text-red-500 text-sm">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-primary-900 hover:bg-primary-800 disabled:bg-primary-900/60 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Enquiry
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
