import { Home, Plus, Images } from 'lucide-react'

const tabs = [
  { id: 'home',    label: 'Home',    Icon: Home },
  { id: 'create',  label: 'Create',  Icon: Plus, primary: true },
  { id: 'gallery', label: 'Gallery', Icon: Images },
]

export default function BottomNav({ currentScreen, navigate }) {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }}
    >
      {/* Floating pill container */}
      <div
        className="flex items-center justify-around"
        style={{
          width: 'calc(100% - 32px)',
          maxWidth: 360,
          height: 68,
          marginBottom: 8,
          borderRadius: 9999,
          background: 'transparent',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: 'none',
        }}
      >
        {tabs.map(({ id, label, Icon, primary }) => {
          const active = currentScreen === id
          return (
            <button
              key={id}
              onClick={() => navigate(id, 'forward')}
              className="relative flex flex-col items-center justify-center btn-active transition-all duration-200"
              style={{
                width: primary ? 64 : 72,
                height: 56,
                borderRadius: primary ? 9999 : 16,
              }}
            >
              {primary ? (
                /* Center Create — elevated gradient circle */
                <div
                  className="flex items-center justify-center transition-all duration-300"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 9999,
                    background: 'linear-gradient(135deg, #7C3AED, #A855F7)',
                    boxShadow: active
                      ? '0 4px 24px rgba(168,85,247,0.6), 0 0 40px rgba(124,58,237,0.25)'
                      : '0 4px 16px rgba(124,58,237,0.35)',
                    transform: `translateY(${active ? -8 : -4}px) scale(${active ? 1.08 : 1})`,
                    border: '2px solid rgba(255,255,255,0.15)',
                  }}
                >
                  <Plus size={24} color="white" strokeWidth={2.5} />
                </div>
              ) : (
                <>
                  <div className="flex flex-col items-center gap-0.5">
                    <Icon
                      size={22}
                      color={active ? '#C084FC' : 'rgba(255,255,255,0.35)'}
                      strokeWidth={active ? 2.2 : 1.7}
                      style={{ transition: 'all 0.25s ease' }}
                    />
                    <span
                      className="font-medium transition-all duration-200"
                      style={{
                        fontSize: 10,
                        color: active ? '#C084FC' : 'rgba(255,255,255,0.3)',
                        letterSpacing: '0.03em',
                      }}
                    >
                      {label}
                    </span>
                  </div>
                </>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
