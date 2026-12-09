
import { useState } from 'react'
import {
  UploadCloud,
  Image as ImageIcon,
  ScanSearch,
  Leaf,
  X,
  AlertCircle,
  CheckCircle2,
  Sprout,
  Activity,
  BrainCircuit,
  CalendarDays,
  RotateCcw,
  Flame,
} from 'lucide-react'

function DiseaseDetection({ onDetectionComplete }) {
  const API_URL = 'http://127.0.0.1:8000'

  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [crop, setCrop] = useState('Tomato')
  const [showResult, setShowResult] = useState(false)
  const [result, setResult] = useState(null)
  const [heatmapUrl, setHeatmapUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please upload a JPG, PNG or WEBP image.')
      event.target.value = ''
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Image must be smaller than 10 MB.')
      event.target.value = ''
      return
    }

    if (preview) URL.revokeObjectURL(preview)

    setImage(file)
    setPreview(URL.createObjectURL(file))
    setShowResult(false)
    setResult(null)
    setHeatmapUrl(null)
    setError('')
  }

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview)

    setImage(null)
    setPreview(null)
    setShowResult(false)
    setResult(null)
    setHeatmapUrl(null)
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!image) {
      setError('Please upload a crop image first.')
      return
    }

    const token = localStorage.getItem('access_token')

    if (!token) {
      setError('Your session has expired. Please log in again.')
      return
    }

    setLoading(true)
    setError('')
    setShowResult(false)

    try {
      const formData = new FormData()
      formData.append('file', image)

      const response = await fetch(`${API_URL}/detection/predict`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Disease detection failed.')
      }

      setResult(data)
      onDetectionComplete?.(data)

      setHeatmapUrl(
        data.heatmap_url
          ? `${API_URL}${data.heatmap_url}`
          : null
      )

      setShowResult(true)
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  const resetResults = () => {
    setShowResult(false)
    setResult(null)
    setHeatmapUrl(null)
  }

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
          <Sprout size={18} />
          AI Crop Health Analysis
        </div>

        <h1 className="text-2xl font-bold md:text-3xl">
          Disease Detection
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Upload a crop image to explore disease prediction and visual
          heatmap analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Main Section */}
        <div className="space-y-6 xl:col-span-2">

          {/* Upload Card */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <div>
              <h2 className="font-bold text-gray-800">
                Upload Crop Image
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Select a clear image from your device.
              </p>
            </div>

            {!preview ? (
              <label className="mt-6 flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-green-200 bg-green-50/40 p-6 text-center transition hover:border-green-500 hover:bg-green-50">

                <div className="mb-4 rounded-2xl bg-green-100 p-4 text-green-700">
                  <UploadCloud size={35} />
                </div>

                <h3 className="font-semibold text-gray-800">
                  Drag your image here or browse
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  Supported formats: JPG, JPEG, PNG, WEBP
                </p>

                <span className="mt-5 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white">
                  Choose Image
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleImage}
                />
              </label>
            ) : (
              <div className="mt-6 space-y-4">

                <div className="relative overflow-hidden rounded-2xl bg-gray-50">
                  <img
                    src={preview}
                    alt="Uploaded crop"
                    className="mx-auto max-h-80 w-full object-contain"
                  />

                  <button
                    onClick={removeImage}
                    className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-500 shadow hover:bg-red-50"
                    aria-label="Remove image"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-green-50 p-3">
                  <ImageIcon className="text-green-700" size={22} />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {image?.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(image.size / 1024).toFixed(1)} KB
                    </p>
                  </div>

                  <CheckCircle2 className="text-green-600" size={20} />
                </div>

              </div>
            )}
          </div>

          {/* Crop Selection */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <h2 className="font-bold text-gray-800">
              Crop Information
            </h2>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Select Crop Type
              </label>

              <select
                value={crop}
                onChange={(event) => {
                  setCrop(event.target.value)
                  resetResults()
                }}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
              >
                <option>Tomato</option>
                <option>Potato</option>
                <option>Corn</option>
                <option>Apple</option>
                <option>Grape</option>
                <option>Rice</option>
                <option>Other</option>
              </select>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleSubmit}
              disabled={loading || !image}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ScanSearch size={19} />
              {loading ? 'Analyzing Image...' : 'Analyze Crop Image'}
            </button>

            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                <AlertCircle size={18} className="shrink-0" />
                {error}
              </div>
            )}

            <p className="mt-3 text-center text-xs text-gray-400">
              Powered by your trained TensorFlow model.
            </p>
          </div>

          {/* Prediction Results */}
          {showResult && result && (
            <div className="space-y-6">

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">
                    Analysis Overview
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-gray-800">
                    Detection Results
                  </h2>
                </div>

                <button
                  onClick={resetResults}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  <RotateCcw size={16} />
                  Reset Results
                </button>
              </div>

              {/* Disease Result Card */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <div className="flex items-center gap-3">
                  <div className={`rounded-xl p-3 ${
                    result.status === 'Healthy'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-orange-50 text-orange-600'
                  }`}>
                    {result.status === 'Healthy'
                      ? <CheckCircle2 size={24} />
                      : <AlertCircle size={24} />
                    }
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      AI Model Prediction
                    </p>
                    <h3 className="text-xl font-bold text-gray-800">
                      {result.meets_confidence_threshold === false ? 'Uncertain prediction' : result.disease}
                    </h3>
                  </div>

                  <span className={`ml-auto rounded-full px-3 py-1.5 text-xs font-semibold ${
                    result.status === 'Healthy'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-orange-50 text-orange-700'
                  }`}>
                    {result.status}
                  </span>
                </div>

                {result.meets_confidence_threshold === false && (
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                    Low-confidence result: {result.confidence}% is below your selected {result.confidence_threshold}% threshold. The predicted disease is hidden because it did not meet your confidence preference. Please upload a clearer image and verify the result with an agricultural expert.
                  </div>
                )}

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-400">
                      Predicted Crop
                    </p>
                    <p className="mt-1 font-bold text-gray-800">
                      {result.crop_name}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-400">
                      Model Confidence
                    </p>
                    <p className="mt-1 font-bold text-green-700">
                      {result.confidence}%
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-green-50 p-4">
                  <p className="text-sm leading-6 text-green-900">
                    The model classified this image as {result.disease}.
                    Please verify the result before making crop treatment
                    decisions.
                  </p>
                </div>
              </div>

              {/* AI Disease Explanation & Farmer Action Plan */}
              {result.meets_confidence_threshold !== false && result.recommendation && (
                <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-green-50 p-3 text-green-700">
                      <Sprout size={23} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-700">CropCare AI Advisor</p>
                      <h3 className="mt-1 text-xl font-bold text-gray-800">Understand the result & take action</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-600">{result.recommendation.overview}</p>
                    </div>
                  </div>

                  {result.recommendation.status === 'Healthy' ? (
                    <div className="mt-5 rounded-xl bg-green-50 p-4">
                      <h4 className="font-semibold text-green-900">Keep your crop healthy</h4>
                      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-green-900">
                        {(result.recommendation.immediate_actions || []).map((item, index) => <li key={`healthy-${index}`}>{item}</li>)}
                      </ul>
                    </div>
                  ) : (
                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      {[
                        ['Why might this have happened?', result.recommendation.possible_causes, 'bg-amber-50'],
                        ['What to do now', result.recommendation.immediate_actions, 'bg-blue-50'],
                        ['How to prevent it', result.recommendation.prevention, 'bg-green-50'],
                        ['Monitor recovery', result.recommendation.monitoring, 'bg-purple-50'],
                        ['When to get expert help', result.recommendation.when_to_seek_help, 'bg-orange-50'],
                      ].map(([heading, items, tone]) => (
                        <section key={heading} className={`rounded-xl p-4 ${tone}`}>
                          <h4 className="font-semibold text-gray-800">{heading}</h4>
                          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                            {(items || []).map((item, index) => <li key={`${heading}-${index}`}>{item}</li>)}
                          </ul>
                        </section>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <h4 className="text-sm font-semibold text-gray-800">Observed symptoms for this class</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">
                      {(result.recommendation.symptoms || []).map((item, index) => <li key={`symptom-${index}`}>{item}</li>)}
                    </ul>
                  </div>

                  <p className="mt-4 text-xs leading-5 text-gray-500">
                    {result.recommendation.guidance_note || 'General crop-care guidance only.'} {result.recommendation.information_available === false ? 'Detailed disease-specific information is not yet available for this class.' : ''} Always confirm the diagnosis locally. Use only crop-labelled products registered in your area and follow their labels.
                  </p>
                </div>
              )}

              {/* Grad-CAM Heatmap */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                    <BrainCircuit size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800">
                      Grad-CAM Visualization
                    </h3>
                    <p className="text-xs text-gray-400">
                      Visual explanation of model attention
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">

                  <div>
                    <p className="mb-3 text-sm font-semibold text-gray-700">
                      Original Image
                    </p>

                    <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                      <img
                        src={preview}
                        alt="Original uploaded crop"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-semibold text-gray-700">
                      Actual Grad-CAM Heatmap
                    </p>

                    <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                      {heatmapUrl ? (
                        <img
                          src={heatmapUrl}
                          alt="Actual Grad-CAM heatmap"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <p className="text-sm text-gray-500">
                          Heatmap image is unavailable.
                        </p>
                      )}
                    </div>
                  </div>

                </div>

                <div className="mt-5 rounded-xl bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-700">
                    Heatmap Color Guide
                  </p>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-600">
                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-500" />
                      Higher model attention
                    </span>

                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-orange-400" />
                      Medium model attention
                    </span>

                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-yellow-300" />
                      Lower model attention
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex gap-3 rounded-xl border border-purple-100 bg-purple-50 p-4">
                  <Flame size={20} className="shrink-0 text-purple-700" />

                  <p className="text-xs leading-5 text-purple-800">
                    Grad-CAM highlights image regions that influenced the
                    model's prediction. It does not necessarily show the
                    exact boundaries of a disease.
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Leaf className="text-green-700" size={20} />
              <h3 className="font-bold">Image Guidelines</h3>
            </div>

            <ul className="mt-5 space-y-4 text-sm text-gray-600">
              {[
                'Use a clear and focused plant image.',
                'Ensure proper lighting.',
                'Avoid blurry images.',
                'Capture the affected area clearly.',
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="shrink-0 text-green-600" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-green-800 p-5 text-white">
            <Sprout size={28} className="text-green-200" />

            <h3 className="mt-4 font-bold">
              AI-Powered Analysis
            </h3>

            <p className="mt-2 text-sm leading-6 text-green-100">
              CropCare AI uses deep learning to classify plant diseases
              and Grad-CAM to visualize image regions that influence
              predictions.
            </p>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
            <div className="flex items-center gap-2">
              <Activity size={20} className="text-purple-700" />
              <h3 className="font-bold text-purple-900">
                Model Explainability
              </h3>
            </div>

            <p className="mt-3 text-xs leading-6 text-purple-800">
              Grad-CAM helps explain which image regions influenced a
              model's prediction. It does not necessarily outline the
              exact boundaries of a disease.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4">
            <div className="flex gap-2">
              <AlertCircle size={19} className="shrink-0 text-orange-600" />

              <div>
                <h4 className="text-sm font-semibold text-orange-800">
                  Important Note
                </h4>
                <p className="mt-1 text-xs leading-5 text-orange-700">
                  AI predictions are not a substitute for expert
                  agricultural advice. Verify results before treatment.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default DiseaseDetection
