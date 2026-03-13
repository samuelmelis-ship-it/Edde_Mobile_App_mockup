import { useState } from 'react'
import { ChevronLeft, ChevronRight, Upload, Check, User, UserRound, Cat, Dog } from 'lucide-react'

const modelTypes = [
  { id: 'men',   label: 'Men',   iconName: 'User',      Icon: User,      gradient: 'linear-gradient(135deg, #2563EB, #06B6D4)' },
  { id: 'women', label: 'Women', iconName: 'UserRound', Icon: UserRound, gradient: 'linear-gradient(135deg, #EC4899, #A855F7)' },
  { id: 'cat',   label: 'Cat',   iconName: 'Cat',       Icon: Cat,       gradient: 'linear-gradient(135deg, #10B981, #2DD4BF)' },
  { id: 'dog',   label: 'Dog',   iconName: 'Dog',       Icon: Dog,       gradient: 'linear-gradient(135deg, #F59E0B, #F97316)' },
]

const U = 'https://images.unsplash.com/'
const photoSlots = Array.from({ length: 6 })
const filledSlots = [
  { img: U+'photo-1529626455594-4ff0802cfb7e?w=300&h=300&fit=crop&q=80' },
  { img: U+'photo-1531746020798-e6953c6e8e04?w=300&h=300&fit=crop&q=80' },
  { img: U+'photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80' },
]

export default function ModelSetup({ navigate, onboarded }) {
  const [step, setStep] = useState(1)
  const [modelType, setModelType] = useState('women')
  const [modelName, setModelName] = useState('')

  const selectedType = modelTypes.find(t => t.id === modelType)

  const handleCreate = () => {
    const model = {
      name: modelName.trim() || 'My Model',
      type: modelType,
      sub: '0 photos · Training…',
      grad: selectedType.gradient,
      iconName: selectedType.iconName,
    }
    navigate(onboarded ? 'home' : 'trending-content', 'forward', { model })
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: '#0A0612' }}>
      {/* Background orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -40, right: -60,
          width: 240, height: 240,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.14) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-4 pb-2">
        <button
          className="flex items-center justify-center rounded-full btn-active glass"
          style={{ width: 36, height: 36 }}
          onClick={() => step === 1 ? navigate(onboarded ? 'home' : 'onboarding', 'back') : setStep(1)}
        >
          <ChevronLeft size={18} color="white" />
        </button>
        <div className="flex-1">
          <h1 className="font-bold text-white" style={{ fontSize: 17, letterSpacing: '-0.02em' }}>
            Create AI Model
          </h1>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Step {step} of 2</p>
        </div>
        <button
          className="btn-active glass rounded-full"
          style={{ padding: '6px 14px' }}
          onClick={() => navigate('home', onboarded ? 'back' : 'forward')}
        >
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>Skip</span>
        </button>
      </div>

      <div className="flex flex-col px-5 pt-2 pb-8 gap-5 relative">
        {step === 1 ? (
          <>
            {/* Step 1: Upload + Type */}
            <div className="flex flex-col gap-1 fade-up">
              <h2 className="font-bold text-white" style={{ fontSize: 22, letterSpacing: '-0.03em' }}>
                Upload your photos
              </h2>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)' }}>
                Add 10–20 clear, varied photos for best results.
              </p>
            </div>

            {/* Photo grid */}
            <div className="grid grid-cols-3 gap-2.5 fade-up" style={{ animationDelay: '40ms' }}>
              {photoSlots.map((_, i) => {
                const filled = filledSlots[i]
                return (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden relative flex items-center justify-center"
                    style={{
                      height: 100,
                      background: filled ? '#111' : 'rgba(255,255,255,0.05)',
                      border: filled ? 'none' : '1.5px dashed rgba(255,255,255,0.15)',
                      backdropFilter: filled ? 'none' : 'blur(16px)',
                      WebkitBackdropFilter: filled ? 'none' : 'blur(16px)',
                    }}
                  >
                    {filled ? (
                      <>
                        <img src={filled.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute bottom-1.5 right-1.5 flex items-center justify-center rounded-full" style={{ width: 22, height: 22, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
                          <Check size={11} color="white" strokeWidth={2.5} />
                        </div>
                      </>
                    ) : (
                      <Upload size={20} color="rgba(255,255,255,0.2)" />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="flex items-center justify-between fade-up" style={{ animationDelay: '60ms' }}>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>3 of 10 minimum added</span>
              <span style={{ fontSize: 13, color: '#A855F7', fontWeight: 600 }}>+ Add More</span>
            </div>

            {/* Model type */}
            <div className="flex flex-col gap-3 fade-up" style={{ animationDelay: '80ms' }}>
              <label style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.05em' }}>
                MODEL TYPE
              </label>
              <div className="grid grid-cols-4 gap-2">
                {modelTypes.map(({ id, label, Icon, gradient }) => {
                  const active = modelType === id
                  return (
                    <button
                      key={id}
                      onClick={() => setModelType(id)}
                      className={`relative flex flex-col items-center gap-1.5 py-3 rounded-2xl btn-active ${active ? 'glass-purple' : 'glass'}`}
                      style={{
                        borderWidth: '1.5px',
                        borderColor: active ? 'rgba(124,58,237,0.7)' : undefined,
                        boxShadow: active ? '0 0 16px rgba(124,58,237,0.25)' : 'none',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div
                        className="flex items-center justify-center rounded-xl"
                        style={{ width: 40, height: 40, background: gradient }}
                      >
                        <Icon size={20} color="white" strokeWidth={1.8} />
                      </div>
                      <span className="font-semibold text-white" style={{ fontSize: 11 }}>{label}</span>
                      {active && (
                        <div
                          className="absolute top-1.5 right-1.5 flex items-center justify-center rounded-full scale-in"
                          style={{ width: 14, height: 14, background: '#7C3AED' }}
                        >
                          <Check size={8} color="white" strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="btn-primary fade-up"
              style={{ animationDelay: '120ms' }}
            >
              Create Model
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </>
        ) : (
          <>
            {/* Step 2: Name */}
            <div className="flex flex-col gap-1 fade-up">
              <h2 className="font-bold text-white" style={{ fontSize: 22, letterSpacing: '-0.03em' }}>
                Name your model
              </h2>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)' }}>
                Give your AI model a name you'll remember.
              </p>
            </div>

            {/* Selected type preview */}
            <div
              className="flex items-center gap-4 px-4 py-3 rounded-2xl fade-up glass-purple"
              style={{ animationDelay: '40ms' }}
            >
              <div
                className="flex items-center justify-center rounded-2xl flex-shrink-0"
                style={{ width: 52, height: 52, background: selectedType.gradient }}
              >
                <selectedType.Icon size={24} color="white" strokeWidth={1.8} />
              </div>
              <div>
                <p className="font-semibold text-white" style={{ fontSize: 14 }}>{selectedType.label} Model</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>3 photos · Ready to train</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 fade-up" style={{ animationDelay: '60ms' }}>
              <label style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.05em' }}>
                MODEL NAME
              </label>
              <input
                className="field-input"
                placeholder="e.g. Alex, Studio 1, My Model…"
                value={modelName}
                onChange={e => setModelName(e.target.value)}
                style={{ fontSize: 15 }}
                autoFocus
              />
            </div>

            <button
              onClick={handleCreate}
              disabled={!modelName.trim()}
              className="btn-primary fade-up"
              style={{ animationDelay: '80ms' }}
            >
              ✨ Start Training
            </button>
          </>
        )}
      </div>
    </div>
  )
}
