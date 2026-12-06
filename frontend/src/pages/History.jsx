
import { useMemo, useState } from 'react'
import {
  Search,
  Filter,
  CalendarDays,
  Download,
  Leaf,
  AlertCircle,
  CheckCircle2,
  ScanSearch,
  ArrowLeft,
  Eye,
} from 'lucide-react'

// Demo crop images
const cropImages = {
  Tomato:
    'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=700',
  Potato:
    'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700',
  Corn:
    'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=700',
  Apple:
    'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700',
  Grape:
    'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=700',
}

// Demo detection data
// Later, this array will be replaced with API data from your backend.
const records = [
  {
    id: 'CC001',
    crop: 'Tomato',
    disease: 'Early Blight',
    date: '2026-12-06',
    confidence: '96.8%',
    status: 'Disease Detected',
  },
  {
    id: 'CC002',
    crop: 'Potato',
    disease: 'Healthy',
    date: '2026-12-05',
    confidence: '98.2%',
    status: 'Healthy',
  },
  {
    id: 'CC003',
    crop: 'Corn',
    disease: 'Common Rust',
    date: '2026-12-04',
    confidence: '94.5%',
    status: 'Disease Detected',
  },
  {
    id: 'CC004',
    crop: 'Apple',
    disease: 'Apple Scab',
    date: '2026-12-02',
    confidence: '92.4%',
    status: 'Disease Detected',
  },
  {
    id: 'CC005',
    crop: 'Grape',
    disease: 'Healthy',
    date: '2026-11-30',
    confidence: '97.1%',
    status: 'Healthy',
  },
  {
    id: 'CC006',
    crop: 'Potato',
    disease: 'Late Blight',
    date: '2026-11-28',
    confidence: '95.6%',
    status: 'Disease Detected',
  },
  {
    id: 'CC007',
    crop: 'Tomato',
    disease: 'Healthy',
    date: '2026-11-25',
    confidence: '98.5%',
    status: 'Healthy',
  },
  {
    id: 'CC008',
    crop: 'Corn',
    disease: 'Healthy',
    date: '2026-11-22',
    confidence: '97.3%',
    status: 'Healthy',
  },
]

