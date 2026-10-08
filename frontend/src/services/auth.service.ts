import { apiClient } from '../api/client'
import { AuthResponse, GoogleLoginRequest, SendOtpRequest, VerifyOtpRequest } from '../types'

export const authService = {
  /**
   * Login with Google OAuth
   * Backend must verify the Google ID token with Google's servers
   */
  loginWithGoogle: async (data: GoogleLoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/google', data)
    return response.data.data
  },

  loginAdmin: async (data: { email: string; password: string }): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/admin/login', data)
    return response.data.data
  },

  /**
   * Send OTP to a phone number
   */
  sendOtp: async (data: SendOtpRequest): Promise<{ message: string; expiresIn: number }> => {
    const response = await apiClient.post('/auth/send-otp', data)
    return response.data.data
  },

  /**
   * Verify OTP and login/register
   */
  verifyOtp: async (data: VerifyOtpRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/verify-otp', data)
    return response.data.data
  },

  /**
   * Refresh access token
   */
  refreshToken: async (refreshToken: string): Promise<{ accessToken: string }> => {
    const response = await apiClient.post('/auth/refresh', { refreshToken })
    return response.data.data
  },

  logout: async (): Promise<void> => {
    // Client-side logout only
  }
}

