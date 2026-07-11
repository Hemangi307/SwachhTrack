import {
  Bell,
  Truck,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  Info,
  Sparkles,
} from 'lucide-react';

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  type: 'vehicle' | 'reminder' | 'alert' | 'info' | 'success';
  read: boolean;
}

const notifications: Notification[] = [
  {
    id: 1,
    title: 'Vehicle Arriving Soon',
    message: 'Garbage collection vehicle will arrive at Ward 1 in 10 minutes. Please keep your waste ready.',
    time: '5 mins ago',
    type: 'vehicle',
    read: false,
  },
  {
    id: 2,
    title: 'Thursday Special Cleaning Drive',
    message: 'Join us tomorrow for Samooh Safai Abhiyan at 7:00 AM. Meet at your ward office. Certificates will be awarded to participants.',
    time: '2 hours ago',
    type: 'reminder',
    read: false,
  },
  {
    id: 3,
    title: 'Collection Delay Notice',
    message: 'Due to heavy rain, garbage collection in Ward 3 and Ward 4 is temporarily delayed. Normal service will resume shortly.',
    time: '4 hours ago',
    type: 'alert',
    read: true,
  },
  {
    id: 4,
    title: 'Holiday Announcement',
    message: 'Municipal office will remain closed on 15th August for Independence Day celebrations. Emergency services will continue.',
    time: 'Yesterday',
    type: 'info',
    read: true,
  },
  {
    id: 5,
    title: 'Complaint Resolved',
    message: 'Your complaint CMP-2026-001 regarding missed collection has been resolved. Thank you for your patience.',
    time: 'Yesterday',
    type: 'success',
    read: true,
  },
  {
    id: 6,
    title: 'New Route Update',
    message: 'Vehicle route for Ward 7 has been optimized for faster collection. Check tracking for updated timings.',
    time: '2 days ago',
    type: 'vehicle',
    read: true,
  },
  {
    id: 7,
    title: 'Swachh Survekshan 2026',
    message: 'Dhrangadhra is participating in Swachh Survekshan 2026. Help us achieve a better ranking by maintaining cleanliness.',
    time: '3 days ago',
    type: 'info',
    read: true,
  },
  {
    id: 8,
    title: 'Plastic Ban Reminder',
    message: 'Single-use plastic is banned in Dhrangadhra. Please use eco-friendly alternatives. Fines apply for violations.',
    time: '1 week ago',
    type: 'alert',
    read: true,
  },
];

const typeConfig = {
  vehicle: {
    icon: Truck,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    borderColor: 'border-l-4 border-l-blue-500',
  },
  reminder: {
    icon: Calendar,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    borderColor: 'border-l-4 border-l-purple-500',
  },
  alert: {
    icon: AlertTriangle,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    borderColor: 'border-l-4 border-l-amber-500',
  },
  info: {
    icon: Info,
    color: 'text-swachh-600',
    bgColor: 'bg-swachh-100',
    borderColor: 'border-l-4 border-l-swachh-500',
  },
  success: {
    icon: CheckCircle,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    borderColor: 'border-l-4 border-l-emerald-500',
  },
};

export default function NotificationsPage() {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm relative">
              <Bell className="w-6 h-6" />
              {unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </div>
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold">Notifications</h1>
              <p className="text-amber-200 text-sm">Stay informed about updates</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-5">
        {/* Unread Count Banner */}
        {unreadCount > 0 && (
          <div className="bg-gradient-to-r from-amber-100 to-amber-50 rounded-2xl p-4 border border-amber-200 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-800">{unreadCount} New Notifications</p>
                <p className="text-sm text-gray-600">You have unread messages</p>
              </div>
            </div>
          </div>
        )}

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification) => {
            const config = typeConfig[notification.type];
            const Icon = config.icon;

            return (
              <div
                key={notification.id}
                className={`bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden ${
                  !notification.read ? 'border-l-4 border-l-blue-500' : config.borderColor
                }`}
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl ${config.bgColor} flex items-center justify-center shrink-0`}>
                      <Icon className={`w-5 h-5 ${config.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-semibold ${!notification.read ? 'text-gray-800' : 'text-gray-700'}`}>
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed mb-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" />
                        <span>{notification.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        <div className="text-center py-6">
          <button className="text-swachh-600 text-sm font-semibold hover:text-swachh-700 transition-colors">
            Load More Notifications
          </button>
        </div>
      </main>
    </div>
  );
}
