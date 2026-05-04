import { useEffect, useRef } from 'react'
import { ICON_PACKS, buildIconPattern } from '../../data/iconPacks'

/**
 * LiveBackground
 * Renders an animated gradient + tiled icon pattern behind children.
 *
 * Props:
 *   theme       – theme object from themes.js
 *   animated    – bool: enable gradient animation
 *   showIcons   – bool: show icon pattern layer
 *   className   – extra classes on wrapper
 *   children    – page content rendered on top
 */
export default function LiveBackground({
  theme,
  animated = true,
  showIcons = true,
  className = '',
  children,
}) {
  const wrapRef = useRef(null)

  // Parallax on scroll: icon layer drifts slightly
  useEffect(() => {
    const el = wrapRef.current
    if (!el || !animated) return
    const iconLayer = el.querySelector('.icon-layer')
    if (!iconLayer) return
    const handleScroll = () => {
      const y = window.scrollY
      iconLayer.style.transform = `translateY(${y * 0.04}px)`
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [animated])

  if (!theme) return <div className={className}>{children}</div>

  const pack = ICON_PACKS.find(p => p.id === theme.iconPack) || ICON_PACKS[0]
  const patternStyle = buildIconPattern(pack)

  const isAnimated = animated && theme.bgAnim

  return (
    <div
      ref={wrapRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        background: theme.bg,
        backgroundSize: isAnimated ? '300% 300%' : undefined,
        animation: isAnimated ? 'gradientShift 8s ease infinite' : undefined,
        color: theme.text,
        fontFamily: theme.font,
        transition: 'background 0.5s ease, color 0.3s ease',
      }}
    >
      {/* Icon pattern layer */}
      {showIcons && patternStyle && (
        <div
          className="icon-layer absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: patternStyle.backgroundImage,
            backgroundRepeat: patternStyle.backgroundRepeat,
            backgroundSize: patternStyle.backgroundSize,
            backgroundPosition: patternStyle.backgroundPosition,
            opacity: patternStyle.opacity,
            animation: animated ? 'iconDrift 30s linear infinite' : undefined,
            willChange: 'transform',
          }}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
