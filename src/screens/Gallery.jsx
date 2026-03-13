import { useState, useRef, useEffect } from 'react'
import { Heart, Download, SlidersHorizontal, ChevronLeft, Share2, RotateCcw, Send } from 'lucide-react'

/* ─── Mock AI Data ─── */
const CAPTION_POOLS = {
  Social: [
    'Capturing golden hour vibes ✨ Living for these moments.',
    'Life is short — make every shot count. 🌅',
    'This is the kind of energy I want every day. 🔥',
    'Good light, good vibes, great content. ☀️',
  ],
  Professional: [
    'Building the future, one step at a time. 💼',
    'New milestones, new perspectives. Ready to lead. 🚀',
    'Excellence is not an act — it\'s a habit. 📈',
    'Elevating the standard. This is what we do. ⚡',
  ],
  Pet: [
    'My little adventure buddy stole the show again. 🐾',
    'Paws, perfect days, and pure joy. 🐶',
    'They said smile for the camera… they delivered. 😄',
    'The real star of the household. No contest. 🐱',
  ],
}

const HASHTAG_POOLS = {
  instagram: ['#aesthetic', '#vibes', '#photooftheday', '#instadaily', '#content', '#mood', '#golden'],
  facebook:  ['#lifestyle', '#sharing', '#community', '#moments', '#trending'],
  linkedin:  ['#leadership', '#growth', '#innovation', '#career', '#networking', '#professional'],
  tiktok:    ['#fyp', '#viral', '#foryou', '#trending', '#content', '#aesthetic', '#explore'],
  x:         ['#trending', '#content', '#photography', '#vibes', '#aesthetic'],
}

const PLATFORM_CHAR_LIMITS = {
  instagram: 2200,
  facebook:  null,
  linkedin:  3000,
  tiktok:    2200,
  x:         280,
}

const PLATFORMS = [
  { id: 'instagram', label: 'Instagram', icon: '📸' },
  { id: 'facebook',  label: 'Facebook',  icon: '👥' },
  { id: 'linkedin',  label: 'LinkedIn',  icon: '💼' },
  { id: 'tiktok',    label: 'TikTok',    icon: '🎵' },
  { id: 'x',         label: 'X',         icon: '✕'  },
]

function genCaption(item, idx) {
  const pool = CAPTION_POOLS[item.cat] ?? CAPTION_POOLS.Social
  return pool[idx % pool.length]
}

function genHashtags(platform) {
  return HASHTAG_POOLS[platform] ?? HASHTAG_POOLS.instagram
}

/* ─── Gallery Screen ─── */
const filters = ['All', 'Social', 'Professional', 'Pet']

const U = 'https://images.unsplash.com/'
const galleryItems = [
  { id: 1, img: U+'photo-1534528579477-4563fd3b5bc1?w=600&h=800&fit=crop&q=80', label: 'Instagram',  h: 180, cat: 'Social',       liked: true  },
  { id: 2, img: U+'photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&q=80', label: 'LinkedIn',   h: 140, cat: 'Professional', liked: false },
  { id: 3, img: U+'photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop&q=80', label: 'Buddy',      h: 150, cat: 'Pet',          liked: true  },
  { id: 4, img: U+'photo-1517841905240-472988babdf9?w=600&h=800&fit=crop&q=80', label: 'Fashion',    h: 190, cat: 'Social',       liked: false },
  { id: 5, img: U+'photo-1544005313-94ddf0286df2?w=600&h=800&fit=crop&q=80',    label: 'Portrait',   h: 160, cat: 'Social',       liked: false },
  { id: 6, img: U+'photo-1522075469751-3a6694fb2f61?w=600&h=800&fit=crop&q=80', label: 'Editorial',  h: 170, cat: 'Professional', liked: true  },
  { id: 7, img: U+'photo-1488426862026-3ee34a7d66df?w=600&h=800&fit=crop&q=80', label: 'Lifestyle',  h: 140, cat: 'Social',       liked: false },
  { id: 8, img: U+'photo-1554151228-14d9def656e4?w=600&h=800&fit=crop&q=80',    label: 'Business',   h: 160, cat: 'Professional', liked: true  },
]

