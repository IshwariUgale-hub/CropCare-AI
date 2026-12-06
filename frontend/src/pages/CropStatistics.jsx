
import {
  Sprout,
  Leaf,
  AlertCircle,
  ScanSearch,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  ArrowUpRight,
  BarChart3,
  PieChart,
} from 'lucide-react'

const cropData = [
  { name: 'Tomato', scans: 85, healthy: 58, diseased: 27, color: 'bg-green-600' },
  { name: 'Potato', scans: 70, healthy: 49, diseased: 21, color: 'bg-blue-500' },
  { name: 'Corn', scans: 60, healthy: 42, diseased: 18, color: 'bg-yellow-500' },
  { name: 'Apple', scans: 45, healthy: 36, diseased: 9, color: 'bg-orange-500' },
  { name: 'Grape', scans: 35, healthy: 28, diseased: 7, color: 'bg-purple-500' },
]

const diseaseData = [
  { name: 'Early Blight', crop: 'Tomato', count: 32, percentage: 35, color: 'bg-orange-500' },
  { name: 'Late Blight', crop: 'Potato', count: 24, percentage: 27, color: 'bg-red-500' },
  { name: 'Common Rust', crop: 'Corn', count: 18, percentage: 20, color: 'bg-yellow-500' },
  { name: 'Leaf Spot', crop: 'Grape', count: 11, percentage: 12, color: 'bg-purple-500' },
  { name: 'Other', crop: 'Various', count: 6, percentage: 6, color: 'bg-gray-400' },
]

const monthlyData = [
  { month: 'Jul', scans: 30 },
  { month: 'Aug', scans: 45 },
  { month: 'Sep', scans: 38 },
  { month: 'Oct', scans: 65 },
  { month: 'Nov', scans: 52 },
  { month: 'Dec', scans: 85 },
]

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
  const totalScans = 295
  const healthy = 213
  const diseased = 82
  const healthyPercentage = Math.round((healthy / totalScans) * 100)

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
          July – December 2026
        </div>
      </section>

      {/* Statistics cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Scans"
          value="295"
          subtitle="Total crop images analyzed"
          icon={ScanSearch}
          iconStyle="bg-blue-50 text-blue-600"
          trend="+12%"
        />

        <StatCard
          title="Healthy Crops"
          value="213"
          subtitle="72% of total scans"
          icon={Leaf}
          iconStyle="bg-green-50 text-green-700"
          trend="+8%"
        />

        <StatCard
          title="Diseased Crops"
          value="82"
          subtitle="Require attention"
          icon={AlertCircle}
          iconStyle="bg-orange-50 text-orange-600"
        />

        <StatCard
          title="Crop Varieties"
          value="5"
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
            <h3 className="font-bold text-gray-900">Crop Health Overview</h3>
          </div>
          <p className="mt-1 text-xs text-gray-400">
            Healthy vs diseased crops
          </p>

          <div className="mt-8 flex justify-center">
            <div
              className="relative flex h-48 w-48 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#15803d 0% ${healthyPercentage}%, #f97316 ${healthyPercentage}% 100%)`
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-gray-900">295</span>
                <span className="text-xs text-gray-400">Total scans</span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="h-3 w-3 rounded-full bg-green-700" />
                Healthy crops
              </div>
              <span className="text-sm font-bold">213 (72%)</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="h-3 w-3 rounded-full bg-orange-500" />
                Diseased crops
              </div>
              <span className="text-sm font-bold">82 (28%)</span>
            </div>
          </div>
        </div>

        {/* Monthly trend */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900">Monthly Detection Trend</h3>
              <p className="mt-1 text-xs text-gray-400">
                Number of crop scans per month
              </p>
            </div>
            <TrendingUp className="text-green-700" size={22} />
          </div>

          <div className="mt-8 flex h-56 items-end justify-between gap-3 border-b border-gray-100 px-2">
            {monthlyData.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <span className="text-xs font-semibold text-gray-500">
                  {item.scans}
                </span>
                <div
                  className="w-full max-w-12 rounded-t-lg bg-green-600 transition-all hover:bg-green-800"
                  style={{ height: `${(item.scans / 100) * 75}%` }}
                />
                <span className="text-xs text-gray-400">{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crop-wise statistics */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="font-bold text-gray-900">Crop-wise Analysis</h3>
          <p className="mt-1 text-xs text-gray-400">
            Health distribution for each crop
          </p>
        </div>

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
                  style={{ width: `${(crop.healthy / crop.scans) * 100}%` }}
                />
                <div
                  className="bg-orange-500 transition-all"
                  style={{ width: `${(crop.diseased / crop.scans) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-5 border-t border-gray-100 pt-5">
          <span className="flex items-center gap-2 text-xs text-gray-500">
            <span className="h-3 w-3 rounded-sm bg-green-600" /> Healthy
          </span>
          <span className="flex items-center gap-2 text-xs text-gray-500">
            <span className="h-3 w-3 rounded-sm bg-orange-500" /> Diseased
          </span>
        </div>
      </section>

      {/* Common diseases */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="font-bold text-gray-900">Commonly Detected Diseases</h3>
          <p className="mt-1 text-xs text-gray-400">
            Distribution of detected diseases
          </p>
        </div>

        <div className="space-y-5">
          {diseaseData.map((disease) => (
            <div key={disease.name}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {disease.name}
                  </p>
                  <p className="text-xs text-gray-400">{disease.crop}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">
                    {disease.count}
                  </p>
                  <p className="text-xs text-gray-400">{disease.percentage}%</p>
                </div>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full ${disease.color}`}
                  style={{ width: `${disease.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Demo notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
        <AlertCircle size={19} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-sm font-semibold text-amber-900">
            Demo Statistics
          </p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            These numbers are sample data created for the frontend preview.
            Actual crop statistics will be calculated from saved AI detection
            records after backend and database integration.
          </p>
        </div>
      </div>

    </div>
  )
}

export default CropStatistics
