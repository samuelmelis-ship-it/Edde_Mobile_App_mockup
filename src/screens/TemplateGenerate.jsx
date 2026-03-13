import { useState } from 'react'
import { ChevronLeft, Sparkles, Layers } from 'lucide-react'
import ModelDropdown from '../components/ModelDropdown'

export default function TemplateGenerate({ navigate, selectedTemplate, aiModels = [] }) {
  const t = selectedTemplate || {
    name: 'Instagram Lifestyle',
    platform: 'Instagram',
    grad: 'linear-gradient(135deg, #7C3AED, #EC4899)',
    label: 'Trending',
  }

  const [selectedModel, setSelectedModel] = useState(aiModels[0]?.name || '')

  const infoChips = [
    { icon: '📱', text: t.platform },
    { icon: '⬜', text: '1:1' },
    { icon: '🎨', text: 'Realistic' },
    { icon: '⚡', text: '2 credits' },
  ]

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#0A0612' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-4 pb-2 flex-shrink-0">
        <button
          className="flex items-center justify-center rounded-full btn-active glass"
          style={{ width: 36, height: 36 }}
          onClick={() => navigate('home', 'back')}
        >
          <ChevronLeft size={18} color="white" />
        </button>
        <h1 className="font-bold text-white flex-1" style={{ fontSize: 17, letterSpacing: '-0.02em' }}>
          Template Details
        </h1>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-5 pt-2">
        <div className="flex flex-col gap-4 pb-4">
          {/* Template Preview */}
          <div
            className="rounded-3xl overflow-hidden relative fade-up"
            style={{ height: 180, background: t.grad }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="rounded-full"
                style={{ width: 85, height: 85, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}
              />
              <div
                className="absolute rounded-full"
                style={{ width: 54, height: 54, background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(6px)' }}
              />
            </div>
            {/* Platform tag */}
            <div
              className="absolute top-3 left-3 inline-flex items-center justify-center rounded-full"
              style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)', padding: '4px 10px' }}
            >
              <span style={{ fontSize: 10, color: 'white', fontWeight: 600, lineHeight: 1 }}>{t.platform}</span>
            </div>
            {t.label && (
              <div
                className="absolute top-3 right-3 inline-flex items-center justify-center rounded-full"
                style={{ background: 'rgba(124,58,237,0.6)', backdropFilter: 'blur(8px)', padding: '4px 10px' }}
              >
                <span style={{ fontSize: 10, color: 'white', fontWeight: 600, lineHeight: 1 }}>{t.label}</span>
              </div>
            )}
          </div>

          {/* Template Name */}
          <div className="fade-up" style={{ animationDelay: '40ms' }}>
            <h2 className="font-bold text-white" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>
              {t.name}
            </h2>
          </div>

          {/* Compact info row */}
          <div className="flex items-center gap-2 flex-wrap fade-up" style={{ animationDelay: '60ms' }}>
            {infoChips.map((chip, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 glass-pill"
                style={{
                  paddingLeft: 8, paddingRight: 10, paddingTop: 4, paddingBottom: 4,
                }}
              >
                <span style={{ fontSize: 12 }}>{chip.icon}</span>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{chip.text}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div
            className="rounded-2xl p-4 fade-up glass-purple"
            style={{
              animationDelay: '80ms',
            }}
          >
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '0.05em', marginBottom: 8 }}>
              ABOUT THIS TEMPLATE
            </p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>
              Generate stunning {t.platform.toLowerCase()} content with this trending template.
              Select your AI model and let the AI create professional-quality images tailored to your style.
            </p>
          </div>
        </div>
      </div>

      {/* Fixed bottom action area */}
      <div
        className="flex-shrink-0 px-5 pb-5 pt-3 flex flex-col gap-3"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, #0A0612 18%)',
        }}
      >
        {/* Model selector */}
        <div>
          <label
            style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.05em' }}
            className="block mb-1.5"
          >
            AI MODEL
          </label>
          <ModelDropdown
            aiModels={aiModels}
            selectedModel={selectedModel}
            setSelectedModel={setSelectedModel}
          />
        </div>

        {/* Generate with AI */}
        <button
          onClick={() => navigate('gallery', 'forward', { template: t })}
          className="btn-primary"
        >
          <Sparkles size={17} />
          Generate with AI
        </button>

        {/* Use Template */}
        <button
          onClick={() => navigate('create', 'forward', { template: t })}
          className="btn-secondary"
        >
          <Layers size={17} />
          Use Template
        </button>
      </div>
    </div>
  )
}
