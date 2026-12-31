import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useSearchParams } from 'react-router-dom'
import { X } from 'lucide-react'
import Modal from '../components/Modal'
import PageHero from '../components/PageHero'
import SEO from '../components/SEO'
import { art, byId, categories, projects } from '../data/projects'
import { preloadOn } from '../lib/preload'

preloadOn('/portfolio', art(projects[0], 700))

const ProjectDetails = ({ project, onClose }) => (
  <div className="grid md:grid-cols-[1.1fr_1fr]">
    <div className="flex items-center justify-center bg-neutral-200 p-4 md:p-8" style={{ background: project.bg }}>
      <img
        key={project.id}
        src={art(project, 1200)}
        alt={project.title}
        width={project.w}
        height={project.h}
        className="h-auto max-h-[55vh] w-auto max-w-full md:max-h-[78vh]"
      />
    </div>
    <div className="flex flex-col p-6 md:p-10">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close project"
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-forge-crimson"
      >
        <X size={20} />
      </button>
      <h1 id="project-title" className="display pr-14 text-[clamp(2.25rem,4vw,4rem)]">{project.title}</h1>
      <p className="mt-5 text-lg leading-relaxed">{project.desc}</p>
      <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
        {[['Client', project.client], ['Type', project.category], ['Turnaround', project.duration]].map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm text-neutral-600">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-10 font-semibold">What we did</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-forge-crimson">
        {project.what.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  </div>
)

const Portfolio = () => {
  const [filter, setFilter] = useState('All')
  const [params, setParams] = useSearchParams()
  const selected = byId(Number(params.get('project')))
  // Keeps the last project on screen while the dialog fades out.
  const shown = useRef(null)
  if (selected) shown.current = selected

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  const changeFilter = (category) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !document.startViewTransition) return setFilter(category)
    document.startViewTransition(() => flushSync(() => setFilter(category)))
  }

  const close = () => setParams({}, { replace: true })

  return (
    <div className="bg-white text-black">
      <SEO path="/portfolio" />

      <PageHero tone="white" lines={['All the', 'work.']}>
        <p>Logos, posters, menus, pamphlets and social posts for clients in Delhi and beyond, plus the posters we make for ourselves.</p>
      </PageHero>

      <div className="container-wide pb-24 md:pb-36">
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => changeFilter(c)}
              className={`min-h-11 rounded-full px-5 font-medium transition-colors ${
                filter === c ? 'bg-forge-crimson text-white' : 'bg-neutral-200 hover:bg-black hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
          <p role="status" className="ml-auto self-center text-neutral-600">
            {visible.length} project{visible.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="gap-5 sm:columns-2 lg:columns-3 2xl:columns-4">
          {visible.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setParams({ project: p.id })}
              style={{ viewTransitionName: `project-${p.id}` }}
              className="group mb-7 block w-full break-inside-avoid text-left"
            >
              <span className="block overflow-hidden bg-neutral-200" style={{ background: p.bg }}>
                <img
                  src={art(p, 700)}
                  alt={p.desc}
                  width={p.w}
                  height={p.h}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-3 flex justify-between gap-4">
                <span className="font-semibold">{p.title}</span>
                <span className="text-neutral-600">{p.category}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={close}
        aria-labelledby="project-title"
        className="max-h-[92dvh] w-[min(72rem,94vw)] max-w-none overflow-y-auto bg-white text-black"
      >
        {shown.current && <ProjectDetails project={shown.current} onClose={close} />}
      </Modal>
    </div>
  )
}

export default Portfolio
