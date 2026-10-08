import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, Waves, Lock, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('admin@dryfishstore.com')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { loginAdmin } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await loginAdmin({ email, password })
      navigate('/admin')
    } catch {
      // toast handled in auth context
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12 relative overflow-hidden">
      {/* Ocean ambient glow backgrounds */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-primary-800/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl p-8 lg:p-10 relative z-10">
        <div className="text-center mb-8">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-primary-600 p-0.5 shadow-lg shadow-cyan-500/30 mb-4">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-7 h-7" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mb-1 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <Waves className="w-4 h-4 animate-wave" /> Store Control Center
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Admin Authentication</h1>
          <p className="text-slate-400 text-sm mt-1">Manage products, stock inventory & customer orders</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Administrator Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-cyan-500/30"
              placeholder="admin@dryfishstore.com"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-cyan-500/30 pr-10"
                placeholder="Enter password"
                required
              />
              <Lock className="w-4 h-4 text-slate-500 absolute right-3 top.1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-sm font-bold shadow-lg shadow-cyan-900/30 mt-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                Sign In to Dashboard
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-400">
          <p>
            Customer?{' '}
            <Link to="/login" className="text-cyan-400 font-semibold hover:underline">
              Return to store login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminLoginPage

