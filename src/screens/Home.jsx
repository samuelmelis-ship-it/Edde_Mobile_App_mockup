import { useRef, useEffect } from 'react'
import { Zap, ChevronRight, Images, User, UserRound, Cat, Dog } from 'lucide-react'

const MODEL_ICON_MAP = { User, UserRound, Cat, Dog }
import Logo from '../components/Logo'

const T = 'https://images.unsplash.com/'
const templates = [
  { id: 1, name: 'Instagram Lifestyle', platform: 'Instagram', grad: 'linear-gradient(135deg, #7C3AED, #EC4899)', label: 'Trending', img: T+'photo-1529626455594-4ff0802cfb7e?w=300&h=400&fit=crop&q=80' },
  { id: 2, name: 'LinkedIn Headshot',   platform: 'LinkedIn',  grad: 'linear-gradient(135deg, #2563EB, #06B6D4)', label: 'Pro',      img: T+'photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&q=80' },
  { id: 3, name: 'Fashion Editorial',   platform: 'Editorial', grad: 'linear-gradient(135deg, #F43F5E, #FB923C)', label: 'Hot',      img: T+'photo-1517841905240-472988babdf9?w=300&h=400&fit=crop&q=80' },
  { id: 4, name: 'Pet Superhero',       platform: 'Fun',       grad: 'linear-gradient(135deg, #10B981, #2DD4BF)', label: 'New',      img: T+'photo-1463453091185-61582044d556?w=300&h=400&fit=crop&q=80' },
]
const templatesLoop = [...templates, ...templates]

const U = 'https://images.unsplash.com/'
const recentItems = [
  { img: U+'photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop&q=80', label: 'Lifestyle' },
  { img: U+'photo-1463453091185-61582044d556?w=400&h=400&fit=crop&q=80', label: 'Portrait'  },
  { img: U+'photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80', label: 'Fashion'   },
  { img: U+'photo-1513956589380-bad6acb9b9d4?w=400&h=400&fit=crop&q=80', label: 'Buddy'     },
]

