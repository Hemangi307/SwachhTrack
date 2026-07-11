import { useState } from 'react';
import {
  History,
  Search,
  Calendar,
  MapPin,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  Filter,
} from 'lucide-react';

interface Complaint {
  id: string;
  date: string;
  ward: string;
  wardId: number;
  type: string;
  status: 'resolved' | 'in-progress' | 'pending';
  description: string;
}

const dummyComplaints: Complaint[] = [
  {
    id: 'CMP-2026-001',
    date: '2026-07-05',
    ward: 'Ward 1 - Railway Station Area',
    wardId: 1,
    type: 'Garbage not collected',
    status: 'resolved',
    description: 'Garbage collection vehicle did not come to our street on scheduled time.',
  },
  {
    id: 'CMP-2026-002',
    date: '2026-07-04',
    ward: 'Ward 2 - Market Area',
    wardId: 2,
    type: 'Overflowing bin',
    status: 'in-progress',
    description: 'Garbage bin near the market is overflowing and needs immediate attention.',
  },
  {
    id: 'CMP-2026-003',
    date: '2026-07-03',
    ward: 'Ward 3 - Station Road',
    wardId: 3,
    type: 'Street not cleaned',
    status: 'pending',
    description: 'Street near station road has not been cleaned for 3 days.',
  },
  {
    id: 'CMP-2026-004',
    date: '2026-07-02',
    ward: 'Ward 4 - Sardar Patel Road',
    wardId: 4,
    type: 'Damaged garbage bin',
    status: 'resolved',
    description: 'The garbage bin in our area is damaged and needs replacement.',
  },
  {
    id: 'CMP-2026-005',
    date: '2026-07-01',
    ward: 'Ward 5 - Civil Hospital Area',
    wardId: 5,
    type: 'Missed collection',
    status: 'in-progress',
    description: 'Vehicle missed our house twice this week.',
  },
  {
    id: 'CMP-2026-006',
    date: '2026-06-30',
    ward: 'Ward 6 - Industries Area',
    wardId: 6,
    type: 'Staff behavior issue',
    status: 'resolved',
    description: 'Collection staff behavior was inappropriate during collection.',
  },
];

const statusConfig = {
  resolved: {
    label: 'Resolved',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-200',
  },
  'in-progress': {
    label: 'In Progress',
    icon: Clock,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    borderColor: 'border-amber-200',
  },
  pending: {
    label: 'Pending',
    icon: AlertCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-200',
  },
};

export default function ComplaintHistoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredComplaints = dummyComplaints.filter((complaint) => {
    const matchesSearch = complaint.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.ward.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || complaint.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
  };

  return (
    <div className="page-container pb-28">
      <header className="bg-gradient-to-br from-swachh-700 via-swachh-600 to-swachh-800 text-white pt-6 pb-8 px-5 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Complaint History</h1>
            <p className="text-swachh-200 text-sm">Track your submitted complaints</p>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-5">
        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Complaint ID..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-swachh-500 focus:ring-4 focus:ring-swachh-100 transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-xl border-2 transition-all ${
                showFilters ? 'bg-swachh-100 border-swachh-500' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl">
              <p className="text-sm font-semibold text-gray-700 mb-3">Filter by Status</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filterStatus === 'all'
                      ? 'bg-swachh-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200'
                  }`}
                >
                  All
                </button>
                {Object.entries(statusConfig).map(([key, config]) => (
                  <button
                    key={key}
                    onClick={() => setFilterStatus(key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filterStatus === key
                        ? 'bg-swachh-600 text-white'
                        : 'bg-white text-gray-600 border border-gray-200'
                    }`}
                  >
                    {config.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-500 mt-4 mb-3">
          Showing {filteredComplaints.length} of {dummyComplaints.length} complaints
        </p>

        {/* Complaint Cards */}
        {filteredComplaints.length > 0 ? (
          <div className="space-y-4">
            {filteredComplaints.map((complaint) => {
              const statusInfo = statusConfig[complaint.status];
              const StatusIcon = statusInfo.icon;

              return (
                <div
                  key={complaint.id}
                  className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-swachh-100 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-swachh-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{complaint.id}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                          <Calendar className="w-3 h-3" />
                          {formatDate(complaint.date)}
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full ${statusInfo.bgColor} ${statusInfo.borderColor} border`}>
                      <StatusIcon className={`w-4 h-4 ${statusInfo.color}`} />
                      <span className={`text-xs font-semibold ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Ward</p>
                        <p className="text-sm text-gray-800">{complaint.ward}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Complaint Type</p>
                        <p className="text-sm text-gray-800">{complaint.type}</p>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl mt-2">
                      <p className="text-xs text-gray-500 font-medium mb-1">Description</p>
                      <p className="text-sm text-gray-700">{complaint.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">No Complaints Found</h3>
            <p className="text-gray-500 text-sm">
              {searchQuery
                ? `No complaints matching "${searchQuery}"`
                : 'No complaints match the selected filters'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
