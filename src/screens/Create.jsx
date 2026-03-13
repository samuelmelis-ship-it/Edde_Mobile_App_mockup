import { useState } from 'react'
import { ChevronLeft, Plus } from 'lucide-react'
import ModelDropdown from '../components/ModelDropdown'

const C = 'https://images.unsplash.com/'
const allTemplates = [
  { id: 1,  name: 'Instagram Feed',     platform: 'Instagram',  grad: 'linear-gradient(135deg, #7C3AED, #EC4899)', img: C+'photo-1529626455594-4ff0802cfb7e?w=260&h=290&fit=crop&q=80' },
  { id: 2,  name: 'LinkedIn Headshot',  platform: 'LinkedIn',   grad: 'linear-gradient(135deg, #2563EB, #06B6D4)', img: C+'photo-1507003211169-0a1dd7228f2d?w=260&h=290&fit=crop&q=80' },
  { id: 3,  name: 'Fashion Editorial',  platform: 'Editorial',  grad: 'linear-gradient(135deg, #F43F5E, #FB923C)', img: C+'photo-1517841905240-472988babdf9?w=260&h=290&fit=crop&q=80' },
  { id: 4,  name: 'Pet Superhero',      platform: 'Fun',        grad: 'linear-gradient(135deg, #10B981, #2DD4BF)', img: C+'photo-1463453091185-61582044d556?w=260&h=290&fit=crop&q=80' },
  { id: 5,  name: 'Story Reel',         platform: 'TikTok',     grad: 'linear-gradient(135deg, #6366F1, #A855F7)', img: C+'photo-1488426862026-3ee34a7d66df?w=260&h=290&fit=crop&q=80' },
  { id: 6,  name: 'Business Portrait',  platform: 'Corporate',  grad: 'linear-gradient(135deg, #475569, #3B82F6)', img: C+'photo-1522075469751-3a6694fb2f61?w=260&h=290&fit=crop&q=80' },
  { id: 7,  name: 'Model Portfolio',    platform: 'Portfolio',  grad: 'linear-gradient(135deg, #D946EF, #9333EA)', img: C+'photo-1544005313-94ddf0286df2?w=260&h=290&fit=crop&q=80' },
  { id: 8,  name: 'Pet Portrait',       platform: 'Art',        grad: 'linear-gradient(135deg, #F59E0B, #10B981)', img: C+'photo-1531746020798-e6953c6e8e04?w=260&h=290&fit=crop&q=80' },
  { id: 9,  name: 'Twitter Banner',     platform: 'Twitter',    grad: 'linear-gradient(135deg, #1DA1F2, #6366F1)', img: C+'photo-1500648767791-00dcc994a43e?w=260&h=290&fit=crop&q=80' },
  { id: 10, name: 'Magazine Cover',     platform: 'Magazine',   grad: 'linear-gradient(135deg, #F43F5E, #7C3AED)', img: C+'photo-1554151228-14d9def656e4?w=260&h=290&fit=crop&q=80' },
]

