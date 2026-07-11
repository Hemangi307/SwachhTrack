import { useState } from 'react';
import {
  MessageSquareWarning,
  User,
  MapPin,
  FileText,
  Send,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  Phone,
  Shield,
  Upload,
  X,
  Image as ImageIcon,
} from 'lucide-react';

interface Ward {
  id: number;
  name: string;
  area: string;
}

interface ComplaintPageProps {
  wards: Ward[];
}

const complaintTypes = [
  'Garbage not collected',
  'Missed collection',
  'Improper waste segregation',
  'Vehicle not arriving on time',
  'Staff behavior issue',
  'Request for special pickup',
  'Damaged garbage bin',
  'Overflowing bin',
  'Street not cleaned',
  'Other',
];

export default function ComplaintPage({ wards }: ComplaintPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    ward: '',
    complaintType: '',
    description: '',
    phone: '',
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.ward) newErrors.ward = 'Please select a ward';
    if (!formData.complaintType) newErrors.complaintType = 'Please select complaint type';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const newComplaintId = `CMP-2026-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
      setComplaintId(newComplaintId);
      setSubmitted(true);
      setFormData({
        name: '',
        ward: '',
        complaintType: '',
        description: '',
        phone: '',
      });
      setImagePreview(null);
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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
  };

  if (submitted) {
    return (
      <div className="page-container pb-28 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-sm border border-gray-100">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-swachh-100 to-swachh-200 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-swachh-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Complaint Registered Successfully</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Your complaint has been registered successfully. Our team will address it within 48 hours.
          </p>
          <div className="bg-gradient-to-r from-swachh-50 to-white rounded-xl p-4 mb-6 border border-swachh-100">
            <p className="text-sm text-gray-500 mb-1">Complaint ID</p>
            <p className="text-2xl font-bold text-swachh-600">{complaintId}</p>
          </div>
          <p className="text-xs text-gray-400 mb-4">Please save this ID for future reference</p>
          <button
            onClick={() => setSubmitted(false)}
            className="w-full bg-gradient-to-r from-swachh-600 to-swachh-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Submit Another Complaint
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-swachh-700 via-swachh-600 to-swachh-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <MessageSquareWarning className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">File a Complaint</h1>
            <p className="text-swachh-200 text-sm">We're here to help you</p>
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
              } focus:border-swachh-500 focus:ring-4 focus:ring-swachh-100 transition-all`}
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
              } focus:border-swachh-500 focus:ring-4 focus:ring-swachh-100 transition-all`}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.phone}
              </p>
            )}
          </div>

          {/* Ward Selection */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="w-4 h-4" />
              Select Ward
            </label>
            <div className="relative">
              <select
                value={formData.ward}
                onChange={(e) => handleInputChange('ward', e.target.value)}
                className={`w-full p-4 rounded-xl border-2 ${
                  errors.ward ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
                } focus:border-swachh-500 focus:ring-4 focus:ring-swachh-100 transition-all appearance-none`}
              >
                <option value="">Choose your ward...</option>
                {wards.map((ward) => (
                  <option key={ward.id} value={ward.id}>
                    {ward.name} - {ward.area}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            {errors.ward && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.ward}
              </p>
            )}
          </div>

          {/* Complaint Category */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MessageSquareWarning className="w-4 h-4" />
              Complaint Category
            </label>
            <div className="relative">
              <select
                value={formData.complaintType}
                onChange={(e) => handleInputChange('complaintType', e.target.value)}
                className={`w-full p-4 rounded-xl border-2 ${
                  errors.complaintType ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
                } focus:border-swachh-500 focus:ring-4 focus:ring-swachh-100 transition-all appearance-none`}
              >
                <option value="">Select complaint type...</option>
                {complaintTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            {errors.complaintType && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.complaintType}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <FileText className="w-4 h-4" />
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your complaint in detail..."
              rows={4}
              className={`w-full p-4 rounded-xl border-2 ${
                errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
              } focus:border-swachh-500 focus:ring-4 focus:ring-swachh-100 transition-all resize-none`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.description}
              </p>
            )}
          </div>

          {/* Image Upload */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <ImageIcon className="w-4 h-4" />
              Upload Image <span className="text-gray-400 font-normal">(Optional)</span>
            </label>

            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-xl border-2 border-gray-200"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors bg-gray-50">
                <div className="flex flex-col items-center justify-center">
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 font-medium">Click to upload image</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-swachh-600 to-swachh-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <Send className="w-5 h-5" />
            Submit Complaint
          </button>

          {/* Help Text */}
          <div className="flex items-center justify-center gap-2 mt-5 p-4 bg-gray-50 rounded-xl">
            <Shield className="w-4 h-4 text-gray-400" />
            <p className="text-center text-sm text-gray-500">
              For urgent issues, call: <span className="text-swachh-600 font-semibold">1800-XXX-XXX</span>
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}
