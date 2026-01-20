import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'
import { nielsenColors } from '../../theme/colors'

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Sin validación - redirige directamente a Reports
    navigate('/reports?year=2026&month=february')
  }

  return (
    <div className="login-container">
      {/* Left Side - Image with Overlay */}
      <div className="login-left">
        <div className="image-overlay"></div>
        <div className="login-content-overlay">
          <div className="logo-section">
            <div className="niq-logo">NIQ</div>
            <div className="nielsen-brand">
              <div className="logo-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" fill="currentColor"/>
                </svg>
              </div>
              <h1 className="brand-title">Nielsen</h1>
            </div>
          </div>
          <h2 className="main-title">Data-Driven Retail Execution</h2>
          <p className="subtitle">
            Empowering sales and marketing teams with real-time insights for perfect shelf execution.
          </p>
        </div>
        {/* Placeholder para imagen de fondo - se puede reemplazar con imagen real */}
        <div className="background-image"></div>
      </div>

      {/* Right Side - Login Form */}
      <div className="login-right">
        <div className="login-form-container">
          <h2 className="form-title">Log in to your account</h2>
          <p className="form-subtitle">Welcome back! Please enter your details.</p>

          <form onSubmit={handleSubmit} className="login-form">
            {/* Email Input */}
            <div className="input-group">
              <input
                type="email"
                id="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-input"
              />
              <span className="input-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M2.5 5.83333L9.0755 11.05C9.63533 11.4833 10.3647 11.4833 10.9245 11.05L17.5 5.83333M3.33333 15H16.6667C17.5871 15 18.3333 14.2538 18.3333 13.3333V6.66667C18.3333 5.74619 17.5871 5 16.6667 5H3.33333C2.41286 5 1.66667 5.74619 1.66667 6.66667V13.3333C1.66667 14.2538 2.41286 15 3.33333 15Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            {/* Password Input */}
            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
              />
              <button
                type="button"
                className="input-icon password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M2.5 2.5L17.5 17.5M8.33333 8.33333C7.89131 8.77535 7.66667 9.39524 7.66667 10C7.66667 10.9205 8.41286 11.6667 9.33333 11.6667C9.9381 11.6667 10.558 11.442 11 11M8.33333 8.33333L11 11M8.33333 8.33333L5.83333 5.83333M11 11L13.3333 13.3333M11 11L14.1667 14.1667M13.3333 13.3333C12.4129 14.2538 11.2538 14.2538 10.3333 13.3333M13.3333 13.3333L14.1667 14.1667M10.3333 13.3333C9.41286 12.4129 9.41286 11.2538 10.3333 10.3333M10.3333 13.3333L7.5 10.5M10.3333 10.3333L7.5 7.5M10.3333 10.3333L14.1667 14.1667"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M1.66667 10C1.66667 10 4.16667 4.16667 10 4.16667C15.8333 4.16667 18.3333 10 18.3333 10C18.3333 10 15.8333 15.8333 10 15.8333C4.16667 15.8333 1.66667 10 1.66667 10Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="checkbox-input"
                />
                <span>Remember for 30 days</span>
              </label>
              <a href="#" className="forgot-password-link">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button type="submit" className="login-button">
              Log In
            </button>

            {/* Contact IT Support */}
            <p className="contact-support">
              Don't have an account? <a href="#" className="contact-link">Contact IT Support</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
