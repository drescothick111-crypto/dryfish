import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, AuthResponse, GoogleLoginRequest, SendOtpRequest, VerifyOtpRequest } from '../types'
import { authService } from '../services/auth.service'
import { toast } from 'react-toastify'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  loginWithGoogle: (data: GoogleLoginRequest) => Promise<AuthResponse>
  loginAdmin: (data: { email: string; password: string }) => Promise<AuthResponse>
  sendOtp: (data: SendOtpRequest) => Promise<{ message: string; expiresIn: number }>
  verifyOtp: (data: VerifyOtpRequest) => Promise<AuthResponse>
  logout: () => void
  refreshToken: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const saveSession = (response: AuthResponse) => {
  localStorage.setItem('accessToken', response.accessToken)
  localStorage.setItem('refreshToken', response.refreshToken)
  localStorage.setItem('user', JSON.stringify(response.user))
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('user')
      }
    }
    setIsLoading(false)
  }, [])

  const loginWithGoogle = async (data: GoogleLoginRequest): Promise<AuthResponse> => {
    try {
      const response = await authService.loginWithGoogle(data)
      saveSession(response)
      setUser(response.user)
      toast.success(`Welcome, ${response.user.name}!`)
      return response
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Google login failed')
      throw error
    }
  }

  const loginAdmin = async (data: { email: string; password: string }): Promise<AuthResponse> => {
    try {
      const response = await authService.loginAdmin(data)
      if (response.user.role !== 'ADMIN') {
        toast.error('Admin access only')
        throw new Error('Admin access only')
      }
      saveSession(response)
      setUser(response.user)
      toast.success(`Welcome, ${response.user.name}`)
      return response
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Admin login failed')
      throw error
    }
  }

  const sendOtp = async (data: SendOtpRequest) => {
    try {
      const response = await authService.sendOtp(data)
      toast.success('OTP sent successfully!')
      return response
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to send OTP')
      throw error
    }
  }

  const verifyOtp = async (data: VerifyOtpRequest): Promise<AuthResponse> => {
    try {
      const response = await authService.verifyOtp(data)
      saveSession(response)
      setUser(response.user)
      toast.success(response.isNewUser ? 'Account created successfully!' : `Welcome back, ${response.user.name}!`)
      return response
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'OTP verification failed')
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    setUser(null)
    toast.info('Logged out successfully')
  }

  const refreshToken = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (!refreshToken) throw new Error('No refresh token')

      const response = await authService.refreshToken(refreshToken)
      localStorage.setItem('accessToken', response.accessToken)
    } catch (error) {
      logout()
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      loginWithGoogle,
      loginAdmin,
      sendOtp,
      verifyOtp,
      logout,
      refreshToken
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

