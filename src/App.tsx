import { useState } from 'react';
import {
  Home,
  Truck,
  MessageSquareWarning,
  History,
  HelpCircle,
  Building,
  Bell,
  Menu,
  X,
  Rocket,
} from 'lucide-react';
import HomePage from './components/HomePage';
import VehicleTrackingPage from './components/VehicleTrackingPage';
import ComplaintPage from './components/ComplaintPage';
import ComplaintHistoryPage from './components/ComplaintHistoryPage';
import QueriesPage from './components/QueriesPage';
import FAQPage from './components/FAQPage';
import AboutPage from './components/AboutPage';
import NotificationsPage from './components/NotificationsPage';
import FutureScopePage from './components/FutureScopePage';

type Page = 'home' | 'tracking' | 'complaint' | 'history' | 'queries' | 'faq' | 'about' | 'notifications' | 'future';

const wards = [
  { id: 1, name: 'Ward 1', area: 'Railway Station Area' },
  { id: 2, name: 'Ward 2', area: 'Market Area' },
  { id: 3, name: 'Ward 3', area: 'Station Road' },
  { id: 4, name: 'Ward 4', area: 'Sardar Patel Road' },
  { id: 5, name: 'Ward 5', area: 'Civil Hospital Area' },
  { id: 6, name: 'Ward 6', area: 'Industries Area' },
  { id: 7, name: 'Ward 7', area: 'Morbi Road' },
  { id: 8, name: 'Ward 8', area: 'Santalpur Road' },
  { id: 9, name: 'Ward 9', area: 'Old City Area' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedWard, setSelectedWard] = useState<number | null>(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleWardSelect = (wardId: number) => {
    setSelectedWard(wardId);
    setCurrentPage('tracking');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage wards={wards} onWardSelect={handleWardSelect} />;
      case 'tracking':
        return (
          <VehicleTrackingPage
            selectedWard={selectedWard}
            wards={wards}
            onWardChange={setSelectedWard}
          />
        );
      case 'complaint':
        return <ComplaintPage wards={wards} />;
      case 'history':
        return <ComplaintHistoryPage />;
      case 'queries':
        return <QueriesPage />;
      case 'faq':
        return <FAQPage />;
      case 'about':
        return <AboutPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'future':
        return <FutureScopePage />;
      default:
        return <HomePage wards={wards} onWardSelect={handleWardSelect} />;
    }
  };

  const mainNavItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tracking', label: 'Tracking', icon: Truck },
    { id: 'complaint', label: 'Complaint', icon: MessageSquareWarning },
    { id: 'history', label: 'History', icon: History },
    { id: 'queries', label: 'Queries', icon: HelpCircle },
  ];

  const moreNavItems = [
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'about', label: 'About', icon: Building },
    { id: 'notifications', label: 'Alerts', icon: Bell },
    { id: 'future', label: 'Future', icon: Rocket },
  ];

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative">
      {renderPage()}

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowMobileMenu(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-w-md mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800 text-lg">More Pages</h3>
              <button
                onClick={() => setShowMobileMenu(false)}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {moreNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id as Page);
                    setShowMobileMenu(false);
                  }}
                  className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
                    currentPage === item.id
                      ? 'bg-swachh-100 text-swachh-700'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200 shadow-xl z-40">
        <div className="max-w-md mx-auto">
          {/* Main Nav Items */}
          <div className="flex justify-around py-2 px-2">
            {mainNavItems.map((item) => (
              <NavButton
                key={item.id}
                icon={<item.icon size={22} />}
                label={item.label}
                active={currentPage === item.id}
                onClick={() => setCurrentPage(item.id as Page)}
              />
            ))}
            {/* More Button */}
            <button
              onClick={() => setShowMobileMenu(true)}
              className="flex flex-col items-center gap-1.5 px-3 py-2.5 rounded-2xl text-gray-400 hover:text-swachh-600 hover:bg-gray-50 transition-all"
            >
              <Menu size={22} />
              <span className="text-xs font-semibold">More</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

function NavButton({ icon, label, active, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 px-3 py-2.5 rounded-2xl transition-all duration-300 ${
        active
          ? 'text-swachh-600 bg-gradient-to-b from-swachh-50 to-swachh-100 shadow-sm'
          : 'text-gray-400 hover:text-swachh-600 hover:bg-gray-50'
      }`}
    >
      <div className={`${active ? 'transform scale-110' : ''} transition-transform duration-200`}>
        {icon}
      </div>
      <span className={`text-xs font-semibold ${active ? 'text-swachh-700' : ''}`}>{label}</span>
      {active && <div className="w-1 h-1 bg-swachh-500 rounded-full mt-0.5"></div>}
    </button>
  );
}