function History() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedCrop, setSelectedCrop] = useState(null)

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesSearch =
        record.crop.toLowerCase().includes(search.toLowerCase()) ||
        record.disease.toLowerCase().includes(search.toLowerCase()) ||
        record.id.toLowerCase().includes(search.toLowerCase())

      const matchesFilter =
        filter === 'All' || record.status === filter

      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  // Group records by crop
  const cropGroups = useMemo(() => {
    return filteredRecords.reduce((groups, record) => {
      if (!groups[record.crop]) {
        groups[record.crop] = []
      }

      groups[record.crop].push(record)
      return groups
    }, {})
  }, [filteredRecords])

  const selectedRecords = selectedCrop
    ? filteredRecords.filter(
        (record) => record.crop === selectedCrop
      )
    : []

  const downloadCSV = () => {
    const headers = [
      'ID', 'Crop', 'Disease', 'Date', 'Confidence', 'Status',
    ]

    const rows = filteredRecords.map((r) => [
      r.id,
      r.crop,
      r.disease,
      r.date,
      r.confidence,
      r.status,
    ])

    const csv = [headers, ...rows]
      .map((row) => row.join(','))
      .join('\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'cropcare-detection-history.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  const formatDate = (date) =>
    new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

  return (
    <div className="space-y-7">

      {/* Heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
          <CalendarDays size={18} />
          Your Crop Analysis Records
        </div>

        <h1 className="text-2xl font-bold md:text-3xl">
          Detection History
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Track and review your previous crop disease detection results.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          icon={ScanSearch}
          title="Total Detections"
          value={records.length}
          color="text-blue-600 bg-blue-50"
        />

        <SummaryCard
          icon={CheckCircle2}
          title="Healthy Crops"
          value={records.filter(r => r.status === 'Healthy').length}
          color="text-green-700 bg-green-50"
        />

        <SummaryCard
          icon={AlertCircle}
          title="Diseases Found"
          value={records.filter(r => r.status === 'Disease Detected').length}
          color="text-orange-600 bg-orange-50"
        />
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
          <Search size={18} className="text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crop, disease or record ID..."
            className="w-full text-sm outline-none"
          />
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3">
          <Filter size={17} className="text-gray-400" />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-transparent py-3 text-sm outline-none"
          >
            <option value="All">All Status</option>
            <option value="Healthy">Healthy</option>
            <option value="Disease Detected">Disease Detected</option>
          </select>
        </div>

        <button
          onClick={downloadCSV}
          className="flex items-center justify-center gap-2 rounded-xl border border-green-200 bg-white px-4 py-3 text-sm font-semibold text-green-800 hover:bg-green-50"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {/* Crop Cards View */}
      {!selectedCrop && (
        <div>
          <div className="mb-5">
            <h2 className="text-lg font-bold text-gray-800">
              Your Analyzed Crops
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Select a crop to explore its complete detection history.
            </p>
          </div>

          {Object.keys(cropGroups).length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Object.entries(cropGroups).map(([crop, cropRecords]) => {
                const diseaseCount = cropRecords.filter(
                  r => r.status === 'Disease Detected'
                ).length

                return (
                  <button
                    key={crop}
                    onClick={() => setSelectedCrop(crop)}
                    className="group overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={cropImages[crop]}
                        alt={`${crop} crop`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-green-700">
                        {cropRecords.length} Records
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">
                            {crop}
                          </h3>
                          <p className="mt-1 text-xs text-gray-400">
                            Last analyzed: {formatDate(cropRecords[0].date)}
                          </p>
                        </div>

                        <div className="rounded-xl bg-green-50 p-3 text-green-700">
                          <Leaf size={22} />
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                        <div className="flex gap-3 text-xs">
                          <span className="font-medium text-green-700">
                            {cropRecords.length - diseaseCount} Healthy
                          </span>
                          <span className="font-medium text-orange-600">
                            {diseaseCount} Disease
                          </span>
                        </div>

                        <span className="flex items-center gap-1 text-sm font-semibold text-green-700">
                          View History
                          <Eye size={16} />
                        </span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Selected Crop History */}
      {selectedCrop && (
        <div className="space-y-5">

          <button
            onClick={() => setSelectedCrop(null)}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            <ArrowLeft size={17} />
            Back to Crops
          </button>

          {/* Selected Crop Banner */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm md:flex">
            <img
              src={cropImages[selectedCrop]}
              alt={selectedCrop}
              className="h-48 w-full object-cover md:h-44 md:w-64"
            />

            <div className="flex flex-1 flex-col justify-center p-6">
              <p className="text-sm font-medium text-green-700">
                Crop Detection Records
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-800">
                {selectedCrop} History
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {selectedRecords.length} detection records found.
              </p>
            </div>
          </div>

          {/* Individual Detection Records */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-gray-800">
              All {selectedCrop} Detections
            </h3>

            {selectedRecords.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {selectedRecords.map((record) => (
                  <div
                    key={record.id}
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="h-48 sm:h-auto sm:w-40">
                        <img
                          src={cropImages[record.crop]}
                          alt={`${record.crop} detection`}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex-1 p-5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-gray-400">
                              Record ID: {record.id}
                            </p>
                            <h4 className="mt-1 text-lg font-bold text-gray-800">
                              {record.disease}
                            </h4>
                          </div>

                          <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                            record.status === 'Healthy'
                              ? 'bg-green-50 text-green-700'
                              : 'bg-orange-50 text-orange-700'
                          }`}>
                            {record.status}
                          </span>
                        </div>

                        <div className="mt-4 space-y-2 border-t border-gray-100 pt-3">
                          <InfoRow
                            label="Detection Date"
                            value={formatDate(record.date)}
                          />

                          <InfoRow
                            label="Confidence"
                            value={record.confidence}
                          />

                          <InfoRow
                            label="Crop"
                            value={record.crop}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
                      <p className="text-xs text-gray-400">
                        Demo detection record · Actual image and prediction
                        will come from the ML model.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <p className="text-center text-xs text-gray-400">
        Demo data for frontend development. Database integration will be added later.
      </p>
    </div>
  )
}

function SummaryCard({ icon: Icon, title, value, color }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className={`mb-4 inline-flex rounded-xl p-3 ${color}`}>
        <Icon size={22} />
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold">{value}</h3>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between gap-3 text-sm">
      <span className="text-gray-400">{label}</span>
      <span className="font-semibold text-gray-700">{value}</span>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-12 text-center">
      <Search className="mx-auto mb-3 text-gray-300" size={30} />
      <p className="font-semibold text-gray-600">No records found</p>
      <p className="mt-1 text-xs text-gray-400">
        Try changing your search or filter.
      </p>
    </div>
  )
}

export default History