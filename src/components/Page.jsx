import { useEffect } from 'react'

function scrollToHash(hash) {
  if (!hash) {
    window.scrollTo(0, 0)
    return
  }

  const target = document.querySelector(hash)

  if (target) {
    target.scrollIntoView()
  }
}

export default function Page({ title, children }) {
  useEffect(() => {
    document.title = title

    const frame = window.requestAnimationFrame(() => {
      scrollToHash(window.location.hash)
      window.detectorInit?.()
      window.swiperInit?.()
      window.glightboxInit?.()
      window.isotopeInit?.()
    })

    return () => {
      window.cancelAnimationFrame(frame)
    }
  }, [title])

  return children
}
