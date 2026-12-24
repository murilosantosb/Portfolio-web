import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import styled from 'styled-components'
import type { Capability } from './capabilities'

const Panel = styled.div`
  .cap-title {
    font-size: clamp(35px, 3.4vw, 55px);
    line-height: 1.06;
    letter-spacing: -0.055em;
    margin: 18px 0;
    font-weight: 500;
  }
  .cap-text {
    color: #c7c0ca;
    font-size: 16px;
    line-height: 1.65;
    max-width: 470px;
  }
  button {
    cursor: pointer;
    color: inherit;
    background: none;
    border: 0;
    text-align: left;
  }
  .back {
    color: #c9bbcf;
    padding: 0 0 9px;
    border-bottom: 1px solid #77717c;
    margin-bottom: 34px;
  }
  .chapters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 20px;
    margin: 30px 0 22px;
    border-bottom: 1px solid #49454d;
  }
  .chapters button {
    padding: 0 0 12px;
    color: #99919d;
    font-size: 12px;
  }
  .chapters button[aria-current='step'] {
    color: #eee9e8;
    border-bottom: 1px solid #c7a5ff;
  }
  .chapter-content {
    min-height: 175px;
  }
  .tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 20px;
  }
  .tech-list button {
    display: flex;
    align-items: center;
    gap: 7px;
    border: 1px solid #59515e;
    padding: 8px 10px;
    font-size: 12px;
  }
  .tech-list button[aria-pressed='true'] {
    border-color: #c7a5ff;
    color: #e8d7f8;
  }
  .tech-list svg {
    font-size: 18px;
    flex: none;
  }
  .tech-detail strong {
    display: block;
    margin-bottom: 5px;
    font-size: 17px;
  }
  .tech-detail p {
    color: #c7c0ca;
    font-size: 14px;
    line-height: 1.55;
    margin-top: 5px;
  }
  .projects {
    display: grid;
    gap: 12px;
  }
  .project {
    display: grid;
    grid-template-columns: 85px 1fr;
    gap: 15px;
    align-items: center;
    border-top: 1px solid #49454d;
    padding-top: 12px;
  }
  .project img {
    width: 85px;
    aspect-ratio: 16 / 10;
    object-fit: cover;
  }
  .project.text-only {
    display: block;
  }
  .project strong {
    font-size: 15px;
    font-weight: 500;
  }
  .project a {
    font-size: 15px;
    border-bottom: 1px solid #8d8491;
  }
  .project p {
    color: #aaa2ae;
    font-size: 12px;
    line-height: 1.45;
    margin-top: 5px;
  }
  .arrows {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 24px;
    color: #c0b6c3;
    font-size: 12px;
  }
  .arrows button:disabled {
    opacity: 0.35;
    cursor: default;
  }
  @media (max-width: 850px) {
    .chapter-content {
      min-height: 0;
    }
    .cap-title {
      max-width: 650px;
    }
  }
`
const chapterNames = ['Meu foco', 'Tecnologias', 'Na prática']
export function CapabilityNavigation({
  chapter,
  onChange,
}: {
  chapter: number
  onChange: (value: number) => void
}) {
  return (
    <>
      <nav className="chapters" aria-label="Capítulos da competência">
        {chapterNames.map((name, i) => (
          <button
            type="button"
            key={name}
            aria-current={chapter === i ? 'step' : undefined}
            onClick={() => onChange(i)}
          >
            {String(i + 1).padStart(2, '0')} / {name}
          </button>
        ))}
      </nav>
    </>
  )
}
export function TechnologyDetails({ capability }: { capability: Capability }) {
  const [selected, setSelected] = useState(0)
  const item = capability.technologies[selected] || capability.technologies[0]
  return (
    <>
      <div className="tech-list" role="group" aria-label="Tecnologias">
        {capability.technologies.map((t, i) => (
          <button
            type="button"
            key={t.name}
            aria-pressed={item === t}
            onClick={() => setSelected(i)}
          >
            <t.icon aria-hidden="true" />
            {t.name}
          </button>
        ))}
      </div>
      <div className="tech-detail" aria-live="polite">
        <strong>{item.name}</strong>
        <p>{item.practice}</p>
      </div>
    </>
  )
}
export function RelatedProjects({ capability }: { capability: Capability }) {
  return (
    <div className="projects">
      {capability.projects.map((project) => (
        <div
          className={`project${project.image ? '' : ' text-only'}`}
          key={project.name}
        >
          {project.image && <img src={project.image} alt="" loading="lazy" />}
          <div>
            {project.anchor ? (
              <a href={`#${project.anchor}`}>{project.name} ↗</a>
            ) : (
              <strong>{project.name}</strong>
            )}
            <p>{project.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
export function CapabilityPresentation({
  capability,
  chapter,
}: {
  capability: Capability
  chapter: number
}) {
  const content = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (
      !content.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const ctx = gsap.context(
      () =>
        gsap.fromTo(
          content.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        ),
      content,
    )
    return () => ctx.revert()
  }, [capability, chapter])
  return (
    <div ref={content} className="chapter-content">
      {chapter === 0 ? (
        <p className="cap-text">{capability.focus}</p>
      ) : chapter === 1 ? (
        <TechnologyDetails key={capability.name} capability={capability} />
      ) : (
        <RelatedProjects capability={capability} />
      )}
    </div>
  )
}
export default function CapabilityExplorer({
  capability,
  chapter,
  onChapter,
  onClose,
}: {
  capability: Capability
  chapter: number
  onChapter: (value: number) => void
  onClose: () => void
}) {
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (
      !panel.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cap-title',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' },
      )
    }, panel)
    return () => ctx.revert()
  }, [capability])
  return (
    <Panel ref={panel}>
      <button className="back" type="button" onClick={onClose}>
        ← Visão geral
      </button>
      <h2 className="cap-title">{capability.name}</h2>
      <CapabilityNavigation chapter={chapter} onChange={onChapter} />
      <CapabilityPresentation capability={capability} chapter={chapter} />
      <div className="arrows">
        <button
          type="button"
          disabled={chapter === 0}
          onClick={() => onChapter(chapter - 1)}
        >
          ← Anterior
        </button>
        <span>{String(chapter + 1).padStart(2, '0')} / 03</span>
        <button
          type="button"
          disabled={chapter === 2}
          onClick={() => onChapter(chapter + 1)}
        >
          Próximo →
        </button>
      </div>
    </Panel>
  )
}
