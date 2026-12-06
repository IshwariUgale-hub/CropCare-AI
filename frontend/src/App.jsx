
import { useState } from 'react'
import {
  Sprout,
  LayoutDashboard,
  ScanSearch,
  History as HistoryIcon,
  ChartNoAxesCombined,
  CloudSun,
  UserRound,
  Settings as SettingsIcon,
  Bell,
  Search,
  Menu,
  X,
  Leaf,
  AlertCircle,
  ArrowUpRight,
  Plus,
  ChevronRight,
  Droplets,
  Wind,
  Sun,
  CalendarDays,
  Download,
  Activity,
} from 'lucide-react'

import DiseaseDetection from './pages/DiseaseDetection'
import History from './pages/History'
import CropStatistics from './pages/CropStatistics'
import Weather from './pages/Weather'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

import Landing from './components/Landing'


const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Disease Detection', icon: ScanSearch },
  { name: 'Detection History', icon: HistoryIcon },
  { name: 'Crop Statistics', icon: ChartNoAxesCombined },
  { name: 'Weather', icon: CloudSun },
]

const stats = [
  {
    title: 'Total Scans',
    value: '128',
    change: '+12%',
    icon: ScanSearch,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Healthy Crops',
    value: '96',
    change: '+8%',
    icon: Leaf,
    color: 'bg-green-50 text-green-700',
  },
  {
    title: 'Diseases Detected',
    value: '24',
    change: 'Needs attention',
    icon: AlertCircle,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Reports Generated',
    value: '18',
    change: '+5 this week',
    icon: Download,
    color: 'bg-purple-50 text-purple-600',
  },
]

const detections = [
  {
    crop: 'Tomato',
    disease: 'Early Blight',
    date: '06 Dec 2026',
    status: 'Disease Detected',
    color: 'bg-orange-50 text-orange-700',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=100&q=80',
  },
  {
    crop: 'Potato',
    disease: 'Healthy Leaf',
    date: '05 Dec 2026',
    status: 'Healthy',
    color: 'bg-green-50 text-green-700',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=100&q=80',
  },
  {
    crop: 'Corn',
    disease: 'Common Rust',
    date: '04 Dec 2026',
    status: 'Disease Detected',
    color: 'bg-orange-50 text-orange-700',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=100&q=80',
  },
]

