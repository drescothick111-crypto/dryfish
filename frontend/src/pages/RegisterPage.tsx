// RegisterPage is no longer needed — Google & Phone OTP flows handle registration.
// Redirects to /login to keep any existing links working.

import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const RegisterPage: React.FC = () => {
  const navigate = useNavigate()

  useEffect(() => {
    navigate('/login', { replace: true })
  }, [navigate])

  return null
}

export default RegisterPage

