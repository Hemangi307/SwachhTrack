import { useState } from 'react';
import {
  Truck,
  Clock,
  MapPin,
  Bell,
  CheckCircle,
  AlertCircle,
  Phone,
  Navigation,
  Calendar,
  ArrowLeft,
  User,
  MapPinned,
  RefreshCw,
} from 'lucide-react';

interface Ward {
  id: number;
  name: string;
  area: string;
}

interface VehicleTrackingPageProps {
  selectedWard: number | null;
  wards: Ward[];
  onWardChange: (wardId: number | null) => void;
}

const vehicleData: Record<number, {
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  status: string;
  currentLocation: string;
  nextStop: string;
  eta: string;
  progress: number;
  lastUpdated: string;
}[]> = {
  1: [{ vehicleNumber: 'GJ-12-AB-1234', driverName: 'Ramesh Kumar', driverPhone: '9876543210', status: 'on-route', currentLocation: 'Near Railway Station Gate 2', nextStop: 'Ward 1 - Station Road', eta: '15 mins', progress: 45, lastUpdated: '2 mins ago' }],
  2: [{ vehicleNumber: 'GJ-12-CD-5678', driverName: 'Suresh Patel', driverPhone: '9876543211', status: 'arriving', currentLocation: 'Main Market Chowk', nextStop: 'Ward 2 - Market Area', eta: '5 mins', progress: 85, lastUpdated: '1 min ago' }],
  3: [{ vehicleNumber: 'GJ-12-EF-9012', driverName: 'Mohan Singh', driverPhone: '9876543212', status: 'completed', currentLocation: 'Ward 3 - Completed', nextStop: 'Moving to Ward 4', eta: 'Done', progress: 100, lastUpdated: '10 mins ago' }],
  4: [{ vehicleNumber: 'GJ-12-GH-3456', driverName: 'Amit Shah', driverPhone: '9876543213', status: 'on-route', currentLocation: 'Sardar Patel Road', nextStop: 'Ward 4 - Hospital Area', eta: '20 mins', progress: 30, lastUpdated: '3 mins ago' }],
  5: [{ vehicleNumber: 'GJ-12-IJ-7890', driverName: 'Vijay Kumar', driverPhone: '9876543214', status: 'arriving', currentLocation: 'Civil Hospital Gate', nextStop: 'Ward 5 - Residential Area', eta: '8 mins', progress: 75, lastUpdated: '1 min ago' }],
  6: [{ vehicleNumber: 'GJ-12-KL-1234', driverName: 'Deepak Jain', driverPhone: '9876543215', status: 'on-route', currentLocation: 'Industries Gate 1', nextStop: 'Ward 6 - Industrial Zone', eta: '25 mins', progress: 25, lastUpdated: '4 mins ago' }],
  7: [{ vehicleNumber: 'GJ-12-MN-5678', driverName: 'Nitin Mehta', driverPhone: '9876543216', status: 'completed', currentLocation: 'Morbi Road Complete', nextStop: 'Returning to Depot', eta: 'Done', progress: 100, lastUpdated: '15 mins ago' }],
  8: [{ vehicleNumber: 'GJ-12-OP-9012', driverName: 'Rajesh Verma', driverPhone: '9876543217', status: 'on-route', currentLocation: 'Santalpur Road Sector', nextStop: 'Ward 8 - Santalpur Area', eta: '30 mins', progress: 20, lastUpdated: '5 mins ago' }],
  9: [{ vehicleNumber: 'GJ-12-QR-3456', driverName: 'Kiran Desai', driverPhone: '9876543218', status: 'arriving', currentLocation: 'Old City Centre', nextStop: 'Ward 9 - Old City', eta: '10 mins', progress: 70, lastUpdated: '2 mins ago' }],
};

