// Page files load during the intro, so a page can fetch what it shows first before it is on screen.
export const preloadOn = (path, ...urls) => {
  if (typeof window !== 'undefined' && window.location.pathname === path) urls.forEach((url) => { new Image().src = url })
}
