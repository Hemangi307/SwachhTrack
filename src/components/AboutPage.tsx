import {
  Shield,
  Leaf,
  Target,
  Eye,
  Truck,
  Recycle,
  Bell,
  Users,
  MapPin,
  Award,
  Building,
  Sparkles,
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-swachh-700 via-swachh-600 to-swachh-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">About Us</h1>
            <p className="text-swachh-200 text-sm">Learn more about SwachhTrack</p>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-5">
        {/* About SwachhTrack */}
        <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-swachh-100 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-swachh-600" />
            </div>
            <h2 className="font-bold text-gray-800 text-lg">About SwachhTrack</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            SwachhTrack is a smart waste management initiative launched by Dhrangadhra Nagarpalika
            under the Swachh Bharat Mission. The platform aims to revolutionize how citizens interact
            with municipal waste management services.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Our goal is to create a cleaner, more sustainable city by leveraging technology to improve
            communication between citizens and the sanitation department, reduce noise pollution from
            garbage collection sirens, and ensure efficient waste management across all wards.
          </p>
        </div>

        {/* Key Objectives */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-4 border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-swachh-600" />
            Key Objectives
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-gradient-to-br from-swachh-50 to-white rounded-xl border border-swachh-100">
              <div className="w-10 h-10 rounded-xl bg-swachh-100 flex items-center justify-center mb-3">
                <Bell className="w-5 h-5 text-swachh-600" />
              </div>
              <p className="font-semibold text-gray-800 text-sm">Reduce Noise Pollution</p>
              <p className="text-xs text-gray-500 mt-1">Silent alerts instead of sirens</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-3">
                <Recycle className="w-5 h-5 text-blue-600" />
              </div>
              <p className="font-semibold text-gray-800 text-sm">Improve Sanitation</p>
              <p className="text-xs text-gray-500 mt-1">Efficient waste collection</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-white rounded-xl border border-purple-100">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center mb-3">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <p className="font-semibold text-gray-800 text-sm">Citizen Engagement</p>
              <p className="text-xs text-gray-500 mt-1">Two-way communication</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-amber-50 to-white rounded-xl border border-amber-100">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center mb-3">
                <Sparkles className="w-5 h-5 text-amber-600" />
              </div>
              <p className="font-semibold text-gray-800 text-sm">Smart City Initiative</p>
              <p className="text-xs text-gray-500 mt-1">Technology-driven governance</p>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 gap-4 mt-4">
          <div className="bg-gradient-to-br from-swachh-600 to-swachh-700 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg">Our Mission</h3>
            </div>
            <p className="text-sm text-swachh-100 leading-relaxed">
              To provide efficient, transparent, and technology-enabled waste management services
              that keep Dhrangadhra clean while ensuring citizen satisfaction and environmental sustainability.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg">Our Vision</h3>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed">
              To make Dhrangadhra one of the cleanest cities in Gujarat by 2030, setting benchmarks
              in waste management through innovation, citizen participation, and sustainable practices.
            </p>
          </div>
        </div>

        {/* Services We Offer */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-4 border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Truck className="w-5 h-5 text-swachh-600" />
            Services We Offer
          </h3>
          <div className="space-y-3">
            {[
              { icon: Truck, title: 'Door-to-Door Collection', desc: 'Daily garbage pickup from households' },
              { icon: Recycle, title: 'Waste Segregation', desc: 'Separate dry and wet waste collection' },
              { icon: MapPin, title: 'Real-time Vehicle Tracking', desc: 'Track garbage vehicles live' },
              { icon: Bell, title: 'Notification Alerts', desc: 'Get alerts before vehicle arrives' },
              { icon: Users, title: 'Complaint Management', desc: 'Easy grievance redressal system' },
              { icon: Sparkles, title: 'Community Cleaning Drives', desc: 'Thursday Samooh Safai Abhiyan' },
            ].map((service, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-11 h-11 rounded-xl bg-swachh-100 flex items-center justify-center shrink-0">
                  <service.icon className="w-5 h-5 text-swachh-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{service.title}</p>
                  <p className="text-xs text-gray-500">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Dhrangadhra Nagarpalika */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-4 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
              <Shield className="w-5 h-5 text-gray-600" />
            </div>
            <h2 className="font-bold text-gray-800 text-lg">About Dhrangadhra Nagarpalika</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Dhrangadhra Nagarpalika is the municipal corporation responsible for the civic administration
            of Dhrangadhra town in Surendranagar district, Gujarat. Established to provide essential
            services to citizens, the Nagarpalika manages water supply, waste management, roads,
            street lighting, and public health services.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            With a commitment to transparency and efficiency, Dhrangadhra Nagarpalika has been actively
            implementing various initiatives under the Swachh Bharat Mission to improve sanitation and
            cleanliness in the town.
          </p>
        </div>

        {/* Achievements */}
        <div className="bg-gradient-to-r from-amber-50 to-white rounded-2xl p-5 mt-4 border border-amber-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
              <Award className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="font-bold text-gray-800">Our Achievements</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-white rounded-xl shadow-sm">
              <p className="text-2xl font-bold text-swachh-600">12</p>
              <p className="text-xs text-gray-500">Vehicles</p>
            </div>
            <div className="text-center p-3 bg-white rounded-xl shadow-sm">
              <p className="text-2xl font-bold text-blue-600">9</p>
              <p className="text-xs text-gray-500">Wards</p>
            </div>
            <div className="text-center p-3 bg-white rounded-xl shadow-sm">
              <p className="text-2xl font-bold text-purple-600">200+</p>
              <p className="text-xs text-gray-500">Workers</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
