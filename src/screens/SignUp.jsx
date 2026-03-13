import { useState, useEffect } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Logo from '../components/Logo'

const headlines = [
  { line1: 'photo', line2: 'creation studio.' },
  { line1: 'Social', line2: 'Media Companion!' },
]

export default function SignUp({ navigate }) {
  const [showPass, setShowPass] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [headlineIdx, setHeadlineIdx] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setHeadlineIdx(i => (i + 1) % headlines.length)
        setVisible(true)
      }, 350)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleCreate = () => {
    setPressed(true)
    setTimeout(() => {
      setPressed(false)
      navigate('onboarding')
    }, 160)
  }

  return (
    <div
      className="relative flex flex-col h-full overflow-y-auto"
      style={{ background: '#0A0612' }}
    >
      {/* Background orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -80, left: -60,
          width: 280, height: 280,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: 60, right: -80,
          width: 260, height: 260,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="flex flex-col px-7 pt-6 pb-6 gap-4 relative">
        {/* Logo + tagline */}
        <div className="flex flex-col items-center gap-2 fade-up" style={{ animationDelay: '0ms' }}>
          <Logo size={54} />
          <div className="flex flex-col items-center gap-0.5">
            <span
              className="font-bold text-white"
              style={{ fontSize: 22, letterSpacing: '-0.03em' }}
            >
              edde<span className="grad-text"> ai</span>
            </span>
            <span
              className="font-medium text-center"
              style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.04em' }}
            >
              CREATE · GENERATE · SHINE
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-0.5 fade-up" style={{ animationDelay: '80ms' }}>
          <h1
            className="font-bold text-white leading-tight"
            style={{ fontSize: 24, letterSpacing: '-0.03em' }}
          >
            Your AI{' '}
            <span
              style={{
                display: 'inline',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(6px)',
                transition: 'opacity 0.35s ease, transform 0.35s ease',
                display: 'inline-block',
              }}
            >
              {headlines[headlineIdx].line1}
            </span>
            <br />
            <span
              className="grad-text"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(6px)',
                transition: 'opacity 0.35s ease, transform 0.35s ease',
                display: 'inline-block',
              }}
            >
              {headlines[headlineIdx].line2}
            </span>
          </h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
            Start free — no credit card needed.
          </p>
        </div>

        {/* Form — glass card container */}
        <div className="glass-card p-4 flex flex-col gap-2.5 fade-up" style={{ animationDelay: '140ms' }}>
          {/* Name */}
          <div className="flex flex-col gap-1">
            <label style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 500, letterSpacing: '0.04em' }}>
              FULL NAME
            </label>
            <input
              className="field-input"
              defaultValue="Alex Johnson"
              readOnly
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 500, letterSpacing: '0.04em' }}>
              EMAIL
            </label>
            <input
              className="field-input"
              type="email"
              defaultValue="alex.johnson@gmail.com"
              readOnly
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 500, letterSpacing: '0.04em' }}>
              PASSWORD
            </label>
            <div className="relative">
              <input
                className="field-input"
                type={showPass ? 'text' : 'password'}
                defaultValue="Edde@secure99"
                readOnly
                style={{ paddingRight: 48 }}
              />
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 btn-active"
                onClick={() => setShowPass(v => !v)}
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={handleCreate}
            className="btn-primary"
          >
            Create My Account
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 fade-up" style={{ animationDelay: '200ms' }}>
          <div className="flex-1" style={{ height: 1, background: 'rgba(45,26,74,0.8)' }} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>
            or continue with
          </span>
          <div className="flex-1" style={{ height: 1, background: 'rgba(45,26,74,0.8)' }} />
        </div>

        {/* SSO buttons */}
        <div className="flex gap-3 fade-up" style={{ animationDelay: '240ms' }}>
          {/* Google */}
          <button
            className="flex-1 flex items-center justify-center gap-2.5 btn-active glass rounded-2xl font-medium"
            style={{
              height: 44,
              color: 'white',
              fontSize: 14,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>

          {/* Apple */}
          <button
            className="flex-1 flex items-center justify-center gap-2.5 btn-active glass rounded-2xl font-medium"
            style={{
              height: 44,
              color: 'white',
              fontSize: 14,
            }}
          >
            <svg width="17" height="20" viewBox="0 0 814 1000" fill="white">
              <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 405.3 36 280.7 36 222.3c0-168.3 109.5-257.3 221-257.3 66.2 0 121.3 43.4 162.8 43.4 39.5 0 101.6-46.9 176.5-46.9 28.6 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
            </svg>
            Apple
          </button>
        </div>

        {/* Sign in link */}
        <p
          className="text-center fade-up"
          style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', animationDelay: '280ms' }}
        >
          Already have an account?{' '}
          <span
            className="font-semibold cursor-pointer btn-active"
            style={{ color: '#A855F7' }}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  )
}