const statusConfig = {
  'on-route': {
    label: 'On Route',
    gradient: 'from-blue-500 to-blue-600',
    bgColor: 'bg-gradient-to-r from-blue-50 to-white',
    textColor: 'text-blue-700',
    borderColor: 'border-l-4 border-l-blue-500',
    icon: Truck,
    animation: 'animate-pulse',
    badge: 'bg-blue-100 text-blue-700',
  },
  'arriving': {
    label: 'Arriving Soon',
    gradient: 'from-amber-500 to-orange-500',
    bgColor: 'bg-gradient-to-r from-amber-50 to-white',
    textColor: 'text-amber-700',
    borderColor: 'border-l-4 border-l-amber-500',
    icon: Clock,
    animation: 'animate-bounce',
    badge: 'bg-amber-100 text-amber-700',
  },
  'completed': {
    label: 'Collection Complete',
    gradient: 'from-swachh-500 to-swachh-600',
    bgColor: 'bg-gradient-to-r from-swachh-50 to-white',
    textColor: 'text-swachh-700',
    borderColor: 'border-l-4 border-l-swachh-500',
    icon: CheckCircle,
    animation: '',
    badge: 'bg-swachh-100 text-swachh-700',
  },
};

const wardStatusColors: Record<number, string> = {
  1: 'from-blue-500 to-blue-600',
  2: 'from-amber-500 to-amber-600',
  3: 'from-swachh-500 to-swachh-600',
  4: 'from-blue-500 to-blue-600',
  5: 'from-amber-500 to-amber-600',
  6: 'from-blue-500 to-blue-600',
  7: 'from-swachh-500 to-swachh-600',
  8: 'from-blue-500 to-blue-600',
  9: 'from-amber-500 to-amber-600',
};

