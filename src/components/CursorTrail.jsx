import { useEffect, useRef } from 'react'

const TRAIL_COUNT = 14
// On these elements (and while dragging to select text) the normal cursor is shown.
const INTERACTIVE = 'a, button, input, textarea, select, label, summary, [role="button"], .btn, .icon-btn'

// Returns true when the mouse is exactly over some text.
function isOverText(x, y) {
  let node
  if (document.caretPositionFromPoint) {
    const pos = document.caretPositionFromPoint(x, y)
    node = pos && pos.offsetNode
  } else if (document.caretRangeFromPoint) {
    const r = document.caretRangeFromPoint(x, y)
    node = r && r.startContainer
  }
  if (!node || node.nodeType !== 3 || !node.textContent.trim()) return false
  const range = document.createRange()
  range.selectNodeContents(node)
  for (const r of range.getClientRects()) {
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return true
  }
  return false
}

export default function CursorTrail() {
  const gridRef = useRef(null)
  const trailRefs = useRef([])

  useEffect(() => {
    const noHover = window.matchMedia('(hover: none)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (noHover || reduced) return

    const root = document.documentElement
    root.classList.add('cursor-on') // hides the normal cursor

    const grid = gridRef.current
    const dots = trailRefs.current.map((el, i) => ({
      el, x: -100, y: -100, size: 28 - i * 1.6,
    }))
    let mouseX = -100, mouseY = -100, raf
    let selecting = false
    let overClickable = false
    const update = () => root.classList.toggle('native-cursor', selecting || overClickable)

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      grid.style.setProperty('--mx', mouseX + 'px')
      grid.style.setProperty('--my', mouseY + 'px')
      grid.style.opacity = 1
      overClickable = !!(e.target.closest && e.target.closest(INTERACTIVE)) || isOverText(mouseX, mouseY)
      update()
    }
    const onDown = () => { selecting = true; update() }
    const onUp = () => { selecting = false; update() }
    const onLeave = () => { grid.style.opacity = 0; root.classList.add('cursor-away') }
    const onEnter = () => root.classList.remove('cursor-away')

    const animate = () => {
      let x = mouseX, y = mouseY
      dots.forEach((d, i) => {
        const speed = 0.38 - i * 0.02
        d.x += (x - d.x) * speed
        d.y += (y - d.y) * speed
        d.el.style.transform = `translate(${d.x - d.size / 2}px, ${d.y - d.size / 2}px)`
        x = d.x; y = d.y
      })
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    root.addEventListener('mouseleave', onLeave)
    root.addEventListener('mouseenter', onEnter)
    animate()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      root.removeEventListener('mouseleave', onLeave)
      root.removeEventListener('mouseenter', onEnter)
      root.classList.remove('cursor-on', 'native-cursor', 'cursor-away')
    }
  }, [])

  return (
    <div className="cursor-fx" aria-hidden="true">
      <div className="cursor-grid" ref={gridRef} />
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <span
          key={i}
          className="cursor-trail"
          ref={(el) => (trailRefs.current[i] = el)}
          style={{ width: 28 - i * 1.6, height: 28 - i * 1.6, '--o': 1 - i / TRAIL_COUNT }}
        />
      ))}
    </div>
  )

  
}