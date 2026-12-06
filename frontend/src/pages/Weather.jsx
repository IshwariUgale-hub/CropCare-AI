
import {
  CloudSun,
  Sun,
  Cloud,
  CloudRain,
  Droplets,
  Wind,
  ThermometerSun,
  Eye,
  Sunrise,
  Sunset,
  Sprout,
  Umbrella,
  AlertCircle,
  MapPin,
} from 'lucide-react'

const forecast = [
  { day: 'Monday', icon: Sun, temp: '30°', condition: 'Sunny', rain: '0%' },
  { day: 'Tuesday', icon: CloudSun, temp: '28°', condition: 'Partly Cloudy', rain: '10%' },
  { day: 'Wednesday', icon: CloudRain, temp: '25°', condition: 'Light Rain', rain: '70%' },
  { day: 'Thursday', icon: Cloud, temp: '27°', condition: 'Cloudy', rain: '20%' },
  { day: 'Friday', icon: Sun, temp: '31°', condition: 'Sunny', rain: '0%' },
]

const farmingTips = [
  {
    icon: Droplets,
    title: 'Irrigation',
    description: 'Check soil moisture before watering your crops.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Sprout,
    title: 'Crop Care',
    description: 'Monitor leaves regularly for early signs of disease.',
    color: 'bg-green-50 text-green-700',
  },
  {
    icon: Umbrella,
    title: 'Rain Protection',
    description: 'Prepare drainage arrangements before expected rainfall.',
    color: 'bg-orange-50 text-orange-600',
  },
]

function Weather() {
  return (
    <div className="space-y-7">

      {/* Heading */}
      <section>
        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
          <CloudSun size={18} /> Weather Monitoring
        </p>
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Weather Overview
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Monitor weather conditions and plan your farming activities.
        </p>
      </section>

      {/* Current weather */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-800 to-green-600 p-7 text-white shadow-lg md:p-9">
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border-[30px] border-white/10" />

        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-green-100">
              <MapPin size={17} />
              Amravati, Maharashtra
            </div>

            <p className="mt-7 text-sm text-green-100">
              Current Weather
            </p>

            <div className="mt-2 flex items-center gap-5">
              <Sun size={75} className="text-yellow-200" />
              <div>
                <h2 className="text-6xl font-light">28°</h2>
                <p className="mt-1 text-sm text-green-100">
                  Partly Cloudy
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-green-100">
              Feels like 30° · H: 31° L: 22°
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Droplets, label: 'Humidity', value: '65%' },
              { icon: Wind, label: 'Wind Speed', value: '12 km/h' },
              { icon: Eye, label: 'Visibility', value: '8 km' },
              { icon: ThermometerSun, label: 'UV Index', value: 'Moderate' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                  <Icon size={21} className="text-green-100" />
                  <p className="mt-4 text-xs text-green-100">{item.label}</p>
                  <p className="mt-1 text-lg font-bold">{item.value}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sunrise and sunset */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
            <Sunrise size={27} />
          </div>
          <div>
            <p className="text-xs text-gray-400">Sunrise</p>
            <h3 className="mt-1 text-xl font-bold text-gray-900">6:15 AM</h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
            <Sunset size={27} />
          </div>
          <div>
            <p className="text-xs text-gray-400">Sunset</p>
            <h3 className="mt-1 text-xl font-bold text-gray-900">6:02 PM</h3>
          </div>
        </div>
      </section>

      {/* Forecast */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="font-bold text-gray-900">5-Day Weather Forecast</h3>
          <p className="mt-1 text-xs text-gray-400">
            Expected weather conditions
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {forecast.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.day} className="rounded-2xl bg-gray-50 p-4 text-center transition hover:bg-green-50">
                <p className="text-sm font-semibold text-gray-700">{item.day}</p>
                <Icon size={35} className="mx-auto my-5 text-orange-500" />
                <p className="text-2xl font-bold text-gray-900">{item.temp}</p>
                <p className="mt-1 text-xs text-gray-500">{item.condition}</p>
                <p className="mt-3 flex items-center justify-center gap-1 text-xs text-blue-600">
                  <Droplets size={13} /> {item.rain}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Farming recommendations */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="font-bold text-gray-900">Weather-Based Farming Tips</h3>
        <p className="mt-1 text-xs text-gray-400">
          General suggestions for crop management
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {farmingTips.map((tip) => {
            const Icon = tip.icon
            return (
              <div key={tip.title} className="rounded-xl border border-gray-100 p-5">
                <div className={`inline-flex rounded-xl p-3 ${tip.color}`}>
                  <Icon size={22} />
                </div>
                <h4 className="mt-4 font-bold text-gray-800">{tip.title}</h4>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {tip.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Notice */}
      <div className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
        <AlertCircle size={19} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-sm font-semibold text-amber-900">Sample Weather Information</p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            All weather values and forecasts are demonstration data.
            Live weather API integration will be added later.
          </p>
        </div>
      </div>

    </div>
  )
}

export default Weather