const weeklyActivity = [
  { day: 'Mon', scans: 35 },
  { day: 'Tue', scans: 55 },
  { day: 'Wed', scans: 42 },
  { day: 'Thu', scans: 75 },
  { day: 'Fri', scans: 60 },
  { day: 'Sat', scans: 90 },
  { day: 'Sun', scans: 48 },
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [showDashboard, setShowDashboard] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Show Landing Page first
  if (!showDashboard) {
    return (
      <Landing
        onAuthSuccess={() => setShowDashboard(true)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#f6f8f5] text-[#193b2b]">

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>

        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-700 p-2.5 text-white">
              <Sprout size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">CropCare AI</h1>
              <p className="text-[10px] font-semibold tracking-[2px] text-gray-400">
                SMART FARMING
              </p>
            </div>
          </div>
          <button
            className="text-gray-500 lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-4 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.name)
                    setMenuOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${active
                    ? 'bg-green-700 text-white shadow-md shadow-green-900/10'
                    : 'text-gray-500 hover:bg-green-50 hover:text-green-800'
                    }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {active && <ChevronRight size={16} className="ml-auto" />}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto px-4 pb-6">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            Preferences
          </p>

          <button
            onClick={() => setActivePage('Profile')}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${activePage === 'Profile' ? 'bg-green-50 text-green-800' : 'text-gray-500 hover:bg-gray-50'
              }`}
          >
            <UserRound size={19} /> My Profile
          </button>

          <button
            onClick={() => setActivePage('Settings')}
            className={`mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${activePage === 'Settings' ? 'bg-green-50 text-green-800' : 'text-gray-500 hover:bg-gray-50'
              }`}
          >
            <SettingsIcon size={19} /> Settings
          </button>

          <div className="mt-7 rounded-2xl bg-green-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-green-800">
              <Sprout size={18} />
              <span className="text-sm font-bold">CropCare AI</span>
            </div>
            <p className="text-xs leading-5 text-green-700">
              Helping farmers make smarter decisions through AI-powered crop health monitoring.
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-64">

        {/* Top navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/95 px-5 backdrop-blur md:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-bold">{activePage}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-4 py-2.5 md:flex">
              <Search size={17} className="text-gray-400" />
              <input
                placeholder="Search anything..."
                className="w-36 bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <button
              className="relative rounded-xl p-2.5 text-gray-500 hover:bg-green-50"
              aria-label="Notifications"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            <div className="flex items-center gap-3 border-l border-gray-100 pl-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
                F
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold">Farmer</p>
                <p className="text-xs text-gray-400">Farm Owner</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard body */}


        {activePage === 'Disease Detection' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <DiseaseDetection />
          </div>
        ) : activePage === 'Detection History' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <History />
          </div>
        ) : activePage === 'Crop Statistics' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <CropStatistics />
          </div>
        ) : activePage === 'Weather' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <Weather />
          </div>
        ) : activePage === 'Profile' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <Profile onLogout={() => {
              setActivePage('Dashboard')
              setShowDashboard(false)
            }} />
          </div>
        ) : activePage === 'Settings' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <Settings />
          </div>
        ) : (


          // Keep your existing Dashboard JSX here

          <div className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8">

            {/* Welcome */}
            <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
                  <Sun size={17} /> Your smart farming companion
                </p>
                <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                  Welcome back, Farmer! 🌱
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                  Monitor your crops and keep your farm healthy.
                </p>
              </div>

              <button
                onClick={() => setActivePage('Disease Detection')}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-800"
              >
                <Plus size={19} />
                New Disease Detection
              </button>
            </section>

            {/* Statistics cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-3 ${stat.color}`}>
                        <Icon size={22} />
                      </div>
                      <ArrowUpRight size={19} className="text-gray-300" />
                    </div>

                    <p className="mt-5 text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <div className="mt-1 flex items-end justify-between gap-2">
                      <h3 className="text-3xl font-bold">{stat.value}</h3>
                      <span className="pb-1 text-xs font-medium text-green-700">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                )
              })}
            </section>

            {/* Main grid */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

              {/* Activity chart */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold">Detection Activity</h3>
                    <p className="mt-1 text-xs text-gray-400">
                      Weekly crop scanning overview
                    </p>
                  </div>
                  <span className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">
                    <CalendarDays size={15} /> This Week
                  </span>
                </div>

                <div className="mt-8 flex h-52 items-end justify-between gap-3 border-b border-gray-100 px-1">
                  {weeklyActivity.map((item) => (
                    <div
                      key={item.day}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                    >
                      <span className="text-[10px] font-medium text-gray-400">
                        {item.scans}
                      </span>
                      <div
                        className="w-full max-w-10 rounded-t-lg bg-green-600 transition hover:bg-green-800"
                        style={{ height: `${item.scans}%` }}
                      />
                      <span className="text-xs text-gray-400">{item.day}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
                  <span className="h-2.5 w-2.5 rounded-sm bg-green-600" />
                  Number of scans
                </div>
              </div>

              {/* Weather card */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-800 to-green-600 p-6 text-white shadow-sm">
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-100">
                        Weather Overview
                      </p>
                      <p className="mt-1 text-xs text-green-200">
                        Your farm location
                      </p>
                    </div>
                    <CloudSun size={32} className="text-yellow-200" />
                  </div>

                  <div className="mt-7 flex items-center gap-4">
                    <Sun size={55} className="text-yellow-200" />
                    <div>
                      <h3 className="text-5xl font-light">28°</h3>
                      <p className="mt-1 text-sm text-green-100">Partly Cloudy</p>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/20 pt-5">
                    <div className="flex items-center gap-2">
                      <Droplets size={19} />
                      <div>
                        <p className="text-xs text-green-100">Humidity</p>
                        <p className="text-sm font-semibold">65%</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Wind size={19} />
                      <div>
                        <p className="text-xs text-green-100">Wind Speed</p>
                        <p className="text-sm font-semibold">12 km/h</p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-[10px] text-green-200">
                    Sample weather data – API integration pending
                  </p>
                </div>
                <div className="absolute -bottom-16 -right-12 h-48 w-48 rounded-full border-[30px] border-white/5" />
              </div>
            </section>

            {/* Recent detections */}
            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
                <div>
                  <h3 className="font-bold">Recent Disease Detections</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Your latest crop health reports
                  </p>
                </div>

                <button
                  onClick={() => setActivePage('Detection History')}
                  className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-900"
                >
                  View All <ChevronRight size={17} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-400">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Crop</th>
                      <th className="px-6 py-4 font-semibold">Diagnosis</th>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {detections.map((item) => (
                      <tr key={item.crop} className="border-t border-gray-50 hover:bg-gray-50/70">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.crop}
                              className="h-11 w-11 rounded-xl object-cover"
                            />
                            <span className="text-sm font-semibold">{item.crop}</span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-600">
                          {item.disease}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-500">
                          {item.date}
                        </td>

                        <td className="px-6 py-4">
                          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${item.color}`}>
                            {item.status}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <button className="text-sm font-semibold text-green-700 hover:underline">
                            View Report
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Footer */}
            <footer className="flex flex-col justify-between gap-2 border-t border-gray-200 py-5 text-xs text-gray-400 sm:flex-row">
              <p>© 2026 CropCare AI. Smart farming, healthier crops.</p>
              <p className="flex items-center gap-1">
                <Activity size={14} /> Powered by AI & Machine Learning
              </p>
            </footer>

          </div>

        )}
      </main>
    </div>
  )
}

export default App
