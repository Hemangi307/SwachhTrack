import { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  FileQuestion,
} from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    id: 1,
    question: 'What is SwachhTrack?',
    answer: 'SwachhTrack is a smart waste management system launched by Dhrangadhra Nagarpalika. It helps citizens track garbage collection vehicles in real-time, submit complaints, and stay informed about waste management services. The system aims to reduce noise pollution from vehicle sirens and improve overall cleanliness in the city.',
  },
  {
    id: 2,
    question: 'How do I track a garbage vehicle?',
    answer: 'To track a garbage collection vehicle, go to the "Tracking" section in the app, select your ward from the grid of ward cards, and you will see real-time information about the vehicle including its current location, next stop, estimated arrival time, driver details, and collection progress.',
  },
  {
    id: 3,
    question: 'What should I do if I miss the garbage collection vehicle?',
    answer: 'If you miss the garbage collection vehicle, you can: 1) Wait for the next scheduled collection time (morning or evening), 2) Use the "Notify Me" feature to get alerts when the vehicle is approaching, 3) Submit a request for special pickup through the complaint section, 4) Take your waste to the nearest community bin.',
  },
  {
    id: 4,
    question: 'How do I register a complaint?',
    answer: 'To register a complaint, go to the "Complaint" section, fill in your details (name, mobile number, ward), select the complaint category, provide a detailed description, and optionally upload an image. After submission, you will receive a Complaint ID for tracking. Our team typically resolves complaints within 48 hours.',
  },
  {
    id: 5,
    question: 'How long does complaint resolution take?',
    answer: 'Most complaints are resolved within 24 to 48 hours. Urgent complaints like missed collections or overflowing bins are prioritized and addressed within the same day. You can track your complaint status using the Complaint ID in the "History" section.',
  },
  {
    id: 6,
    question: 'What happens during Thursday Samooh Safai?',
    answer: 'Thursday Samooh Safai is a special community cleaning initiative organized every Thursday. Citizens are encouraged to participate in cleaning their neighborhoods. The municipal corporation provides cleaning tools and safety equipment. Participants meet at their ward office at 7:00 AM. Certificates are awarded to active participants.',
  },
  {
    id: 7,
    question: 'Which wards are covered under SwachhTrack?',
    answer: 'SwachhTrack covers all 9 wards of Dhrangadhra: Ward 1 (Railway Station Area), Ward 2 (Market Area), Ward 3 (Station Road), Ward 4 (Sardar Patel Road), Ward 5 (Civil Hospital Area), Ward 6 (Industries Area), Ward 7 (Morbi Road), Ward 8 (Santalpur Road), and Ward 9 (Old City Area).',
  },
];

export default function FAQPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-purple-700 via-purple-600 to-purple-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">FAQ</h1>
            <p className="text-purple-200 text-sm">Frequently Asked Questions</p>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-5">
        {/* Description */}
        <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
              <FileQuestion className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-1">Need Help?</h3>
              <p className="text-sm text-gray-600">
                Find answers to commonly asked questions about SwachhTrack and our waste management services.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-5 space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    openFAQ === faq.id ? 'bg-purple-100' : 'bg-gray-100'
                  }`}>
                    <span className={`font-bold ${openFAQ === faq.id ? 'text-purple-600' : 'text-gray-600'}`}>
                      {faq.id}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-800 pr-4 text-sm leading-relaxed">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${
                    openFAQ === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFAQ === faq.id && (
                <div className="px-5 pb-5">
                  <div className="pl-14">
                    <div className="h-px bg-gray-200 mb-4"></div>
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions? */}
        <div className="bg-gradient-to-r from-purple-50 to-white rounded-2xl p-5 mt-5 border border-purple-100">
          <h3 className="font-bold text-gray-800 mb-2">Still have questions?</h3>
          <p className="text-sm text-gray-600 mb-4">
            Can't find what you're looking for? Visit the Contact & Queries section to submit your question.
          </p>
          <div className="flex items-center gap-2 text-purple-600 text-sm font-semibold">
            <HelpCircle className="w-4 h-4" />
            <span>Go to Contact & Queries</span>
          </div>
        </div>
      </main>
    </div>
  );
}
