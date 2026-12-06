
import { useState } from 'react'
import {
  Sprout,
  ArrowRight,
  ScanSearch,
  CloudSun,
  ChartNoAxesCombined,
  X,
  Eye,
  EyeOff,
  Leaf,
} from 'lucide-react'

const API_URL = 'http://127.0.0.1:8000'

export default function Landing({ onAuthSuccess }) {
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [authError, setAuthError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  })

  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const features = [
    {
      icon: ScanSearch,
      title: 'AI Disease Detection',
      description:
        'Identify possible plant diseases through AI-powered crop image analysis.',
    },
    {
      icon: ChartNoAxesCombined,
      title: 'Crop Insights',
      description:
        'Explore crop health, detection history and farming statistics.',
    },
    {
      icon: CloudSun,
      title: 'Weather Updates',
      description:
        'Stay informed about weather conditions that may affect your crops.',
    },
  ]

  const openAuth = (mode = 'login') => {
    setAuthMode(mode)
    setAuthError('')
    setAuthOpen(true)
  }

  const switchAuthMode = (mode) => {
    setAuthMode(mode)
    setAuthError('')
  }

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError('')
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: loginData.email.trim(),
          password: loginData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Login failed. Please try again.')
      }

      onAuthSuccess(data)
      setAuthOpen(false)
    } catch (error) {
      setAuthError(
        error.message || 'Unable to connect to the server.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  // SIGNUP
  const handleSignup = async (e) => {
    e.preventDefault()
    setAuthError('')

    if (signupData.password !== signupData.confirmPassword) {
      setAuthError('Passwords do not match.')
      return
    }

    if (signupData.password.length < 8) {
      setAuthError('Password must contain at least 8 characters.')
      return
    }

    setIsLoading(true)

    try {
      // Create account
      const signupResponse = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          full_name: signupData.name.trim(),
          email: signupData.email.trim(),
          password: signupData.password,
        }),
      })

      const signupResult = await signupResponse.json()

      if (!signupResponse.ok) {
        throw new Error(
          signupResult.detail || 'Account creation failed.'
        )
      }

      // Automatically login after successful signup
      const loginResponse = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: signupData.email.trim(),
          password: signupData.password,
        }),
      })

      const loginResult = await loginResponse.json()

      if (!loginResponse.ok) {
        throw new Error(
          loginResult.detail || 'Account created, but login failed.'
        )
      }

      onAuthSuccess(loginResult)
      setAuthOpen(false)
    } catch (error) {
      setAuthError(
        error.message || 'Unable to connect to the server.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8faf6] text-[#183b2b]">

      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b border-green-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-green-700 p-2 text-white">
              <Sprout size={25} />
            </div>
            <span className="text-xl font-bold">
              CropCare<span className="text-green-600">-AI</span>
            </span>
          </div>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#home" className="hover:text-green-700">Home</a>
            <a href="#features" className="hover:text-green-700">Features</a>
            <a href="#about" className="hover:text-green-700">About</a>
          </div>

          <button
            onClick={() => openAuth('login')}
            className="rounded-full bg-green-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2000&q=85"
            alt="Agricultural landscape"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102d20]/95 via-[#153d29]/80 to-[#153d29]/30" />
        </div>

        <div className="relative mx-auto flex min-h-[590px] max-w-7xl items-center px-5 py-20 md:px-8">
          <div className="max-w-2xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-300/30 bg-white/10 px-4 py-2 text-sm text-green-100">
              <Leaf size={16} />
              Smart Farming. Healthier Crops.
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Smarter Farming
              <span className="block text-[#a7e5a9]">
                Starts With AI.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-green-50/85 md:text-lg">
              Monitor crop health, identify possible plant diseases,
              and explore intelligent farming insights with CropCare-AI.
            </p>

            <button
              onClick={() => openAuth('login')}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#a7e5a9] px-8 py-4 font-bold text-[#173c27] shadow-lg transition hover:-translate-y-1 hover:bg-white"
            >
              Login to Get Started
              <ArrowRight size={19} />
            </button>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-green-50">
              <div>
                <p className="text-2xl font-bold text-white">AI</p>
                <p>Powered Analysis</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Smart</p>
                <p>Crop Monitoring</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Easy</p>
                <p>To Use Platform</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-[0.2em] text-green-700">
              Our Features
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Smart Solutions for Crop Care
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Everything you need to monitor and understand your crop health.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-green-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="inline-flex rounded-2xl bg-green-100 p-4 text-green-700">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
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

      {/* About */}
      <section id="about" className="bg-[#eaf3e9] px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-green-700">
              About CropCare-AI
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
              Bringing Technology Closer to Agriculture
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              CropCare-AI combines artificial intelligence, crop information
              and weather insights to support smarter crop monitoring.
            </p>

            <button
              onClick={() => openAuth('login')}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
            >
              Login <ArrowRight size={17} />
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=85"
            alt="Growing crops"
            className="h-80 w-full rounded-3xl object-cover shadow-xl"
          />

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#102d20] px-5 py-8 text-center text-sm text-green-100/70">
        <div className="flex items-center justify-center gap-2 font-bold text-white">
          <Sprout size={20} /> CropCare-AI
        </div>
        <p className="mt-3">
          Smart Farming. Healthier Crops. Better Decisions.
        </p>
        <p className="mt-2 text-xs">
          © {new Date().getFullYear()} CropCare-AI. All rights reserved.
        </p>
      </footer>

      {/* Login / Signup Modal */}
      {authOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setAuthOpen(false)}
        >
          <div
            className="relative my-auto grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setAuthOpen(false)}
              className="absolute right-4 top-4 z-20 rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
              aria-label="Close authentication popup"
            >
              <X size={19} />
            </button>

            {/* Login Form */}
            <div className={`p-7 sm:p-10 ${authMode === 'signup' ? 'hidden md:block' : ''}`}>
              <div className="mb-7 flex items-center gap-2">
                <div className="rounded-lg bg-green-700 p-2 text-white">
                  <Sprout size={21} />
                </div>
                <span className="font-bold text-[#183b2b]">CropCare-AI</span>
              </div>

              <h2 className="text-3xl font-bold text-[#183b2b]">
                Welcome Back!
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Login to access your farming dashboard.
              </p>

              <form onSubmit={handleLogin} className="mt-8 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({ ...loginData, email: e.target.value })
                    }
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData({ ...loginData, password: e.target.value })
                      }
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-gray-400"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {authError && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-xl bg-green-700 py-3.5 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? 'Logging in...' : 'Login to Account'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-500 md:hidden">
                Don't have an account?{' '}
                <button
                  onClick={() => switchAuthMode('signup')}
                  className="font-bold text-green-700"
                >
                  Sign Up
                </button>
              </p>
            </div>

            {/* Signup Side Panel */}
            <div className="relative flex flex-col justify-center bg-gradient-to-br from-[#174c30] to-[#236b42] p-7 text-white sm:p-10">

              {authMode === 'login' ? (
                <>
                  <div className="mb-6 inline-flex w-fit rounded-2xl bg-white/10 p-4">
                    <Sprout size={32} />
                  </div>

                  <h2 className="text-3xl font-bold">
                    New Here?
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-green-50/85">
                    Create your CropCare-AI account and explore smarter
                    crop monitoring and intelligent farming tools.
                  </p>

                  <button
                    onClick={() => switchAuthMode('signup')}
                    className="mt-8 w-fit rounded-xl border border-white px-7 py-3 font-semibold transition hover:bg-white hover:text-green-800"
                  >
                    Create Account
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold">
                    Create Account
                  </h2>
                  <p className="mt-2 text-sm text-green-50/85">
                    Join CropCare-AI to get started.
                  </p>

                  <form onSubmit={handleSignup} className="mt-6 space-y-3">
                    <input
                      required
                      minLength={2}
                      maxLength={100}
                      value={signupData.name}
                      onChange={(e) =>
                        setSignupData({ ...signupData, name: e.target.value })
                      }
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-green-100 focus:border-white"
                    />

                    <input
                      type="email"
                      required
                      maxLength={150}
                      value={signupData.email}
                      onChange={(e) =>
                        setSignupData({ ...signupData, email: e.target.value })
                      }
                      placeholder="Email Address"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-green-100 focus:border-white"
                    />

                    <input
                      type="password"
                      required
                      minLength={8}
                      maxLength={128}
                      value={signupData.password}
                      onChange={(e) =>
                        setSignupData({ ...signupData, password: e.target.value })
                      }
                      placeholder="Create Password"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-green-100 focus:border-white"
                    />

                    <input
                      type="password"
                      required
                      value={signupData.confirmPassword}
                      onChange={(e) =>
                        setSignupData({
                          ...signupData,
                          confirmPassword: e.target.value,
                        })
                      }
                      placeholder="Confirm Password"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-green-100 focus:border-white"
                    />

                    {authError && (
                      <p className="rounded-lg bg-white/15 px-3 py-2 text-sm text-white">
                        {authError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full rounded-xl bg-white py-3.5 font-bold text-green-800 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading ? 'Creating Account...' : 'Create My Account'}
                    </button>
                  </form>

                  <p className="mt-5 text-center text-sm text-green-50 md:hidden">
                    Already registered?{' '}
                    <button
                      onClick={() => switchAuthMode('login')}
                      className="font-bold underline"
                    >
                      Login
                    </button>
                  </p>
                </>
              )}

              <div className="absolute bottom-5 left-8 hidden items-center gap-2 text-xs text-green-100/70 md:flex">
                <Leaf size={15} />
                Smart Farming. Healthier Crops.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
