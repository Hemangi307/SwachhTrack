import { Bell, Calendar, Clock, Users, AlertTriangle, CheckCircle, Info, Shield } from 'lucide-react';

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string;
  type: 'event' | 'notice' | 'alert' | 'success';
  icon: React.ReactNode;
}

const announcements: Announcement[] = [
  {
    id: 1,
    title: 'Thursday Samooh Safai Abhiyan',
    content: 'Join us every Thursday for community cleaning drive. All citizens are requested to participate in keeping our city clean. Meet at the Ward Office at 7:00 AM.',
    date: 'Every Thursday',
    type: 'event',
    icon: <Users className="w-5 h-5" />,
  },
  {
    id: 2,
    title: 'Waste Segregation Mandatory',
    content: 'From 1st February, waste segregation into dry and wet waste is mandatory. Separate bins are being distributed ward-wise. Contact your ward office for details.',
    date: '2026-02-01',
    type: 'notice',
    icon: <Info className="w-5 h-5" />,
  },
  {
    id: 3,
    title: 'Swachh Survekshan 2026',
    content: 'Dhrangadhra is participating in Swachh Survekshan 2026. Please help us achieve a better ranking by maintaining cleanliness and proper waste disposal.',
    date: '2026-01-20',
    type: 'success',
    icon: <CheckCircle className="w-5 h-5" />,
  },
  {
    id: 4,
    title: 'Special Clean-up Drive',
    content: 'Special clean-up drive organized on weekends. Focus areas will be public parks and main market areas. Volunteers will be awarded certificates.',
    date: '2026-02-10',
    type: 'event',
    icon: <Users className="w-5 h-5" />,
  },
  {
    id: 5,
    title: 'Route Change Notification',
    content: 'Due to road construction work on Station Road, garbage collection vehicles will take an alternate route from 25th Jan. Normal service will resume by 5th February.',
    date: '2026-01-25',
    type: 'alert',
    icon: <AlertTriangle className="w-5 h-5" />,
  },
  {
    id: 6,
    title: 'Plastic Ban Implementation',
    content: 'Single-use plastic is banned in the city. Please use cloth or paper bags. Fines will be imposed for violation. Support us in making Dhrangadhra plastic-free.',
    date: '2026-01-15',
    type: 'notice',
    icon: <Info className="w-5 h-5" />,
  },
];

const typeStyles = {
  event: {
    bg: 'bg-gradient-to-r from-blue-50 to-white',
    border: 'border-l-4 border-l-blue-500',
    iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600',
    iconColor: 'text-white',
    title: 'text-blue-800',
    badge: 'bg-blue-100 text-blue-700',
  },
  notice: {
    bg: 'bg-gradient-to-r from-purple-50 to-white',
    border: 'border-l-4 border-l-purple-500',
    iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
    iconColor: 'text-white',
    title: 'text-purple-800',
    badge: 'bg-purple-100 text-purple-700',
  },
  alert: {
    bg: 'bg-gradient-to-r from-amber-50 to-white',
    border: 'border-l-4 border-l-amber-500',
    iconBg: 'bg-gradient-to-br from-amber-500 to-amber-600',
    iconColor: 'text-white',
    title: 'text-amber-800',
    badge: 'bg-amber-100 text-amber-700',
  },
  success: {
    bg: 'bg-gradient-to-r from-swachh-50 to-white',
    border: 'border-l-4 border-l-swachh-500',
    iconBg: 'bg-gradient-to-br from-swachh-500 to-swachh-600',
    iconColor: 'text-white',
    title: 'text-swachh-800',
    badge: 'bg-swachh-100 text-swachh-700',
  },
};

export default function AnnouncementsPage() {
  const formatDate = (dateStr: string) => {
    if (dateStr.includes('Every')) return dateStr;

    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
  };

  return (
    <div className="page-container pb-28">
      {/* Header */}
      <header className="bg-gradient-to-br from-swachh-700 via-swachh-600 to-swachh-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Announcements</h1>
            <p className="text-swachh-200 text-sm">Important updates and notices</p>
          </div>
        </div>
      </header>

      {/* Announcements List */}
      <main className="px-4 -mt-5">
        {/* Featured Announcement */}
        <div className="bg-gradient-to-br from-swachh-600 via-swachh-500 to-swachh-700 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
          <div className="relative flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center shrink-0 backdrop-blur-sm">
              <Users className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-white/30 px-3 py-1 rounded-full font-semibold backdrop-blur-sm">Weekly Event</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Samooh Safai Abhiyan</h3>
              <p className="text-sm text-swachh-100 mb-3">
                Join the community cleaning drive every Thursday at 7:00 AM. Meet at your Ward Office.
              </p>
              <div className="flex items-center gap-4 text-xs text-swachh-200">
                <span className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  Every Thursday
                </span>
                <span className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5" />
                  7:00 AM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Title */}
        <div className="flex items-center gap-3 my-5">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          <span className="text-sm text-gray-500 font-semibold uppercase tracking-wide">Recent Updates</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
        </div>

        {/* Announcements */}
        <div className="space-y-4">
          {announcements.map((item) => {
            const styles = typeStyles[item.type];
            return (
              <div
                key={item.id}
                className={`${styles.bg} ${styles.border} bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl ${styles.iconBg} flex items-center justify-center shrink-0 shadow-md`}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-bold ${styles.title} mb-2`}>{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 leading-relaxed">{item.content}</p>
                    <div className="flex items-center gap-3 text-xs">
                      <span className={`flex items-center gap-1 ${styles.badge} px-3 py-1 rounded-full font-medium`}>
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(item.date)}
                      </span>
                      {item.type === 'event' && (
                        <span className="flex items-center gap-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" />
                          7:00 AM
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mt-6 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-swachh-100 flex items-center justify-center">
              <Shield className="w-5 h-5 text-swachh-600" />
            </div>
            <h3 className="font-bold text-gray-800">Need More Information?</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Contact the Dhrangadhra Nagarpalika office for any queries related to announcements.
          </p>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-3 bg-gray-50 px-4 rounded-xl">
              <span className="text-gray-600 text-sm">Office Address</span>
              <span className="font-semibold text-gray-800 text-sm">Municipal Office, Dhrangadhra</span>
            </div>
            <div className="flex justify-between items-center py-3 bg-gray-50 px-4 rounded-xl">
              <span className="text-gray-600 text-sm">Phone</span>
              <span className="font-semibold text-swachh-600 text-sm">1800-XXX-XXX</span>
            </div>
            <div className="flex justify-between items-center py-3 bg-gray-50 px-4 rounded-xl">
              <span className="text-gray-600 text-sm">Office Hours</span>
              <span className="font-semibold text-gray-800 text-sm">10:00 AM - 6:00 PM</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