export default function VehicleTrackingPage({ selectedWard, wards, onWardChange }: VehicleTrackingPageProps) {
  const [notifyEnabled, setNotifyEnabled] = useState<number[]>([]);

  const selectedWardData = selectedWard ? wards.find((w) => w.id === selectedWard) : null;
  const vehicleInfo = selectedWard ? vehicleData[selectedWard] : null;

  const toggleNotify = (wardId: number) => {
    setNotifyEnabled((prev) =>
      prev.includes(wardId) ? prev.filter((id) => id !== wardId) : [...prev, wardId]
    );
  };

  const getStatusInfo = (status: keyof typeof statusConfig) => statusConfig[status];

  const handleBackToWards = () => {
    onWardChange(null);
  };

  const handleSelectWard = (wardId: number) => {
    onWardChange(wardId);
  };

  if (!selectedWard || !vehicleInfo) {
    return (
      <div className="page-container pb-28">
        <header className="bg-gradient-to-br from-swachh-700 via-swachh-600 to-swachh-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Vehicle Tracking</h1>
              <p className="text-swachh-200 text-sm">Select your ward to track vehicles</p>
            </div>
          </div>
        </header>

        <main className="px-4 -mt-5">
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-swachh-600" />
              <h2 className="font-bold text-gray-800">Select Your Ward</h2>
            </div>
            <p className="text-sm text-gray-500 mb-5">
              Click on a ward card below to view real-time vehicle tracking information.
            </p>

            <div className="grid grid-cols-3 gap-3">
              {wards.map((ward) => (
                <button
                  key={ward.id}
                  onClick={() => handleSelectWard(ward.id)}
                  className="relative bg-white rounded-xl shadow-md border-2 border-gray-100 p-3 text-center hover:border-swachh-400 hover:shadow-lg transition-all duration-200 active:scale-95"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${wardStatusColors[ward.id]} flex items-center justify-center mx-auto mb-2 shadow-sm`}>
                    <span className="text-white font-bold text-lg">{ward.id}</span>
                  </div>
                  <p className="font-semibold text-gray-800 text-sm">{ward.name}</p>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{ward.area}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-white rounded-2xl p-5 mt-4 border border-blue-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                <AlertCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">How to Track</h3>
                <p className="text-sm text-gray-600">
                  Select your ward to see real-time vehicle location, driver details, and estimated arrival time.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-swachh-700 via-swachh-600 to-swachh-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative">
          <button
            onClick={handleBackToWards}
            className="flex items-center gap-2 text-swachh-200 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Wards</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{selectedWardData?.name}</h1>
              <p className="text-swachh-200 text-sm">{selectedWardData?.area}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-5">
        <div className="space-y-4">
          {vehicleInfo.map((vehicle, index) => {
            const statusInfo = getStatusInfo(vehicle.status as keyof typeof statusConfig);
            const StatusIcon = statusInfo.icon;

            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
                {/* Vehicle Number */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-swachh-100 flex items-center justify-center">
                      <Truck className="w-6 h-6 text-swachh-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Vehicle Number</p>
                      <p className="font-bold text-gray-800">{vehicle.vehicleNumber}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <RefreshCw className="w-3 h-3" />
                      {vehicle.lastUpdated}
                    </div>
                  </div>
                </div>

                {/* Status Banner */}
                <div className={`${statusInfo.bgColor} ${statusInfo.borderColor} rounded-xl p-4 mb-4`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${statusInfo.gradient} flex items-center justify-center shadow-md ${statusInfo.animation}`}>
                      <StatusIcon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className={`font-bold text-lg ${statusInfo.textColor}`}>{statusInfo.label}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`${statusInfo.badge} px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}>
                          <Clock className="w-3.5 h-3.5" />
                          ETA: {vehicle.eta}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Collection Progress</span>
                      <span className="font-semibold">{vehicle.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${statusInfo.gradient} transition-all duration-500`}
                        style={{ width: `${vehicle.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Driver Info */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl mb-3">
                  <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Driver Details</p>
                    <p className="font-semibold text-gray-800">{vehicle.driverName}</p>
                    <a
                      href={`tel:${vehicle.driverPhone}`}
                      className="inline-flex items-center gap-2 text-sm text-swachh-600 font-semibold mt-2 bg-swachh-50 px-3 py-1.5 rounded-full hover:bg-swachh-100 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {vehicle.driverPhone}
                    </a>
                  </div>
                </div>

                {/* Current Location */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl mb-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <Navigation className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Current Location</p>
                    <p className="font-semibold text-gray-800">{vehicle.currentLocation}</p>
                  </div>
                </div>

                {/* Next Stop */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl mb-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                    <MapPinned className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Next Stop</p>
                    <p className="font-semibold text-gray-800">{vehicle.nextStop}</p>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-6 text-center border-2 border-dashed border-gray-300 mb-4">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 font-medium">Map Integration</p>
                  <p className="text-xs text-gray-500 mt-1">Google Maps will be integrated here</p>
                </div>

                {/* Notify Button */}
                <button
                  onClick={() => toggleNotify(selectedWard)}
                  className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold transition-all duration-300 ${
                    notifyEnabled.includes(selectedWard)
                      ? 'bg-gradient-to-r from-swachh-600 to-swachh-700 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-swachh-50 hover:text-swachh-700'
                  }`}
                >
                  <Bell className={`w-5 h-5 ${notifyEnabled.includes(selectedWard) ? 'animate-bounce' : ''}`} />
                  {notifyEnabled.includes(selectedWard) ? 'Notification Enabled' : 'Notify Me on Arrival'}
                </button>

                {notifyEnabled.includes(selectedWard) && (
                  <div className="flex items-center gap-3 p-4 bg-swachh-50 rounded-xl border border-swachh-200 mt-3">
                    <CheckCircle className="w-5 h-5 text-swachh-600 shrink-0" />
                    <p className="text-sm text-swachh-700 font-medium">
                      You will receive a notification when the vehicle arrives at your location.
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {/* Collection Schedule */}
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
              <h3 className="font-bold text-gray-800">Today's Schedule</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-3 px-4 bg-gradient-to-r from-amber-50 to-white rounded-xl">
                <span className="text-gray-600 font-medium">Morning Collection</span>
                <span className="font-semibold text-gray-800 bg-white px-3 py-1 rounded-full text-sm shadow-sm">7:00 AM - 11:00 AM</span>
              </div>
              <div className="flex justify-between items-center py-3 px-4 bg-gradient-to-r from-blue-50 to-white rounded-xl">
                <span className="text-gray-600 font-medium">Evening Collection</span>
                <span className="font-semibold text-gray-800 bg-white px-3 py-1 rounded-full text-sm shadow-sm">5:00 PM - 8:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-3 px-4 bg-gradient-to-r from-swachh-50 to-white rounded-xl">
                <span className="text-gray-600 font-medium">Special Pickup</span>
                <span className="font-semibold text-swachh-700 bg-white px-3 py-1 rounded-full text-sm shadow-sm">On Request</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
