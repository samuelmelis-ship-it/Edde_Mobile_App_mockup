import { useState } from 'react'
import { ChevronRight, ChevronLeft, Smartphone, Briefcase, PawPrint, Sparkles, Flame, Zap, Calendar, Sprout } from 'lucide-react'

const goals = [
  {
    id: 'social',
    label: 'Social Content',
    sub: 'Instagram, TikTok & more',
    Icon: Smartphone,
    gradient: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)',
    glow: 'rgba(236,72,153,0.3)',
  },
  {
    id: 'professional',
    label: 'Professional',
    sub: 'LinkedIn & headshots',
    Icon: Briefcase,
    gradient: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
    glow: 'rgba(6,182,212,0.3)',
  },
  {
    id: 'pet',
    label: 'Pet Content',
    sub: 'Your furry friend',
    Icon: PawPrint,
    gradient: 'linear-gradient(135deg, #10B981 0%, #2DD4BF 100%)',
    glow: 'rgba(45,212,191,0.3)',
  },
  {
    id: 'portfolio',
    label: 'Model Portfolio',
    sub: 'Fashion & editorial',
    Icon: Sparkles,
    gradient: 'linear-gradient(135deg, #F43F5E 0%, #FB923C 100%)',
    glow: 'rgba(251,146,60,0.3)',
  },
]

const frequencies = [
  {
    id: 'daily',
    label: 'Every day',
    sub: 'Consistency is my thing',
    Icon: Flame,
    gradient: 'linear-gradient(135deg, #F43F5E 0%, #FB923C 100%)',
    glow: 'rgba(251,146,60,0.3)',
  },
  {
    id: 'weekly',
    label: 'Few times a week',
    sub: 'Quality over quantity',
    Icon: Zap,
    gradient: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
    glow: 'rgba(168,85,247,0.3)',
  },
  {
    id: 'monthly',
    label: 'Once a week',
    sub: 'Planned & scheduled',
    Icon: Calendar,
    gradient: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
    glow: 'rgba(6,182,212,0.3)',
  },
  {
    id: 'starting',
    label: 'Just starting out',
    sub: 'Building my presence',
    Icon: Sprout,
    gradient: 'linear-gradient(135deg, #10B981 0%, #2DD4BF 100%)',
    glow: 'rgba(45,212,191,0.3)',
  },
]

