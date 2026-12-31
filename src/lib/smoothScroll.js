import Lenis from 'lenis'

let lenis = null

export const startSmoothScroll = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  lenis = new Lenis({ autoRaf: true })
  return () => {
    lenis.destroy()
    lenis = null
  }
}

// Goes through Lenis when it is running, or its next frame would undo a native jump.
export const jumpTo = (y) => {
  if (!lenis) return window.scrollTo(0, y)
  lenis.resize() // it clamps to the last page height it measured, which may be another page's
  lenis.scrollTo(y, { immediate: true, force: true })
}
