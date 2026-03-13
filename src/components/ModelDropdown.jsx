import { useState, useRef, useEffect } from 'react'
import { ChevronDown, User, UserRound, Cat, Dog } from 'lucide-react'

const MODEL_ICON_MAP = { User, UserRound, Cat, Dog }

export default function ModelDropdown({ aiModels, selectedModel, setSelectedModel }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', handler)
    return () => document.removeEventListener('pointerdown', handler)
  }, [open])

  const current = aiModels.find(m => m.name === selectedModel)

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between rounded-2xl px-3 py-2.5 btn-active"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: open ? '1px solid #7C3AED' : '1px solid rgba(45,26,74,0.9)',
          boxShadow: open ? '0 0 0 3px rgba(124,58,237,0.2)' : 'none',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <span className="flex items-center gap-2" style={{ fontSize: 13, color: current ? 'white' : 'rgba(255,255,255,0.35)' }}>
          {current ? (
            <>
              {(() => { const I = MODEL_ICON_MAP[current.iconName] || User; return <span className="flex items-center justify-center rounded-full flex-shrink-0" style={{ width: 20, height: 20, background: current.grad }}><I size={11} color="white" strokeWidth={2} /></span> })()}
              {current.name}
            </>
          ) : 'Select a model'}
        </span>
        <ChevronDown
          size={16}
          color="rgba(255,255,255,0.4)"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
        />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 z-50 rounded-2xl overflow-hidden"
          style={{
            bottom: '100%',
            marginBottom: 4,
            background: 'rgba(20,12,35,0.98)',
            border: '1px solid rgba(124,58,237,0.3)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 -12px 40px rgba(0,0,0,0.6)',
            maxHeight: 200,
            overflowY: 'auto',
          }}
        >
          {aiModels.length === 0 ? (
            <div className="px-4 py-3 text-center">
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>No models yet</p>
            </div>
          ) : (
            aiModels.map(model => (
              <button
                key={model.name}
                onClick={() => { setSelectedModel(model.name); setOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 btn-active"
                style={{
                  background: selectedModel === model.name ? 'rgba(124,58,237,0.15)' : 'transparent',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <div
                  className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{ width: 28, height: 28, background: model.grad }}
                >
                  {(() => { const I = MODEL_ICON_MAP[model.iconName] || User; return <I size={13} color="white" strokeWidth={1.8} /> })()}
                </div>
                <div className="flex-1 text-left">
                  <p style={{ fontSize: 13, color: 'white', fontWeight: 500 }}>{model.name}</p>
                  <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{model.sub}</p>
                </div>
                {selectedModel === model.name && (
                  <div className="w-2 h-2 rounded-full" style={{ background: '#A855F7' }} />
                )}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}
