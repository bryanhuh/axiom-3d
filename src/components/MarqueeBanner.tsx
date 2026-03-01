const ITEM_TEXT = 'New! AXIOM'
const ITEM_TEXT_SUP = '3D'
const ITEM_TEXT_REST = ' V2.0 — Now Available!'

// 6 items duplicated → 12 total for seamless loop
const ITEM_COUNT = 6
const items = Array.from({ length: ITEM_COUNT * 2 })

function MarqueeItem() {
  return (
    <span
      className="text-black font-medium flex-shrink-0"
      style={{ fontSize: 16, paddingRight: 60 }}
    >
      {ITEM_TEXT}
      <sup style={{ fontSize: '0.6em', verticalAlign: 'super' }}>{ITEM_TEXT_SUP}</sup>
      {ITEM_TEXT_REST}
    </span>
  )
}

export default function MarqueeBanner() {
  return (
    <div
      className="w-full overflow-hidden"
      style={{ backgroundColor: '#F5C842', paddingTop: 14, paddingBottom: 14 }}
    >
      {/* animate-marquee: translateX(0) → translateX(-50%) over 20s linear infinite */}
      <div className="flex whitespace-nowrap animate-marquee" style={{ willChange: 'transform' }}>
        {items.map((_, i) => (
          <MarqueeItem key={i} />
        ))}
      </div>
    </div>
  )
}