export default function OnboardingQuiz({ navigate }) {
  const [step, setStep] = useState(1)
  const [selectedGoals, setSelectedGoals] = useState(['social'])
  const [selectedFreq, setSelectedFreq] = useState(null)
  const toggleGoal = (id) => {
    setSelectedGoals(prev =>
      prev.includes(id)
        ? prev.length > 1 ? prev.filter(x => x !== id) : prev
        : [...prev, id]
    )
  }

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: '#0A0612' }}
    >
      {/* Background orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: 40, right: -60,
          width: 220, height: 220,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="flex flex-col px-7 pt-6 pb-8 gap-8 relative">

        {/* Progress */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step === 2 && (
              <button
                onClick={() => setStep(1)}
                className="flex items-center justify-center rounded-full btn-active glass"
                style={{ width: 28, height: 28, flexShrink: 0 }}
              >
                <ChevronLeft size={15} color="white" />
              </button>
            )}
            <div className="flex gap-1.5">
              {[1, 2].map(i => (
                <div
                  key={i}
                  className="rounded-full transition-all duration-300"
                  style={{
                    height: 4,
                    width: i <= step ? 24 : 8,
                    background: i <= step
                      ? 'linear-gradient(90deg, #7C3AED, #A855F7)'
                      : 'rgba(255,255,255,0.15)',
                  }}
                />
              ))}
            </div>
          </div>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>
            Step {step} of 2
          </span>
        </div>

        {step === 1 ? (
          <>
            {/* Step 1 Heading */}
            <div className="flex flex-col gap-2 fade-up">
              <h2
                className="font-bold text-white leading-tight"
                style={{ fontSize: 26, letterSpacing: '-0.03em' }}
              >
                What do you want
                <br />
                to create?
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.42)' }}>
                Pick your main focus — you can always switch later.
              </p>
            </div>

            {/* Goal cards */}
            <div className="grid grid-cols-2 gap-3 fade-up" style={{ animationDelay: '80ms' }}>
              {goals.map(({ id, label, sub, Icon, gradient, glow }) => {
                const active = selectedGoals.includes(id)
                return (
                  <button
                    key={id}
                    onClick={() => toggleGoal(id)}
                    className={`relative flex flex-col items-start rounded-2xl btn-active ${active ? 'glass-purple' : 'glass'}`}
                    style={{
                      padding: '18px 16px',
                      borderWidth: '1.5px',
                      borderColor: active ? 'rgba(124,58,237,0.7)' : undefined,
                      boxShadow: active ? `0 0 20px ${glow}` : 'none',
                      transition: 'all 0.2s ease',
                      minHeight: 110,
                      textAlign: 'left',
                    }}
                  >
                    <div
                      className="flex items-center justify-center rounded-xl mb-3"
                      style={{
                        width: 44, height: 44,
                        background: gradient,
                        boxShadow: active ? `0 4px 14px ${glow}` : 'none',
                      }}
                    >
                      <Icon size={22} color="white" strokeWidth={1.8} />
                    </div>
                    <span className="font-semibold text-white block" style={{ fontSize: 13, letterSpacing: '-0.01em' }}>
                      {label}
                    </span>
                    <span className="block mt-0.5" style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)' }}>
                      {sub}
                    </span>
                    {active && (
                      <div
                        className="absolute top-3 right-3 flex items-center justify-center rounded-full scale-in"
                        style={{ width: 20, height: 20, background: '#7C3AED' }}
                      >
                        <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                          <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            <p className="text-center fade-up" style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', animationDelay: '120ms' }}>
              {selectedGoals.length === 1
                ? '1 goal selected — tap more to add'
                : `${selectedGoals.length} goals selected`}
            </p>

            <button
              onClick={() => setStep(2)}
              className="btn-primary fade-up"
              style={{ animationDelay: '160ms' }}
            >
              Next
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </>
        ) : (
          <>
            {/* Step 2 Heading */}
            <div className="flex flex-col gap-2 fade-up">
              <h2
                className="font-bold text-white leading-tight"
                style={{ fontSize: 26, letterSpacing: '-0.03em' }}
              >
                How often do you
                <br />
                <span className="grad-text">post content?</span>
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.42)' }}>
                We'll tailor your experience around your rhythm.
              </p>
            </div>

            {/* Frequency cards */}
            <div className="grid grid-cols-2 gap-3 fade-up" style={{ animationDelay: '80ms' }}>
              {frequencies.map(({ id, label, sub, Icon, gradient, glow }) => {
                const active = selectedFreq === id
                return (
                  <button
                    key={id}
                    onClick={() => setSelectedFreq(id)}
                    className={`relative flex flex-col items-start rounded-2xl btn-active ${active ? 'glass-purple' : 'glass'}`}
                    style={{
                      padding: '18px 16px',
                      borderWidth: '1.5px',
                      borderColor: active ? 'rgba(124,58,237,0.7)' : undefined,
                      boxShadow: active ? `0 0 20px ${glow}` : 'none',
                      transition: 'all 0.2s ease',
                      minHeight: 110,
                      textAlign: 'left',
                    }}
                  >
                    <div
                      className="flex items-center justify-center rounded-xl mb-3"
                      style={{
                        width: 44, height: 44,
                        background: gradient,
                        boxShadow: active ? `0 4px 14px ${glow}` : 'none',
                      }}
                    >
                      <Icon size={22} color="white" strokeWidth={1.8} />
                    </div>
                    <span className="font-semibold text-white block" style={{ fontSize: 13, letterSpacing: '-0.01em' }}>
                      {label}
                    </span>
                    <span className="block mt-0.5" style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)' }}>
                      {sub}
                    </span>
                    {active && (
                      <div
                        className="absolute top-3 right-3 flex items-center justify-center rounded-full scale-in"
                        style={{ width: 20, height: 20, background: '#7C3AED' }}
                      >
                        <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                          <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            <button
              onClick={() => selectedFreq && navigate('model-setup', 'forward', { goals: selectedGoals })}
              disabled={!selectedFreq}
              className="btn-primary fade-up"
              style={{ animationDelay: '160ms' }}
            >
              Let's Go
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </>
        )}
      </div>

    </div>
  )
}
