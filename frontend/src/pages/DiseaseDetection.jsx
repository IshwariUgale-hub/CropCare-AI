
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
  Flame,
  CalendarDays,
  RotateCcw,
} from 'lucide-react'

// Temporary demonstration results.
// These will eventually come from the TensorFlow model API.
const demoResults = {
  Tomato: {
    disease: 'Early Blight',
    confidence: '96.8%',
    description:
      'The sample prediction indicates possible Early Blight symptoms. The highlighted heatmap areas are illustrative only.',
    status: 'Disease Detected',
  },
  Potato: {
    disease: 'Late Blight',
    confidence: '95.6%',
    description:
      'The sample prediction indicates possible Late Blight symptoms. The highlighted heatmap areas are illustrative only.',
    status: 'Disease Detected',
  },
  Corn: {
    disease: 'Common Rust',
    confidence: '94.5%',
    description:
      'The sample prediction indicates possible Common Rust symptoms. The highlighted heatmap areas are illustrative only.',
    status: 'Disease Detected',
  },
  Apple: {
    disease: 'Apple Scab',
    confidence: '92.4%',
    description:
      'The sample prediction indicates possible Apple Scab symptoms. The highlighted heatmap areas are illustrative only.',
    status: 'Disease Detected',
  },
  Grape: {
    disease: 'Healthy',
    confidence: '97.1%',
    description:
      'The sample prediction indicates a healthy crop. This is demonstration data, not a real diagnosis.',
    status: 'Healthy',
  },
  Rice: {
    disease: 'Leaf Blast',
    confidence: '93.7%',
    description:
      'The sample prediction indicates possible Leaf Blast symptoms. The highlighted heatmap areas are illustrative only.',
    status: 'Disease Detected',
  },
  Other: {
    disease: 'Leaf Spot',
    confidence: '90.2%',
    description:
      'This is a generic sample result. Select a supported crop for a more relevant demonstration.',
    status: 'Disease Detected',
  },
}

function DiseaseDetection() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [crop, setCrop] = useState('Tomato')
  const [showResult, setShowResult] = useState(false)

  const handleImage = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      alert('Please upload a JPG or PNG image.')
      event.target.value = ''
      return
    }

    if (preview) URL.revokeObjectURL(preview)

    setImage(file)
    setPreview(URL.createObjectURL(file))
    setShowResult(false)
  }

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview)

    setImage(null)
    setPreview(null)
    setShowResult(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!image) {
      alert('Please upload a crop image first.')
      return
    }

    // Temporary demo result. Real ML prediction will replace this.
    setShowResult(true)
  }

  const result = demoResults[crop] || demoResults.Other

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
                  Supported formats: JPG, JPEG, PNG
                </p>

                <span className="mt-5 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white">
                  Choose Image
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png"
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
                  setShowResult(false)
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

            <button
              onClick={handleSubmit}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              <ScanSearch size={19} />
              Analyze Crop Image
            </button>

            <p className="mt-3 text-center text-xs text-gray-400">
              Currently showing demonstration results.
            </p>
          </div>

          {/* Prediction Results */}
          {showResult && (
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
                  onClick={() => setShowResult(false)}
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
                      Sample Predicted Result
                    </p>
                    <h3 className="text-xl font-bold text-gray-800">
                      {result.disease}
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

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-400">
                      Crop Type
                    </p>
                    <p className="mt-1 font-bold text-gray-800">
                      {crop}
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-400">
                      Demo Confidence
                    </p>
                    <p className="mt-1 font-bold text-green-700">
                      {result.confidence}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-green-50 p-4">
                  <p className="text-sm leading-6 text-green-900">
                    {result.description}
                  </p>
                </div>
              </div>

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

                  {/* Original Image */}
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

                  {/* Demo Heatmap */}
                  <div>
                    <p className="mb-3 text-sm font-semibold text-gray-700">
                      Heatmap Preview
                    </p>

                    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl bg-gray-900">

                      <img
                        src={preview}
                        alt="Illustrative heatmap preview"
                        className="h-full w-full object-contain"
                      />

                      {/* Illustrative overlay only - not actual Grad-CAM */}
                      <div
                        className="pointer-events-none absolute inset-0 mix-blend-screen"
                        style={{
                          backgroundImage: `
                            radial-gradient(ellipse at 35% 40%, rgba(255,0,0,0.85) 0%, rgba(255,80,0,0.65) 12%, transparent 32%),
                            radial-gradient(ellipse at 65% 55%, rgba(255,180,0,0.75) 0%, rgba(255,60,0,0.55) 15%, transparent 36%),
                            radial-gradient(ellipse at 50% 75%, rgba(255,220,0,0.55) 0%, transparent 24%)
                          `,
                        }}
                      />

                      <span className="absolute bottom-3 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
                        Demo Heatmap
                      </span>
                    </div>
                  </div>

                </div>

                {/* Heatmap Legend */}
                <div className="mt-5 rounded-xl bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-700">
                    Heatmap Color Guide
                  </p>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-600">
                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-500" />
                      Higher illustrative attention
                    </span>

                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-orange-400" />
                      Medium illustrative attention
                    </span>

                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-yellow-300" />
                      Lower illustrative attention
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex gap-3 rounded-xl border border-purple-100 bg-purple-50 p-4">
                  <Flame size={20} className="shrink-0 text-purple-700" />

                  <p className="text-xs leading-5 text-purple-800">
                    This heatmap is a static visual demonstration. It does
                    not identify the actual affected region in your uploaded
                    image. A real Grad-CAM heatmap will be generated by the
                    trained TensorFlow model in the future.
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
              CropCare AI will use deep learning to classify plant diseases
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
                  Demonstration predictions are not real diagnoses.
                  Verify actual disease results before making treatment
                  decisions.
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
