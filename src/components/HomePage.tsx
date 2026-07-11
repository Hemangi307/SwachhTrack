import { MapPin, Trash2, Truck, Phone, Leaf, Shield, Clock, Users, Sparkles, Recycle, Map } from 'lucide-react';

interface Ward {
  id: number;
  name: string;
  area: string;
}

interface HomePageProps {
  wards: Ward[];
  onWardSelect: (wardId: number) => void;
}

export default function HomePage({ onWardSelect }: HomePageProps) {
  return (
    <div className="page-container pb-28">
      {/* Official Header with Logo */}
      <header className="bg-gradient-to-br from-swachh-700 via-swachh-600 to-swachh-800 text-white pt-6 pb-10 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full blur-2xl"></div>
        </div>

        {/* Official Logo Placeholder */}
        <div className="relative flex items-center justify-center gap-4 mb-5">
          <div className="bg-white rounded-2xl p-3 shadow-lg">
            <div className="w-14 h-14 flex items-center justify-center">
              <Shield className="w-10 h-10 text-swachh-700" />
            </div>
          </div>
          <div className="text-left">
            <h1 className="text-xl font-bold tracking-tight">Dhrangadhra</h1>
            <p className="text-swachh-200 text-sm font-medium">Nagarpalika</p>
          </div>
        </div>

        {/* Swachh Survekshan Badge */}
        <div className="relative flex justify-center mb-5">
          <div className="bg-white/15 backdrop-blur-sm rounded-full px-5 py-2 border border-white/20">
            <p className="text-sm font-semibold tracking-wide">Swachh Survekshan 2026</p>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="relative text-center px-2">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Leaf className="w-5 h-5 text-swachh-300" />
            <span className="text-lg font-semibold">SwachhTrack</span>
          </div>
          <p className="text-swachh-100 text-sm leading-relaxed">
            Welcome to SwachhTrack - Smart Waste Management System for Dhrangadhra Nagarpalika.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 -mt-5 relative z-10">
        {/* Quick Statistics */}
        <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-gray-800">Quick Statistics</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-swachh-500 to-swachh-600 rounded-xl p-4 text-white">
              <Truck className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">12</p>
              <p className="text-xs text-swachh-100">Garbage Collection Vehicles</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
              <MapPin className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">9</p>
              <p className="text-xs text-blue-100">Wards Covered</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
              <Users className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">200+</p>
              <p className="text-xs text-purple-100">Sanitation Workers</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-4 text-white">
              <Recycle className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">Daily</p>
              <p className="text-xs text-emerald-100">Waste Collection</p>
            </div>
          </div>

          {/* Thursday Special */}
          <div className="mt-3 bg-gradient-to-r from-amber-100 to-amber-50 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-amber-800">Thursday Special</p>
                <p className="text-sm text-amber-700">Samooh Safai Abhiyan</p>
              </div>
            </div>
          </div>
        </div>

        {/* About SwachhTrack */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-4 border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Leaf className="w-5 h-5 text-swachh-600" />
            About SwachhTrack
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            SwachhTrack is a smart waste management initiative by Dhrangadhra Nagarpalika to help citizens
            track garbage collection vehicles in real-time, reduce noise pollution from vehicle sirens,
            improve communication between citizens and sanitation department, and simplify complaint management.
          </p>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <div className="flex items-center gap-2 p-2 bg-swachh-50 rounded-lg">
              <div className="w-2 h-2 bg-swachh-500 rounded-full"></div>
              <span className="text-xs text-gray-700">Real-time Tracking</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-xs text-gray-700">Noise Reduction</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-xs text-gray-700">Easy Complaints</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-xs text-gray-700">Citizen Engagement</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-4 border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-swachh-600" />
            Quick Actions
          </h3>

          <div className="space-y-3">
            <button
              onClick={() => onWardSelect(1)}
              className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-swachh-50 to-white rounded-xl border border-swachh-100 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-swachh-100 flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6 text-swachh-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-gray-800">Track Vehicle</p>
                <p className="text-sm text-gray-500">Find garbage collection vehicles</p>
              </div>
            </button>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-white rounded-xl border border-blue-100">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                <Trash2 className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">Door-to-Door Collection</p>
                <p className="text-sm text-gray-500">Daily garbage pickup from households</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-white rounded-xl border border-amber-100">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">Grievance Redressal</p>
                <p className="text-sm text-gray-500">Quick resolution of complaints</p>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-4 border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-swachh-600" />
            Our Services
          </h3>

          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-swachh-50 to-white rounded-xl border border-swachh-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-swachh-100 flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6 text-swachh-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">Door-to-Door Collection</p>
                <p className="text-sm text-gray-500">Daily garbage pickup from households</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-white rounded-xl border border-blue-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                <Recycle className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">Waste Segregation</p>
                <p className="text-sm text-gray-500">Separate dry and wet waste bins</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-white rounded-xl border border-purple-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                <Map className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">Vehicle Tracking</p>
                <p className="text-sm text-gray-500">Real-time garbage vehicle tracking</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-gradient-to-r from-swachh-700 via-swachh-600 to-swachh-700 rounded-2xl p-5 mt-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <p className="font-semibold text-white text-lg">Municipal Office</p>
              <p className="text-sm text-swachh-200 mt-1">Dhrangadhra, Gujarat - 382420</p>
            </div>
            <div className="text-right bg-white/15 rounded-xl px-4 py-3 backdrop-blur-sm">
              <p className="text-xl font-bold text-white">1800-XXX-XXX</p>
              <p className="text-xs text-swachh-200">Toll Free</p>
            </div>
          </div>
        </div>

        {/* Footer Tagline */}
        <div className="text-center py-6">
          <p className="text-xs text-gray-400">
            Swachh Bharat, Swasth Bharat
          </p>
        </div>
      </main>
    </div>
  );
}
