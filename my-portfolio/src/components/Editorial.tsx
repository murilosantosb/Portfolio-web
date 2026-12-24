import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

const Wrap = styled.div`
  max-width: 1680px;
  margin: auto;
  padding: 0 clamp(24px, 3.7vw, 64px);
  .section-label {
    color: #aaa2ae;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font-size: 12px;
  }
  article {
    padding: 100px 0;
    border-bottom: 1px solid #49454d;
    display: grid;
    grid-template-columns: 1fr 1.35fr;
    gap: clamp(32px, 6vw, 100px);
    align-items: center;
  }
  article:nth-of-type(even) .visual {
    order: -1;
  }
  #churn .visual {
    order: 0;
  }
  #pet-classifier .visual {
    order: -1;
  }
  h2 {
    font-size: clamp(38px, 4.5vw, 70px);
    line-height: 1.04;
    letter-spacing: -0.055em;
    margin: 24px 0;
    font-weight: 500;
  }
  .description {
    max-width: 490px;
    color: #c6c0c8;
    font-size: 17px;
    line-height: 1.7;
  }
  .visual img {
    width: 100%;
    display: block;
    border: 1px solid #48444e;
  }
  .visual {
    min-width: 0;
  }
  .visual small {
    display: block;
    color: #aaa2ae;
    margin-top: 12px;
    line-height: 1.5;
  }
  .stack {
    color: #b5a6c2;
    font-size: 13px;
    line-height: 1.7;
    margin-top: 26px;
  }
  details {
    border-top: 1px solid #49454d;
    margin-top: 28px;
    padding-top: 16px;
    color: #c6c0c8;
    line-height: 1.7;
  }
  summary {
    cursor: pointer;
    color: #eee9e8;
  }
  details p {
    margin-top: 15px;
  }
  .repo {
    display: inline-block;
    border-bottom: 1px solid #aaa3ad;
    margin-top: 28px;
    padding-bottom: 7px;
  }
  .repo-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0 28px;
  }
  .architecture {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 14px;
    margin-top: 20px;
    color: #c6c0c8;
    font-size: 13px;
    line-height: 1.6;
  }
  .architecture span:not(:last-child)::after {
    content: '→';
    color: #a994ba;
    margin-left: 14px;
  }
  .pipeline {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid #77717c;
    border-left: 1px solid #77717c;
  }
  .pipeline button {
    background: #151419;
    color: #ddd5df;
    border: 0;
    border-right: 1px solid #77717c;
    border-bottom: 1px solid #77717c;
    min-height: 105px;
    text-align: left;
    padding: 16px;
    cursor: pointer;
  }
  .pipeline button[aria-pressed='true'] {
    background: #302938;
    color: white;
  }
  .pipeline button span {
    display: block;
    color: #a994ba;
    font-size: 11px;
    margin-bottom: 15px;
  }
  .pipeline-copy {
    min-height: 65px;
    color: #c6c0c8;
    margin-top: 20px;
    line-height: 1.6;
  }
  #churn details .pipeline {
    margin-top: 24px;
  }
  #churn .visual img {
    height: auto;
  }
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      #churn .visual {
        animation: churn-reveal linear both;
        animation-timeline: view();
        animation-range: entry 0% entry 45%;
      }
      @keyframes churn-reveal {
        from {
          opacity: 0;
          transform: translateY(16px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    }
  }
  .trajectory {
    padding: 120px 0;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 40px;
    border-bottom: 1px solid #49454d;
  }
  .trajectory h2 {
    margin: 0;
    font-size: 12px;
    line-height: 1.5;
    letter-spacing: 0.16em;
    font-weight: 500;
  }
  .trajectory p {
    max-width: 800px;
    font-size: clamp(23px, 2.5vw, 38px);
    line-height: 1.35;
    letter-spacing: -0.035em;
  }
  .trajectory .personal {
    font-size: 16px;
    letter-spacing: 0;
    color: #aaa2ae;
    margin-top: 28px;
    line-height: 1.7;
  }
  @media (prefers-reduced-motion: no-preference) {
    .trajectory.is-visible > * {
      animation: trajectory-reveal 0.7s ease-out both;
    }
    .trajectory.is-visible > :nth-child(2) {
      animation-delay: 0.1s;
    }
    @keyframes trajectory-reveal {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  }
  footer {
    padding: 110px 0 35px;
  }
  footer h2 {
    max-width: 900px;
  }
  footer .links {
    display: flex;
    flex-wrap: wrap;
    gap: 28px;
    margin: 40px 0 100px;
  }
  footer a {
    border-bottom: 1px solid #aaa3ad;
    padding-bottom: 6px;
  }
  footer .end {
    border-top: 1px solid #49454d;
    padding-top: 20px;
    color: #aaa2ae;
    font-size: 12px;
  }
  @media (max-width: 800px) {
    article,
    .trajectory {
      grid-template-columns: 1fr;
    }
    article {
      padding: 70px 0;
    }
    article:nth-of-type(even) .visual,
    #pet-classifier .visual {
      order: 0;
    }
    .trajectory {
      padding: 80px 0;
    }
  }
  @media (max-width: 480px) {
    .pipeline {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`
