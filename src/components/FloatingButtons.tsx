import { Phone, MessageCircle } from 'lucide-react';

const PHONE = '919999999999'; // Replace with actual phone number

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${PHONE}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20your%20placement%20services.`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white rounded-full px-4 py-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 flex-shrink-0" />
        <span className="text-sm font-semibold hidden sm:block whitespace-nowrap">WhatsApp Us</span>
      </a>

      {/* Call */}
      <a
        href={`tel:+${PHONE}`}
        className="group flex items-center gap-2 bg-primary-900 hover:bg-primary-800 text-white rounded-full px-4 py-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
        aria-label="Call Us"
      >
        <Phone className="w-5 h-5 flex-shrink-0" />
        <span className="text-sm font-semibold hidden sm:block whitespace-nowrap">Call Now</span>
      </a>
    </div>
  );
}
