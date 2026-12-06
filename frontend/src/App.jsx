
import { useState, useEffect } from 'react'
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
  Sun,
  CalendarDays,
  Activity,
} from 'lucide-react'

import DiseaseDetection from './pages/DiseaseDetection'
import History from './pages/History'
import CropStatistics from './pages/CropStatistics'
import Weather from './pages/Weather'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Landing from './components/Landing'
import { formatDateByPreference, translate } from './utils/preferences'

const API_BASE = 'http://127.0.0.1:8000'

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Disease Detection', icon: ScanSearch },
  { name: 'Detection History', icon: HistoryIcon },
  { name: 'Crop Statistics', icon: ChartNoAxesCombined },
  { name: 'Weather', icon: CloudSun },
]

const getDetectionImageUrl = (imagePath) => {
  if (!imagePath) return ''

  if (imagePath.startsWith('http')) return imagePath

  const filename = imagePath.split(/[\\/]/).pop()
  return `${API_BASE}/uploads/detections/${filename}`
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const [authUser, setAuthUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null
    } catch {
      return null
    }
  })

  const [showDashboard, setShowDashboard] = useState(
    () => Boolean(localStorage.getItem('access_token'))
  )

  // Global theme
  const [appTheme, setAppTheme] = useState('Light')
  const [appPreferences, setAppPreferences] = useState({ theme: 'Light', language: 'English', dateFormat: 'DD/MM/YYYY', emailNotifications: true, diseaseAlerts: true, weatherAlerts: true, weeklyReports: false, appUpdates: true, confidence: 70 })
  const [notifications, setNotifications] = useState([])
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [themeLoading, setThemeLoading] = useState(true)

  // Dashboard data
  const [dashboardStats, setDashboardStats] = useState({
    total_detections: 0,
    healthy_detections: 0,
    diseased_detections: 0,
    average_confidence: 0,
  })

  const [recentDetections, setRecentDetections] = useState([])
  const [weeklyActivity, setWeeklyActivity] = useState([])
  const [dashboardLoading, setDashboardLoading] = useState(true)
  const [dashboardError, setDashboardError] = useState('')

  // Authentication
  const handleAuthSuccess = (data) => {
    localStorage.setItem('access_token', data.access_token)
    localStorage.setItem('user', JSON.stringify(data.user))

    setAuthUser(data.user)
    setShowDashboard(true)
    setActivePage('Dashboard')
    setAppTheme('Light')
    setThemeLoading(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')

    setAuthUser(null)
    setActivePage('Dashboard')
    setShowDashboard(false)
    setAppTheme('Light')
    setAppPreferences({ theme: 'Light', language: 'English', dateFormat: 'DD/MM/YYYY', emailNotifications: true, diseaseAlerts: true, weatherAlerts: true, weeklyReports: false, appUpdates: true, confidence: 70 })
    setNotifications([])
    localStorage.removeItem('cropcare_preferences')
    setThemeLoading(false)
    setMenuOpen(false)
  }

  // Fetch saved theme from backend
  useEffect(() => {
    const fetchSavedTheme = async () => {
      const token = localStorage.getItem('access_token')

      if (!token || !showDashboard) {
        setThemeLoading(false)
        return
      }

      setThemeLoading(true)

      try {
        const response = await fetch(`${API_BASE}/settings/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error('Unable to load saved theme.')
        }

        const data = await response.json()

        const savedTheme = ['Light', 'Dark', 'System'].includes(data.theme)
          ? data.theme
          : 'Light'

        setAppTheme(savedTheme)
        setAppPreferences(prev => ({ ...prev, ...data, theme: savedTheme }))
        localStorage.setItem('cropcare_preferences', JSON.stringify({ ...data, theme: savedTheme }))
      } catch (error) {
        console.error('Theme loading error:', error)
        setAppTheme('Light')
      } finally {
        setThemeLoading(false)
      }
    }

    fetchSavedTheme()
  }, [showDashboard])

  // Apply theme globally
  useEffect(() => {
    const root = document.documentElement

    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    const applyTheme = () => {
      const isDark =
        appTheme === 'Dark' ||
        (appTheme === 'System' && mediaQuery.matches)

      root.classList.toggle('dark', isDark)
      root.style.colorScheme = isDark ? 'dark' : 'light'
    }

    applyTheme()

    mediaQuery.addEventListener('change', applyTheme)

    return () => {
      mediaQuery.removeEventListener('change', applyTheme)
    }
  }, [appTheme])

  // Load the signed-in user's notification inbox
  useEffect(() => {
    const loadNotifications = async () => {
      const token = localStorage.getItem('access_token')
      if (!token || !showDashboard) return
      try {
        const response = await fetch(`${API_BASE}/notifications/`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (response.ok) setNotifications(await response.json())
      } catch (error) {
        console.error('Notification loading error:', error)
      }
    }
    loadNotifications()
  }, [showDashboard])

  const handlePreferencesChange = (preferences) => {
    setAppPreferences(prev => ({ ...prev, ...preferences }))
    const cached = { ...appPreferences, ...preferences }
    localStorage.setItem('cropcare_preferences', JSON.stringify(cached))
    if (preferences.theme) setAppTheme(preferences.theme)
  }

  const handleDetectionComplete = async (result) => {
    if (!appPreferences.diseaseAlerts || result.status === 'Healthy') return
    const token = localStorage.getItem('access_token')
    if (!token) return
    try {
      const response = await fetch(`${API_BASE}/notifications/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          title: 'Crop disease detected',
          message: `${result.crop_name}: ${result.disease} (${result.confidence}% confidence).`,
          type: 'disease',
        }),
      })
      if (response.ok) {
        const notification = await response.json()
        setNotifications(prev => [notification, ...prev].slice(0, 30))
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(notification.title, { body: notification.message })
        }
      }
    } catch (error) {
      console.error('Unable to create disease notification:', error)
    }
  }

  const handleWeatherUpdate = async (weatherData) => {
    if (!appPreferences.weatherAlerts || !weatherData?.current) return
    const currentCode = Number(weatherData.current.weather_code)
    const highRainForecast = (weatherData.forecast || []).some(day => Number(day.rain_probability || 0) >= 80)
    const severeWeather = currentCode >= 65 || currentCode >= 95 || highRainForecast
    if (!severeWeather) return

    const city = weatherData.location?.city || 'your selected location'
    const dedupeKey = `cropcare_weather_alert_${city}_${weatherData.current.time || ''}`
    if (localStorage.getItem(dedupeKey)) return
    localStorage.setItem(dedupeKey, 'sent')

    const token = localStorage.getItem('access_token')
    if (!token) return
    const message = `${city}: ${weatherData.current.description}. Check the forecast before farm activities.`
    try {
      const response = await fetch(`${API_BASE}/notifications/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: 'Weather alert', message, type: 'weather' }),
      })
      if (response.ok) {
        const notification = await response.json()
        setNotifications(prev => [notification, ...prev].slice(0, 30))
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(notification.title, { body: notification.message })
        }
      }
    } catch (error) { console.error('Unable to create weather notification:', error) }
  }

  const requestBrowserNotifications = async () => {
    if (!('Notification' in window)) return
    const permission = await Notification.requestPermission()
    if (permission === 'granted') {
      new Notification('CropCare AI notifications enabled', { body: 'You will receive browser alerts for supported in-app events.' })
    }
  }

  const markNotificationRead = async (notification) => {
    const token = localStorage.getItem('access_token')
    if (!token) return
    try {
      const response = await fetch(`${API_BASE}/notifications/${notification.id}/read`, {
        method: 'PATCH', headers: { Authorization: `Bearer ${token}` },
      })
      if (response.ok) setNotifications(prev => prev.map(item => item.id === notification.id ? { ...item, is_read: true } : item))
    } catch (error) { console.error(error) }
  }

  // Dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem('access_token')

      if (!token || !showDashboard) {
        setDashboardLoading(false)
        return
      }

      try {
        setDashboardLoading(true)
        setDashboardError('')

        const headers = {
          Authorization: `Bearer ${token}`,
        }

        const [statisticsResponse, historyResponse] = await Promise.all([
          fetch(`${API_BASE}/statistics/`, { headers }),
          fetch(`${API_BASE}/history/`, { headers }),
        ])

        if (!statisticsResponse.ok || !historyResponse.ok) {
          throw new Error('Unable to load dashboard data.')
        }

        const statistics = await statisticsResponse.json()
        const history = await historyResponse.json()

        setDashboardStats(statistics)

        const sortedHistory = [...history].sort(
          (a, b) =>
            new Date(b.created_at) - new Date(a.created_at)
        )

        const latestRecords = sortedHistory.slice(0, 5).map((record) => ({
          crop: record.crop_name,
          disease: record.disease_name,
          date: formatDateByPreference(record.created_at, appPreferences.dateFormat),
          status: record.status,
          image: getDetectionImageUrl(record.image_path),
        }))

        setRecentDetections(latestRecords)

        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
          const date = new Date(today)
          date.setDate(today.getDate() - (6 - index))

          const scans = history.filter((record) => {
            if (!record.created_at) return false

            const recordDate = new Date(record.created_at)
            recordDate.setHours(0, 0, 0, 0)

            return recordDate.getTime() === date.getTime()
          }).length

          return {
            day: date.toLocaleDateString('en-US', {
              weekday: 'short',
            }),
            scans,
          }
        })

        setWeeklyActivity(lastSevenDays)
      } catch (error) {
        console.error('Dashboard error:', error)
        setDashboardError(error.message || 'Something went wrong.')
      } finally {
        setDashboardLoading(false)
      }
    }

    fetchDashboardData()
  }, [showDashboard, appPreferences.dateFormat])

  // Landing page
  if (!showDashboard) {
    return <Landing onAuthSuccess={handleAuthSuccess} />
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
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-700 p-2.5 text-white">
              <Sprout size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                CropCare AI
              </h1>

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
            {translate(appPreferences.language, 'Main Menu')}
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
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? 'bg-green-700 text-white shadow-md shadow-green-900/10'
                      : 'text-gray-500 hover:bg-green-50 hover:text-green-800'
                  }`}
                >
                  <Icon size={19} />
                  {translate(appPreferences.language, item.name)}

                  {active && (
                    <ChevronRight size={16} className="ml-auto" />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto px-4 pb-6">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            {translate(appPreferences.language, 'Preferences')}
          </p>

          <button
            onClick={() => {
              setActivePage('Profile')
              setMenuOpen(false)
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
              activePage === 'Profile'
                ? 'bg-green-50 text-green-800'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <UserRound size={19} />
            My Profile
          </button>

          <button
            onClick={() => {
              setActivePage('Settings')
              setMenuOpen(false)
            }}
            className={`mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
              activePage === 'Settings'
                ? 'bg-green-50 text-green-800'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <SettingsIcon size={19} />
            Settings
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

        {/* Navbar */}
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
              <h2 className="text-lg font-bold">{translate(appPreferences.language, activePage)}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-4 py-2.5 md:flex">
              <Search size={17} className="text-gray-400" />
              <input
                placeholder={translate(appPreferences.language, "Search anything...")}
                className="w-36 bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(open => !open)}
                className="relative rounded-xl p-2.5 text-gray-500 hover:bg-green-50"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
              >
                <Bell size={21} />
                {notifications.some(item => !item.is_read) && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />}
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 z-50 mt-3 w-[min(90vw,380px)] rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-bold text-gray-800">{translate(appPreferences.language, "Notifications")}</h3>
                    <button onClick={requestBrowserNotifications} className="text-xs font-semibold text-green-700">{translate(appPreferences.language, "Enable browser alerts")}</button>
                  </div>
                  <div className="max-h-80 space-y-2 overflow-y-auto">
                    {notifications.length === 0 ? <p className="py-6 text-center text-sm text-gray-400">{translate(appPreferences.language, "No notifications yet.")}</p> : notifications.map(item => (
                      <button key={item.id} onClick={() => markNotificationRead(item)} className={`w-full rounded-xl p-3 text-left ${item.is_read ? 'bg-gray-50' : 'bg-green-50'}`}>
                        <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                        <p className="mt-1 text-xs text-gray-600">{item.message}</p>
                        <p className="mt-1 text-[10px] text-gray-400">{item.created_at ? new Date(item.created_at).toLocaleString() : ''}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 border-l border-gray-100 pl-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
                {authUser?.full_name?.charAt(0)?.toUpperCase() || 'F'}
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-bold">
                  {authUser?.full_name || 'Farmer'}
                </p>

                <p className="text-xs text-gray-400">
                  {authUser?.email || 'Farm Owner'}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        {activePage === 'Disease Detection' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <DiseaseDetection onDetectionComplete={handleDetectionComplete} />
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
            <Weather onWeatherUpdate={handleWeatherUpdate} />
          </div>
        ) : activePage === 'Profile' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <Profile onLogout={handleLogout} />
          </div>
        ) : activePage === 'Settings' ? (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <Settings onThemeChange={setAppTheme} onPreferencesChange={handlePreferencesChange} />
          </div>
        ) : (
          /* Dashboard */
          <div className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8">

            <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
                  <Sun size={17} />
                  {translate(appPreferences.language, "Your smart farming companion")}
                </p>

                <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                  Welcome back, {authUser?.full_name?.split(' ')[0] || 'Farmer'}! 🌱
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                  {translate(appPreferences.language, "Monitor your crops and keep your farm healthy.")}
                </p>
              </div>

              <button
                onClick={() => setActivePage('Disease Detection')}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-800"
              >
                <Plus size={19} />
                {translate(appPreferences.language, "New Disease Detection")}
              </button>
            </section>

            {dashboardError && (
              <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                {dashboardError}
              </div>
            )}

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: translate(appPreferences.language, 'Total Scans'),
                  value: dashboardStats.total_detections,
                  change: 'All time detections',
                  icon: ScanSearch,
                  color: 'bg-blue-50 text-blue-600',
                },
                {
                  title: translate(appPreferences.language, 'Healthy Crops'),
                  value: dashboardStats.healthy_detections,
                  change: 'Healthy predictions',
                  icon: Leaf,
                  color: 'bg-green-50 text-green-700',
                },
                {
                  title: translate(appPreferences.language, 'Diseases Detected'),
                  value: dashboardStats.diseased_detections,
                  change: 'Needs attention',
                  icon: AlertCircle,
                  color: 'bg-orange-50 text-orange-600',
                },
                {
                  title: translate(appPreferences.language, 'Average Confidence'),
                  value: `${dashboardStats.average_confidence}%`,
                  change: 'Across all detections',
                  icon: Activity,
                  color: 'bg-purple-50 text-purple-600',
                },
              ].map((stat) => {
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

                    <div className="mt-1">
                      <h3 className="text-3xl font-bold">
                        {dashboardLoading ? '...' : stat.value}
                      </h3>

                      <span className="text-xs font-medium text-green-700">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                )
              })}
            </section>

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{translate(appPreferences.language, "Detection Activity")}</h3>
                    <p className="mt-1 text-xs text-gray-400">
                      Your actual scans over the last seven days
                    </p>
                  </div>

                  <span className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">
                    <CalendarDays size={15} />
                    Last 7 Days
                  </span>
                </div>

                <div className="mt-8 flex h-52 items-end justify-between gap-3 border-b border-gray-100 px-1">
                  {dashboardLoading ? (
                    <p className="w-full pb-20 text-center text-sm text-gray-400">
                      Loading activity...
                    </p>
                  ) : (
                    weeklyActivity.map((item) => {
                      const maxScans = Math.max(
                        ...weeklyActivity.map((day) => day.scans),
                        1
                      )

                      const barHeight = item.scans === 0
                        ? 0
                        : Math.max((item.scans / maxScans) * 100, 5)

                      return (
                        <div
                          key={item.day}
                          className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                        >
                          <span className="text-[10px] font-medium text-gray-400">
                            {item.scans}
                          </span>

                          <div
                            className="w-full max-w-10 rounded-t-lg bg-green-600 transition hover:bg-green-800"
                            style={{ height: `${barHeight}%` }}
                          />

                          <span className="text-xs text-gray-400">
                            {item.day}
                          </span>
                        </div>
                      )
                    })
                  )}
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
                  <span className="h-2.5 w-2.5 rounded-sm bg-green-600" />
                  Number of scans
                </div>
              </div>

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
                      <h3 className="text-2xl font-semibold">Live Weather</h3>
                      <p className="mt-1 text-sm text-green-100">
                        Check current conditions
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm text-green-100">
                    View your latest weather conditions and farming recommendations.
                  </p>

                  <button
                    onClick={() => setActivePage('Weather')}
                    className="mt-5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-50"
                  >
                    View Live Weather
                  </button>
                </div>

                <div className="absolute -bottom-16 -right-12 h-48 w-48 rounded-full border-[30px] border-white/5" />
              </div>
            </section>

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
                  View All
                  <ChevronRight size={17} />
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
                    {recentDetections.length > 0 ? (
                      recentDetections.map((item, index) => (
                        <tr
                          key={`${item.crop}-${index}`}
                          className="border-t border-gray-50 hover:bg-gray-50/70"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.crop}
                                  className="h-11 w-11 rounded-xl object-cover"
                                />
                              ) : (
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                                  <Leaf size={20} />
                                </div>
                              )}

                              <span className="text-sm font-semibold">
                                {item.crop}
                              </span>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-gray-600">
                            {item.disease}
                          </td>

                          <td className="px-6 py-4 text-sm text-gray-500">
                            {item.date}
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                                item.status === 'Healthy'
                                  ? 'bg-green-50 text-green-700'
                                  : 'bg-orange-50 text-orange-700'
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <button
                              onClick={() => setActivePage('Detection History')}
                              className="text-sm font-semibold text-green-700 hover:underline"
                            >
                              View History
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-6 py-10 text-center text-sm text-gray-400"
                        >
                          {dashboardLoading
                            ? 'Loading detections...'
                            : 'No crop detections available yet.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <footer className="flex flex-col justify-between gap-2 border-t border-gray-200 py-5 text-xs text-gray-400 sm:flex-row">
              <p>
                © 2026 CropCare AI. Smart farming, healthier crops.
              </p>
              <p className="flex items-center gap-1">
                <Activity size={14} />
                Powered by AI & Machine Learning
              </p>
            </footer>
          </div>
        )}
      </main>
    </div>
  )
}

export default App