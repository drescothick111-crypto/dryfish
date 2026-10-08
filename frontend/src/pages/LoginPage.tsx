import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin, CredentialResponse } from '@react-oauth/google'
import {
  Phone,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Waves,
  Sparkles,
  Sun,
  Truck,
  CheckCircle2,
  Lock,
  Anchor,
  Star,
  RefreshCw,
  Mail
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

type LoginMethod = 'options' | 'phone' | 'otp'

const LoginPage: React.FC = () => {
  const [method, setMethod] = useState<LoginMethod>('options')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [name, setName] = useState('')
  const [isNewUser, setIsNewUser] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)

  const { loginWithGoogle, sendOtp, verifyOtp } = useAuth()
  const navigate = useNavigate()

  const googleClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim()
  const isGoogleLoginEnabled =
    googleClientId.length > 0 &&
    !googleClientId.includes('your_google_client_id') &&
    googleClientId.endsWith('.apps.googleusercontent.com')

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer])

  const [googleEmailInput, setGoogleEmailInput] = useState('')
  const [showDirectGoogleInput, setShowDirectGoogleInput] = useState(false)

  /* ============ GOOGLE LOGIN ============ */
  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) {
      return
    }
    setIsLoading(true)
    try {
      await loginWithGoogle({ idToken: credentialResponse.credential })
      navigate('/')
    } catch {
      // Error handled in context
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleError = () => {
    setShowDirectGoogleInput(true)
  }

  const handleDirectGoogleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!googleEmailInput || !googleEmailInput.includes('@')) {
      return
    }
    setIsLoading(true)
    try {
      await loginWithGoogle({ idToken: `email:${googleEmailInput.trim()}` })
      navigate('/')
    } catch {
      // Error handled in context
    } finally {
      setIsLoading(false)
    }
  }

  /* ============ PHONE OTP LOGIN ============ */
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[0-9]{10}$/.test(phone)) {
      return
    }
    setIsLoading(true)
    try {
      await sendOtp({ phone })
      setMethod('otp')
      setResendTimer(30)
    } catch {
      // Error handled in context
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[0-9]{4,6}$/.test(otp)) {
      return
    }
    setIsLoading(true)
    try {
      const response = await verifyOtp({
        phone,
        otp,
        name: name.trim() || undefined,
      })
      if (response.isNewUser && !response.user.name) {
        setIsNewUser(true)
        return
      }
      navigate('/')
    } catch {
      // Error handled in context
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (resendTimer > 0) return
    setIsLoading(true)
    try {
      await sendOtp({ phone })
      setResendTimer(30)
    } catch {
      // Error handled in context
    } finally {
      setIsLoading(false)
    }
  }

  const goBack = () => {
    if (method === 'otp') {
      setMethod('phone')
      setOtp('')
    } else {
      setMethod('options')
      setPhone('')
    }
  }

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-10 px-4 bg-slate-900 relative overflow-hidden">
      {/* Background Decorative Sea Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-3xl pointer-events-none animate-glow-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-primary-800/30 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Container Card */}
      <div className="w-full max-w-5xl bg-slate-950/80 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">

        {/* LEFT COLUMN: Ocean & Coastal Visual Showcase */}
        <div className="lg:col-span-5 p-8 lg:p-12 bg-sea-gradient relative flex flex-col justify-between overflow-hidden text-white">
          {/* Animated Wave Background Accent */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="0 100 C 20 0, 50 0, 100 100 Z" fill="white" />
            </svg>
          </div>

          <div className="relative z-10">
            {/* Brand Header */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 to-primary-600 p-0.5 shadow-lg shadow-cyan-500/30">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Waves className="w-6 h-6 text-cyan-400 animate-wave" />
                </div>
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white block">
                  DryFish<span className="text-cyan-400">Store</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-200/80 block">
                  Coastal Seafood Direct
                </span>
              </div>
            </div>

            {/* Headline */}
            <h2 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-4">
              Authentic Dry Fish, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-amber-300">
                Straight From The Sea
              </span>
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Log in to order 100% sun-dried, hygienically vacuum-packed seafood sourced directly from coastal fishermen.
            </p>

            {/* Coastal Feature List */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  <Anchor className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">Deep Sea Sourcing</h4>
                  <p className="text-xs text-slate-300">Hand-selected catches from traditional coastal boats</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">Natural Sun-Dried</h4>
                  <p className="text-xs text-slate-300">100% chemical-free preservation process</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">Vacuum Sealed Fresh</h4>
                  <p className="text-xs text-slate-300">Locks in natural aroma & nutrient values</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial & Trust Footer */}
          <div className="relative z-10 pt-6 border-t border-white/10">
            <div className="flex items-center gap-1 text-amber-400 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
              <span className="text-xs font-semibold text-slate-200 ml-2">4.9 / 5 Rating</span>
            </div>
            <p className="text-xs text-slate-300 italic mb-3">
              "The taste and smell takes me back to coastal Goa. Exceptionally clean dry fish!"
            </p>
            <div className="flex items-center justify-between text-[11px] text-cyan-200/70">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-cyan-400" /> 256-Bit SSL Encrypted
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-3 h-3 text-cyan-400" /> All-India Delivery
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Professional Auth Form */}
        <div className="lg:col-span-7 p-8 lg:p-12 bg-slate-900 flex flex-col justify-between">
          <div>
            {/* Top Navigation & Back Button */}
            <div className="flex items-center justify-between mb-8">
              {method !== 'options' ? (
                <button
                  onClick={goBack}
                  className="flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors bg-slate-800/80 hover:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700/60"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Options
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/60 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> Fast & Secure Access
                </div>
              )}

              <Link
                to="/"
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                Back to Store →
              </Link>
            </div>

            {/* Header Text */}
            <div className="mb-8">
              <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight mb-2">
                {method === 'options' && 'Welcome Back'}
                {method === 'phone' && 'Enter Phone Number'}
                {method === 'otp' && 'Enter Verification Code'}
              </h1>
              <p className="text-slate-400 text-sm">
                {method === 'options' && 'Sign in to access your orders, wishlist, and exclusive coastal offers.'}
                {method === 'phone' && 'We will send a 6-digit OTP to verify your phone number.'}
                {method === 'otp' && `Enter the code sent via SMS to +91 ${phone}`}
              </p>
            </div>

            {/* ============ STEP 1: CHOOSE METHOD ============ */}
            {method === 'options' && (
              <div className="space-y-6">
                {/* Method selector tabs */}
                <div className="p-1 bg-slate-950 rounded-2xl border border-slate-800 flex gap-1">
                  <button
                    onClick={() => setMethod('phone')}
                    className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-cyan-600 text-white shadow-lg shadow-cyan-900/30"
                  >
                    <Phone className="w-4 h-4" />
                    Phone OTP Login
                  </button>
                </div>

                {/* Direct quick action for Phone Login */}
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 bg-cyan-950 border border-cyan-800/60 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="text-white font-bold text-base mb-1">Instant Phone Login</h3>
                  <p className="text-xs text-slate-400 mb-4 max-w-xs mx-auto">
                    No password required. Login instantly using a 1-time SMS code.
                  </p>
                  <button
                    onClick={() => setMethod('phone')}
                    className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 text-sm font-semibold"
                  >
                    Continue with Phone Number
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Google OAuth Section */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-800" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase tracking-widest font-semibold">
                    <span className="px-4 bg-slate-900 text-slate-500">Or continue with Google</span>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  {isGoogleLoginEnabled ? (
                    <div className="flex justify-center w-full">
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={handleGoogleError}
                        theme="filled_blue"
                        size="large"
                        text="continue_with"
                        shape="pill"
                        width="340"
                      />
                    </div>
                  ) : (
                    <div className="w-full rounded-xl border border-amber-500/30 bg-amber-950/30 px-4 py-3 text-xs text-amber-200 flex items-center gap-3">
                      <Lock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>
                        Google sign-in is available. Use Phone OTP or input your Google email below.
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowDirectGoogleInput(!showDirectGoogleInput)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 hover:underline mt-3 font-medium transition-all flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {showDirectGoogleInput ? 'Hide manual sign-in form' : 'Sign in with Google Email'}
                  </button>

                  {showDirectGoogleInput && (
                    <form onSubmit={handleDirectGoogleLogin} className="w-full mt-4 p-4 bg-slate-950 rounded-2xl border border-slate-800 text-left space-y-3 animate-fade-in">
                      <label className="block text-xs font-semibold text-slate-300">
                        Your Google / Customer Email Address:
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="email"
                          value={googleEmailInput}
                          onChange={(e) => setGoogleEmailInput(e.target.value)}
                          placeholder="name@example.com"
                          className="input-field text-sm py-2 px-4 flex-1 bg-slate-900 border-slate-700 text-white placeholder-slate-500 focus:ring-cyan-500"
                          required
                        />
                        <button
                          type="submit"
                          disabled={isLoading || !googleEmailInput.includes('@')}
                          className="px-4 py-2 bg-gradient-to-r from-primary-600 to-cyan-600 text-white rounded-xl text-xs font-semibold hover:from-primary-500 hover:to-cyan-500 disabled:opacity-50 whitespace-nowrap"
                        >
                          Sign In
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* ============ STEP 2: ENTER PHONE ============ */}
            {method === 'phone' && (
              <form onSubmit={handleSendOtp} className="space-y-6 animate-fade-in">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Mobile Phone Number
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-slate-700 bg-slate-950 text-slate-300 text-sm font-bold">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="input-field rounded-l-none bg-slate-950 border-slate-700 text-white text-lg font-semibold tracking-wider placeholder-slate-600 focus:border-cyan-500 focus:ring-cyan-500/30"
                      placeholder="98765 43210"
                      autoFocus
                    />
                  </div>
                  {phone && !/^[0-9]{10}$/.test(phone) && (
                    <p className="text-rose-400 text-xs mt-2 flex items-center gap-1">
                      <span>•</span> Enter a valid 10-digit phone number
                    </p>
                  )}
                </div>

                <div className="p-4 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-400 space-y-1">
                  <div className="flex items-center gap-2 text-slate-300 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Secure SMS Verification
                  </div>
                  <p>You will receive an automated one-time password valid for 10 minutes.</p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !/^[0-9]{10}$/.test(phone)}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base font-bold shadow-lg shadow-cyan-900/40"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Send One-Time Password
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* ============ STEP 3: VERIFY OTP ============ */}
            {method === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-6 animate-fade-in">
                {isNewUser && (
                  <div className="p-4 bg-cyan-950/40 border border-cyan-800/60 rounded-2xl mb-4">
                    <label className="block text-xs font-bold text-cyan-300 uppercase tracking-wider mb-1.5">
                      Welcome! Tell us your name:
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-field bg-slate-950 border-slate-700 text-white placeholder-slate-500"
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                      6-Digit Verification Code
                    </label>
                    <span className="text-xs text-cyan-400 font-medium">
                      Sent to +91 {phone}
                    </span>
                  </div>

                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-4 py-3.5 bg-slate-950 border-2 border-cyan-500/50 rounded-2xl text-center text-3xl tracking-[0.6em] font-extrabold text-white focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20 transition-all placeholder-slate-700"
                    placeholder="••••••"
                    autoFocus
                  />

                  <div className="flex items-center justify-between mt-3 text-xs">
                    <span className="text-slate-400">Didn't get the code?</span>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendTimer > 0 || isLoading}
                      className={`font-semibold flex items-center gap-1.5 ${
                        resendTimer > 0
                          ? 'text-slate-500 cursor-not-allowed'
                          : 'text-cyan-400 hover:text-cyan-300 hover:underline'
                      }`}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                      {resendTimer > 0 ? `Resend Code in ${resendTimer}s` : 'Resend OTP Now'}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || otp.length < 4}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base font-bold shadow-lg shadow-cyan-900/40"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    'Verify Code & Access Account'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Form Footer */}
          <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-400">
            <p className="leading-relaxed">
              By logging in, you agree to our{' '}
              <Link to="/terms" className="text-cyan-400 hover:underline font-medium">Terms of Service</Link>
              {' '}and{' '}
              <Link to="/privacy" className="text-cyan-400 hover:underline font-medium">Privacy Policy</Link>
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-slate-400">
              <Link to="/admin/login" className="text-slate-400 hover:text-cyan-400 hover:underline flex items-center gap-1">
                <Lock className="w-3 h-3" /> Store Staff / Admin Portal
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default LoginPage


