import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'

export default function SitePageLayout({
  activePath = '/',
  headerContent = null,
  footerId = 'footer',
  children,
}) {
  return (
    <div>
      <main className="main" id="top">
        <div className="cursor-outer d-none d-md-block" />
        <SiteHeader activePath={activePath}>{headerContent}</SiteHeader>
        {children}
      </main>
      <SiteFooter id={footerId} />
    </div>
  )
}
