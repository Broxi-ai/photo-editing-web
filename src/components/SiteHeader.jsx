import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const defaultNavigationItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Quotation', to: '/quotation' },
  { label: 'Contact Us', to: '/contact' },
]

export default function SiteHeader({
  activePath = '/',
  children = null,
  navigationItems = defaultNavigationItems,
  panelTitle = null,
  contactHref = '/contact',
  contactLabel = 'Contact Us',
}) {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const currentPath = location.pathname || activePath
  const activeItem = navigationItems.find((item) => item.current || item.to === currentPath || item.to === activePath) ?? navigationItems[0]
  const resolvedPanelTitle = panelTitle ?? activeItem?.label ?? 'Menu'
  const resolvedContactHref = currentPath === '/contact' ? '/quotation' : contactHref
  const resolvedContactLabel = currentPath === '/contact' ? 'Get Quotation' : contactLabel
  const isHashContact = resolvedContactHref.startsWith('#')

  useEffect(() => {
    if (!menuOpen) return undefined

    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.body.style.overflow = 'hidden'
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <style>{`
        .site-header {
          position: relative;
          z-index: 40;
        }
        .site-header-shell {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex: 0 0 100%;
          width: 100%;
        }
        .site-header-brand {
          display: inline-block;
          width: clamp(3.5rem, 7vw, 4.75rem);
          text-decoration: none;
          flex-shrink: 0;
        }
        .site-header-brand-logo {
          width: 100%;
          height: auto;
          display: block;
          transform-origin: center;
          will-change: transform;
          animation: siteHeaderLogoIntro 1.35s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
        }
        @keyframes siteHeaderLogoIntro {
          0% {
            transform: scale(0.82);
          }
          24% {
            transform: scale(1.14);
          }
          40% {
            transform: scale(0.96);
          }
          54% {
            transform: scale(1.04);
          }
          68% {
            transform: translateX(-2px) rotate(-4deg) scale(1.02);
          }
          76% {
            transform: translateX(2px) rotate(4deg) scale(1.02);
          }
          84% {
            transform: translateX(-1px) rotate(-2deg) scale(1.01);
          }
          92% {
            transform: translateX(1px) rotate(2deg) scale(1.005);
          }
          100% {
            transform: translateX(0) rotate(0) scale(1);
          }
        }
        .site-header-toggle {
          width: auto;
          min-width: 7.4rem;
          min-height: 3.65rem;
          padding: 0.85rem 1rem 0.85rem 1.2rem;
          border: 1px solid rgba(17, 17, 17, 0.12);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.94);
          box-shadow: 0 16px 32px rgba(22, 15, 19, 0.08);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          margin-left: auto;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .site-header-toggle:hover,
        .site-header-toggle:focus-visible {
          background: #ffffff;
          box-shadow: 0 18px 36px rgba(22, 15, 19, 0.12);
          transform: translateY(-1px);
        }
        .site-header-toggle-label {
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #111111;
        }
        .site-header-toggle-icon {
          width: 1.45rem;
          height: 1.05rem;
          position: relative;
          display: inline-block;
          flex-shrink: 0;
        }
        .site-header-toggle-icon::before,
        .site-header-toggle-icon::after,
        .site-header-toggle-icon span {
          content: '';
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: #111111;
          transition: transform 0.2s ease, opacity 0.2s ease, top 0.2s ease, bottom 0.2s ease;
        }
        .site-header-toggle-icon::before {
          top: 1px;
        }
        .site-header-toggle-icon span {
          top: 50%;
          transform: translateY(-50%);
        }
        .site-header-toggle-icon::after {
          bottom: 1px;
        }
        .site-header-toggle.is-open .site-header-toggle-icon::before {
          top: 50%;
          transform: translateY(-50%) rotate(45deg);
        }
        .site-header-toggle.is-open .site-header-toggle-icon span {
          opacity: 0;
        }
        .site-header-toggle.is-open .site-header-toggle-icon::after {
          top: 50%;
          bottom: auto;
          transform: translateY(-50%) rotate(-45deg);
        }
        .site-header-backdrop {
          position: fixed;
          inset: 0;
          border: 0;
          background: rgba(10, 10, 10, 0.48);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.25s ease;
          z-index: 40;
        }
        .site-header-backdrop.show {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }
        .site-header-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: min(25rem, 100vw);
          height: 100vh;
          padding: 1.25rem;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
          transform: translateX(100%);
          visibility: hidden;
          transition: transform 0.28s ease;
          z-index: 45;
          pointer-events: none;
        }
        .site-header-drawer::-webkit-scrollbar {
          width: 8px;
        }
        .site-header-drawer::-webkit-scrollbar-track {
          background: transparent;
        }
        .site-header-drawer::-webkit-scrollbar-thumb {
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.22);
        }
        .site-header-drawer.show {
          transform: translateX(0);
          visibility: visible;
          pointer-events: auto;
        }
        .site-header-panel {
          min-height: calc(100vh - 2.5rem);
          display: flex;
          flex-direction: column;
          border-radius: 1.75rem 0 0 1.75rem;
          padding: 1.25rem;
          background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
          box-shadow: -24px 0 50px rgba(8, 8, 8, 0.2);
        }
        .site-header-panel-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.75rem;
        }
        .site-header-panel-eyebrow {
          margin: 0;
          color: rgba(255, 255, 255, 0.56);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .site-header-panel-title {
          margin: 0.3rem 0 0;
          color: #ffffff;
          font-size: 1.45rem;
          line-height: 1.05;
        }
        .site-header-close {
          width: 3rem;
          height: 3rem;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          color: #ffffff;
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1;
          flex-shrink: 0;
        }
        .site-header-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .site-header-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 1.1rem;
          border-radius: 1rem;
          background: rgba(255, 255, 255, 0.04);
          color: #ffffff;
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease, color 0.2s ease;
        }
        .site-header-link::after {
          content: attr(data-step);
          color: rgba(255, 255, 255, 0.38);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.18em;
        }
        .site-header-link:hover,
        .site-header-link:focus-visible {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          transform: translateX(-4px);
        }
        .site-header-link.active {
          background: linear-gradient(135deg, rgba(245, 147, 0, 0.22), rgba(255, 255, 255, 0.08));
          color: #f8c16d;
        }
        .site-header-link.active::after {
          color: #f8c16d;
        }
        .site-header-panel-footer {
          margin-top: auto;
          border-radius: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          padding: 0.95rem 1rem 0.9rem;
          background: linear-gradient(135deg, rgba(245, 147, 0, 0.18), rgba(255, 255, 255, 0.06));
        }
        .site-header-panel-footer p {
          margin: 0;
          color: rgba(255, 255, 255, 0.76);
          line-height: 1.45;
        }
        .site-header-panel-actions {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          align-items: stretch;
        }
        .site-header-panel-actions .btn {
          width: 100%;
          min-height: 3.2rem;
          padding-top: 0.85rem;
          padding-bottom: 0.85rem;
          justify-content: center;
        }
        .site-header-slot {
          margin-top: 1.5rem;
          flex: 0 0 100%;
          width: 100%;
        }
        .site-page-banner {
          max-width: 34rem;
        }
        .site-page-banner-kicker {
          margin-bottom: 0.8rem;
          color: #f59300;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .site-page-banner-title {
          margin-bottom: 0;
          color: #111111;
          font-size: clamp(2.1rem, 4vw, 4rem);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.04em;
        }
        @media (max-width: 991.98px) {
          .site-header-slot {
            margin-top: 1.15rem;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .site-header-brand-logo {
            animation: none;
          }
        }
        @media (max-width: 767.98px) {
          .site-header-drawer {
            width: 100vw;
            padding: 0;
          }
          .site-header-panel {
            border-radius: 0;
            padding: 1rem;
            min-height: 100vh;
          }
          .site-header-brand {
            width: clamp(3rem, 15vw, 4rem);
          }
          .site-header-toggle {
            min-width: 3.65rem;
            padding: 0.85rem 1rem;
          }
          .site-header-toggle-label {
            display: none;
          }
          .site-page-banner-title {
            font-size: clamp(1.9rem, 9vw, 3rem);
          }
        }
      `}</style>
      <nav className="navbar navbar-light py-3 px-0 overflow-hidden site-header">
        <div className="container px-md-5">
          <div className="site-header-shell">
            <Link className="navbar-brand pt-0 site-header-brand" to="/" onClick={() => setMenuOpen(false)}>
              <img className="site-header-brand-logo" src="/assets/img/home/logo.png" alt="Hub PhoenixMedia logo" />
            </Link>
            <button
              className={`btn shadow-none site-header-toggle ${menuOpen ? 'is-open' : ''}`}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-controls="site-navigation"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="site-header-toggle-label">Menu</span>
              <span className="site-header-toggle-icon" aria-hidden="true">
                <span />
              </span>
            </button>
          </div>
          {children ? <div className="site-header-slot">{children}</div> : null}
        </div>
        <button
          type="button"
          className={`site-header-backdrop ${menuOpen ? 'show' : ''}`}
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation menu"
        />
        <aside
          className={`site-header-drawer ${menuOpen ? 'show' : ''}`}
          id="site-navigation"
          role="dialog"
          aria-modal="true"
          aria-hidden={!menuOpen}
          aria-labelledby="site-navigation-title"
        >
          <div className="site-header-panel">
            <div className="site-header-panel-top">
              <div>
                <p className="site-header-panel-eyebrow">Current Page</p>
                <h2 className="site-header-panel-title" id="site-navigation-title">{resolvedPanelTitle}</h2>
              </div>
              <button type="button" className="site-header-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu">X</button>
            </div>
            <ul className="site-header-links">
              {navigationItems.map((item, index) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      className={`site-header-link ${item.current ? 'active' : ''}`}
                      data-step={`${index + 1}`.padStart(2, '0')}
                      href={item.href}
                      aria-current={item.current ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      className={`site-header-link ${item.to === currentPath || item.to === activePath || item.current ? 'active' : ''}`}
                      data-step={`${index + 1}`.padStart(2, '0')}
                      to={item.to}
                      aria-current={item.to === currentPath || item.to === activePath || item.current ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="site-header-panel-footer">
              <p>Cleaner navigation, fast access, and a simpler way to move through the whole site.</p>
              <div className="site-header-panel-actions">
                {isHashContact ? (
                  <a className="btn btn-warning rounded-pill px-4 py-2 fw-bold text-uppercase" href={resolvedContactHref} onClick={() => setMenuOpen(false)}>{resolvedContactLabel}</a>
                ) : (
                  <Link className="btn btn-warning rounded-pill px-4 py-2 fw-bold text-uppercase" to={resolvedContactHref} onClick={() => setMenuOpen(false)}>{resolvedContactLabel}</Link>
                )}
                <Link className="btn btn-outline-light rounded-pill px-4 py-2 fw-bold text-uppercase" to="/contact" onClick={() => setMenuOpen(false)}>Free Trial</Link>
              </div>
            </div>
          </div>
        </aside>
      </nav>
    </>
  )
}