export default function Home({ navigate, aiModels = [] }) {
  const scrollRef = useRef(null)
  const pausedRef = useRef(false)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    let rafId
    const step = () => {
      if (!pausedRef.current && el) {
        el.scrollLeft += 0.6
        // Seamless loop: when we've scrolled through the first copy, silently jump back
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft -= el.scrollWidth / 2
        }
      }
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)

    const pause = () => { pausedRef.current = true }
    const resume = () => { pausedRef.current = false }
    el.addEventListener('pointerdown', pause)
    el.addEventListener('pointerup', resume)
    el.addEventListener('pointerleave', resume)

    return () => {
      cancelAnimationFrame(rafId)
      el.removeEventListener('pointerdown', pause)
      el.removeEventListener('pointerup', resume)
      el.removeEventListener('pointerleave', resume)
    }
  }, [])

  return (
    <div
      className="flex flex-col h-full overflow-y-auto overflow-x-hidden"
      style={{ background: '#0A0612' }}
    >
      {/* Background orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -40, right: -80,
          width: 320, height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 65%)',
        }}
      />

      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 relative">
        <Logo size={40} showWordmark wordmarkSize="text-2xl" />
        <div className="flex items-center gap-3">
          {/* Credits pill */}
          <div className="glass-pill-purple flex items-center gap-1.5 px-3.5 py-2">
            <Zap size={13} color="#A855F7" fill="#A855F7" />
            <span style={{ fontSize: 13, color: '#A855F7', fontWeight: 600 }}>3 Credits</span>
          </div>
          {/* Avatar */}
          <button
            className="btn-active"
            onClick={() => navigate('profile', 'forward')}
          >
            <div className="avatar-ring-sm">
              <div
                className="flex items-center justify-center font-bold text-white"
                style={{
                  background: 'linear-gradient(135deg, #5B21B6, #A855F7)',
                  fontSize: 13,
                }}
              >
                AJ
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Greeting */}
      <div className="px-5 pt-5 pb-2 fade-up">
        <h1
          className="text-white"
          style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em' }}
        >
          Good morning, Alex 👋
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
          What are we creating today?
        </p>
      </div>

      {/* Trending Templates */}
      <div className="pt-7 fade-up" style={{ animationDelay: '60ms' }}>
        <div className="flex items-center justify-between px-5 mb-3">
          <span className="text-white" style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Trending Templates
          </span>
          <button
            className="flex items-center gap-0.5 btn-active"
            onClick={() => navigate('trending-content', 'forward')}
          >
            <span style={{ fontSize: 13, color: '#A855F7', fontWeight: 600 }}>See All</span>
            <ChevronRight size={14} color="#A855F7" strokeWidth={2.5} />
          </button>
        </div>

        {/* Horizontal scroll */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto"
          style={{ paddingLeft: 20, paddingRight: 20, paddingBottom: 4 }}
        >
          {templatesLoop.map((t, i) => (
            <button
              key={i}
              className="flex-shrink-0 rounded-3xl overflow-hidden btn-active"
              style={{ width: 150, height: 195 }}
              onClick={() => navigate('template-generate', 'forward', { template: t })}
            >
              <div className="relative w-full h-full flex flex-col justify-between p-3.5">
                <img src={t.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 40%, rgba(0,0,0,0.72) 100%)' }} />

                {/* Label tag */}
                <div className="self-start glass-pill px-2.5 py-1 relative">
                  <span style={{ fontSize: 11, color: 'white', fontWeight: 600, lineHeight: 1 }}>{t.label}</span>
                </div>

                {/* Info */}
                <div className="relative">
                  <p className="font-semibold text-white leading-tight" style={{ fontSize: 13 }}>
                    {t.name}
                  </p>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 3 }}>
                    {t.platform}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* AI Models quick access */}
      <div className="px-5 pt-8 fade-up" style={{ animationDelay: '100ms' }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-white" style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
            My AI Models
          </span>
          <button className="btn-active" onClick={() => navigate('model-setup')}>
            <span style={{ fontSize: 13, color: '#A855F7', fontWeight: 600 }}>+ New</span>
          </button>
        </div>
        {aiModels.length === 0 ? (
          <button
            className="w-full flex items-center justify-center gap-2.5 rounded-3xl btn-active"
            style={{
              height: 72,
              background: 'rgba(124,58,237,0.06)',
              border: '1.5px dashed rgba(124,58,237,0.25)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
            onClick={() => navigate('model-setup')}
          >
            <span style={{ fontSize: 22 }}>🤖</span>
            <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>Add your first AI model</span>
          </button>
        ) : (
          <div className="flex gap-2.5 overflow-x-auto" style={{ paddingBottom: 4 }}>
            {aiModels.map(m => {
              const isTraining = m.sub?.toLowerCase().includes('training')
              const photoCount = parseInt(m.sub) || 0
              return (
                <button
                  key={m.name}
                  className="flex items-center gap-3 flex-shrink-0 btn-active"
                  style={{
                    padding: '10px 14px 10px 10px',
                    borderRadius: 20,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {/* Avatar with status dot */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="flex items-center justify-center rounded-full"
                      style={{ width: 42, height: 42, background: m.grad }}
                    >
                      {(() => { const I = MODEL_ICON_MAP[m.iconName] || User; return <I size={18} color="white" strokeWidth={1.8} /> })()}
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0, right: 0,
                        width: 12, height: 12,
                        borderRadius: 9999,
                        background: isTraining ? '#F97316' : '#22C55E',
                        border: '2.5px solid #0A0612',
                      }}
                    />
                  </div>

                  {/* Name + image count */}
                  <div className="flex flex-col items-start gap-0.5">
                    <p
                      className="truncate"
                      style={{ fontSize: 13, color: 'white', fontWeight: 600, lineHeight: 1.2, maxWidth: 90 }}
                    >
                      {m.name}
                    </p>
                    <div className="flex items-center gap-1">
                      <Images size={11} color="rgba(255,255,255,0.35)" />
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontWeight: 500 }}>
                        {photoCount}
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Recent Creations */}
      <div className="px-5 pt-8 pb-24 fade-up" style={{ animationDelay: '140ms' }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-white" style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Recent Creations
          </span>
          <button className="btn-active" onClick={() => navigate('gallery')}>
            <span style={{ fontSize: 13, color: '#A855F7', fontWeight: 600 }}>View All</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {recentItems.map((item, i) => (
            <div
              key={i}
              className="rounded-3xl overflow-hidden relative btn-active"
              style={{ height: 150 }}
            >
              <img src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
              {/* Label overlay */}
              <div className="absolute bottom-0 left-0 right-0 card-gradient-overlay px-3.5 pb-3 pt-8">
                <span className="text-white font-semibold" style={{ fontSize: 13 }}>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
