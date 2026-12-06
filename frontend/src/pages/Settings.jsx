
import { useState, useEffect } from 'react'
import { translate } from '../utils/preferences'
import {
  Settings as SettingsIcon,
  Bell,
  SlidersHorizontal,
  ShieldCheck,
  Info,
  Sun,
  Moon,
  Monitor,
  Save,
  Sprout,
  ChevronRight,
} from 'lucide-react'

const API_BASE = 'http://127.0.0.1:8000'

const defaultPreferences = {
  theme: 'Light',
  language: 'English',
  dateFormat: 'DD/MM/YYYY',
  emailNotifications: true,
  diseaseAlerts: true,
  weatherAlerts: true,
  weeklyReports: false,
  appUpdates: true,
  confidence: 70,
}

function Settings({ onThemeChange, onPreferencesChange }) {
  const language = JSON.parse(localStorage.getItem('cropcare_preferences') || '{}').language || 'English'
  const tr = (value) => translate(language, value)
  const [activeTab, setActiveTab] = useState('General')
  const [preferences, setPreferences] = useState(defaultPreferences)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Fetch saved preferences
  useEffect(() => {
    const fetchSettings = async () => {
      const token = localStorage.getItem('access_token')

      if (!token) {
        setError('Please login to access your settings.')
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`${API_BASE}/settings/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error('Unable to load settings.')
        }

        const data = await response.json()

        const loadedPreferences = {
          ...defaultPreferences,
          ...data,
          confidence: Number(data.confidence ?? 70),
        }

        setPreferences(loadedPreferences)
        onThemeChange?.(loadedPreferences.theme)
        onPreferencesChange?.(loadedPreferences)
      } catch (err) {
        console.error('Settings loading error:', err)
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [onThemeChange])

  const updatePreference = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value,
    }))

    if (key === 'theme') onThemeChange?.(value)
    onPreferencesChange?.({ ...preferences, [key]: value })

    setMessage('')
    setError('')
  }

  // Save preferences to backend
  const saveSettings = async () => {
    const token = localStorage.getItem('access_token')

    if (!token) {
      setError('Please login again to save settings.')
      return
    }

    setSaving(true)
    setMessage('')
    setError('')

    try {
      const response = await fetch(`${API_BASE}/settings/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(preferences),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to save settings.')
      }

      const savedPreferences = {
        ...defaultPreferences,
        ...(data.settings || preferences),
      }

      setPreferences(savedPreferences)
      onThemeChange?.(savedPreferences.theme)
      onPreferencesChange?.(savedPreferences)

      setMessage('Your settings have been saved successfully!')
    } catch (err) {
      setError(err.message || 'Unable to save settings.')
    } finally {
      setSaving(false)
    }
  }

  const tabs = [
    { name: 'General', icon: SettingsIcon },
    { name: 'Notifications', icon: Bell },
    { name: 'Detection', icon: SlidersHorizontal },
    { name: 'Security', icon: ShieldCheck },
    { name: 'About', icon: Info },
  ]

  const Toggle = ({ label, description, value, onChange }) => (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-semibold text-gray-800">{label}</p>
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      </div>

      <button
        type="button"
        onClick={() => onChange(!value)}
        aria-pressed={value}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          value ? 'bg-green-700' : 'bg-gray-300'
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            value ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </div>
  )

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm font-medium text-green-700">
          Loading your settings...
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1500px] space-y-7">

      {/* Heading */}
      <div>
        <p className="text-sm font-medium text-green-700">
          {tr('Manage your application')}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#193b2b] md:text-3xl">
          {tr('Settings')}
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          {tr('Customize your CropCare AI experience and preferences.')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">

        {/* Sidebar */}
        <div className="h-fit rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            {tr('Preferences')}
          </p>

          {tabs.map(tab => {
            const Icon = tab.icon
            const active = activeTab === tab.name

            return (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? 'bg-green-700 text-white'
                    : 'text-gray-500 hover:bg-green-50 hover:text-green-800'
                }`}
              >
                <Icon size={18} />
                {tr(tab.name)}
                {active && <ChevronRight size={16} className="ml-auto" />}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7 lg:col-span-3">

          {error && (
            <div className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-5 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
              {message}
            </div>
          )}

          {/* GENERAL */}
          {activeTab === 'General' && (
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                General Preferences
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Customize the appearance and language of your application.
              </p>

              <div className="mt-7 border-b border-gray-100 pb-6">
                <p className="mb-4 text-sm font-semibold text-gray-800">
                  Application Theme
                </p>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: 'Light', icon: Sun },
                    { name: 'Dark', icon: Moon },
                    { name: 'System', icon: Monitor },
                  ].map(item => {
                    const Icon = item.icon

                    return (
                      <button
                        key={item.name}
                        onClick={() => updatePreference('theme', item.name)}
                        className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium ${
                          preferences.theme === item.name
                            ? 'border-green-600 bg-green-50 text-green-800'
                            : 'border-gray-100 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        <Icon size={22} />
                        {item.name}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid gap-6 py-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Language
                  </label>
                  <select
                    value={preferences.language}
                    onChange={e => updatePreference('language', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Marathi</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Date Format
                  </label>
                  <select
                    value={preferences.dateFormat}
                    onChange={e => updatePreference('dateFormat', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
                  >
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === 'Notifications' && (
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Notification Preferences
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Choose which notifications you want to receive.
              </p>

              <div className="mt-5 divide-y divide-gray-100">
                <Toggle
                  label="Email Notifications"
                  description="Allow account-related notification emails when email delivery is configured."
                  value={preferences.emailNotifications}
                  onChange={v => updatePreference('emailNotifications', v)}
                />

                <Toggle
                  label="Disease Detection Alerts"
                  description="Get notified when a crop disease is detected."
                  value={preferences.diseaseAlerts}
                  onChange={v => updatePreference('diseaseAlerts', v)}
                />

                <Toggle
                  label="Weather Alerts"
                  description="Receive important weather updates."
                  value={preferences.weatherAlerts}
                  onChange={v => updatePreference('weatherAlerts', v)}
                />

                <Toggle
                  label="Weekly Reports"
                  description="Receive weekly crop health summaries."
                  value={preferences.weeklyReports}
                  onChange={v => updatePreference('weeklyReports', v)}
                />

                <Toggle
                  label="Application Updates"
                  description="Stay informed about new features."
                  value={preferences.appUpdates}
                  onChange={v => updatePreference('appUpdates', v)}
                />
              </div>
            </div>
          )}

          {/* DETECTION */}
          {activeTab === 'Detection' && (
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Detection Preferences
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Configure your AI disease detection preferences.
              </p>

              <div className="mt-8 rounded-xl bg-green-50 p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-green-700">
                    <SlidersHorizontal size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-green-900">
                      Confidence Threshold
                    </p>
                    <p className="text-xs text-green-700">
                      Minimum confidence for displaying a prediction.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">
                    Minimum Confidence
                  </span>
                  <span className="text-xl font-bold text-green-800">
                    {preferences.confidence}%
                  </span>
                </div>

                <input
                  type="range"
                  min="50"
                  max="95"
                  step="5"
                  value={preferences.confidence}
                  onChange={e => updatePreference('confidence', Number(e.target.value))}
                  className="mt-4 w-full accent-green-700"
                />

                <div className="mt-2 flex justify-between text-xs text-gray-500">
                  <span>50%</span>
                  <span>95%</span>
                </div>
              </div>

              <p className="mt-5 text-xs leading-5 text-gray-400">
                This threshold is checked by the backend for every prediction.
                Results below the selected confidence are flagged as low-confidence.
              </p>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === 'Security' && (
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Security & Privacy
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Manage your account security.
              </p>

              <div className="mt-7 rounded-xl border border-gray-100 p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={25} className="text-green-700" />
                  <div>
                    <p className="font-semibold text-gray-800">
                      Account Security
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Keep your CropCare AI account secure.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-gray-50 p-4">
                  <p className="text-sm font-medium text-gray-700">
                    Password Management
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Password management is not available yet.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ABOUT */}
          {activeTab === 'About' && (
            <div>
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-green-700 p-4 text-white">
                  <Sprout size={35} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    CropCare AI
                  </h2>
                  <p className="mt-1 text-sm text-gray-400">
                    AI-powered Smart Farming Platform
                  </p>
                </div>
              </div>

              <div className="mt-8 divide-y divide-gray-100 rounded-xl border border-gray-100 px-4">
                {[
                  ['Application', 'CropCare AI'],
                  ['Version', '1.0.0'],
                  ['Technology', 'React & Python'],
                  ['Purpose', 'Crop Disease Detection'],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-3 py-4 text-sm"
                  >
                    <span className="text-gray-500">{label}</span>
                    <span className="text-right font-semibold text-gray-800">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SAVE BUTTON */}
          {activeTab !== 'Security' && activeTab !== 'About' && (
            <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
              <button
                onClick={saveSettings}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? 'Saving...' : tr('Save Changes')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings