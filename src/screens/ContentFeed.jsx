import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, Play, Sparkles, User, UserRound, Cat, Dog } from 'lucide-react'
import { allContent } from '../data/content'

const MODEL_ICON_MAP = { User, UserRound, Cat, Dog }

// Maps a content card to the template shape Create.jsx expects
function contentToTemplate(content) {
  return {
    id: content.id,
    name: content.label,
    platform: content.platform,
    grad: content.grad,
    label: content.tag,
  }
}

const PLACEHOLDER_GRADS = [
  'rgba(255,255,255,0.1)',
  'rgba(255,255,255,0.07)',
]

function ModelSelector({ aiModels, selectedIdx, onSelect }) {
  const hasModels = aiModels.length > 0

  return (
    <div className="flex items-center gap-2 flex-shrink-0">
      {hasModels ? aiModels.map((model, i) => {
        const I = MODEL_ICON_MAP[model.iconName] || User
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className="flex-shrink-0 btn-active flex items-center justify-center"
            style={{
              width: 44,
              height: 44,
              borderRadius: 9999,
              background: model.grad,
              border: selectedIdx === i
                ? '2.5px solid #C084FC'
                : '2px solid rgba(255,255,255,0.12)',
              boxShadow: selectedIdx === i
                ? '0 0 14px rgba(168,85,247,0.75)'
                : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <I size={18} color="white" strokeWidth={1.8} />
          </button>
        )
      }) : PLACEHOLDER_GRADS.map((g, i) => (
        <div
          key={i}
          style={{
            width: 44,
            height: 44,
            borderRadius: 9999,
            background: g,
            border: '2px solid rgba(255,255,255,0.12)',
          }}
        />
      ))}
    </div>
  )
}

function ContentSlide({ card, aiModels, selectedModelIdx, onSelectModel, navigate }) {
  const isVideo = card.type === 'video'

  return (
    <div className="relative h-full overflow-hidden">
      {/* Full image background */}
      <img src={card.img} alt="" className="absolute inset-0 w-full h-full object-cover" />

      {/* Dark overlay — light top, heavy bottom */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 35%, transparent 50%, rgba(0,0,0,0.88) 100%)' }}
      />

      {/* Back button */}
      <button
        className="absolute top-4 left-4 z-20 btn-active flex items-center justify-center rounded-full"
        style={{
          width: 36, height: 36,
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
        onClick={() => navigate('trending-content', 'back')}
      >
        <ChevronLeft size={20} color="white" />
      </button>

      {/* Tag + Video pill — top right */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <div className="glass-pill px-3 py-1.5">
          <span style={{ fontSize: 12, color: 'white', fontWeight: 700 }}>{card.tag}</span>
        </div>
        {isVideo && (
          <div className="glass-pill px-3 py-1.5 flex items-center gap-1">
            <Play size={10} color="white" fill="white" />
            <span style={{ fontSize: 11, color: 'white', fontWeight: 600 }}>Video</span>
          </div>
        )}
      </div>

      {/* Video play button */}
      {isVideo && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 60, height: 60,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            <Play size={24} color="white" fill="white" style={{ marginLeft: 3 }} />
          </div>
        </div>
      )}

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-5 pb-8">
        {/* Label + platform */}
        <p className="text-white font-bold" style={{ fontSize: 26, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
          {card.label}
        </p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4, marginBottom: 18 }}>
          {card.platform}
        </p>

        {/* Model selector + Generate CTA row */}
        <div className="flex items-center gap-3">
          <ModelSelector
            aiModels={aiModels}
            selectedIdx={selectedModelIdx}
            onSelect={onSelectModel}
          />
          <button
            className="btn-primary flex-1"
            onClick={() => navigate('create', 'forward', { template: contentToTemplate(card) })}
          >
            <Sparkles size={15} color="white" />
            Generate
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ContentFeed({ navigate, selectedContent, selectedGoals, aiModels }) {
  const relevant = allContent.filter(c => c.goals.some(g => selectedGoals.includes(g)))
  const rest     = allContent.filter(c => !relevant.find(r => r.id === c.id))
  const cards    = [...relevant, ...rest]

  const startIdx = selectedContent ? Math.max(0, cards.findIndex(c => c.id === selectedContent.id)) : 0
  const orderedCards = [...cards.slice(startIdx), ...cards.slice(0, startIdx)]

  const scrollRef = useRef(null)
  const [selectedModelIdx, setSelectedModelIdx] = useState(Math.max(0, aiModels.length - 1))

  useEffect(() => {
    if (!selectedContent) {
      navigate('trending-content', 'back')
    }
  }, [])

  if (!selectedContent) {
    return <div style={{ background: '#0A0612', height: '100%' }} />
  }

  return (
    <div className="flex flex-col h-full" style={{ background: '#0A0612' }}>

      {/* Snap scroll feed */}
      <div
        ref={scrollRef}
        className="flex-1"
        style={{
          overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          minHeight: 0,
        }}
      >
        {orderedCards.map((card) => (
          <div
            key={card.id}
            style={{
              height: '100%',
              scrollSnapAlign: 'start',
              flexShrink: 0,
              boxSizing: 'border-box',
            }}
          >
            <ContentSlide
              card={card}
              aiModels={aiModels}
              selectedModelIdx={selectedModelIdx}
              onSelectModel={setSelectedModelIdx}
              navigate={navigate}
            />
          </div>
        ))}
      </div>

    </div>
  )
}
