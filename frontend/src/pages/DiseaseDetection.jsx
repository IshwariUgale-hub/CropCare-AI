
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
} from 'lucide-react'

function DiseaseDetection() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [crop, setCrop] = useState('Tomato')

  const handleImage = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      alert('Please upload a JPG or PNG image.')
      return
    }

    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview)
    setImage(null)
    setPreview(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!image) {
      alert('Please upload a crop image first.')
      return
    }

    alert('Image uploaded successfully! AI prediction integration is our next step.')
  }

  return (
    <div className="space-y-7">

      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-green-700">
          <Sprout size={18} />
          AI Crop Health Analysis
        </div>
        <h1 className="text-2xl font-bold md:text-3xl">
          Disease Detection
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Upload a clear image of your crop leaf to analyze its health.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <div className="space-y-6 xl:col-span-2">

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <h2 className="font-bold">Upload Crop Image</h2>
            <p className="mt-1 text-xs text-gray-400">
              Select an image from your device.
            </p>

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
                    alt="Uploaded crop leaf"
                    className="mx-auto max-h-80 w-full object-contain"
                  />

                  <button
                    onClick={removeImage}
                    className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-500 shadow"
                    aria-label="Remove image"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-green-50 p-3">
                  <ImageIcon className="text-green-700" size={22} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{image?.name}</p>
                    <p className="text-xs text-gray-500">
                      {(image.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <CheckCircle2 className="text-green-600" size={20} />
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <h2 className="font-bold">Crop Information</h2>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Select Crop Type
              </label>

              <select
                value={crop}
                onChange={(event) => setCrop(event.target.value)}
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
              AI prediction will be connected through FastAPI.
            </p>
          </div>
        </div>

        <div className="space-y-5">

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Leaf className="text-green-700" size={20} />
              <h3 className="font-bold">Image Guidelines</h3>
            </div>

            <ul className="mt-5 space-y-4 text-sm text-gray-600">
              <li className="flex gap-3">
                <CheckCircle2 className="shrink-0 text-green-600" size={18} />
                Use a clear and focused leaf image.
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="shrink-0 text-green-600" size={18} />
                Ensure proper lighting.
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="shrink-0 text-green-600" size={18} />
                Avoid blurry images.
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="shrink-0 text-green-600" size={18} />
                Capture the affected area clearly.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-green-800 p-5 text-white">
            <Sprout size={28} className="text-green-200" />

            <h3 className="mt-4 font-bold">AI-Powered Analysis</h3>

            <p className="mt-2 text-sm leading-6 text-green-100">
              CropCare AI uses deep learning to identify potential crop diseases from leaf images.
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
                  AI predictions are informational and should be verified before making crop treatment decisions.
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