export default function Gallery({ navigate, onSheetChange }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [mediaType,    setMediaType]    = useState('Photos')
  const [liked,        setLiked]        = useState(
    Object.fromEntries(galleryItems.map(i => [i.id, i.liked]))
  )
  const [showSheet,     setShowSheet]     = useState(false)
  const [sortBy,        setSortBy]        = useState('newest')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [viewerItem,    setViewerItem]    = useState(null)

  const hasActiveFilters = sortBy !== 'newest' || favoritesOnly

  const closeSheet = () => { setShowSheet(false); onSheetChange?.(false) }

  const filtered = galleryItems
    .filter(i => activeFilter === 'All' || i.cat === activeFilter)
    .filter(i => !favoritesOnly || liked[i.id])
    .sort((a, b) => {
      if (sortBy === 'oldest') return a.id - b.id
      if (sortBy === 'liked')  return (liked[b.id] ? 1 : 0) - (liked[a.id] ? 1 : 0)
      return b.id - a.id
    })

  const left  = filtered.filter((_, i) => i % 2 === 0)
  const right = filtered.filter((_, i) => i % 2 === 1)

  const openViewer = (item) => {
    setViewerItem(item)
    onSheetChange?.(true)
  }

  const closeViewer = () => {
    setViewerItem(null)
    onSheetChange?.(false)
  }

  return (
    <div className="flex flex-col h-full" style={{ background: '#0A0612' }}>

      {/* Header */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-bold text-white" style={{ fontSize: 24, letterSpacing: '-0.03em' }}>
            My Creations
          </h1>
          <button
            onClick={() => { setShowSheet(true); onSheetChange?.(true) }}
            className="relative flex items-center gap-2 btn-active"
            style={{ padding: '7px 14px 7px 8px', borderRadius: 9999, background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: `1px solid ${hasActiveFilters ? 'rgba(168,85,247,0.5)' : 'rgba(255,255,255,0.1)'}` }}
          >
            <div className="flex items-center justify-center rounded-full"
              style={{ width: 26, height: 26, background: hasActiveFilters ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.1)' }}>
              <SlidersHorizontal size={13} color={hasActiveFilters ? '#C084FC' : 'white'} strokeWidth={1.8} />
            </div>
            <span style={{ fontSize: 13, color: hasActiveFilters ? '#C084FC' : 'white', fontWeight: 600 }}>Filter</span>
            {hasActiveFilters && (
              <div style={{ width: 6, height: 6, borderRadius: 9999, background: '#A855F7', boxShadow: '0 0 6px rgba(168,85,247,0.9)' }} />
            )}
          </button>
        </div>

        {/* Photos / Videos toggle */}
        <div className="flex p-1 rounded-2xl mb-4 glass">
          {['Photos', 'Videos'].map(type => (
            <button
              key={type}
              onClick={() => setMediaType(type)}
              className="flex-1 py-2 rounded-xl font-semibold btn-active transition-all duration-200"
              style={{
                fontSize: 13,
                color: mediaType === type ? 'white' : 'rgba(255,255,255,0.4)',
                background: mediaType === type ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'transparent',
                boxShadow: mediaType === type ? '0 4px 14px rgba(124,58,237,0.4)' : 'none',
              }}
            >{type}</button>
          ))}
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full font-semibold btn-active transition-all duration-200 ${activeFilter === f ? '' : 'glass-pill'}`}
              style={{
                fontSize: 12,
                background: activeFilter === f ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : undefined,
                color: activeFilter === f ? 'white' : 'rgba(255,255,255,0.45)',
                border: activeFilter === f ? 'none' : undefined,
                boxShadow: activeFilter === f ? '0 4px 14px rgba(124,58,237,0.4)' : 'none',
              }}
            >{f}</button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="px-5 py-2">
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          {filtered.length} creation{filtered.length !== 1 ? 's' : ''}
          {favoritesOnly ? ' · favorites' : ''}
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="flex-1 overflow-y-auto px-5 pb-24">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3" style={{ color: 'rgba(255,255,255,0.3)' }}>
            <span style={{ fontSize: 40 }}>{favoritesOnly ? '🤍' : '🎨'}</span>
            <p style={{ fontSize: 14 }}>{favoritesOnly ? 'No favorites yet' : 'No creations yet'}</p>
            {!favoritesOnly && (
              <button
                onClick={() => navigate('create')}
                className="px-5 py-2 rounded-full font-semibold btn-active"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #A855F7)', color: 'white', fontSize: 13 }}
              >Create your first</button>
            )}
          </div>
        ) : (
          <div className="flex gap-2.5">
            <div className="flex flex-col gap-2.5 flex-1">
              {left.map((item, i) => (
                <GalleryCard key={item.id} item={item} liked={liked[item.id]}
                  onLike={() => setLiked(l => ({ ...l, [item.id]: !l[item.id] }))}
                  onOpen={() => openViewer(item)} delay={i * 50} />
              ))}
            </div>
            <div className="flex flex-col gap-2.5 flex-1" style={{ marginTop: 28 }}>
              {right.map((item, i) => (
                <GalleryCard key={item.id} item={item} liked={liked[item.id]}
                  onLike={() => setLiked(l => ({ ...l, [item.id]: !l[item.id] }))}
                  onOpen={() => openViewer(item)} delay={i * 50 + 25} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-screen Viewer */}
      {viewerItem && (
        <GalleryViewer
          items={filtered}
          startItem={viewerItem}
          liked={liked}
          onLike={(id) => setLiked(l => ({ ...l, [id]: !l[id] }))}
          onClose={closeViewer}
        />
      )}

      {/* Filter Bottom Sheet */}
      {showSheet && (
        <>
          <div
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}
            onClick={closeSheet}
          />
          <div
            className="fixed bottom-0 left-0 right-0 z-50 scale-in"
            style={{
              background: 'rgba(18, 10, 36, 0.92)',
              backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '28px 28px 0 0',
              padding: '16px 20px 40px',
            }}
          >
            <div style={{ width: 36, height: 4, borderRadius: 9999, background: 'rgba(255,255,255,0.15)', margin: '0 auto 20px' }} />
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 8 }}>SORT BY</p>
            {[{ id: 'newest', label: 'Newest first' }, { id: 'oldest', label: 'Oldest first' }, { id: 'liked', label: 'Most liked' }].map(({ id, label }) => {
              const active = sortBy === id
              return (
                <button key={id} onClick={() => setSortBy(id)} className="flex items-center justify-between w-full btn-active"
                  style={{ padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontSize: 15, color: active ? '#C084FC' : 'white', fontWeight: active ? 600 : 400 }}>{label}</span>
                  <div style={{ width: 22, height: 22, borderRadius: 9999, border: `2px solid ${active ? '#A855F7' : 'rgba(255,255,255,0.2)'}`, background: active ? '#A855F7' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {active && <div style={{ width: 8, height: 8, borderRadius: 9999, background: 'white' }} />}
                  </div>
                </button>
              )
            })}
            <div className="flex items-center justify-between" style={{ marginTop: 20, marginBottom: 24 }}>
              <div>
                <p style={{ fontSize: 15, color: 'white', marginBottom: 2 }}>Favorites only</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>Show only items you've liked</p>
              </div>
              <button onClick={() => setFavoritesOnly(v => !v)} className="btn-active flex-shrink-0"
                style={{ width: 46, height: 28, borderRadius: 9999, background: favoritesOnly ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(255,255,255,0.1)', position: 'relative', transition: 'background 0.25s', border: 'none' }}>
                <div style={{ position: 'absolute', top: 4, width: 20, height: 20, borderRadius: 9999, background: 'white', left: favoritesOnly ? 22 : 4, boxShadow: '0 1px 4px rgba(0,0,0,0.3)', transition: 'left 0.25s cubic-bezier(0.34,1.56,0.64,1)' }} />
              </button>
            </div>
            <button onClick={closeSheet} className="btn-primary">Done</button>
          </div>
        </>
      )}
    </div>
  )
}

/* ─── Gallery Card (grid thumbnail) ─── */
function GalleryCard({ item, liked, onLike, onOpen, delay }) {
  return (
    <div
      className="rounded-2xl overflow-hidden relative group fade-up"
      style={{ height: item.h, background: '#111', animationDelay: `${delay}ms`, flexShrink: 0, cursor: 'pointer' }}
      onClick={onOpen}
    >
      <img src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)' }} />
      <div className="absolute bottom-2 left-3 rounded-full px-2.5 py-1"
        style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
        <span className="text-white font-semibold" style={{ fontSize: 10 }}>{item.label}</span>
      </div>
      <div className="absolute top-2 right-2 flex flex-col gap-1.5">
        <button className="flex items-center justify-center rounded-full btn-active"
          style={{ width: 28, height: 28, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
          onClick={(e) => { e.stopPropagation(); onLike() }}>
          <Heart size={13} color={liked ? '#F43F5E' : 'white'} fill={liked ? '#F43F5E' : 'none'} strokeWidth={2} />
        </button>
        <button className="flex items-center justify-center rounded-full btn-active"
          style={{ width: 28, height: 28, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
          onClick={(e) => e.stopPropagation()}>
          <Download size={12} color="white" strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}

/* ─── Full-screen Viewer (snap-scroll) ─── */
function GalleryViewer({ items, startItem, liked, onLike, onClose }) {
  const scrollRef = useRef(null)
  const startIdx = Math.max(0, items.findIndex(i => i.id === startItem.id))

  useEffect(() => {
    if (scrollRef.current && startIdx > 0) {
      scrollRef.current.scrollTop = scrollRef.current.clientHeight * startIdx
    }
  }, [])

  return (
    <div className="fixed inset-0 z-40 flex flex-col" style={{ background: '#0A0612' }}>
      <div ref={scrollRef} className="flex-1"
        style={{ overflowY: 'scroll', scrollSnapType: 'y mandatory', minHeight: 0 }}>
        {items.map((item) => (
          <div key={item.id} style={{ height: '100%', scrollSnapAlign: 'start', flexShrink: 0, boxSizing: 'border-box' }}>
            <ViewerSlide item={item} liked={liked[item.id]} onLike={() => onLike(item.id)} onClose={onClose} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Single Viewer Slide ─── */
function ViewerSlide({ item, liked, onLike, onClose }) {
  const [captionIdx,    setCaptionIdx]    = useState(0)
  const [showPostSheet, setShowPostSheet] = useState(false)

  const caption = genCaption(item, captionIdx)

  return (
    <div className="relative h-full overflow-hidden flex flex-col">
      {/* Background */}
      <img src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 52%, rgba(0,0,0,0.88) 100%)' }} />

      {/* Top bar — back button + Post button */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-4 flex-shrink-0">
        <button className="flex items-center gap-2 btn-active" onClick={onClose}
          style={{ padding: '7px 14px 7px 8px', borderRadius: 9999, background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center justify-center rounded-full"
            style={{ width: 26, height: 26, background: 'rgba(255,255,255,0.1)' }}>
            <ChevronLeft size={14} color="white" strokeWidth={2} />
          </div>
          <span style={{ fontSize: 13, color: 'white', fontWeight: 600 }}>Back</span>
        </button>

        {/* Post button */}
        <button className="flex items-center gap-2 btn-active" onClick={() => setShowPostSheet(true)}
          style={{ padding: '7px 14px 7px 8px', borderRadius: 9999, background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center justify-center rounded-full"
            style={{ width: 26, height: 26, background: 'rgba(255,255,255,0.1)' }}>
            <Send size={13} color="white" strokeWidth={1.8} />
          </div>
          <span style={{ fontSize: 13, color: 'white', fontWeight: 600 }}>Post</span>
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom section */}
      <div className="relative z-20 px-5 pb-8 flex-shrink-0">
        {/* Title */}
        <p className="text-white font-bold" style={{ fontSize: 28, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
          {item.label}
        </p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>
          {item.cat} · AI Generated
        </p>

        {/* AI Caption row */}
        <div className="flex items-start gap-2" style={{ marginTop: 10, marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', fontStyle: 'italic', flex: 1, lineHeight: 1.45 }}>
            {caption}
          </p>
          <button
            className="btn-active flex-shrink-0"
            style={{ marginTop: 2, padding: 4 }}
            onClick={() => setCaptionIdx(i => i + 1)}
          >
            <RotateCcw size={14} color="rgba(255,255,255,0.45)" />
          </button>
        </div>

        {/* Horizontal action bar */}
        <div className="flex items-center gap-2">
          {[
            { icon: <Heart size={14} color={liked ? '#F43F5E' : 'white'} fill={liked ? '#F43F5E' : 'none'} strokeWidth={1.8} />, label: 'Favourite', action: onLike, active: liked },
            { icon: <Download size={14} color="white" strokeWidth={1.8} />, label: 'Download', action: () => {}, active: false },
            { icon: <Share2 size={14} color="white" strokeWidth={1.8} />, label: 'Share', action: () => {}, active: false },
          ].map(({ icon, label, action, active }) => (
            <button key={label} className="flex flex-1 items-center justify-center gap-2 btn-active" onClick={action}
              style={{ padding: '10px 0', borderRadius: 14, background: active ? 'rgba(244,63,94,0.15)' : 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: `1px solid ${active ? 'rgba(244,63,94,0.3)' : 'rgba(255,255,255,0.1)'}` }}>
              <div className="flex items-center justify-center rounded-full"
                style={{ width: 26, height: 26, background: 'rgba(255,255,255,0.1)' }}>
                {icon}
              </div>
              <span style={{ fontSize: 13, color: active ? '#F43F5E' : 'white', fontWeight: 600 }}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Post Sheet */}
      {showPostSheet && (
        <PostSheet item={item} onClose={() => setShowPostSheet(false)} />
      )}
    </div>
  )
}

/* ─── Post Sheet ─── */
function PostSheet({ item, onClose }) {
  const [platforms,   setPlatforms]   = useState(['instagram'])
  const [captionIdx,  setCaptionIdx]  = useState(0)
  const [captionText, setCaptionText] = useState(() => genCaption(item, 0))
  const [hashtagIdx,  setHashtagIdx]  = useState(0)
  const [hashtags,    setHashtags]    = useState(() => genHashtags('instagram'))
  const [visibility,  setVisibility]  = useState('Public')
  const [location,    setLocation]    = useState('')

  // Most restrictive char limit among selected platforms
  const limits = platforms.map(p => PLATFORM_CHAR_LIMITS[p]).filter(Boolean)
  const charLimit = limits.length > 0 ? Math.min(...limits) : null
  const charCount = captionText.length
  const overLimit = charLimit !== null && charCount > charLimit

  const getMergedHashtags = (selectedPlatforms, shift = 0) => {
    const all = [...new Set(selectedPlatforms.flatMap(p => HASHTAG_POOLS[p] ?? []))]
    const rotated = [...all.slice(shift * 2), ...all.slice(0, shift * 2)]
    return rotated.slice(0, 8)
  }

  const togglePlatform = (id) => {
    setPlatforms(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev // keep at least one
        const next = prev.filter(p => p !== id)
        setHashtags(getMergedHashtags(next, hashtagIdx))
        return next
      } else {
        const next = [...prev, id]
        setHashtags(getMergedHashtags(next, hashtagIdx))
        return next
      }
    })
  }

  const regenCaption = () => {
    const next = captionIdx + 1
    setCaptionIdx(next)
    setCaptionText(genCaption(item, next))
  }

  const regenHashtags = () => {
    const next = (hashtagIdx + 1) % 3
    setHashtagIdx(next)
    setHashtags(getMergedHashtags(platforms, next))
  }

  const FieldLabel = ({ children }) => (
    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 700, letterSpacing: '0.06em', marginBottom: 8 }}>{children}</p>
  )

  const postLabel = platforms.length > 1 ? `Post to ${platforms.length} platforms` : 'Post Now'

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-50"
        style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 scale-in"
        style={{ background: 'rgba(14, 8, 28, 0.96)', backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)', borderTop: '1px solid rgba(255,255,255,0.08)', borderRadius: '28px 28px 0 0', maxHeight: '88vh', overflowY: 'auto', paddingBottom: 40 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div style={{ width: 36, height: 4, borderRadius: 9999, background: 'rgba(255,255,255,0.15)', margin: '16px auto 0' }} />

        <div style={{ padding: '16px 20px 0' }}>
          {/* Heading + count badge */}
          <div className="flex items-center gap-2" style={{ marginBottom: 16 }}>
            <p className="text-white font-bold" style={{ fontSize: 18, letterSpacing: '-0.02em' }}>Share to</p>
            {platforms.length > 1 && (
              <div className="flex items-center justify-center rounded-full"
                style={{ width: 22, height: 22, background: 'linear-gradient(135deg, #7C3AED, #A855F7)', flexShrink: 0 }}>
                <span style={{ fontSize: 11, color: 'white', fontWeight: 700 }}>{platforms.length}</span>
              </div>
            )}
          </div>

          {/* Platform pills — multi-select */}
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ marginBottom: 20 }}>
            {PLATFORMS.map(p => {
              const active = platforms.includes(p.id)
              return (
                <button key={p.id} onClick={() => togglePlatform(p.id)}
                  className="flex-shrink-0 flex items-center gap-1.5 btn-active"
                  style={{
                    padding: '7px 14px', borderRadius: 9999, fontSize: 13, fontWeight: 600,
                    background: active ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(255,255,255,0.07)',
                    border: active ? 'none' : '1px solid rgba(255,255,255,0.1)',
                    color: active ? 'white' : 'rgba(255,255,255,0.55)',
                    boxShadow: active ? '0 4px 14px rgba(124,58,237,0.4)' : 'none',
                    transition: 'all 0.2s',
                  }}>
                  <span style={{ fontSize: 14 }}>{p.icon}</span>
                  {p.label}
                </button>
              )
            })}
          </div>

          {/* Caption */}
          <div style={{ marginBottom: 16 }}>
            <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
              <FieldLabel>CAPTION</FieldLabel>
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 11, color: overLimit ? '#F43F5E' : 'rgba(255,255,255,0.35)', fontWeight: 500 }}>
                  {charCount}{charLimit ? ` / ${charLimit}` : ''}
                </span>
                <button className="btn-active" onClick={regenCaption}>
                  <RotateCcw size={13} color="rgba(255,255,255,0.4)" />
                </button>
              </div>
            </div>
            <textarea
              className="field-input"
              rows={3}
              value={captionText}
              onChange={e => setCaptionText(e.target.value)}
              style={{ width: '100%', resize: 'none', fontSize: 14, lineHeight: 1.5 }}
            />
          </div>

          {/* Hashtags */}
          <div style={{ marginBottom: 20 }}>
            <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
              <FieldLabel>HASHTAGS</FieldLabel>
              <button className="btn-active" onClick={regenHashtags}>
                <RotateCcw size={13} color="rgba(255,255,255,0.4)" />
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {hashtags.map((tag, i) => (
                <span key={i} className="glass-pill flex-shrink-0"
                  style={{ padding: '5px 12px', fontSize: 12, color: '#C084FC', fontWeight: 500 }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Unified fields */}
          <div className="flex flex-col gap-3" style={{ marginBottom: 20 }}>
            <div>
              <FieldLabel>VISIBILITY</FieldLabel>
              <div className="flex gap-2">
                {['Public', 'Followers', 'Private'].map(opt => {
                  const active = visibility === opt
                  return (
                    <button
                      key={opt}
                      onClick={() => setVisibility(opt)}
                      className="flex-1 btn-active"
                      style={{
                        padding: '10px 0', borderRadius: 12, fontSize: 12, fontWeight: 600,
                        background: active ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(255,255,255,0.06)',
                        border: active ? 'none' : '1px solid rgba(255,255,255,0.1)',
                        color: active ? 'white' : 'rgba(255,255,255,0.45)',
                        boxShadow: active ? '0 4px 12px rgba(124,58,237,0.35)' : 'none',
                        transition: 'all 0.2s',
                      }}
                    >{opt}</button>
                  )
                })}
              </div>
            </div>
            <div>
              <FieldLabel>LOCATION</FieldLabel>
              <input
                className="field-input"
                placeholder="Add location…"
                value={location}
                onChange={e => setLocation(e.target.value)}
                style={{ width: '100%', fontSize: 13 }}
              />
            </div>
          </div>

          {/* Post Now */}
          <button className="btn-primary" style={{ marginTop: 4 }}>
            <Send size={16} color="white" />
            {postLabel}
          </button>
        </div>
      </div>
    </>
  )
}
