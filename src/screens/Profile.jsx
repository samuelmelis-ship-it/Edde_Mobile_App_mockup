import { useState } from 'react'
import { ChevronLeft, Bell, Link2, HelpCircle, LogOut, ChevronRight, Lock, Check, Crown, Images, Bot, Zap } from 'lucide-react'

const settings = [
  { id: 'notif',    label: 'Notifications',       Icon: Bell,         sub: 'Manage alerts'     },
  { id: 'accounts', label: 'Connected Accounts',  Icon: Link2,        sub: 'Instagram, LinkedIn' },
  { id: 'help',     label: 'Help & Support',       Icon: HelpCircle,   sub: 'FAQ, contact us'   },
]

export default function Profile({ navigate }) {
  const [plan,         setPlan]         = useState('annual')
  const [showPayment,  setShowPayment]  = useState(false)
  const [showCVV,      setShowCVV]      = useState(false)

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: '#0A0612' }}
    >
      {/* Background orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -60, left: -80,
          width: 260, height: 260,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.16) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-4 pb-2">
        <button
          className="flex items-center justify-center rounded-full btn-active glass"
          style={{ width: 36, height: 36 }}
          onClick={() => navigate('home', 'back')}
        >
          <ChevronLeft size={18} color="white" />
        </button>
        <h1 className="font-bold text-white flex-1" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>
          Profile
        </h1>
      </div>

      <div className="flex flex-col px-5 pt-3 pb-8 gap-6 relative">

        {/* Avatar + Info */}
        <div className="flex flex-col items-center gap-3 fade-up">
          <div className="relative">
            <div
              className="flex items-center justify-center rounded-full font-bold text-white pulse-glow"
              style={{
                width: 80, height: 80,
                background: 'linear-gradient(135deg, #5B21B6, #A855F7)',
                fontSize: 26,
                boxShadow: '0 0 0 3px rgba(124,58,237,0.5), 0 0 0 6px rgba(124,58,237,0.15)',
              }}
            >
              AJ
            </div>
            {/* Pro badge */}
            <div
              className="absolute -bottom-1 -right-1 flex items-center justify-center rounded-full"
              style={{ width: 24, height: 24, background: 'linear-gradient(135deg, #F59E0B, #F43F5E)', border: '2px solid #0A0612' }}
            >
              <Crown size={11} color="white" fill="white" />
            </div>
          </div>

          <div className="text-center">
            <h2 className="font-bold text-white" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>
              Alex Johnson
            </h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
              alex.johnson@gmail.com
            </p>
          </div>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-px glass-card overflow-hidden fade-up"
          style={{ animationDelay: '60ms' }}
        >
          {[
            { label: 'Generated', value: '24', Icon: Images, color: '#A855F7', bg: 'rgba(168,85,247,0.15)' },
            { label: 'AI Models', value: '2',  Icon: Bot,    color: '#06B6D4', bg: 'rgba(6,182,212,0.15)'  },
            { label: 'Credits',   value: '3',  Icon: Zap,    color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
          ].map(({ label, value, Icon, color, bg }) => (
            <div
              key={label}
              className="flex flex-col items-center py-4 gap-1.5"
              style={{
                background: 'rgba(15,10,30,0.6)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
            >
              <div className="flex items-center justify-center rounded-xl"
                style={{ width: 34, height: 34, background: bg, border: `1px solid ${color}30` }}>
                <Icon size={16} color={color} strokeWidth={1.8} />
              </div>
              <span className="font-bold text-white" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>
                {value}
              </span>
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Upgrade to Pro card */}
        <div
          className="rounded-3xl overflow-hidden fade-up"
          style={{
            background: 'linear-gradient(135deg, rgba(91,33,182,0.3) 0%, rgba(124,58,237,0.15) 100%)',
            border: '1px solid rgba(124,58,237,0.4)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            animationDelay: '100ms',
          }}
        >
          {/* Card header */}
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2.5">
              <div
                className="flex items-center justify-center rounded-xl"
                style={{ width: 38, height: 38, background: 'linear-gradient(135deg, #F59E0B, #F43F5E)' }}
              >
                <Crown size={18} color="white" fill="white" />
              </div>
              <div>
                <p className="font-bold text-white" style={{ fontSize: 15 }}>Upgrade to Pro</p>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Unlimited credits & features</p>
              </div>
            </div>
            <button
              className="btn-active"
              onClick={() => setShowPayment(v => !v)}
            >
              <div
                className="flex items-center justify-center rounded-full transition-transform duration-200"
                style={{
                  width: 30, height: 30,
                  background: 'rgba(124,58,237,0.3)',
                  transform: showPayment ? 'rotate(90deg)' : 'rotate(0deg)',
                }}
              >
                <ChevronRight size={16} color="#A855F7" />
              </div>
            </button>
          </div>

          {/* Plan toggle + payment form */}
          {showPayment && (
            <div className="px-4 pb-4 flex flex-col gap-4 scale-in">
              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(124,58,237,0.2)' }} />

              {/* Plan toggle */}
              <div>
                <p className="font-semibold text-white mb-2.5" style={{ fontSize: 13 }}>Choose Plan</p>
                <div className="flex gap-2">
                  {[
                    { id: 'monthly', price: '$12', period: '/mo',  label: 'Monthly' },
                    { id: 'annual',  price: '$89', period: '/yr',  label: 'Annual', badge: 'Save 38%' },
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => setPlan(p.id)}
                      className={`flex-1 flex flex-col items-center py-3 rounded-2xl btn-active transition-all duration-200 ${plan === p.id ? 'glass-purple' : 'glass'}`}
                      style={{
                        borderWidth: '1.5px',
                        borderColor: plan === p.id ? '#7C3AED' : undefined,
                      }}
                    >
                      {p.badge && (
                        <span
                          className="mb-1 px-2 py-0.5 rounded-full"
                          style={{ fontSize: 9, background: 'linear-gradient(135deg, #F59E0B, #F43F5E)', color: 'white', fontWeight: 700 }}
                        >
                          {p.badge}
                        </span>
                      )}
                      <span className="font-bold text-white" style={{ fontSize: 18 }}>{p.price}</span>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{p.period}</span>
                      <span style={{ fontSize: 11, color: plan === p.id ? '#A855F7' : 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: 2 }}>
                        {p.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Features list */}
              <div className="flex flex-col gap-1.5">
                {['Unlimited AI photo generation', '5 AI model slots', 'Priority rendering', 'Commercial license'].map(f => (
                  <div key={f} className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-full flex-shrink-0" style={{ width: 16, height: 16, background: 'rgba(124,58,237,0.4)' }}>
                      <Check size={9} color="#A855F7" strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>{f}</span>
                  </div>
                ))}
              </div>

              {/* Payment fields */}
              <div className="flex flex-col gap-2.5">
                <p className="font-semibold text-white" style={{ fontSize: 13 }}>Payment Details</p>

                <div>
                  <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '0.05em' }}>CARDHOLDER NAME</label>
                  <input
                    className="field-input mt-1"
                    defaultValue="Alex Johnson"
                    readOnly
                    style={{ padding: '11px 14px', fontSize: 13, background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '0.05em' }}>CARD NUMBER</label>
                  <div className="relative mt-1">
                    <input
                      className="field-input"
                      defaultValue="4242 4242 4242 4242"
                      readOnly
                      style={{ padding: '11px 14px', fontSize: 13, background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', paddingRight: 48 }}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                      <div style={{ width: 22, height: 14, background: '#EB001B', borderRadius: 3 }} />
                      <div style={{ width: 22, height: 14, background: '#F79E1B', borderRadius: 3, marginLeft: -8 }} />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="flex-1">
                    <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '0.05em' }}>EXPIRY</label>
                    <input
                      className="field-input mt-1"
                      defaultValue="08 / 27"
                      readOnly
                      style={{ padding: '11px 14px', fontSize: 13, background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
                    />
                  </div>
                  <div className="flex-1">
                    <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '0.05em' }}>CVV</label>
                    <input
                      className="field-input mt-1"
                      type={showCVV ? 'text' : 'password'}
                      defaultValue="372"
                      readOnly
                      style={{ padding: '11px 14px', fontSize: 13, background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
                    />
                  </div>
                </div>
              </div>

              {/* Upgrade button */}
              <button className="btn-primary">
                <Crown size={16} fill="white" />
                Upgrade Now
              </button>

              {/* Security */}
              <div className="flex items-center justify-center gap-1.5">
                <Lock size={12} color="rgba(255,255,255,0.35)" />
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Secured &amp; encrypted</span>
              </div>
            </div>
          )}
        </div>

        {/* Settings list */}
        <div className="flex flex-col fade-up" style={{ animationDelay: '140ms' }}>
          <p className="font-semibold mb-3" style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.04em' }}>
            SETTINGS
          </p>
          <div
            className="glass-card overflow-hidden"
          >
            {settings.map((s, i) => (
              <button
                key={s.id}
                className="w-full flex items-center gap-3.5 px-4 py-3.5 btn-active"
                style={{
                  borderBottom: i < settings.length - 1 ? '1px solid rgba(45,26,74,0.6)' : 'none',
                }}
              >
                <div
                  className="flex items-center justify-center rounded-xl flex-shrink-0"
                  style={{ width: 34, height: 34, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.2)' }}
                >
                  <s.Icon size={16} color="#A855F7" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-white" style={{ fontSize: 14 }}>{s.label}</p>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)' }}>{s.sub}</p>
                </div>
                <ChevronRight size={16} color="rgba(255,255,255,0.25)" />
              </button>
            ))}
          </div>
        </div>

        {/* Sign Out */}
        <button
          onClick={() => navigate('signup', 'back')}
          className="flex items-center justify-center gap-2 btn-active py-3 rounded-2xl fade-up"
          style={{
            background: 'rgba(243,68,68,0.08)',
            border: '1px solid rgba(243,68,68,0.2)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            animationDelay: '160ms',
          }}
        >
          <LogOut size={16} color="#F87171" />
          <span style={{ fontSize: 14, color: '#F87171', fontWeight: 600 }}>Sign Out</span>
        </button>

        {/* Version */}
        <p className="text-center" style={{ fontSize: 11, color: 'rgba(255,255,255,0.18)' }}>
          Edde AI v1.0.0 · Made with ✨
        </p>
      </div>
    </div>
  )
}
