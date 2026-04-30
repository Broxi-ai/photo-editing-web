import { useCallback, useEffect, useRef, useState } from 'react'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function ServiceComparisonSlider({
  before,
  after,
  compareValue,
  onChange,
  serviceLabel,
  sampleName,
}) {
  const sliderRef = useRef(null)
  const isDraggingRef = useRef(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const updateFromClientX = useCallback((clientX) => {
    const bounds = sliderRef.current?.getBoundingClientRect()
    if (!bounds) return

    let nextValue = ((clientX - bounds.left) / bounds.width) * 100
    nextValue = clamp(nextValue, 0, 100)

    if (Math.abs(nextValue - compareValue) > 0.5) {
      onChange(nextValue)
    }
  }, [compareValue, onChange])

  const handlePointerDown = useCallback((event) => {
    event.preventDefault()
    isDraggingRef.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    updateFromClientX(event.clientX)
  }, [updateFromClientX])

  const handlePointerMove = useCallback((event) => {
    if (!isDraggingRef.current) return
    event.preventDefault()
    updateFromClientX(event.clientX)
  }, [updateFromClientX])

  const handlePointerUp = useCallback((event) => {
    isDraggingRef.current = false
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }, [])

  const handleKeyDown = useCallback((event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onChange(clamp(compareValue - 5, 0, 100))
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      onChange(clamp(compareValue + 5, 0, 100))
    }
    if (event.key === 'Home') {
      event.preventDefault()
      onChange(0)
    }
    if (event.key === 'End') {
      event.preventDefault()
      onChange(100)
    }
  }, [compareValue, onChange])

  const handleTouchMove = useCallback((event) => {
    if (!isDraggingRef.current) return
    event.preventDefault()
    const touch = event.touches[0]
    if (touch) updateFromClientX(touch.clientX)
  }, [updateFromClientX])

  useEffect(() => {
    if (isDraggingRef.current) {
      window.addEventListener('touchmove', handleTouchMove, { passive: false })
      window.addEventListener('touchend', handlePointerUp)
      return () => {
        window.removeEventListener('touchmove', handleTouchMove)
        window.removeEventListener('touchend', handlePointerUp)
      }
    }
  }, [handlePointerUp, handleTouchMove])

  return (
    <div className="service-compare-shell h-100">
      <div
        ref={sliderRef}
        className={`service-compare-stage position-relative overflow-hidden ${isDraggingRef.current ? 'grabbing' : isHovering ? 'grab' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        role="slider"
        tabIndex={0}
        aria-label={`${serviceLabel} before and after comparison. Use left and right arrow keys to adjust the split view.`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(compareValue)}
        style={{ aspectRatio: '4 / 3' }}
      >
        <img
          className="w-100 h-100 service-compare-image"
          src={after}
          alt={`${serviceLabel} after editing`}
          loading="eager"
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ clipPath: `inset(0 ${100 - compareValue}% 0 0)` }}
        >
          <img
            className="w-100 h-100 service-compare-image"
            src={before}
            alt={`${serviceLabel} before editing`}
            loading="eager"
          />
        </div>
        <div
          className="service-compare-line"
          style={{ left: `${compareValue}%` }}
          aria-hidden="true"
        >
          <div className="service-compare-line-glow" />
        </div>
        <div
          className={`service-compare-handle position-absolute top-50 ${isDraggingRef.current ? 'dragging' : ''}`}
          style={{ left: `${compareValue}%` }}
          aria-hidden="true"
        >
          <svg className="service-compare-handle-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 5l-5 7 5 7" />
            <path d="M16 5l5 7-5 7" />
          </svg>
        </div>
        <div className="service-compare-caption">
          <span className="service-compare-caption-service">{serviceLabel}</span>
          <span className="service-compare-caption-dot" />
          <span>{sampleName}</span>
          <span className="service-compare-caption-hint">Drag to compare</span>
        </div>
      </div>

      <style jsx>{`
        .service-compare-shell {
          position: relative;
          width: 100%;
        }

        .service-compare-stage {
          border-radius: 24px;
          cursor: ew-resize;
          touch-action: pan-y pinch-zoom;
          user-select: none;
          background: linear-gradient(135deg, #2a1f25 0%, #1a1217 100%);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1);
          outline: none;
          transition: box-shadow 0.2s ease;
        }

        .service-compare-stage:focus-visible {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 3px rgba(249, 92, 25, 0.5);
        }

        .service-compare-stage.grab {
          cursor: grab;
        }

        .service-compare-stage.grabbing {
          cursor: grabbing;
        }

        .service-compare-image {
          pointer-events: none;
          object-fit: scale-down;
          // object-position: center top;
          transition: filter 0.2s ease;
        }

        .service-compare-line {
          position: absolute;
          top: 0;
          height: 100%;
          width: 3px;
          background: linear-gradient(180deg, rgba(255,255,255,0.9) 0%, #ffffff 50%, rgba(255,255,255,0.9) 100%);
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.3);
          transform: translateX(-50%);
          will-change: left;
        }

        .service-compare-line-glow {
          position: absolute;
          top: 0;
          left: 50%;
          width: 20px;
          height: 100%;
          background: radial-gradient(ellipse at center, rgba(255,255,255,0.4) 0%, transparent 80%);
          transform: translateX(-50%);
          pointer-events: none;
        }

        .service-compare-handle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);
          border: 2px solid rgba(255, 105, 147, 0.3);
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28), 0 0 0 4px rgba(255, 255, 255, 0.5);
          transform: translate(-50%, -50%);
          transition: all 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1);
          cursor: ew-resize;
          will-change: left;
        }

        .service-compare-handle::before {
          content: '';
          position: absolute;
          top: -8px;
          left: -8px;
          right: -8px;
          bottom: -8px;
          border-radius: 50%;
          background: rgba(255, 105, 147, 0.15);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .service-compare-handle:hover::before,
        .service-compare-handle.dragging::before {
          opacity: 1;
        }

        .service-compare-handle.dragging {
          transform: translate(-50%, -50%) scale(1.08);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35), 0 0 0 6px rgba(255, 105, 147, 0.4);
        }

        .service-compare-handle-icon {
          color: #ff6993;
          transition: transform 0.2s ease;
        }

        .service-compare-handle:hover .service-compare-handle-icon {
          transform: scale(1.1);
        }

        .service-compare-caption {
          position: absolute;
          left: 50%;
          bottom: -52px;
          transform: translateX(-50%);
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.6rem 1.25rem;
          border-radius: 60px;
          background: #ffffff;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
          color: #5f4f59;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          white-space: nowrap;
          border: 1px solid #eee;
        }

        .service-compare-caption-service {
          color: #ff6993;
        }

        .service-compare-caption-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #ddd;
        }

        .service-compare-caption-hint {
          font-size: 0.65rem;
          color: #999;
          font-weight: 400;
          letter-spacing: 0;
          background: #f5f5f5;
          padding: 0.2rem 0.6rem;
          border-radius: 20px;
          margin-left: 0.25rem;
        }

        @media (max-width: 767.98px) {
          .service-compare-stage {
            border-radius: 18px;
          }

          .service-compare-handle {
            width: 48px;
            height: 48px;
          }

          .service-compare-caption {
            bottom: -44px;
            padding: 0.45rem 1rem;
            font-size: 0.65rem;
            gap: 0.5rem;
          }

          .service-compare-caption-hint {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
