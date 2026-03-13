import { Play, ChevronRight, Zap } from 'lucide-react'
import Logo from '../components/Logo'
import { allContent, goalLabels } from '../data/content'

function TrendCard({ card, navigate }) {
  const h = card.id % 2 === 0 ? 200 : 168
  const isVideo = card.type === 'video'

  return (
    <button
      onClick={() => navigate('content-feed', 'forward', { content: card })}
      className="btn-active relative w-full overflow-hidden"
      style={{ height: h, borderRadius: 20, display: 'block', flexShrink: 0 }}
    >
      {/* Real image background */}
      <img src={card.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, transparent 40%, rgba(0,0,0,0.65) 100%)' }} />

      {/* Video play button */}
      {isVideo && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 34, height: 34,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }}
          >
            <Play size={14} color="white" fill="white" style={{ marginLeft: 2 }} />
          </div>
        </div>
      )}

      {/* Top badges */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
        <div className="glass-pill px-2.5 py-1">
          <span style={{ fontSize: 11, color: 'white', fontWeight: 700 }}>{card.tag}</span>
        </div>
        {isVideo && (
          <div className="glass-pill px-2.5 py-1 flex items-center gap-1">
            <Play size={9} color="white" fill="white" />
            <span style={{ fontSize: 10, color: 'white', fontWeight: 600 }}>Video</span>
          </div>
        )}
      </div>

      {/* Bottom overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-10"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%)' }}
      >
        <p className="text-white font-bold truncate" style={{ fontSize: 13, letterSpacing: '-0.01em', lineHeight: 1.2 }}>
          {card.label}
        </p>
        <p className="truncate" style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>
          {card.platform}
        </p>
      </div>
    </button>
  )
}

export default function TrendingContent({ navigate, selectedGoals, aiModels }) {
  const relevant = allContent.filter(c => c.goals.some(g => selectedGoals.includes(g)))
  const rest      = allContent.filter(c => !relevant.find(r => r.id === c.id))
  const cards     = [...relevant, ...rest]

  const latestModel = aiModels[aiModels.length - 1]
  const goalNames   = selectedGoals.map(g => goalLabels[g] || g).join(', ')

  const leftCards  = cards.filter((_, i) => i % 2 === 0)
  const rightCards = cards.filter((_, i) => i % 2 !== 0)

  return (
    <div className="flex flex-col h-full" style={{ background: '#0A0612' }}>

      {/* Training banner + Skip — always pinned */}
      <div className="flex items-center gap-2.5 px-5 pt-4 pb-3 flex-shrink-0">
        <div className="glass-card flex items-center gap-2.5 flex-1 px-4" style={{ height: 38 }}>
          <Logo size={22} />
          <p className="flex-1 min-w-0 truncate" style={{ fontSize: 13, color: 'white', fontWeight: 600 }}>
            {latestModel ? `"${latestModel.name}" is training…` : 'Your model is training…'}
          </p>
          <div className="rounded-full pulse-glow flex-shrink-0" style={{ width: 8, height: 8, background: '#A855F7' }} />
        </div>
        <button
          onClick={() => navigate('home', 'forward')}
          className="btn-active glass-pill flex items-center gap-0.5 flex-shrink-0"
          style={{ height: 38, paddingLeft: 14, paddingRight: 12, fontSize: 13, color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}
        >
          Skip <ChevronRight size={14} strokeWidth={2.5} />
        </button>
      </div>

      {/* Section title — always pinned */}
      <div className="px-5 pb-4 flex-shrink-0">
        <h1 className="text-white" style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.03em' }}>
          Trending for you
        </h1>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
          Based on: {goalNames}
        </p>
      </div>

      {/* Masonry gallery — scrollable */}
      <div className="flex-1 overflow-y-auto px-5 pb-24" style={{ minHeight: 0 }}>
        <div className="flex gap-2.5">
          {/* Left column */}
          <div className="flex flex-col gap-2.5 flex-1">
            {leftCards.map(card => (
              <TrendCard key={card.id} card={card} navigate={navigate} />
            ))}
          </div>
          {/* Right column — offset for masonry rhythm */}
          <div className="flex flex-col gap-2.5 flex-1" style={{ marginTop: 28 }}>
            {rightCards.map(card => (
              <TrendCard key={card.id} card={card} navigate={navigate} />
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
