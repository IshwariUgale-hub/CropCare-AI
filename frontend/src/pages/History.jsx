
import { useMemo, useState } from 'react'
import {
  Search,
  Filter,
  CalendarDays,
  Download,
  Eye,
  Leaf,
  AlertCircle,
  CheckCircle2,
  FileText,
  ScanSearch,
  X,
} from 'lucide-react'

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
]

function History() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedRecord, setSelectedRecord] = useState(null)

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

  const downloadCSV = () => {
    const headers = [
      'ID',
      'Crop',
      'Disease',
      'Date',
      'Confidence',
      'Status',
    ]

    const rows = filteredRecords.map((r) => [
      r.id,
      r.crop,
      r.disease,
      r.date,
      r.confidence,
      r.status,
    ])

    const csv = [
      headers,
      ...rows,
    ].map((row) => row.join(',')).join('\n')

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

      {/* Summary */}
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

      {/* Records */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-6 lg:flex-row lg:items-center">

          <div>
            <h2 className="font-bold">All Detection Records</h2>
            <p className="mt-1 text-xs text-gray-400">
              Review your crop analysis history
            </p>
          </div>

          <button
            onClick={downloadCSV}
            className="flex items-center justify-center gap-2 rounded-xl border border-green-200 px-4 py-2.5 text-sm font-semibold text-green-800 hover:bg-green-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-3 border-b border-gray-100 p-5 md:flex-row">

          <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
            <Search size={18} className="text-gray-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search crop, disease or record ID..."
              className="w-full text-sm outline-none"
            />

            {search && (
              <button onClick={() => setSearch('')} aria-label="Clear search">
                <X size={16} className="text-gray-400" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3">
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
        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left">

            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-400">
              <tr>
                <th className="px-6 py-4">Record ID</th>
                <th className="px-6 py-4">Crop</th>
                <th className="px-6 py-4">Diagnosis</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Confidence</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-t border-gray-50 transition hover:bg-gray-50"
                >
                  <td className="px-6 py-5 text-xs font-semibold text-gray-500">
                    {record.id}
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="rounded-lg bg-green-50 p-2 text-green-700">
                        <Leaf size={17} />
                      </div>
                      <span className="text-sm font-semibold">
                        {record.crop}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-600">
                    {record.disease}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-500">
                    {new Date(record.date + 'T00:00:00').toLocaleDateString('en-IN')}
                  </td>

                  <td className="px-6 py-5 text-sm font-medium text-gray-700">
                    {record.confidence}
                  </td>

                  <td className="px-6 py-5">
                    <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                      record.status === 'Healthy'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-orange-50 text-orange-700'
                    }`}>
                      {record.status}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-900"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <Search className="mx-auto mb-3 text-gray-300" size={30} />
                    <p className="font-semibold text-gray-600">
                      No records found
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-400">
          Showing {filteredRecords.length} of {records.length} records
        </div>
      </div>

      {/* Record details modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Detection Details</h3>

              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-4">

              <Detail label="Record ID" value={selectedRecord.id} />
              <Detail label="Crop Name" value={selectedRecord.crop} />
              <Detail label="Diagnosis" value={selectedRecord.disease} />
              <Detail label="Detection Date" value={selectedRecord.date} />
              <Detail label="Confidence" value={selectedRecord.confidence} />

              <div>
                <p className="text-xs text-gray-400">Status</p>
                <span className="mt-2 inline-block rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  {selectedRecord.status}
                </span>
              </div>

              <p className="rounded-xl bg-yellow-50 p-3 text-xs leading-5 text-yellow-800">
                Sample record for frontend demonstration. Actual prediction records will be loaded from the database.
              </p>

            </div>

            <button
              onClick={() => setSelectedRecord(null)}
              className="mt-6 w-full rounded-xl bg-green-700 py-3 text-sm font-semibold text-white hover:bg-green-800"
            >
              Close
            </button>

          </div>
        </div>
      )}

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

function Detail({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-gray-100 pb-3">
      <span className="text-sm text-gray-400">{label}</span>
      <span className="text-right text-sm font-semibold">{value}</span>
    </div>
  )
}

export default History