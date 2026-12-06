
import { useState } from 'react'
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
  Camera,
  CalendarDays,
  Leaf,
  LogOut,
} from 'lucide-react'

function Profile({ onLogout }) {
  const [editing, setEditing] = useState(false)

  const [profile, setProfile] = useState({
    name: 'Farmer',
    email: 'farmer@example.com',
    phone: '+91 9876543210',
    location: 'Amravati, Maharashtra',
    farmName: 'Green Valley Farm',
    farmSize: '5 Acres',
    primaryCrop: 'Tomato',
    experience: '5 Years',
  })

  const updateField = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const handleSave = () => {
    setEditing(false)
    alert('Profile updated in this demo!')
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

      {/* Profile banner */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-green-800 to-green-500" />

        <div className="flex flex-col justify-between gap-5 px-6 pb-6 md:flex-row md:items-end">
          <div className="-mt-12 flex items-end gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-green-100 text-green-800 shadow-sm">
              <UserRound size={45} />
            </div>

            <div className="pb-1">
              <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
              <p className="text-sm text-gray-500">Farm Owner</p>
            </div>
          </div>

          <button
            onClick={() => setEditing(!editing)}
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
            <p className="text-xs text-gray-400">Your basic account details</p>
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
                      onChange={(e) => updateField(item.field, e.target.value)}
                      className="w-full bg-transparent text-sm text-gray-800 outline-none"
                    />
                  ) : (
                    <span className="text-sm text-gray-800">{profile[item.field]}</span>
                  )}
                </div>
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
            <p className="text-xs text-gray-400">Details about your agricultural land</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { label: 'Farm Name', field: 'farmName', icon: Sprout },
            { label: 'Farm Size', field: 'farmSize', icon: Ruler },
            { label: 'Primary Crop', field: 'primaryCrop', icon: Leaf },
            { label: 'Farming Experience', field: 'experience', icon: CalendarDays },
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
                      onChange={(e) => updateField(item.field, e.target.value)}
                      className="w-full bg-transparent text-sm text-gray-800 outline-none"
                    />
                  ) : (
                    <span className="text-sm text-gray-800">{profile[item.field]}</span>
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
            onClick={() => setEditing(false)}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
          >
            <Save size={17} /> Save Changes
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




      {/* Information notice */}
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm font-semibold text-blue-900">Demo Profile</p>
        <p className="mt-1 text-xs leading-5 text-blue-800">
          Profile information is currently stored only in frontend state.
          It will not persist after refreshing the page. Database integration
          will be added later.
        </p>
      </div>

    </div>
  )
}

export default Profile
