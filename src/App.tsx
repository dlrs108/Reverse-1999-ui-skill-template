import { useState, useEffect, useMemo } from 'react'

// ═══════════════════════════════════════════════════
// Reverse: 1999 UI Showcase
// Strictly follows all 6 Iron Rules + Layout Patterns
// ═══════════════════════════════════════════════════

function App() {
  const [mounted, setMounted] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [activeTab, setActiveTab] = useState(0)

  useEffect(() => { setTimeout(() => setMounted(true), 100) }, [])

  const tabs = ['档案', '任务', '设置', '图鉴']
  const tabsEn = ['DOSSIER', 'TASKS', 'SETTINGS', 'ARCHIVE']

  return (
    <div className="min-h-screen bg-[var(--bg-dark)] relative">
      {/* Scanline overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 scanline-overlay" />

      {/* ASCII Drift Background */}
      <AsciiDrift />

      {/* ═══ Top Navigation — Chamfered Tabs ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[var(--bg-dark)]/95 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center h-14 px-6 md:px-12">
          {/* Logo */}
          <div className="flex items-center gap-3 mr-8">
            <div className="w-7 h-7 border border-[var(--accent-orange)] flex items-center justify-center relative">
              <span className="font-[var(--font-en)] text-[var(--accent-orange)] text-[10px]">99</span>
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[var(--accent-orange)]" />
            </div>
            <span className="font-[var(--font-en)] text-[var(--ink-light)] text-xs tracking-[0.15em] hidden sm:block">REVERSE</span>
          </div>

          {/* Chamfered Tabs */}
          <div className="flex gap-1">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`relative px-4 py-2 text-xs font-[var(--font-cjk)] transition-colors clip-chamfer-sm ${
                  activeTab === i
                    ? 'bg-[var(--accent-orange)] text-white'
                    : 'text-[var(--state-disabled)] hover:text-[var(--ink-light)] border border-white/10'
                }`}
              >
                {tab}
                {activeTab === i && (
                  <span className="absolute top-0.5 right-1 text-[6px] opacity-50">▼</span>
                )}
              </button>
            ))}
          </div>

          {/* Right decoration */}
          <div className="ml-auto flex items-center gap-3">
            <span className="font-[var(--font-mono)] text-[9px] text-[var(--state-disabled)]">SYS.01</span>
            <div className="w-px h-4 bg-white/10" />
            <svg width="16" height="16" viewBox="0 0 16 16" className="text-[var(--state-disabled)]">
              <polygon points="8,1 15,8 8,15 1,8" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </nav>

      {/* ═══ Main Content ═══ */}
      <main className="relative z-10 pt-20 px-4 md:px-8 lg:px-16 pb-24">

        {/* ═══ Section 1: Magazine Dossier ═══ */}
        <section className={`mb-20 transition-all duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          {/* Section label */}
          <div className="flex items-center gap-2 mb-8">
            <span className="micro-en text-[var(--accent-orange)]">◆</span>
            <span className="micro-en text-[var(--state-disabled)]">Magazine Dossier</span>
            <div className="flex-1 h-px bg-white/10 ml-4" />
          </div>

          <div className="relative">
            {/* Giant watermark */}
            <div className="text-watermark top-0 left-0 text-[var(--ink-light)]" style={{ fontSize: '8rem' }}>
              DOSSIER
            </div>

            {/* Magazine layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative">
              {/* Left: Character visual — tilted paper */}
              <div
                className="lg:col-span-5 paper-card p-6 relative"
                style={{
                  transform: 'rotate(-1.2deg)',
                  animation: mounted ? 'paperUnroll 0.8s var(--ease-snap) forwards' : 'none'
                }}
              >
                {/* Wireframe geometric art */}
                <div className="w-full h-48 border border-black/20 mb-4 flex items-center justify-center relative overflow-hidden">
                  <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 200">
                    <polygon points="150,20 280,180 20,180" fill="none" stroke="var(--accent-orange)" strokeWidth="1" opacity="0.4" />
                    <polygon points="150,50 250,160 50,160" fill="none" stroke="var(--accent-orange)" strokeWidth="0.5" opacity="0.3" />
                    <circle cx="150" cy="110" r="40" fill="none" stroke="var(--ink-dark)" strokeWidth="0.5" opacity="0.2" />
                    <line x1="0" y1="100" x2="300" y2="100" stroke="var(--ink-dark)" strokeWidth="0.3" opacity="0.15" />
                    <line x1="150" y1="0" x2="150" y2="200" stroke="var(--ink-dark)" strokeWidth="0.3" opacity="0.15" />
                  </svg>
                  <span className="text-6xl relative z-10" style={{ color: 'var(--accent-orange)', opacity: 0.7 }}>✦</span>
                </div>
                {/* Script signature */}
                <p className="font-[var(--font-script-1)] text-lg text-[var(--accent-orange)] -rotate-2 mb-1">
                  Vertin
                </p>
                <p className="font-[var(--font-cjk)] text-[var(--ink-dark)] text-sm font-extralight">
                  时间系谱的守护者，穿梭于暴雨与纪元之间
                </p>
                {/* Corner decoration */}
                <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[var(--accent-orange)]/40" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[var(--accent-orange)]/40" />
              </div>

              {/* Right: Text block with drop cap */}
              <div
                className="lg:col-span-7 paper-card p-8 relative"
                style={{
                  transform: 'rotate(0.5deg) translateX(4px)',
                  animation: mounted ? 'paperUnroll 0.8s var(--ease-snap) 0.15s both' : 'none'
                }}
              >
                {/* Watermark inside paper */}
                <div className="absolute top-4 right-4 font-[var(--font-en)] text-[3rem] font-extralight text-[var(--ink-dark)] opacity-[0.04] pointer-events-none">
                  PROFILE
                </div>

                {/* Title */}
                <h2 className="font-[var(--font-cjk)] text-2xl font-extralight text-[var(--ink-dark)] mb-1">
                  维尔汀
                </h2>
                <span className="micro-en text-[var(--state-disabled)] mb-4 block">CHARACTER FILE — No.001</span>

                {/* Drop cap paragraph */}
                <div className="font-[var(--font-cjk)] text-sm text-[var(--ink-dark)] leading-relaxed mt-4">
                  <span className="float-left text-5xl font-extralight text-[var(--accent-orange)] leading-none mr-2 mt-1 font-[var(--font-en)]">
                    V
                  </span>
                  尔汀是圣帕夫洛夫基金会中最年轻的分析师之一。她拥有独特的能力——在"暴雨"中保持清醒，穿越不同的时代。她的存在本身就是一个谜，一个被时间遗忘却又被命运重新拾起的谜。在无数次轮回中，她寻找着真相的碎片，拼凑着那个被掩埋在历史深处的秘密。
                </div>

                {/* Stats row */}
                <div className="mt-6 pt-4 border-t border-black/10 grid grid-cols-3 gap-4">
                  {[
                    { label: '稀有度', en: 'RARITY', value: '★★★★★★' },
                    { label: '属性', en: 'ELEMENT', value: '星' },
                    { label: '定位', en: 'ROLE', value: '辅助' },
                  ].map((stat, i) => (
                    <div key={i}>
                      <span className="micro-en text-[8px] text-[var(--state-disabled)] block mb-1">{stat.en}</span>
                      <span className="font-[var(--font-cjk)] text-xs text-[var(--ink-dark)]">{stat.label}</span>
                      <span className="font-[var(--font-en)] text-sm text-[var(--accent-orange)] block mt-0.5">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Handwritten annotation */}
                <p className="font-[var(--font-script-2)] text-[var(--accent-orange)] text-sm mt-4 -rotate-1 opacity-70">
                  "She walks between the rain and the silence..."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Section 2: Archive Data List — Staggered Paper Cards ═══ */}
        <section className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <span className="micro-en text-[var(--accent-orange)]">◆</span>
            <span className="micro-en text-[var(--state-disabled)]">Archive Data List</span>
            <div className="flex-1 h-px bg-white/10 ml-4" />
          </div>

          <div className="space-y-4 max-w-3xl">
            <DataCard
              index={1}
              title="主线任务：暴雨将至"
              subtitle="MAIN QUEST"
              desc="调查1999年的异常现象，前往圣帕夫洛夫基金会总部"
              status="pending"
              offset="left"
            />
            <DataCard
              index={2}
              title="日常委托：素材收集"
              subtitle="DAILY COMMISSION"
              desc="收集3份灵感碎片，用于角色培养"
              status="completed"
              offset="right"
            />
            <DataCard
              index={3}
              title="限时活动：深海的回音"
              subtitle="LIMITED EVENT"
              desc="完成活动关卡获取限定角色碎片与素材"
              status="pending"
              offset="left"
            />
            <DataCard
              index={4}
              title="成就：时间的旅人"
              subtitle="ACHIEVEMENT"
              desc="累计完成100次战斗"
              status="completed"
              offset="right"
            />
          </div>
        </section>

        {/* ═══ Section 3: Two-column — Constellation Gauge + Form Controls ═══ */}
        <section className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <span className="micro-en text-[var(--accent-orange)]">◆</span>
            <span className="micro-en text-[var(--state-disabled)]">System Controls</span>
            <div className="flex-1 h-px bg-white/10 ml-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Constellation Gauge */}
            <ConstellationGauge />

            {/* Form Controls */}
            <FormControls />
          </div>
        </section>

        {/* ═══ Section 4: Collectible Item Cards ═══ */}
        <section className="mb-20">
          <div className="flex items-center gap-2 mb-8">
            <span className="micro-en text-[var(--accent-orange)]">◆</span>
            <span className="micro-en text-[var(--state-disabled)]">Collectible Archive</span>
            <div className="flex-1 h-px bg-white/10 ml-4" />
          </div>

          <div className="flex flex-wrap gap-6 justify-center">
            <CollectibleCard name="维尔汀" en="Vertin" symbol="✦" color="#c56032" state="unlocked" />
            <CollectibleCard name="星锑" en="Regulus" symbol="☆" color="#4a6fa5" state="unlocked" />
            <CollectibleCard name="百夫长" en="Centurion" symbol="⚔" color="#9e3e35" state="unlockable" />
            <CollectibleCard name="未知" en="???" symbol="?" color="#555555" state="locked" />
          </div>
        </section>

        {/* ═══ Section 5: Modal Trigger ═══ */}
        <section className="text-center">
          <div className="inline-block border border-white/10 p-8 relative">
            {/* Corner wireframe decorations */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[var(--accent-orange)]/30" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[var(--accent-orange)]/30" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[var(--accent-orange)]/30" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[var(--accent-orange)]/30" />

            <p className="font-[var(--font-cjk)] text-[var(--state-disabled)] text-xs mb-2">触发纸张风格弹窗</p>
            <p className="micro-en text-[var(--state-disabled)] mb-6">TRIGGER PAPER MODAL</p>
            <button
              onClick={() => setShowModal(true)}
              className="clip-chamfer bg-[var(--accent-orange)] text-white px-8 py-3 font-[var(--font-cjk)] text-sm
                hover:brightness-110 transition-all relative group"
              onMouseEnter={(e) => { e.currentTarget.style.animation = 'glitchText 0.1s linear 3' }}
              onMouseLeave={(e) => { e.currentTarget.style.animation = 'none' }}
            >
              <span className="relative z-10">打开提示</span>
              <span className="absolute top-1 right-2 text-[7px] opacity-50">▼</span>
            </button>
          </div>
        </section>
      </main>

      {/* Notice Modal */}
      {showModal && <PaperModal onClose={() => setShowModal(false)} />}
    </div>
  )
}

// ═══════════════════════════════════════════════════
// ASCII Drift Background
// ═══════════════════════════════════════════════════

function AsciiDrift() {
  const chars = useMemo(() => {
    const symbols = ['0', '>', '*', '+', '◇', '△', '·', '|', '×']
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      char: symbols[Math.floor(Math.random() * symbols.length)],
      x: Math.random() * 100,
      delay: Math.random() * 18,
      duration: 12 + Math.random() * 12,
      size: 10 + Math.random() * 4,
    }))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {chars.map(c => (
        <span
          key={c.id}
          className="absolute font-[var(--font-mono)] text-[var(--accent-gold)]"
          style={{
            left: `${c.x}%`,
            fontSize: `${c.size}px`,
            animation: `asciiDrift ${c.duration}s linear ${c.delay}s infinite`,
            opacity: 0,
          }}
        >
          {c.char}
        </span>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════
// Data Card (Archive List Item) — with states
// ═══════════════════════════════════════════════════

function DataCard({ index, title, subtitle, desc, status, offset }: {
  index: number
  title: string
  subtitle: string
  desc: string
  status: 'pending' | 'completed'
  offset: 'left' | 'right'
}) {
  const offsetStyle = offset === 'left' ? { marginLeft: '1%' } : { marginRight: '1%' }
  const rotation = offset === 'left' ? 'rotate(-0.5deg)' : 'rotate(0.5deg)'

  return (
    <div
      className="paper-card relative overflow-hidden"
      style={{
        ...offsetStyle,
        transform: rotation,
        animation: `filmStagger 0.5s var(--ease-snap) ${index * 0.08}s both`
      }}
    >
      {/* Completed state: hatch overlay + watermark */}
      {status === 'completed' && (
        <>
          <div className="absolute inset-0 hatch-overlay z-10 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <span className="font-[var(--font-en)] text-3xl text-[var(--ink-dark)] opacity-[0.08] tracking-widest">
              COMPLETED
            </span>
          </div>
        </>
      )}

      <div className="flex items-stretch">
        {/* Left column: decorative number */}
        <div className="w-20 flex flex-col items-center justify-center border-r border-black/10 py-4 relative">
          <span className="font-[var(--font-en)] text-3xl font-extralight text-[var(--ink-dark)] opacity-20">
            {String(index).padStart(2, '0')}
          </span>
          <div className="flex gap-1 mt-2">
            <span className="w-1.5 h-1.5 bg-[var(--accent-orange)]" />
            <span className="w-1.5 h-1.5 bg-[var(--accent-orange)]" />
            <span className="w-1.5 h-1.5 bg-[var(--accent-orange)]" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-[var(--font-cjk)] text-sm text-[var(--ink-dark)]">{title}</span>
            {status === 'completed' && (
              <span className="font-[var(--font-mono)] text-[9px] text-[var(--state-disabled)] line-through">ACTIVE</span>
            )}
          </div>
          <span className="micro-en text-[8px] text-[var(--state-disabled)] block mb-2">{subtitle}</span>
          <p className="font-[var(--font-cjk)] text-xs text-[var(--ink-dark)] opacity-60">{desc}</p>
        </div>

        {/* Action */}
        <div className="w-24 flex items-center justify-center border-l border-black/10">
          {status === 'completed' ? (
            <span className="text-[var(--state-disabled)] text-lg">⊘</span>
          ) : (
            <button className="border border-black/20 px-3 py-1.5 text-[10px] font-[var(--font-cjk)] text-[var(--ink-dark)] hover:bg-[var(--accent-orange)] hover:text-white hover:border-[var(--accent-orange)] transition-colors">
              查看
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════
// Constellation Gauge (SVG nodes + lines)
// ═══════════════════════════════════════════════════

function ConstellationGauge() {
  const [energy, setEnergy] = useState(55)
  const [charging, setCharging] = useState(false)

  useEffect(() => {
    if (!charging) return
    const interval = setInterval(() => {
      setEnergy(prev => {
        if (prev >= 100) { setCharging(false); return 100 }
        return prev + 1
      })
    }, 40)
    return () => clearInterval(interval)
  }, [charging])

  const nodes = [
    { x: 50, y: 50 },
    { x: 120, y: 30 },
    { x: 200, y: 55 },
    { x: 270, y: 25 },
    { x: 340, y: 50 },
    { x: 400, y: 35 },
  ]

  const activeCount = Math.ceil((energy / 100) * nodes.length)

  return (
    <div className="border border-white/10 bg-[var(--bg-panel-dark)] p-6 relative">
      {/* Corner decorations */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[var(--accent-gold)]/30" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[var(--accent-gold)]/30" />

      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="micro-en text-[var(--accent-gold)]">THE SCALE</span>
          <span className="font-[var(--font-mono)] text-[var(--state-disabled)] text-[10px] ml-3">{energy}%</span>
        </div>
        <span className="font-[var(--font-script-1)] text-[var(--accent-gold)] text-xs opacity-60">
          {energy >= 100 ? 'fully charged' : energy > 60 ? 'building up...' : 'gathering...'}
        </span>
      </div>

      {/* SVG Constellation */}
      <svg className="w-full h-24" viewBox="0 0 450 80" preserveAspectRatio="xMidYMid meet">
        {/* Lines */}
        {nodes.map((node, i) => {
          if (i === 0) return null
          const prev = nodes[i - 1]
          const isActive = i < activeCount
          return (
            <line
              key={i}
              x1={prev.x} y1={prev.y}
              x2={node.x} y2={node.y}
              stroke={isActive ? 'var(--accent-gold)' : 'rgba(242, 203, 91, 0.15)'}
              strokeWidth={isActive ? '1.5' : '0.5'}
              strokeDasharray={isActive ? 'none' : '3 3'}
              style={{
                transition: 'all 0.4s ease',
                ...(isActive && charging ? {
                  animation: 'constellationDraw 0.6s linear forwards',
                  strokeDasharray: '500',
                  strokeDashoffset: '0',
                } : {})
              }}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const isActive = i < activeCount
          return (
            <g key={i}>
              {isActive && (
                <circle cx={node.x} cy={node.y} r="10" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" opacity="0.3" />
              )}
              <polygon
                points={`${node.x},${node.y - 6} ${node.x + 5},${node.y} ${node.x},${node.y + 6} ${node.x - 5},${node.y}`}
                fill={isActive ? 'var(--accent-gold)' : 'none'}
                stroke={isActive ? 'var(--accent-gold)' : 'rgba(242, 203, 91, 0.25)'}
                strokeWidth="1"
                style={{
                  transition: 'all 0.3s ease',
                  filter: isActive ? 'drop-shadow(0 0 3px rgba(242, 203, 91, 0.5))' : 'none',
                  ...(isActive && i === activeCount - 1 ? { animation: 'nodeSnap 0.4s ease forwards' } : {})
                }}
              />
            </g>
          )
        })}
      </svg>

      {/* Energy display */}
      <div className="flex items-end justify-between mt-2">
        <div>
          <span className="font-[var(--font-en)] text-2xl text-[var(--accent-gold)]">{energy}</span>
          <span className="font-[var(--font-en)] text-[var(--state-disabled)] text-xs ml-1">/ 100</span>
        </div>
        <button
          onClick={() => {
            if (energy >= 100) setEnergy(0)
            else setCharging(!charging)
          }}
          className="border border-white/10 px-4 py-1.5 text-[10px] font-[var(--font-cjk)] text-[var(--state-disabled)] 
            hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)] transition-colors"
        >
          {charging ? '停止' : energy >= 100 ? '重置' : '充能'}
        </button>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════
// Form Controls (Custom dropdown, diamond slider, toggle)
// ═══════════════════════════════════════════════════

function FormControls() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [selected, setSelected] = useState('中文')
  const [sliderVal, setSliderVal] = useState(60)
  const [toggleA, setToggleA] = useState(true)
  const [toggleB, setToggleB] = useState(false)

  const options = ['中文', 'English', '日本語', '한국어']

  return (
    <div className="border border-white/10 bg-[var(--bg-panel-dark)] p-6 space-y-6 relative">
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[var(--accent-orange)]/30" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[var(--accent-orange)]/30" />

      <span className="micro-en text-[var(--state-disabled)]">ADVANCED CONTROLS</span>

      {/* Custom Dropdown */}
      <div>
        <label className="font-[var(--font-cjk)] text-xs text-[var(--ink-light)] mb-2 block">语言选择</label>
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full border border-white/20 bg-transparent px-4 py-2.5 text-left font-[var(--font-cjk)] text-xs text-[var(--ink-light)] flex items-center justify-between hover:border-white/40 transition-colors"
          >
            <span>{selected}</span>
            <span className="text-[var(--state-disabled)]">▾</span>
          </button>
          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 bg-[var(--bg-panel-dark)] border border-white/20 z-20">
              {options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => { setSelected(opt); setDropdownOpen(false) }}
                  className={`w-full px-4 py-2 text-left font-[var(--font-cjk)] text-xs flex items-center justify-between
                    ${selected === opt ? 'bg-[var(--accent-orange)] text-white' : 'text-[var(--ink-light)] hover:bg-white/5'}`}
                >
                  <span>{opt}</span>
                  {selected === opt && <span className="text-[8px]">▼</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Diamond Slider */}
      <div>
        <label className="font-[var(--font-cjk)] text-xs text-[var(--ink-light)] mb-2 block">
          音量 <span className="font-[var(--font-en)] text-[var(--state-disabled)] ml-2">{sliderVal}%</span>
        </label>
        <div className="relative h-6 flex items-center">
          {/* Track */}
          <div className="absolute left-0 right-0 h-[2px] bg-white/20" />
          {/* Fill */}
          <div className="absolute left-0 h-[2px] bg-[var(--accent-orange)]" style={{ width: `${sliderVal}%` }} />
          {/* Diamond thumb */}
          <div
            className="absolute w-3 h-3 bg-[var(--accent-orange)] cursor-pointer hover:scale-125 transition-transform"
            style={{
              left: `calc(${sliderVal}% - 6px)`,
              transform: 'rotate(45deg)',
            }}
            onMouseDown={(e) => {
              const rect = e.currentTarget.parentElement!.getBoundingClientRect()
              const onMove = (ev: MouseEvent) => {
                const pct = Math.max(0, Math.min(100, ((ev.clientX - rect.left) / rect.width) * 100))
                setSliderVal(Math.round(pct))
              }
              const onUp = () => {
                document.removeEventListener('mousemove', onMove)
                document.removeEventListener('mouseup', onUp)
              }
              document.addEventListener('mousemove', onMove)
              document.addEventListener('mouseup', onUp)
            }}
          />
        </div>
      </div>

      {/* Rectangular Toggles */}
      <div className="space-y-3">
        <label className="font-[var(--font-cjk)] text-xs text-[var(--ink-light)] block">系统设置</label>
        <div className="flex items-center justify-between">
          <span className="font-[var(--font-cjk)] text-xs text-[var(--ink-light)]">扫描线效果</span>
          <button
            onClick={() => setToggleA(!toggleA)}
            className={`w-10 h-5 border transition-colors ${
              toggleA ? 'bg-[var(--accent-orange)] border-[var(--accent-orange)]' : 'bg-[var(--state-disabled)] border-[var(--state-disabled)]'
            }`}
          >
            <div className={`w-3 h-3 bg-white mx-auto transition-all ${toggleA ? 'translate-x-2.5' : '-translate-x-2.5'}`}
              style={{ marginLeft: toggleA ? 'auto' : '2px', marginRight: toggleA ? '2px' : 'auto' }}
            />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-[var(--font-cjk)] text-xs text-[var(--ink-light)]">音效反馈</span>
          <button
            onClick={() => setToggleB(!toggleB)}
            className={`w-10 h-5 border transition-colors ${
              toggleB ? 'bg-[var(--accent-orange)] border-[var(--accent-orange)]' : 'bg-[var(--state-disabled)] border-[var(--state-disabled)]'
            }`}
          >
            <div className="w-3 h-3 bg-white"
              style={{ marginLeft: toggleB ? 'auto' : '2px', marginRight: toggleB ? '2px' : 'auto' }}
            />
          </button>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════
// Collectible Item Card — with locked/unlockable/unlocked states
// ═══════════════════════════════════════════════════

function CollectibleCard({ name, en, symbol, color, state }: {
  name: string
  en: string
  symbol: string
  color: string
  state: 'locked' | 'unlockable' | 'unlocked'
}) {
  const isLocked = state === 'locked'
  const isUnlockable = state === 'unlockable'

  return (
    <div
      className={`paper-card-white w-36 relative overflow-hidden transition-transform hover:-translate-y-1 ${
        isLocked ? 'opacity-50 grayscale' : ''
      }`}
      style={{
        transform: `rotate(${(Math.random() - 0.5) * 2}deg)`,
      }}
    >
      {/* Art area */}
      <div className="w-full h-44 flex items-center justify-center relative border-b border-black/10">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 140">
            <polygon points="50,10 90,130 10,130" fill="none" stroke={color} strokeWidth="0.5" />
            <circle cx="50" cy="70" r="25" fill="none" stroke={color} strokeWidth="0.3" />
          </svg>
        </div>
        <span className="text-4xl" style={{ color: isLocked ? 'var(--state-disabled)' : color }}>
          {isLocked ? '🔒' : symbol}
        </span>

        {/* Unlockable badge */}
        {isUnlockable && (
          <div className="absolute top-2 right-2 bg-[var(--accent-orange)] px-1.5 py-0.5">
            <span className="font-[var(--font-en)] text-[7px] text-white tracking-wider">NEW</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <span className="font-[var(--font-cjk)] text-xs text-[var(--ink-dark)] block">{name}</span>
        <span className="font-[var(--font-en)] text-[9px] text-[var(--state-disabled)] tracking-wider">{en.toUpperCase()}</span>
        {isLocked && (
          <span className="font-[var(--font-cjk)] text-[9px] text-[var(--state-disabled)] block mt-1">Lv.100 解锁</span>
        )}
      </div>

      {/* Corner marks */}
      <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-black/15" />
      <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-black/15" />
    </div>
  )
}

// ═══════════════════════════════════════════════════
// Paper Notice Modal (CRT Power-On + Paper Growth)
// ═══════════════════════════════════════════════════

function PaperModal({ onClose }: { onClose: () => void }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 50) }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      {/* Dark overlay */}
      <div className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`} />

      {/* Paper panel — CRT Power-On animation */}
      <div
        className={`relative w-full max-w-lg mx-4 ${visible ? '' : 'opacity-0'}`}
        style={{ animation: visible ? 'crtPowerOn 0.4s var(--ease-snap) forwards' : 'none' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Paper body */}
        <div className="bg-[var(--paper-light)] relative">
          {/* Top wireframe symbol */}
          <div className="flex flex-col items-center pt-6 pb-2">
            <svg width="20" height="12" viewBox="0 0 20 12" className="text-[var(--accent-orange)] mb-2">
              <polyline points="2,10 10,2 18,10" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="font-[var(--font-cjk)] text-[var(--ink-dark)] text-sm">提示</span>
            <span className="micro-en text-[var(--state-disabled)] mt-0.5">NOTICE</span>
          </div>

          {/* Divider */}
          <div className="h-px bg-black/10 mx-6" />

          {/* Content */}
          <div className="px-8 py-6 text-center">
            <p className="font-[var(--font-cjk)] text-[var(--ink-dark)] text-sm leading-relaxed mb-2">
              您的体力已恢复至上限。
            </p>
            <p className="font-[var(--font-cjk)] text-[var(--ink-dark)] text-xs opacity-50">
              当前体力：240 / 240
            </p>
            <p className="micro-en text-[var(--state-disabled)] mt-3">STAMINA FULL — READY FOR EXPEDITION</p>
          </div>

          {/* Geometric decoration */}
          <div className="px-8 pb-2">
            <svg className="w-full h-3 opacity-10" viewBox="0 0 300 12">
              <line x1="0" y1="6" x2="300" y2="6" stroke="black" strokeWidth="0.5" strokeDasharray="4 4" />
              <polygon points="145,2 150,10 155,2" fill="none" stroke="black" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 px-8 pb-6">
            <button
              onClick={onClose}
              className="clip-chamfer-sm border border-black/20 bg-white px-6 py-2.5 font-[var(--font-cjk)] text-xs text-[var(--ink-dark)] hover:bg-gray-50 transition-colors relative"
            >
              稍后再说
              <span className="absolute top-1 right-1.5 text-[5px] text-black/20">▼</span>
            </button>
            <button
              onClick={onClose}
              className="clip-chamfer-sm bg-[var(--accent-orange)] px-6 py-2.5 font-[var(--font-cjk)] text-xs text-white hover:brightness-110 transition-colors relative"
              onMouseEnter={e => { e.currentTarget.style.animation = 'glitchText 0.1s linear 3' }}
              onMouseLeave={e => { e.currentTarget.style.animation = 'none' }}
            >
              {/* Inner geometric lines */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 80 30">
                  <line x1="0" y1="15" x2="80" y2="15" stroke="white" strokeWidth="0.5" />
                  <line x1="15" y1="0" x2="15" y2="30" stroke="white" strokeWidth="0.3" />
                  <line x1="65" y1="0" x2="65" y2="30" stroke="white" strokeWidth="0.3" />
                </svg>
              </div>
              <span className="relative z-10">确认</span>
              <span className="absolute top-1 right-1.5 text-[5px] text-white/40">▼</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
