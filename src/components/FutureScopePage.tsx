import {
  Rocket,
  MapPin,
  Bell,
  Brain,
  Globe,
  QrCode,
  MessageSquare,
  Shield,
  BarChart3,
  Clock,
  Sparkles,
  Zap,
} from 'lucide-react';

interface FutureFeature {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
  bgColor: string;
}

const futureFeatures: FutureFeature[] = [
  {
    id: 1,
    title: 'Live GPS Integration',
    description: 'Real-time GPS tracking of all garbage collection vehicles on an interactive map. Track exact vehicle location, speed, and route optimization.',
    icon: MapPin,
    gradient: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 2,
    title: 'Push Notifications',
    description: 'Get instant push notifications on your phone when the garbage collection vehicle is approaching your area. Never miss collection again!',
    icon: Bell,
    gradient: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    id: 3,
    title: 'AI Route Optimization',
    description: 'Smart AI-powered route suggestions based on traffic conditions, waste volume patterns, and citizen feedback. Faster and more efficient collection.',
    icon: Brain,
    gradient: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
  },
  {
    id: 4,
    title: 'Multi-language Support',
    description: 'SwachhTrack will be available in Gujarati, Hindi, and English to serve all citizens in their preferred language.',
    icon: Globe,
    gradient: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-50',
  },
  {
    id: 5,
    title: 'QR Code on Vehicles',
    description: 'Scan QR codes posted on garbage vehicles to instantly access vehicle details, driver info, and submit feedback.',
    icon: QrCode,
    gradient: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    id: 6,
    title: 'Digital Feedback System',
    description: 'Provide instant feedback after each collection. Rate the service, report issues, and help us improve. Your voice matters!',
    icon: MessageSquare,
    gradient: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
  },
  {
    id: 7,
    title: 'Admin Dashboard',
    description: 'Comprehensive dashboard for Nagarpalika officials to manage vehicles, track complaints, monitor staff performance, and generate reports.',
    icon: Shield,
    gradient: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    id: 8,
    title: 'Analytics Dashboard',
    description: 'Data-driven insights on waste collection patterns, citizen complaints, service efficiency, and areas for improvement.',
    icon: BarChart3,
    gradient: 'from-swachh-500 to-swachh-600',
    bgColor: 'bg-swachh-50',
  },
];

export default function FutureScopePage() {
  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-indigo-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Rocket className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Future Scope</h1>
            <p className="text-indigo-200 text-sm">What's coming next</p>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-5">
        {/* Intro Card */}
        <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2">Coming Soon</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We're constantly working to improve SwachhTrack. Here's a glimpse of the exciting features
                planned for future releases to make waste management even smarter.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Indicator */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 rounded-full">
            <Clock className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-semibold text-indigo-700">Planned for 2026-2027</span>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="space-y-4">
          {futureFeatures.map((feature, index) => (
            <div
              key={feature.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shrink-0 shadow-md`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-gray-400">#{feature.id}</span>
                      <Sparkles className="w-4 h-4 text-amber-500" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>

              {/* Feature Status */}
              <div className={`px-5 py-3 ${feature.bgColor} border-t border-gray-100`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-semibold text-gray-600">In Development</span>
                  </div>
                  <div className="bg-white px-3 py-1 rounded-full">
                    <span className="text-xs text-gray-500">Phase {Math.ceil((index + 1) / 3)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Suggestion Box */}
        <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-5 mt-5 border border-indigo-100">
          <div className="text-center">
            <div className="w-14 h-14 rounded-xl bg-indigo-100 flex items-center justify-center mx-auto mb-3">
              <Rocket className="w-7 h-7 text-indigo-600" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Have a Suggestion?</h3>
            <p className="text-sm text-gray-600">
              We'd love to hear your ideas! Share your suggestions through the Queries section.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
