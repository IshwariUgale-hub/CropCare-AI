
import {
  Sprout,
  ArrowRight,
  ScanSearch,
  CloudSun,
  ChartNoAxesCombined,
  ShieldCheck,
  Leaf,
  Menu,
} from 'lucide-react'

export default function Landing({ onGetStarted }) {
  const features = [
    {
      icon: ScanSearch,
      title: 'AI Disease Detection',
      description:
        'Upload a crop image and identify possible plant diseases with AI-powered analysis.',
    },
    {
      icon: ChartNoAxesCombined,
      title: 'Crop Insights',
      description:
        'Keep track of your crop health and explore your detection history and statistics.',
    },
    {
      icon: CloudSun,
      title: 'Weather Updates',
      description:
        'Stay informed about weather conditions that may affect your crops.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f8faf6] text-[#183b2b]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-green-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="flex items-center gap-2">
            <div className="rounded-xl bg-green-700 p-2 text-white">
              <Sprout size={25} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              CropCare<span className="text-green-600">-AI</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#home" className="transition hover:text-green-700">
              Home
            </a>
            <a href="#features" className="transition hover:text-green-700">
              Features
            </a>
            <a href="#about" className="transition hover:text-green-700">
              About
            </a>
          </div>

          <button
            onClick={onGetStarted}
            className="flex items-center gap-2 rounded-full bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800"
          >
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2000&q=85"
            alt="Green agricultural fields"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102d20]/95 via-[#153d29]/85 to-[#153d29]/35" />
        </div>

        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-300/30 bg-white/10 px-4 py-2 text-sm text-green-100 backdrop-blur">
              <Leaf size={16} />
              Smart Farming. Healthier Crops.
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Protect Your Crops With
              <span className="block text-[#a7e5a9]">
                AI-Powered Intelligence
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-green-50/85 md:text-lg">
              CropCare-AI helps you monitor crop health, detect possible plant
              diseases, and make informed farming decisions through intelligent
              technology.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={onGetStarted}
                className="flex items-center gap-2 rounded-full bg-[#a7e5a9] px-7 py-3.5 font-bold text-[#173c27] shadow-lg transition hover:-translate-y-1 hover:bg-white"
              >
                Explore Dashboard <ArrowRight size={18} />
              </button>

              <a
                href="#features"
                className="rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-green-50/90">
              <div>
                <div className="text-2xl font-bold text-white">AI</div>
                <div>Powered Analysis</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">Smart</div>
                <div>Crop Monitoring</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">Easy</div>
                <div>To Use Platform</div>
              </div>
            </div>
          </div>

          {/* Hero Information Card */}
          <div className="hidden md:flex md:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-white/30 bg-white/95 p-6 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Welcome to</p>
                  <h3 className="mt-1 text-xl font-bold text-[#183b2b]">
                    CropCare-AI
                  </h3>
                </div>
                <div className="rounded-2xl bg-green-100 p-3 text-green-700">
                  <Sprout size={27} />
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=900&q=85"
                  alt="Healthy green crops"
                  className="h-44 w-full object-cover"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-gray-500">
                  Your smart farming companion
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Monitor plant health, explore crop insights, and access
                  intelligent farming tools in one place.
                </p>
              </div>

              <button
                onClick={onGetStarted}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800"
              >
                Open Dashboard <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-[0.2em] text-green-700">
              What We Offer
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#183b2b] md:text-4xl">
              Smarter Tools for Better Crop Care
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Explore the tools designed to make crop monitoring simpler and
              more accessible.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-green-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="inline-flex rounded-2xl bg-green-100 p-4 text-green-700">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#183b2b]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[#eaf3e9] px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-green-700">
              About CropCare-AI
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#183b2b] md:text-4xl">
              Bringing Technology Closer to Agriculture
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              CropCare-AI is designed to support smarter crop monitoring by
              combining artificial intelligence, crop information, and
              weather insights in a single platform.
            </p>

            <button
              onClick={onGetStarted}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Get Started <ArrowRight size={17} />
            </button>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=85"
              alt="Agricultural field with growing crops"
              className="h-80 w-full rounded-3xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-4 shadow-lg sm:-left-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-700">
                  <ShieldCheck size={25} />
                </div>
                <div>
                  <p className="font-bold text-[#183b2b]">Smarter Crop Care</p>
                  <p className="text-xs text-gray-500">
                    Technology for agriculture
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#173c29] px-5 py-16 text-center text-white md:px-8">
        <h2 className="text-3xl font-bold md:text-4xl">
          Ready to Explore Smarter Farming?
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-green-100/80">
          Start exploring CropCare-AI and discover tools for better crop
          monitoring.
        </p>
        <button
          onClick={onGetStarted}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#a7e5a9] px-8 py-3.5 font-bold text-[#173c27] transition hover:bg-white"
        >
          Go to Dashboard <ArrowRight size={18} />
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-[#102d20] px-5 py-7 text-center text-sm text-green-100/70">
        <div className="flex items-center justify-center gap-2 font-bold text-white">
          <Sprout size={19} /> CropCare-AI
        </div>
        <p className="mt-3">
          Smart Farming. Healthier Crops. Better Decisions.
        </p>
        <p className="mt-2 text-xs">
          © {new Date().getFullYear()} CropCare-AI. All rights reserved.
        </p>
      </footer>
    </div>
  )
}