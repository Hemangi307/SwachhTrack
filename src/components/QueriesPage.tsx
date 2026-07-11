import { useState } from 'react';
import {
  HelpCircle,
  User,
  Phone,
  Mail,
  MessageSquare,
  Send,
  CheckCircle,
  AlertCircle,
  FileQuestion,
} from 'lucide-react';

export default function QueriesPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    query: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.query.trim()) newErrors.query = 'Query is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        query: '',
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  if (submitted) {
    return (
      <div className="page-container pb-28 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-sm border border-gray-100">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Query Submitted</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Thank you for reaching out! Our team will respond to your query within 24-48 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Submit Another Query
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Contact & Queries</h1>
            <p className="text-blue-200 text-sm">Have questions? We're here to help</p>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-5">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
          {/* Name Field */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <User className="w-4 h-4" />
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter your name"
              className={`w-full p-4 rounded-xl border-2 ${
                errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
              } focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone Field */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Phone className="w-4 h-4" />
              Mobile Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="Enter your phone number"
              maxLength={10}
              className={`w-full p-4 rounded-xl border-2 ${
                errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
              } focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all`}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Enter your email address"
              className={`w-full p-4 rounded-xl border-2 ${
                errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
              } focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Subject Field */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MessageSquare className="w-4 h-4" />
              Subject
            </label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              placeholder="What is your query about?"
              className={`w-full p-4 rounded-xl border-2 ${
                errors.subject ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
              } focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all`}
            />
            {errors.subject && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.subject}
              </p>
            )}
          </div>

          {/* Query Field */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <FileQuestion className="w-4 h-4" />
              Your Query
            </label>
            <textarea
              value={formData.query}
              onChange={(e) => handleInputChange('query', e.target.value)}
              placeholder="Describe your query in detail..."
              rows={5}
              className={`w-full p-4 rounded-xl border-2 ${
                errors.query ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
              } focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all resize-none`}
            />
            {errors.query && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.query}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <Send className="w-5 h-5" />
            Submit Query
          </button>
        </form>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-4 border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-11 h-11 rounded-xl bg-swachh-100 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-swachh-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Phone</p>
                <p className="font-semibold text-gray-800">1800-XXX-XXX</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Email</p>
                <p className="font-semibold text-gray-800">swachhtrack@dhrangadhra.gov.in</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
