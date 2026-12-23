import { useState } from 'react'
import styled from 'styled-components'

const Wrap = styled.div`
  max-width:1680px; margin:auto; padding:0 clamp(24px,3.7vw,64px);
  .section-label { color:#aaa2ae; text-transform:uppercase; letter-spacing:.16em; font-size:12px; }
  article { padding:100px 0; border-bottom:1px solid #49454d; display:grid; grid-template-columns: 1fr 1.35fr; gap:clamp(32px,6vw,100px); align-items:center; }
  article:nth-of-type(even) .visual { order:-1; }
  h2 { font-size:clamp(38px,4.5vw,70px); line-height:1.04; letter-spacing:-.055em; margin:24px 0; font-weight:500; }
  .description { max-width:490px; color:#c6c0c8; font-size:17px; line-height:1.7; }
  .visual img { width:100%; display:block; border:1px solid #48444e; }
  .visual { min-width:0; } .visual small { display:block; color:#aaa2ae; margin-top:12px; line-height:1.5; }
  .stack { color:#b5a6c2; font-size:13px; line-height:1.7; margin-top:26px; }
  details { border-top:1px solid #49454d; margin-top:28px; padding-top:16px; color:#c6c0c8; line-height:1.7; }
  summary { cursor:pointer; color:#eee9e8; } details p { margin-top:15px; }
  .repo { display:inline-block; border-bottom:1px solid #aaa3ad; margin-top:28px; padding-bottom:7px; }
  .pipeline { display:grid; grid-template-columns:repeat(3,1fr); border-top:1px solid #77717c; border-left:1px solid #77717c; }
  .pipeline button { background:#151419; color:#ddd5df; border:0; border-right:1px solid #77717c; border-bottom:1px solid #77717c; min-height:105px; text-align:left; padding:16px; cursor:pointer; }
  .pipeline button[aria-pressed=true] { background:#302938; color:white; } .pipeline button span { display:block; color:#a994ba; font-size:11px; margin-bottom:15px; }
  .pipeline-copy { min-height:65px; color:#c6c0c8; margin-top:20px; line-height:1.6; }
  .trajectory { padding:120px 0; display:grid; grid-template-columns:1fr 2fr; gap:40px; border-bottom:1px solid #49454d; }
  .trajectory p { max-width:800px; font-size:clamp(23px,2.5vw,38px); line-height:1.35; letter-spacing:-.035em; }
  .trajectory .personal { font-size:16px; letter-spacing:0; color:#aaa2ae; margin-top:28px; line-height:1.7; }
  footer { padding:110px 0 35px; } footer h2 { max-width:900px; } footer .links { display:flex; flex-wrap:wrap; gap:28px; margin:40px 0 100px; } footer a { border-bottom:1px solid #aaa3ad; padding-bottom:6px; } footer .end { border-top:1px solid #49454d; padding-top:20px; color:#aaa2ae; font-size:12px; }
  @media(max-width:800px) { article,.trajectory { grid-template-columns:1fr; } article { padding:70px 0; } article:nth-of-type(even) .visual { order:0; } .trajectory { padding:80px 0; } }
  @media(max-width:480px) { .pipeline { grid-template-columns:repeat(2,1fr); } }
`
const stages = [
  ['Ingestão', 'Leitura da base bruta de clientes de telecomunicações.'],
  ['Validação', 'Checagens de qualidade antes do processamento.'],
  ['Transformação', 'Preparação dos dados com pandas.'],
  ['Armazenamento', 'Carga dos dados tratados em um data warehouse SQLite com SQLAlchemy.'],
  ['Análise', 'Indicadores e gráficos para investigar padrões de cancelamento.'],
  ['Modelagem', 'Modelo de classificação construído com scikit-learn.'],
]
export default function Editorial() {
 const [stage, setStage] = useState(0)
 return <Wrap><section id="projects" aria-label="Projetos selecionados">
  <article><div><p className="section-label">01 / Engenharia de software</p><h2>Finance.ai</h2><p className="description">Uma aplicação para organizar finanças pessoais, da autenticação à visualização dos dados.</p><p className="stack">Next.js · React · TypeScript · Node.js · MongoDB</p><details><summary>Decisões de implementação</summary><p>Arquitetura MVC com Express e MongoDB no back-end. NextAuth e Google cuidam da autenticação; Zustand gerencia estado e Chart.js apresenta os dados financeiros.</p></details><a className="repo" href="https://github.com/murilosantosb/Finance.ai">Ver repositório ↗</a></div><div className="visual"><img src="/finance-ai.png" alt="Interface da aplicação Finance.ai" loading="lazy"/><small>Interface do projeto Finance.ai.</small></div></article>
  <article><div><p className="section-label">02 / Engenharia de dados &amp; ML</p><h2>Customer Churn Analytics Pipeline</h2><p className="description">Da base bruta a indicadores e modelagem: um fluxo para investigar o cancelamento de clientes.</p><p className="stack">Python · pandas · SQLAlchemy · SQLite · scikit-learn</p><details><summary>Resultados e decisões</summary><p>A análise do projeto identificou que clientes com contrato mensal cancelam quinze vezes mais que os de contrato de dois anos, e que quase metade dos cancelamentos ocorre no primeiro ano. As etapas são módulos independentes, com testes e execução por um comando.</p></details><a className="repo" href="https://github.com/murilosantosb/customer-churn-analytics-pipeline">Ver repositório ↗</a></div><div className="visual"><div className="pipeline" role="group" aria-label="Etapas do pipeline">{stages.map(([name], i) => <button key={name} type="button" aria-pressed={stage === i} onClick={() => setStage(i)}><span>0{i+1} /</span>{name} ↗</button>)}</div><p className="pipeline-copy" aria-live="polite">{stages[stage][1]}</p><small>Selecione uma etapa para explorar o fluxo.</small></div></article>
  <article><div><p className="section-label">03 / Deep learning</p><h2>PetClassifier</h2><p className="description">Uma rede neural convolucional que aprende a distinguir imagens de gatos e cachorros.</p><p className="stack">Python · PyTorch · torchvision · Pillow</p><details><summary>Como foi construído</summary><p>Treinamento, avaliação e previsão são comandos independentes. A validação é separada durante o treino e o conjunto de teste é reservado para a avaliação final.</p></details><a className="repo" href="https://github.com/murilosantosb/PetClassifier-PyTorch">Ver repositório ↗</a></div><div className="visual"><img src="/pet-classifier.png" alt="Visualização do projeto PetClassifier" loading="lazy"/><small>Imagem de entrada → extração de características → classificação. Representação explicativa, não uma previsão ao vivo.</small></div></article>
 </section><section className="trajectory" id="about"><div className="section-label">Trajetória / Murilo Santos</div><div><p>Trabalho com suporte de TI na Libbs Farmacêutica e desenvolvo projetos pessoais que conectam software, dados e aprendizado de máquina.</p><p className="personal">Sigo ampliando meus conhecimentos em nuvem, incluindo Azure e AWS. Fora da tecnologia, valorizo minha fé e minha família, além de filmes, séries, musculação e boxe.</p></div></section>
 <footer id="contact"><p className="section-label">Contato / Vamos conversar</p><h2>Boas ideias começam com uma conversa.</h2><div className="links"><a href="mailto:murilo.barbosa2016@outlook.com">Enviar e-mail ↗</a><a href="https://www.linkedin.com/in/murilo-santos-7a9211293/">LinkedIn ↗</a><a href="https://github.com/murilosantosb">GitHub ↗</a></div><div className="end">Murilo Santos · Software, dados e inteligência</div></footer></Wrap>
}
