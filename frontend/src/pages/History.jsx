
import { useEffect, useMemo, useState } from 'react'
import { formatDateByPreference } from '../utils/preferences'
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

const API_URL = 'http://127.0.0.1:8000'

// Get the uploaded image URL from the backend's saved image path
const getImageUrl = (imagePath) => {
  if (!imagePath) return ''

  const filename = imagePath.split(/[\\/]/).pop()
  return `${API_URL}/uploads/detections/${filename}`
}

function History() {
  const [records, setRecords] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedCrop, setSelectedCrop] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch actual detection history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true)
        setError('')

        const token = localStorage.getItem('access_token')

        if (!token) {
          throw new Error('Please log in to view your detection history.')
        }

        const response = await fetch(`${API_URL}/history/`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.detail || 'Failed to fetch detection history.')
        }

        setRecords(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  // Search and filter
  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const crop = record.crop_name || ''
      const disease = record.disease_name || ''
      const id = String(record.id)

      const matchesSearch =
        crop.toLowerCase().includes(search.toLowerCase()) ||
        disease.toLowerCase().includes(search.toLowerCase()) ||
        id.toLowerCase().includes(search.toLowerCase())

      const matchesFilter =
        filter === 'All' || record.status === filter

      return matchesSearch && matchesFilter
    })
  }, [records, search, filter])

  // Group detections by crop
  const cropGroups = useMemo(() => {
    return filteredRecords.reduce((groups, record) => {
      const crop = record.crop_name

      if (!groups[crop]) {
        groups[crop] = []
      }

      groups[crop].push(record)
      return groups
    }, {})
  }, [filteredRecords])

  const selectedRecords = selectedCrop
    ? filteredRecords.filter(
        (record) => record.crop_name === selectedCrop
      )
    : []

  // Dynamic summary values
  const totalDetections = records.length

  const healthyCount = records.filter(
    (record) => record.status === 'Healthy'
  ).length

  const diseaseCount = records.filter(
    (record) => record.status === 'Disease Detected'
  ).length

  const formatDate = (date) => {
    if (!date) return 'N/A'

    const prefs = JSON.parse(localStorage.getItem('cropcare_preferences') || '{}')
    return formatDateByPreference(date, prefs.dateFormat || 'DD/MM/YYYY', true)
  }

  const formatConfidence = (confidence) => {
    if (confidence === null || confidence === undefined) {
      return 'N/A'
    }

    return `${Number(confidence).toFixed(2)}%`
  }

  // Export actual filtered records
  const downloadCSV = () => {
    const headers = [
      'ID',
      'Crop',
      'Disease',
      'Date',
      'Confidence',
      'Status',
    ]

    const escapeCSV = (value) =>
      `"${String(value ?? '').replace(/"/g, '""')}"`

    const rows = filteredRecords.map((record) => [
      record.id,
      record.crop_name,
      record.disease_name,
      formatDate(record.created_at),
      formatConfidence(record.confidence),
      record.status,
    ])

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(','))
      .join('\n')

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'cropcare-detection-history.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-green-700" />
        <p className="text-sm font-medium text-gray-500">
          Loading your detection history...
        </p>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <AlertCircle className="mx-auto mb-3 text-red-500" size={32} />
        <h2 className="font-bold text-gray-800">
          Unable to load history
        </h2>
        <p className="mt-2 text-sm text-gray-500">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-5 rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
        >
          Try Again
        </button>
      </div>
    )
  }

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
          value={totalDetections}
          color="text-blue-600 bg-blue-50"
        />

        <SummaryCard
          icon={CheckCircle2}
          title="Healthy Crops"
          value={healthyCount}
          color="text-green-700 bg-green-50"
        />

        <SummaryCard
          icon={AlertCircle}
          title="Diseases Found"
          value={diseaseCount}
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
          disabled={filteredRecords.length === 0}
          className="flex items-center justify-center gap-2 rounded-xl border border-green-200 bg-white px-4 py-3 text-sm font-semibold text-green-800 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50"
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
                const cropDiseaseCount = cropRecords.filter(
                  (r) => r.status === 'Disease Detected'
                ).length

                return (
                  <button
                    key={crop}
                    onClick={() => setSelectedCrop(crop)}
                    className="group overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={getImageUrl(cropRecords[0].image_path)}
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
                            Last analyzed: {formatDate(cropRecords[0].created_at)}
                          </p>
                        </div>

                        <div className="rounded-xl bg-green-50 p-3 text-green-700">
                          <Leaf size={22} />
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                        <div className="flex gap-3 text-xs">
                          <span className="font-medium text-green-700">
                            {cropRecords.length - cropDiseaseCount} Healthy
                          </span>
                          <span className="font-medium text-orange-600">
                            {cropDiseaseCount} Disease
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
              src={getImageUrl(selectedRecords[0]?.image_path)}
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
                          src={getImageUrl(record.image_path)}
                          alt={`${record.crop_name} detection`}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex-1 p-5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-gray-400">
                              Record ID: CC{String(record.id).padStart(3, '0')}
                            </p>
                            <h4 className="mt-1 text-lg font-bold text-gray-800">
                              {record.disease_name}
                            </h4>
                          </div>

                          <span
                            className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                              record.status === 'Healthy'
                                ? 'bg-green-50 text-green-700'
                                : 'bg-orange-50 text-orange-700'
                            }`}
                          >
                            {record.status}
                          </span>
                        </div>

                        <div className="mt-4 space-y-2 border-t border-gray-100 pt-3">
                          <InfoRow
                            label="Detection Date"
                            value={formatDate(record.created_at)}
                          />

                          <InfoRow
                            label="Confidence"
                            value={formatConfidence(record.confidence)}
                          />

                          <InfoRow
                            label="Crop"
                            value={record.crop_name}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
                      <p className="text-xs text-gray-400">
                        Actual detection record · Powered by CropCare-AI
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
        Your detection history is securely retrieved from your account.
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
      <span className="text-right font-semibold text-gray-700">
        {value}
      </span>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-12 text-center">
      <Search className="mx-auto mb-3 text-gray-300" size={30} />
      <p className="font-semibold text-gray-600">No records found</p>
      <p className="mt-1 text-xs text-gray-400">
        Try changing your search or filter, or complete a new detection.
      </p>
    </div>
  )
}

export default History
