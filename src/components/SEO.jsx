import { useEffect } from 'react'
import { SITE, pages } from '../data/site'

const set = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value)

// scripts/prerender.jsx writes every page's tags into its HTML.
// This keeps them right when a visitor moves between pages inside the app.
const SEO = ({ path }) => {
  useEffect(() => {
    const { title, description } = pages[path]
    const url = SITE + path
    document.title = title
    set('meta[name="description"]', 'content', description)
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:url"]', 'content', url)
    for (const tag of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) set(tag, 'content', title)
    for (const tag of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) set(tag, 'content', description)

    window.scrollTo(0, 0)
  }, [path])

  return null
}

export default SEO