export default function Create({ navigate, aiModels = [], selectedTemplate: initialTemplate }) {
  const [contentMode, setContentMode] = useState('trend')
  const [automaticGeneration, setAutomaticGeneration] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate || null)

  const [customPrompt, setCustomPrompt] = useState('')
  const [outputStyle, setOutputStyle] = useState('realistic')
  const [imageScale, setImageScale] = useState('square')
  const [photoCount, setPhotoCount] = useState(4)
  const [selectedModel, setSelectedModel] = useState(aiModels[0]?.name || '')

  const creditCost = photoCount <= 2 ? 1 : photoCount <= 5 ? 2 : 3
  const canGenerate = selectedModel && (contentMode === 'original' || selectedTemplate || automaticGeneration)

  const handleGenerate = () => {
    navigate('gallery', 'forward', {
      generationConfig: {
        mode: contentMode,
        template: contentMode === 'trend' ? selectedTemplate : null,
        prompt: customPrompt,
        style: outputStyle,
        scale: imageScale,
        photoCount,
        model: selectedModel,
        automatic: automaticGeneration,
      }
    })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#0A0612' }}>
      {/* Background orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -40, right: -60,
          width: 260, height: 260,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-4 pb-3 flex-shrink-0 relative">
        <button
          className="flex items-center justify-center rounded-full btn-active"
          style={{
            width: 36, height: 36,
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.09)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
          onClick={() => navigate('home', 'back')}
        >
          <ChevronLeft size={18} color="white" />
        </button>
        <h1 className="text-white flex-1" style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
          Create
        </h1>
        {/* + New Model button */}
        <button
          className="flex items-center justify-center rounded-full btn-active"
          style={{
            width: 34, height: 34,
            background: 'rgba(124,58,237,0.15)',
            border: '1px solid rgba(124,58,237,0.35)',
          }}
          onClick={() => navigate('model-setup', 'forward')}
        >
          <Plus size={16} color="#A855F7" strokeWidth={2.5} />
        </button>
        <div className="glass-pill-purple px-3 py-1.5 flex items-center gap-1">
          <span style={{ fontSize: 12, color: '#A855F7', fontWeight: 600 }}>⚡ 3</span>
        </div>
      </div>

      {/* Content Mode Tabs */}
      <div className="px-5 pb-4 flex gap-2.5 flex-shrink-0">
        <button
          onClick={() => setContentMode('trend')}
          className="flex-1 py-3 rounded-2xl font-semibold btn-active transition-all duration-200"
          style={{
            fontSize: 14,
            background: contentMode === 'trend' ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(255,255,255,0.06)',
            color: contentMode === 'trend' ? 'white' : 'rgba(255,255,255,0.45)',
            border: contentMode === 'trend' ? 'none' : '1px solid rgba(255,255,255,0.08)',
            boxShadow: contentMode === 'trend' ? '0 4px 16px rgba(124,58,237,0.4)' : 'none',
            backdropFilter: contentMode === 'trend' ? 'none' : 'blur(16px)',
            WebkitBackdropFilter: contentMode === 'trend' ? 'none' : 'blur(16px)',
          }}
        >
          Trend Content
        </button>
        <button
          onClick={() => setContentMode('original')}
          className="flex-1 py-3 rounded-2xl font-semibold btn-active transition-all duration-200"
          style={{
            fontSize: 14,
            background: contentMode === 'original' ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(255,255,255,0.06)',
            color: contentMode === 'original' ? 'white' : 'rgba(255,255,255,0.45)',
            border: contentMode === 'original' ? 'none' : '1px solid rgba(255,255,255,0.08)',
            boxShadow: contentMode === 'original' ? '0 4px 16px rgba(124,58,237,0.4)' : 'none',
            backdropFilter: contentMode === 'original' ? 'none' : 'blur(16px)',
            WebkitBackdropFilter: contentMode === 'original' ? 'none' : 'blur(16px)',
          }}
        >
          Original Content
        </button>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-5" style={{ paddingBottom: 160 }}>
        <div className="flex flex-col gap-4">
          {/* Template carousel (Trend mode only) */}
          {contentMode === 'trend' && (
            <div>
              <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollBehavior: 'smooth' }}>
                {allTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className="flex-shrink-0 rounded-3xl btn-active transition-all duration-200 overflow-hidden relative"
                    style={{
                      width: 130,
                      height: 145,
                      background: '#111',
                      border: selectedTemplate?.id === template.id
                        ? '2px solid rgba(255,255,255,0.6)'
                        : '1px solid rgba(255,255,255,0.12)',
                      boxShadow: selectedTemplate?.id === template.id
                        ? '0 0 20px rgba(124,58,237,0.5)'
                        : 'none',
                    }}
                  >
                    <img src={template.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 40%, rgba(0,0,0,0.72) 100%)' }} />
                    <div className="absolute inset-0 flex flex-col justify-between p-3">
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.85)', fontWeight: 700, letterSpacing: '0.04em' }}>
                        {template.platform.toUpperCase()}
                      </span>
                      <p className="font-semibold text-white text-left leading-tight" style={{ fontSize: 12 }}>
                        {template.name}
                      </p>
                    </div>
                    {selectedTemplate?.id === template.id && (
                      <div className="absolute inset-0 bg-black/10 rounded-3xl" />
                    )}
                  </button>
                ))}
              </div>

              {/* Automatic Generation Toggle */}
              <div className="glass-card flex items-center justify-between py-3.5 px-4 mt-2">
                <span className="font-medium text-white" style={{ fontSize: 13 }}>Automatic Generation</span>
                <button
                  onClick={() => setAutomaticGeneration(!automaticGeneration)}
                  className="btn-active rounded-full transition-all duration-200"
                  style={{
                    width: 50,
                    height: 28,
                    background: automaticGeneration ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(255,255,255,0.15)',
                    position: 'relative',
                    flexShrink: 0,
                    padding: 0,
                    lineHeight: 1,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <div
                    className="absolute rounded-full transition-all duration-200"
                    style={{
                      width: 22,
                      height: 22,
                      top: 3,
                      background: 'white',
                      left: automaticGeneration ? 25 : 3,
                      pointerEvents: 'none',
                    }}
                  />
                </button>
              </div>
            </div>
          )}

          {/* Prompt - hidden when automatic generation is on in trend mode */}
          {!(contentMode === 'trend' && automaticGeneration) && (
            <div>
              <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.04em' }} className="block mb-2">
                PROMPT
              </label>
              <textarea
                className="field-input w-full"
                placeholder={contentMode === 'trend'
                  ? 'Add details to your template...'
                  : 'Describe the image you want...'}
                value={customPrompt}
                onChange={e => setCustomPrompt(e.target.value)}
                style={{
                  fontSize: 14,
                  minHeight: 80,
                  resize: 'none',
                }}
              />
            </div>
          )}

          {/* Model Selector - always visible */}
          <div>
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.04em' }} className="block mb-2">
              AI MODEL
            </label>
            <ModelDropdown
              aiModels={aiModels}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
            />
          </div>

          {/* These fields are hidden when automatic generation is on in trend mode */}
          {!(contentMode === 'trend' && automaticGeneration) && (
            <>
              {/* Output Style */}
              <div>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.04em' }} className="block mb-2">
                  OUTPUT STYLE
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'realistic', label: '📷', name: 'Realistic' },
                    { id: 'artistic', label: '🎨', name: 'Artistic' },
                    { id: 'cinematic', label: '🎬', name: 'Cinematic' },
                    { id: 'minimal', label: '✨', name: 'Minimal' },
                  ].map(style => (
                    <button
                      key={style.id}
                      onClick={() => setOutputStyle(style.id)}
                      className="rounded-2xl py-2.5 btn-active transition-all duration-200 flex flex-col items-center gap-1"
                      style={{
                        background: outputStyle === style.id ? 'rgba(124,58,237,0.15)' : 'rgba(255,255,255,0.04)',
                        border: outputStyle === style.id ? '1.5px solid rgba(124,58,237,0.6)' : '1.5px solid rgba(255,255,255,0.07)',
                        boxShadow: outputStyle === style.id ? '0 0 14px rgba(124,58,237,0.25)' : 'none',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                      }}
                    >
                      <span style={{ fontSize: 18 }}>{style.label}</span>
                      <span style={{ fontSize: 10, color: outputStyle === style.id ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{style.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Scale */}
              <div>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.04em' }} className="block mb-2">
                  IMAGE SCALE
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['square', 'portrait', 'landscape', 'custom'].map(scale => (
                    <button
                      key={scale}
                      onClick={() => setImageScale(scale)}
                      className="rounded-2xl py-2.5 btn-active transition-all duration-200 capitalize"
                      style={{
                        fontSize: 12,
                        fontWeight: 500,
                        background: imageScale === scale ? 'rgba(124,58,237,0.15)' : 'rgba(255,255,255,0.04)',
                        color: imageScale === scale ? 'white' : 'rgba(255,255,255,0.5)',
                        border: imageScale === scale ? '1.5px solid rgba(124,58,237,0.6)' : '1.5px solid rgba(255,255,255,0.07)',
                        boxShadow: imageScale === scale ? '0 0 14px rgba(124,58,237,0.25)' : 'none',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                      }}
                    >
                      {scale}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Count */}
              <div>
                <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.04em' }} className="block mb-2">
                  PHOTOS
                </label>
                <div className="glass-card flex items-center justify-between px-5 py-3">
                  <button
                    onClick={() => setPhotoCount(Math.max(1, photoCount - 1))}
                    className="btn-active text-white font-bold flex items-center justify-center"
                    style={{ fontSize: 18, width: 36, height: 36 }}
                  >
                    −
                  </button>
                  <span className="text-white font-semibold" style={{ fontSize: 16 }}>{photoCount}</span>
                  <button
                    onClick={() => setPhotoCount(Math.min(8, photoCount + 1))}
                    className="btn-active text-white font-bold flex items-center justify-center"
                    style={{ fontSize: 18, width: 36, height: 36 }}
                  >
                    +
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Credit Cost */}
          <div className="glass-card flex items-center justify-between px-4 py-3">
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Credit cost</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#A855F7' }}>{creditCost} credit{creditCost > 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>

      {/* Floating Generate Button with fade backdrop */}
      <div
        className="fixed left-0 right-0 z-30 pointer-events-none"
        style={{ bottom: 0, paddingBottom: 80 }}
      >
        {/* Gradient fade + blur backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(10,6,18,0.95) 0%, rgba(10,6,18,0.75) 40%, rgba(10,6,18,0) 100%)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            maskImage: 'linear-gradient(to top, black 0%, black 50%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, black 0%, black 50%, transparent 100%)',
          }}
        />
        {/* Button */}
        <div className="relative px-5 pt-4 pb-3 pointer-events-auto">
          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className={canGenerate ? 'btn-primary' : 'btn-primary'}
            style={!canGenerate ? {
              background: 'rgba(124,58,237,0.25)',
              boxShadow: 'none',
              cursor: 'not-allowed',
            } : undefined}
          >
            ✨ Generate Image
          </button>
        </div>
      </div>
    </div>
  )
}
