
import { useEffect, useState } from 'react'

import {
  CloudSun,
  Sun,
  Cloud,
  CloudRain,
  CloudFog,
  CloudDrizzle,
  CloudSnow,
  Droplets,
  Wind,
  ThermometerSun,
  Sprout,
  Umbrella,
  AlertCircle,
  MapPin,
  Search,
  LoaderCircle,
} from 'lucide-react'


const API_URL = 'http://127.0.0.1:8000'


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


function getWeatherIcon(code) {
  if (code === 0) return Sun
  if (code === 1 || code === 2) return CloudSun
  if (code === 3) return Cloud
  if (code === 45 || code === 48) return CloudFog
  if (code >= 51 && code <= 57) return CloudDrizzle
  if (code >= 61 && code <= 67) return CloudRain
  if (code >= 71 && code <= 77) return CloudSnow
  if (code >= 80 && code <= 82) return CloudRain
  if (code >= 95) return CloudRain

  return CloudSun
}


function formatDay(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(
    'en-IN',
    { weekday: 'long' }
  )
}


function Weather({ onWeatherUpdate }) {

  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState('Amravati')
  const [searchCity, setSearchCity] = useState('Amravati')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')


  async function fetchWeather(cityName) {

    setLoading(true)
    setError('')

    try {

      const response = await fetch(
        `${API_URL}/weather/?city=${encodeURIComponent(cityName)}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.detail || 'Unable to fetch weather information.'
        )
      }

      setWeather(data)
      onWeatherUpdate?.(data)
      setCity(data.location.city)
      setSearchCity(data.location.city)

    } catch (err) {

      setError(
        err.message === 'Failed to fetch'
          ? 'Unable to connect to the weather server. Please check your backend.'
          : err.message
      )

    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    fetchWeather('Amravati')
  }, [])


  function handleSearch(event) {
    event.preventDefault()

    const trimmedCity = searchCity.trim()

    if (trimmedCity.length >= 2) {
      fetchWeather(trimmedCity)
    }
  }


  const current = weather?.current
  const today = weather?.forecast?.[0]
  const WeatherIcon = current
    ? getWeatherIcon(current.weather_code)
    : CloudSun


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
          Monitor live weather conditions and plan your farming activities.
        </p>
      </section>


      {/* City Search */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
          <MapPin size={19} className="text-green-600" />

          <input
            type="text"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            placeholder="Enter city name..."
            className="w-full bg-transparent text-sm outline-none"
            minLength={2}
            maxLength={100}
          />
        </div>

        <button
          type="submit"
          disabled={loading || searchCity.trim().length < 2}
          className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Search size={17} />
          Search Weather
        </button>
      </form>


      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
          <AlertCircle size={20} className="mt-0.5 shrink-0 text-red-600" />

          <div>
            <p className="text-sm font-semibold text-red-800">
              Weather Error
            </p>
            <p className="mt-1 text-sm text-red-700">
              {error}
            </p>
          </div>
        </div>
      )}


      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-gray-100 bg-white p-12 text-gray-500">
          <LoaderCircle size={23} className="animate-spin text-green-600" />
          <span className="text-sm">Fetching live weather...</span>
        </div>
      )}


      {/* Weather Content */}
      {!loading && weather && current && (
        <>

          {/* Current Weather */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-800 to-green-600 p-7 text-white shadow-lg md:p-9">

            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border-[30px] border-white/10" />

            <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">

              <div>

                <div className="flex items-center gap-2 text-sm text-green-100">
                  <MapPin size={17} />

                  {weather.location.city},
                  {weather.location.state
                    ? ` ${weather.location.state},`
                    : ''}
                  {' '}{weather.location.country}
                </div>

                <p className="mt-7 text-sm text-green-100">
                  Current Weather
                </p>

                <div className="mt-2 flex items-center gap-5">

                  <WeatherIcon size={75} className="text-yellow-200" />

                  <div>
                    <h2 className="text-6xl font-light">
                      {Math.round(current.temperature)}°
                    </h2>

                    <p className="mt-1 text-sm text-green-100">
                      {current.description}
                    </p>
                  </div>

                </div>

                <p className="mt-5 text-sm text-green-100">
                  Feels like {Math.round(current.feels_like)}°
                  {' · '}
                  H: {today?.max_temperature ?? '--'}°
                  {' '}
                  L: {today?.min_temperature ?? '--'}°
                </p>

                <p className="mt-2 text-xs text-green-200">
                  Updated: {current.time?.replace('T', ' ')}
                </p>

              </div>


              {/* Weather Statistics */}
              <div className="grid grid-cols-2 gap-4">

                {[
                  {
                    icon: Droplets,
                    label: 'Humidity',
                    value: `${current.humidity}%`,
                  },
                  {
                    icon: Wind,
                    label: 'Wind Speed',
                    value: `${current.wind_speed} km/h`,
                  },
                  {
                    icon: ThermometerSun,
                    label: 'Feels Like',
                    value: `${Math.round(current.feels_like)}°C`,
                  },
                  {
                    icon: CloudRain,
                    label: 'Precipitation',
                    value: `${current.precipitation} mm`,
                  },
                ].map((item) => {

                  const Icon = item.icon

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/15 bg-white/10 p-4"
                    >
                      <Icon size={21} className="text-green-100" />

                      <p className="mt-4 text-xs text-green-100">
                        {item.label}
                      </p>

                      <p className="mt-1 text-lg font-bold">
                        {item.value}
                      </p>
                    </div>
                  )
                })}

              </div>

            </div>
          </section>


          {/* Today's Temperature */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
                <Sun size={27} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Today's Maximum
                </p>

                <h3 className="mt-1 text-xl font-bold text-gray-900">
                  {today?.max_temperature ?? '--'}°C
                </h3>
              </div>

            </div>


            <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <CloudSun size={27} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Today's Minimum
                </p>

                <h3 className="mt-1 text-xl font-bold text-gray-900">
                  {today?.min_temperature ?? '--'}°C
                </h3>
              </div>

            </div>

          </section>


          {/* Forecast */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="mb-6">
              <h3 className="font-bold text-gray-900">
                5-Day Weather Forecast
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                Live forecast for {city}
              </p>
            </div>


            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

              {weather.forecast.map((item) => {

                const Icon = getWeatherIcon(item.weather_code)

                return (
                  <div
                    key={item.date}
                    className="rounded-2xl bg-gray-50 p-4 text-center transition hover:bg-green-50"
                  >

                    <p className="text-sm font-semibold text-gray-700">
                      {formatDay(item.date)}
                    </p>

                    <Icon
                      size={35}
                      className="mx-auto my-5 text-orange-500"
                    />

                    <p className="text-2xl font-bold text-gray-900">
                      {Math.round(item.max_temperature)}°
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.description}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Low: {Math.round(item.min_temperature)}°
                    </p>

                    <p className="mt-3 flex items-center justify-center gap-1 text-xs text-blue-600">
                      <Droplets size={13} />
                      {item.rain_probability ?? 0}%
                    </p>

                  </div>
                )
              })}

            </div>
          </section>


          {/* Farming Recommendations */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <h3 className="font-bold text-gray-900">
              Weather-Based Farming Tips
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              General suggestions for crop management
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">

              {farmingTips.map((tip) => {

                const Icon = tip.icon

                return (
                  <div
                    key={tip.title}
                    className="rounded-xl border border-gray-100 p-5"
                  >

                    <div className={`inline-flex rounded-xl p-3 ${tip.color}`}>
                      <Icon size={22} />
                    </div>

                    <h4 className="mt-4 font-bold text-gray-800">
                      {tip.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {tip.description}
                    </p>

                  </div>
                )
              })}

            </div>
          </section>


          {/* Live Weather Notice */}
          <div className="flex gap-3 rounded-xl border border-green-100 bg-green-50 p-4">

            <CloudSun size={20} className="mt-0.5 shrink-0 text-green-700" />

            <div>
              <p className="text-sm font-semibold text-green-900">
                Live Weather Information
              </p>

              <p className="mt-1 text-xs leading-5 text-green-800">
                Weather conditions and forecasts are fetched from the
                Open-Meteo weather service. Forecasts may change as new
                weather information becomes available.
              </p>
            </div>

          </div>

        </>
      )}

    </div>
  )
}

export default Weather
