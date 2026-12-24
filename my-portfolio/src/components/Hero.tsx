import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { gsap } from 'gsap'
import CapabilityExplorer from './CapabilityExplorer'
import { capabilities } from './capabilities'

const Sculpture = lazy(() => import('./Sculpture'))
const layers = [
  {
    name: 'Engenharia de Software',
    short: 'Software',
    description: 'Arquiteturas e aplicações construídas para evoluir.',
  },
  {
    name: 'Engenharia de Dados',
    short: 'Dados',
    description: 'Pipelines que transformam dados em informação confiável.',
  },
  {
    name: 'Inteligência Artificial',
    short: 'IA',
    description: 'Sistemas inteligentes conectados a problemas reais.',
  },
  {
    name: 'Machine Learning',
    short: 'Machine Learning',
    description: 'Modelos que aprendem padrões e apoiam decisões.',
  },
  {
    name: 'DevOps',
    short: 'DevOps',
    description: 'Automação e integração para entregar com confiança.',
  },
  {
    name: 'Cloud Computing',
    short: 'Cloud',
    description: 'Infraestrutura distribuída para sistemas escaláveis.',
  },
]
const Section = styled.section`
  max-width: 1680px;
  margin: auto;
  padding: 0 clamp(24px, 3.7vw, 64px);
  .hero-grid {
    min-height: min(820px, calc(100vh - 74px));
    display: grid;
    grid-template-columns: minmax(330px, 35%) 1fr;
    align-items: center;
  }
  .copy {
    position: relative;
    z-index: 2;
    padding: 48px 0 72px 14px;
  }
  .eyebrow {
    color: #c5bfc7;
    font-size: clamp(11px, 0.95vw, 15px);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 31px;
  }
  h1 {
    font-size: clamp(53px, 5.45vw, 91px);
    line-height: 1;
    letter-spacing: -0.065em;
    font-weight: 600;
  }
  .intro {
    color: #d6d1d5;
    font-size: clamp(18px, 1.48vw, 24px);
    line-height: 1.48;
    max-width: 420px;
    margin-top: 38px;
    letter-spacing: -0.035em;
  }
  .cta {
    display: inline-flex;
    gap: 22px;
    align-items: center;
    margin-top: 48px;
    padding-bottom: 7px;
    border-bottom: 1px solid #aaa3ad;
    font-size: clamp(16px, 1.3vw, 21px);
    transition:
      border-color 0.25s,
      color 0.25s;
  }
  .cta:hover {
    color: #d8c3ed;
    border-color: #d8c3ed;
  }
  .cta span {
    transition: transform 0.25s;
  }
  .cta:hover span {
    transform: translate(3px, -3px);
  }
  .visual {
    position: relative;
    min-width: 0;
    height: min(760px, 62vw);
  }
  .scene {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse at 50% 51%,
      #25202e 0%,
      #131219 38%,
      transparent 72%
    );
  }
  .scene canvas {
    display: block;
  }
  .connectors {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: visible;
  }
  .connectors line {
    stroke: #b6a9bd;
    stroke-width: 1;
  }
  .connectors circle {
    fill: #e5d5ee;
  }
  .layer-controls {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .layer {
    position: absolute;
    pointer-events: auto;
    color: #c9c3cd;
    background: #0b0b0ecc;
    border: 0;
    border-bottom: 1px solid #77717c;
    text-align: left;
    padding: 6px 3px;
    font-size: clamp(11px, 0.85vw, 14px);
    cursor: pointer;
    transition:
      color 0.25s,
      border-color 0.25s;
  }
  .layer::after {
    display: none;
    content: '';
    position: absolute;
    top: 100%;
    width: 34px;
    height: 1px;
    background: #918699;
    transform-origin: left center;
  }
  .layer:nth-child(odd)::after {
    left: 100%;
    transform: rotate(25deg);
  }
  .layer:nth-child(even)::after {
    right: 100%;
    transform-origin: right center;
    transform: rotate(-25deg);
  }
  .layer:hover,
  .layer[aria-pressed='true'] {
    color: #f4e8ff;
    border-color: #d6b8ef;
  }
  .layer:nth-child(1) {
    top: 49%;
    left: 2%;
  }
  .layer:nth-child(2) {
    top: 39%;
    right: 2%;
  }
  .layer:nth-child(3) {
    top: 10%;
    right: 13%;
  }
  .layer:nth-child(4) {
    top: 25%;
    left: 5%;
  }
  .layer:nth-child(5) {
    top: 68%;
    left: 1%;
  }
  .layer:nth-child(6) {
    top: 78%;
    right: 4%;
  }
  .caption {
    position: absolute;
    right: 1%;
    bottom: 1%;
    width: 230px;
    min-height: 62px;
    color: #bdb4c1;
    font-size: 12px;
    line-height: 1.5;
    text-align: right;
  }
  .caption strong {
    display: block;
    color: #e8dcec;
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 3px;
  }
  .next {
    border-top: 1px solid #8b878e;
    padding: 22px 0 0;
    font-size: clamp(19px, 1.65vw, 26px);
    font-weight: 500;
    letter-spacing: -0.04em;
  }
  @media (max-width: 850px) {
    .hero-grid {
      grid-template-columns: 1fr;
      min-height: 0;
    }
    .copy {
      padding: 75px 0 0;
    }
    .visual {
      height: min(700px, 100vw);
      margin: 5px -10px 15px;
    }
  }
  @media (max-width: 500px) {
    .copy {
      padding-top: 60px;
    }
    h1 {
      font-size: clamp(48px, 12vw, 64px);
    }
    .intro {
      margin-top: 25px;
    }
    .cta {
      margin-top: 30px;
    }
    .visual {
      height: 115vw;
      min-height: 420px;
      margin-top: 24px;
    }
    .layer {
      font-size: 11px;
    }
    .layer::after {
      width: 18px;
    }
    .caption {
      position: relative;
      top: 100%;
      width: 100%;
      text-align: left;
      min-height: 65px;
      padding: 0 10px;
    }
    .visual {
      margin-bottom: 80px;
    }
  }
`
export default function Hero() {
  const [active, setActive] = useState<number | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [chapter, setChapter] = useState(0)
  const section = useRef<HTMLElement>(null)
  const current = selected ?? active
  useEffect(() => {
    if (selected === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.reveal', {
        opacity: 0,
        y: 22,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      })
      gsap.from('.scene', {
        opacity: 0,
        y: 24,
        duration: 1.25,
        ease: 'power2.out',
      })
    }, section)
    return () => ctx.revert()
  }, [])
  return (
    <Section id="home" ref={section}>
      <div className="hero-grid">
        <div className="copy">
          {selected === null ? (
            <>
              <p className="eyebrow reveal">
                Murilo Santos · Software · Dados · IA
              </p>
              <h1 className="reveal">
                A interface
                <br />é só a<br />
                superfície.
              </h1>
              <p className="intro reveal">
                Construo sistemas que conectam código, dados e inteligência.
              </p>
              <a className="cta reveal" href="#projects">
                Explorar projetos <span aria-hidden="true">↗</span>
              </a>
            </>
          ) : (
            <CapabilityExplorer
              capability={capabilities[selected]}
              chapter={chapter}
              onChapter={setChapter}
              onClose={() => setSelected(null)}
            />
          )}
        </div>
        <div className="visual hero-visual">
          <div className="scene" aria-hidden="true">
            <Suspense fallback={null}>
              <Sculpture
                active={current}
                selected={selected}
                chapter={chapter}
              />
            </Suspense>
          </div>
          <svg className="connectors" aria-hidden="true">
            {layers.map((layer, i) => (
              <g key={layer.name}>
                <line data-line={i} />
                <circle data-dot={i} r="2.5" />
              </g>
            ))}
          </svg>
          <div
            className="layer-controls"
            role="group"
            aria-label="Explorar camadas da arquitetura"
          >
            {layers.map((layer, i) => (
              <button
                key={layer.name}
                className="layer"
                data-layer={i}
                type="button"
                aria-label={layer.name}
                aria-pressed={selected === i}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => {
                  setSelected(i)
                  setChapter(0)
                }}
              >
                {layer.short}
              </button>
            ))}
          </div>
          <div className="caption" aria-live="polite">
            {current === null ? (
              <>
                <strong>Além da superfície</strong>Selecione uma área para
                explorar.
              </>
            ) : (
              <>
                <strong>{layers[current].name}</strong>
                {layers[current].description}
              </>
            )}
          </div>
        </div>
      </div>
      <h2 className="next">Projetos selecionados</h2>
    </Section>
  )
}
