
import { useEffect, useMemo, useState } from 'react'
import {
  Sprout,
  Leaf,
  AlertCircle,
  ScanSearch,
  TrendingUp,
  CalendarDays,
  BarChart3,
  PieChart,
} from 'lucide-react'

const API_URL = 'http://127.0.0.1:8000'

function StatCard({ title, value, subtitle, icon: Icon, iconStyle, trend }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${iconStyle}`}>
          <Icon size={22} />
        </div>

        {trend && (
          <span className="flex items-center gap-1 text-xs font-semibold text-green-700">
            <TrendingUp size={14} /> {trend}
          </span>
        )}
      </div>

      <p className="mt-5 text-sm text-gray-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold text-gray-900">{value}</h3>
      <p className="mt-2 text-xs text-gray-400">{subtitle}</p>
    </div>
  )
}

function CropStatistics() {
  const [statistics, setStatistics] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch actual statistics and detection history
  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const token = localStorage.getItem('access_token')

        if (!token) {
          throw new Error('Please log in again.')
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        }

        const [statsResponse, historyResponse] = await Promise.all([
          fetch(`${API_URL}/statistics/`, { headers }),
          fetch(`${API_URL}/history/`, { headers }),
        ])

        if (!statsResponse.ok || !historyResponse.ok) {
          throw new Error('Unable to load crop statistics.')
        }

        const statsData = await statsResponse.json()
        const historyData = await historyResponse.json()

        setStatistics(statsData)
        setHistory(historyData)
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchStatistics()
  }, [])

  // Summary calculations
  const totalScans = statistics?.total_detections || 0
  const healthy = statistics?.healthy_detections || 0
  const diseased = statistics?.diseased_detections || 0

  const healthyPercentage = totalScans
    ? Math.round((healthy / totalScans) * 100)
    : 0

  const diseasedPercentage = totalScans
    ? Math.round((diseased / totalScans) * 100)
    : 0

  // Crop-wise statistics
  const cropData = useMemo(() => {
    const colors = [
      'bg-green-600',
      'bg-blue-500',
      'bg-yellow-500',
      'bg-orange-500',
      'bg-purple-500',
      'bg-pink-500',
    ]

    return Object.entries(
      statistics?.crop_wise_statistics || {}
    ).map(([name, data], index) => ({
      name,
      scans: data.total,
      healthy: data.healthy,
      diseased: data.diseased,
      color: colors[index % colors.length],
    }))
  }, [statistics])

  // Disease-wise statistics
  const diseaseData = useMemo(() => {
    const counts = {}

    history.forEach((record) => {
      if (record.status === 'Disease Detected') {
        const name = record.disease_name

        if (!counts[name]) {
          counts[name] = {
            name,
            crop: record.crop_name,
            count: 0,
          }
        }

        counts[name].count += 1
      }
    })

    const colors = [
      'bg-orange-500',
      'bg-red-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-blue-500',
    ]

    return Object.values(counts)
      .sort((a, b) => b.count - a.count)
      .map((item, index) => ({
        ...item,
        percentage: diseased
          ? Math.round((item.count / diseased) * 100)
          : 0,
        color: colors[index % colors.length],
      }))
  }, [history, diseased])

  // Monthly detection trend (last six calendar months)
  const monthlyData = useMemo(() => {
    const months = []

    for (let i = 5; i >= 0; i--) {
      const date = new Date()
      date.setDate(1)
      date.setMonth(date.getMonth() - i)

      months.push({
        month: date.toLocaleDateString('en-IN', {
          month: 'short',
        }),
        year: date.getFullYear(),
        monthIndex: date.getMonth(),
        scans: 0,
      })
    }

    history.forEach((record) => {
      const date = new Date(record.created_at)

      const month = months.find(
        (item) =>
          item.monthIndex === date.getMonth() &&
          item.year === date.getFullYear()
      )

      if (month) {
        month.scans += 1
      }
    })

    return months
  }, [history])

  const maxMonthlyScans = Math.max(
    ...monthlyData.map((item) => item.scans),
    1
  )

  const cropVarieties = cropData.length

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-green-100 border-t-green-600" />
          <p className="text-sm text-gray-500">
            Loading your crop statistics...
          </p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-center gap-2 text-red-700">
          <AlertCircle size={20} />
          <p className="font-semibold">Unable to load statistics</p>
        </div>
        <p className="mt-2 text-sm text-red-600">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
            <BarChart3 size={17} /> Crop Analytics
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
            Crop Statistics
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Understand crop health and disease patterns on your farm.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
          <CalendarDays size={17} />
          Last 6 Months
        </div>
      </section>

      {/* Statistics cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Scans"
          value={totalScans}
          subtitle="Total crop images analyzed"
          icon={ScanSearch}
          iconStyle="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Healthy Crops"
          value={healthy}
          subtitle={`${healthyPercentage}% of total scans`}
          icon={Leaf}
          iconStyle="bg-green-50 text-green-700"
        />

        <StatCard
          title="Diseased Crops"
          value={diseased}
          subtitle="Require attention"
          icon={AlertCircle}
          iconStyle="bg-orange-50 text-orange-600"
        />

        <StatCard
          title="Crop Varieties"
          value={cropVarieties}
          subtitle="Different crops analyzed"
          icon={Sprout}
          iconStyle="bg-purple-50 text-purple-600"
        />
      </section>

      {/* Charts section */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Crop health distribution */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-1">
          <div className="flex items-center gap-2">
            <PieChart size={19} className="text-green-700" />
            <h3 className="font-bold text-gray-900">
              Crop Health Overview
            </h3>
          </div>

          <p className="mt-1 text-xs text-gray-400">
            Healthy vs diseased crops
          </p>

          <div className="mt-8 flex justify-center">
            <div
              className="relative flex h-48 w-48 items-center justify-center rounded-full"
              style={{
                background: totalScans
                  ? `conic-gradient(#15803d 0% ${healthyPercentage}%, #f97316 ${healthyPercentage}% 100%)`
                  : '#f3f4f6',
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-gray-900">
                  {totalScans}
                </span>
                <span className="text-xs text-gray-400">
                  Total scans
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="h-3 w-3 rounded-full bg-green-700" />
                Healthy crops
              </div>

              <span className="text-sm font-bold">
                {healthy} ({healthyPercentage}%)
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="h-3 w-3 rounded-full bg-orange-500" />
                Diseased crops
              </div>

              <span className="text-sm font-bold">
                {diseased} ({diseasedPercentage}%)
              </span>
            </div>
          </div>
        </div>

        {/* Monthly trend */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900">
                Monthly Detection Trend
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                Number of crop scans per month
              </p>
            </div>

            <TrendingUp className="text-green-700" size={22} />
          </div>

          <div className="mt-8 flex h-56 items-end justify-between gap-3 border-b border-gray-100 px-2">
            {monthlyData.map((item) => (
              <div
                key={`${item.month}-${item.year}`}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <span className="text-xs font-semibold text-gray-500">
                  {item.scans}
                </span>

                <div
                  className="w-full max-w-12 rounded-t-lg bg-green-600 transition-all hover:bg-green-800"
                  style={{
                    height: item.scans
                      ? `${Math.max(
                          (item.scans / maxMonthlyScans) * 75,
                          5
                        )}%`
                      : '0%',
                  }}
                />

                <span className="text-xs text-gray-400">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crop-wise statistics */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="font-bold text-gray-900">
            Crop-wise Analysis
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Health distribution for each crop
          </p>
        </div>

        {cropData.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">
            No crop detection records available yet.
          </p>
        ) : (
          <div className="space-y-6">
            {cropData.map((crop) => (
              <div key={crop.name}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-gray-800">
                    {crop.name}
                  </span>

                  <span className="text-xs text-gray-500">
                    {crop.scans} scans · {crop.healthy} healthy · {crop.diseased} diseased
                  </span>
                </div>

                <div className="flex h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="bg-green-600 transition-all"
                    style={{
                      width: `${
                        crop.scans
                          ? (crop.healthy / crop.scans) * 100
                          : 0
                      }%`,
                    }}
                  />

                  <div
                    className="bg-orange-500 transition-all"
                    style={{
                      width: `${
                        crop.scans
                          ? (crop.diseased / crop.scans) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-5 border-t border-gray-100 pt-5">
          <span className="flex items-center gap-2 text-xs text-gray-500">
            <span className="h-3 w-3 rounded-sm bg-green-600" />
            Healthy
          </span>

          <span className="flex items-center gap-2 text-xs text-gray-500">
            <span className="h-3 w-3 rounded-sm bg-orange-500" />
            Diseased
          </span>
        </div>
      </section>

      {/* Common diseases */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="font-bold text-gray-900">
            Commonly Detected Diseases
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            Distribution of detected diseases
          </p>
        </div>

        {diseaseData.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">
            No diseases detected yet. Your healthy crop records will still appear in the statistics.
          </p>
        ) : (
          <div className="space-y-5">
            {diseaseData.map((disease) => (
              <div key={disease.name}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {disease.name}
                    </p>

                    <p className="text-xs text-gray-400">
                      {disease.crop}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-800">
                      {disease.count}
                    </p>

                    <p className="text-xs text-gray-400">
                      {disease.percentage}%
                    </p>
                  </div>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${disease.color}`}
                    style={{
                      width: `${disease.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Live data notice */}
      <div className="flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 p-4">
        <Leaf size={19} className="mt-0.5 shrink-0 text-green-700" />

        <div>
          <p className="text-sm font-semibold text-green-900">
            Live Crop Statistics
          </p>

          <p className="mt-1 text-xs leading-5 text-green-800">
            Statistics are calculated from your actual AI detection
            records stored in the database.
          </p>
        </div>
      </div>

    </div>
  )
}

export default CropStatistics
