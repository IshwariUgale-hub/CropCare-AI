
import { useEffect, useState } from 'react'
import {
  UserRound,
  MapPin,
  Phone,
  Mail,
  Sprout,
  Ruler,
  Pencil,
  Save,
  X,
  CalendarDays,
  Leaf,
  LogOut,
} from 'lucide-react'

const API_URL = 'http://127.0.0.1:8000'

const emptyProfile = {
  name: '',
  email: '',
  phone: '',
  location: '',
  farmName: '',
  farmSize: '',
  primaryCrop: '',
  experience: '',
}

function Profile({ onLogout }) {
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [profile, setProfile] = useState(emptyProfile)
  const [originalProfile, setOriginalProfile] = useState(emptyProfile)

  // Convert backend data into frontend format
  const formatProfile = (data) => ({
    name: data.full_name || '',
    email: data.email || '',
    phone: data.phone || '',
    location: data.location || '',
    farmName: data.farm_name || '',
    farmSize: data.farm_size || '',
    primaryCrop: data.primary_crop || '',
    experience: data.farming_experience || '',
  })

  // Fetch profile when the component loads
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('access_token')

      if (!token) {
        setError('Please log in again to view your profile.')
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`${API_URL}/profile/`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.detail || 'Failed to load profile.')
        }

        const formattedData = formatProfile(data)

        setProfile(formattedData)
        setOriginalProfile(formattedData)
      } catch (err) {
        setError(err.message || 'Unable to connect to the server.')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const updateField = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  // Cancel editing and restore saved information
  const handleCancel = () => {
    setProfile(originalProfile)
    setEditing(false)
    setError('')
    setSuccess('')
  }

  // Save profile to backend
  const handleSave = async () => {
    const token = localStorage.getItem('access_token')

    if (!token) {
      setError('Your session has expired. Please log in again.')
      return
    }

    if (!profile.name.trim()) {
      setError('Full name cannot be empty.')
      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    const payload = {
      full_name: profile.name.trim(),
      phone: profile.phone.trim() || null,
      location: profile.location.trim() || null,
      farm_name: profile.farmName.trim() || null,
      farm_size: profile.farmSize.trim() || null,
      primary_crop: profile.primaryCrop.trim() || null,
      farming_experience: profile.experience.trim() || null,
    }

    try {
      const response = await fetch(`${API_URL}/profile/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to update profile.')
      }

      const formattedData = formatProfile(data.profile)

      setProfile(formattedData)
      setOriginalProfile(formattedData)
      setEditing(false)

      // Update the saved user information used by the navbar
      const storedUser = JSON.parse(
        localStorage.getItem('user') || '{}'
      )

      localStorage.setItem(
        'user',
        JSON.stringify({
          ...storedUser,
          full_name: formattedData.name,
          email: formattedData.email,
        })
      )

      setSuccess('Your profile has been updated successfully.')
    } catch (err) {
      setError(err.message || 'Unable to save profile.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm font-medium text-green-700">
          Loading your profile...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-7">

      {/* Heading */}
      <section>
        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
          <UserRound size={17} /> Account Management
        </p>
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your personal and farm information.
        </p>
      </section>

      {/* Error and success messages */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Profile banner */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-green-800 to-green-500" />

        <div className="flex flex-col justify-between gap-5 px-6 pb-6 md:flex-row md:items-end">
          <div className="-mt-12 flex items-end gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-green-100 text-green-800 shadow-sm">
              <UserRound size={45} />
            </div>

            <div className="pb-1">
              <h2 className="text-xl font-bold text-gray-900">
                {profile.name || 'Farmer'}
              </h2>
              <p className="text-sm text-gray-500">Farm Owner</p>
            </div>
          </div>

          <button
            onClick={() => {
              if (editing) {
                handleCancel()
              } else {
                setEditing(true)
                setError('')
                setSuccess('')
              }
            }}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            {editing ? <X size={17} /> : <Pencil size={17} />}
            {editing ? 'Cancel Editing' : 'Edit Profile'}
          </button>
        </div>
      </section>

      {/* Personal information */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-green-50 p-3 text-green-700">
            <UserRound size={21} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Personal Information</h3>
            <p className="text-xs text-gray-400">
              Your basic account details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { label: 'Full Name', field: 'name', icon: UserRound },
            { label: 'Email Address', field: 'email', icon: Mail },
            { label: 'Phone Number', field: 'phone', icon: Phone },
            { label: 'Location', field: 'location', icon: MapPin },
          ].map((item) => {
            const Icon = item.icon
            const isEmail = item.field === 'email'

            return (
              <div key={item.field}>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  {item.label}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                  <Icon size={18} className="shrink-0 text-gray-400" />

                  {editing && !isEmail ? (
                    <input
                      value={profile[item.field]}
                      onChange={(e) =>
                        updateField(item.field, e.target.value)
                      }
                      className="w-full bg-transparent text-sm text-gray-800 outline-none"
                    />
                  ) : (
                    <span className="text-sm text-gray-800">
                      {profile[item.field] || 'Not added'}
                    </span>
                  )}
                </div>

                {editing && isEmail && (
                  <p className="mt-1 text-xs text-gray-400">
                    Email address cannot be changed here.
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Farm information */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-green-50 p-3 text-green-700">
            <Sprout size={21} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Farm Information</h3>
            <p className="text-xs text-gray-400">
              Details about your agricultural land
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { label: 'Farm Name', field: 'farmName', icon: Sprout },
            { label: 'Farm Size', field: 'farmSize', icon: Ruler },
            { label: 'Primary Crop', field: 'primaryCrop', icon: Leaf },
            {
              label: 'Farming Experience',
              field: 'experience',
              icon: CalendarDays,
            },
          ].map((item) => {
            const Icon = item.icon

            return (
              <div key={item.field}>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  {item.label}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                  <Icon size={18} className="shrink-0 text-gray-400" />

                  {editing ? (
                    <input
                      value={profile[item.field]}
                      onChange={(e) =>
                        updateField(item.field, e.target.value)
                      }
                      className="w-full bg-transparent text-sm text-gray-800 outline-none"
                    />
                  ) : (
                    <span className="text-sm text-gray-800">
                      {profile[item.field] || 'Not added'}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Save / Cancel */}
      {editing && (
        <div className="flex justify-end gap-3">
          <button
            onClick={handleCancel}
            disabled={saving}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      )}

      {/* Logout */}
      <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-gray-900">Logout</h3>
            <p className="mt-1 text-sm text-gray-500">
              Sign out of your CropCare-AI account.
            </p>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </section>

    </div>
  )
}

export default Profile