const stages = [
  ['Ingestão', 'Leitura da base bruta de clientes de telecomunicações.'],
  ['Validação', 'Checagens de qualidade antes do processamento.'],
  ['Transformação', 'Preparação dos dados com pandas.'],
  [
    'Armazenamento',
    'Carga dos dados tratados em um data warehouse SQLite com SQLAlchemy.',
  ],
  [
    'Análise',
    'Indicadores e gráficos para investigar padrões de cancelamento.',
  ],
  ['Modelagem', 'Modelo de classificação construído com scikit-learn.'],
]
export default function Editorial() {
  const [stage, setStage] = useState(0)
  const trajectory = useRef<HTMLElement>(null)
  useEffect(() => {
    const section = trajectory.current
    if (!section || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  return (
    <Wrap>
      <section id="projects" aria-label="Projetos selecionados">
        <article id="finance-ai">
          <div>
            <p className="section-label">
              01 / Engenharia de Software &amp; Inteligência Artificial
            </p>
            <h2>Finance.ai</h2>
            <p className="description">
              Plataforma inteligente de gestão financeira pessoal que integra
              visualização de dados, gerenciamento de transações e um agente de
              IA capaz de gerar relatórios contextualizados a partir das
              movimentações financeiras registradas.
            </p>
            <p className="stack">
              Next.js · React · TypeScript · Node.js · Express · MongoDB ·
              LangChain · Groq · Tool Calling
            </p>
            <details>
              <summary>Decisões de implementação</summary>
              <p>
                A aplicação full-stack usa Next.js, React e TypeScript no
                frontend, com Node.js e Express no backend. MongoDB e Mongoose
                cuidam da persistência; NextAuth e Google da autenticação, e
                Chart.js das visualizações interativas. O deploy utiliza Vercel
                e Render.
              </p>
              <p>
                O agente construído com LangChain usa Groq e o modelo
                openai/gpt-oss-20b. Por Tool Calling, a ferramenta
                search_transaction consulta o backend e fornece um resumo
                estruturado das transações registradas nos últimos 30 dias. Os
                cálculos e agregações são determinísticos no backend; o modelo
                interpreta esses dados e gera um relatório contextualizado em
                português, persistido no MongoDB.
              </p>
            </details>
            <a
              className="repo"
              href="https://github.com/murilosantosb/Finance.ai"
            >
              Ver repositório ↗
            </a>
          </div>
          <div className="visual">
            <img
              src="/finance-ai.png"
              alt="Interface da aplicação Finance.ai"
              loading="lazy"
            />
            <small>Interface do projeto Finance.ai.</small>
          </div>
        </article>
        <article id="wavepass">
          <div>
            <p className="section-label">
              02 / Backend &amp; inteligência artificial
            </p>
            <h2>WavePass</h2>
            <p className="description">
              Uma plataforma de descoberta e gerenciamento de eventos com um
              assistente de IA para ajudar usuários a encontrar eventos em
              linguagem natural.
            </p>
            <p className="stack">
              Projeto desenvolvido em equipe no SENAI · Minha contribuição:
              backend e integração de IA
            </p>
            <details>
              <summary>Decisões de implementação</summary>
              <p>
                A API REST em Java 21 e Spring Boot reúne regras de negócio,
                gerenciamento de usuários e eventos, busca com filtros e
                paginação. Spring Security e JWT cuidam da autenticação e do
                controle de acesso por perfil.
              </p>
              <p>
                O assistente consulta eventos cadastrados e integra modelos de
                linguagem por meio de Spring AI e Groq. A persistência usa
                Spring Data JPA com MySQL ou PostgreSQL; a API é documentada com
                Swagger e OpenAPI e conta com conteinerização Docker.
              </p>
            </details>
            <div className="repo-links">
              <a
                className="repo"
                href="https://github.com/murilosantosb/wavepass-api"
              >
                Repositório backend ↗
              </a>
              <a
                className="repo"
                href="https://github.com/bruno-rodrigues-dev/wavepass-web"
              >
                Repositório frontend ↗
              </a>
            </div>
          </div>
          <div className="visual">
            <img
              src="/wavepass-cover.webp"
              alt="Capa ilustrada do WavePass, projeto de descoberta de eventos"
              loading="lazy"
            />
            <div
              className="architecture"
              aria-label="Arquitetura: frontend, API REST, banco de dados e assistente de inteligência artificial"
            >
              <span>Frontend React</span>
              <span>API REST</span>
              <span>Banco de dados</span>
            </div>
            <small>
              O assistente de IA se conecta à API para consultar eventos
              cadastrados, com Spring AI e Groq.
            </small>
          </div>
        </article>
        <article id="prismai">
          <div>
            <p className="section-label">
              03 / Engenharia de Software &amp; Inteligência Artificial · Em
              desenvolvimento
            </p>
            <h2>PrismAI</h2>
            <p className="description">
              Plataforma multimodal de inteligência artificial que conecta
              modelos de linguagem, agentes e ferramentas em uma experiência
              unificada, com provedores em nuvem e execução local.
            </p>
            <p className="stack">
              Next.js · TypeScript · Tailwind CSS · Python · FastAPI · LangChain
              · LangGraph
            </p>
            <details>
              <summary>Decisões de implementação</summary>
              <p>
                O projeto em desenvolvimento propõe uma arquitetura desacoplada
                entre frontend e backend, com escolha de provedores como OpenAI
                e Groq, uso de chaves próprias (BYOK), gerenciamento de
                credenciais com foco em segurança e alternativa de execução
                local.
              </p>
              <p>
                A proposta inclui orquestração de agentes e ferramentas,
                interações por texto e voz com transcrição, anexos de documentos
                e imagens, geração de imagens e ferramentas especializadas, como
                planejamento de viagens.
              </p>
            </details>
          </div>
          <div className="visual">
            <img
              src="/PrismAI.png"
              alt="Imagem conceitual da plataforma PrismAI"
              loading="lazy"
            />
            <small>
              Representação conceitual · Projeto em desenvolvimento.
            </small>
          </div>
        </article>
        <article id="churn">
          <div>
            <p className="section-label">04 / Engenharia de dados &amp; ML</p>
            <h2>Customer Churn Analytics Pipeline</h2>
            <p className="description">
              Pipeline de engenharia de dados que integra ingestão, tratamento,
              armazenamento e Machine Learning para analisar padrões de
              cancelamento e prever o churn de clientes.
            </p>
            <p className="stack">
              Python · pandas · SQLAlchemy · SQLite · scikit-learn
            </p>
            <details>
              <summary>Resultados e decisões</summary>
              <p>
                A análise do projeto identificou que clientes com contrato
                mensal cancelam quinze vezes mais que os de contrato de dois
                anos, e que quase metade dos cancelamentos ocorre no primeiro
                ano. As etapas são módulos independentes, com testes e execução
                por um comando.
              </p>
              <div
                className="pipeline"
                role="group"
                aria-label="Etapas do pipeline"
              >
                {stages.map(([name], i) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={stage === i}
                    onClick={() => setStage(i)}
                  >
                    <span>0{i + 1} /</span>
                    {name} ↗
                  </button>
                ))}
              </div>
              <p className="pipeline-copy" aria-live="polite">
                {stages[stage][1]}
              </p>
            </details>
            <a
              className="repo"
              href="https://github.com/murilosantosb/customer-churn-analytics-pipeline"
            >
              Ver repositório ↗
            </a>
          </div>
          <div className="visual">
            <img
              src="/customer-churn.png"
              alt="Ilustração do pipeline Customer Churn, da ingestão à modelagem"
              loading="lazy"
            />
            <small>
              Ingestão, transformação, armazenamento e Machine Learning.
            </small>
          </div>
        </article>
        <article id="pet-classifier">
          <div>
            <p className="section-label">05 / Deep learning</p>
            <h2>PetClassifier</h2>
            <p className="description">
              Uma rede neural convolucional que aprende a distinguir imagens de
              gatos e cachorros.
            </p>
            <p className="stack">Python · PyTorch · torchvision · Pillow</p>
            <details>
              <summary>Como foi construído</summary>
              <p>
                Treinamento, avaliação e previsão são comandos independentes. A
                validação é separada durante o treino e o conjunto de teste é
                reservado para a avaliação final.
              </p>
            </details>
            <a
              className="repo"
              href="https://github.com/murilosantosb/PetClassifier-PyTorch"
            >
              Ver repositório ↗
            </a>
          </div>
          <div className="visual">
            <img
              src="/pet-classifier.png"
              alt="Visualização do projeto PetClassifier"
              loading="lazy"
            />
            <small>
              Imagem de entrada → extração de características → classificação.
              Representação explicativa, não uma previsão ao vivo.
            </small>
          </div>
        </article>
      </section>
      <section
        className="trajectory"
        id="about"
        ref={trajectory}
        aria-labelledby="engineering-title"
      >
        <h2 className="section-label" id="engineering-title">
          Engenharia &amp; Inteligência
        </h2>
        <div>
          <p>
            Meu foco está na Engenharia de Software aplicada à Inteligência
            Artificial. Gosto de desenvolver sistemas que vão além da interface,
            conectando agentes de IA, dados e Machine Learning para resolver
            problemas reais.
          </p>
          <p className="personal">
            Também venho aprofundando meus conhecimentos em DevOps, Docker e
            computação em nuvem, principalmente com AWS e Azure. Busco
            compreender todo o ciclo de uma aplicação, da arquitetura à
            implantação, construindo soluções confiáveis, inteligentes e
            preparadas para evoluir.
          </p>
        </div>
      </section>
      <footer id="contact">
        <p className="section-label">Contato / Vamos conversar</p>
        <h2>Boas ideias começam com uma conversa.</h2>
        <div className="links">
          <a href="mailto:murilo.barbosa2016@outlook.com">Enviar e-mail ↗</a>
          <a href="https://www.linkedin.com/in/murilo-santos-7a9211293/">
            LinkedIn ↗
          </a>
          <a href="https://github.com/murilosantosb">GitHub ↗</a>
        </div>
        <div className="end">Murilo Santos · Software, dados e IA</div>
      </footer>
    </Wrap>
  )
}
