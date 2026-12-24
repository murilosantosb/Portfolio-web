# Direção de design — V2

A referência é `my-portfolio/public/design-site.png`: composição editorial escura, marca tipográfica, divisórias finas e uma arquitetura tecnológica explodida. A hero apresenta a ideia de que a interface é apenas a superfície de sistemas que conectam software, dados e inteligência.

- Fundo quase preto `#09090c`, texto `#eee9e8`, linhas discretas `#8b878e` e luz violeta `#c7a5ff`.
- Plus Jakarta Sans mantém a identidade tipográfica existente; título grande e compacto, navegação e legendas discretas.
- Em telas largas, texto à esquerda e escultura à direita; em telas pequenas, composição vertical.
- A escultura é 3D e representa infraestrutura, operação, software, dados e inteligência em planos sobrepostos. Os controles identificam Engenharia de Software, Dados, IA, Machine Learning, DevOps e Cloud e destacam a camada correspondente.
- As interações funcionam com teclado e ponteiro. A animação respeita movimento reduzido; o canvas é decorativo e os controles possuem nomes acessíveis.
- A V2 começa pela navegação e hero; o conteúdo anterior permanece disponível abaixo.

## Refinamento — Computational Elegance

A escultura evolui como uma peça industrial em vista explodida: seis conjuntos empilhados distinguem infraestrutura, automação, circuitos, processamento de dados, rede neural e núcleo de IA. Grafite metálico, prata e violeta contido criam contraste sem depender de neon. Pequenos pontos em movimento acompanham os percursos de informação. A seleção destaca e desloca discretamente a camada e revela seu contexto textual; os controles são botões acessíveis também em telas sensíveis ao toque.

A cena é carregada separadamente, limita o DPR e interrompe os quadros fora da tela. Movimento reduzido desativa movimento ambiental e fluxos animados. A composição passa de duas colunas para uma coluna no tablet e no celular. A inspeção visual em dispositivos e a verificação sem WebGL permanecem necessárias.

## V2.3 — experiência editorial (em andamento)

Projetos, trajetória e contato foram reorganizados na linguagem escura da hero. O pipeline de churn possui navegação por etapas; os detalhes técnicos ficam em painéis expansíveis. A escultura agrupa software/dados e IA/ML em alturas compartilhadas, mantendo seis controles. As linhas de legenda anteriores foram removidas por não acompanharem a projeção 3D.

Pendente: reconstrução detalhada da escultura, linhas ancoradas à projeção, fluxos entre níveis, validação visual em navegador e testes de WebGL, toque e dispositivos reais.

## V2.4 — refinamento da escultura

A cena procedural recebeu racks com baias e indicadores, dissipadores, perfis metálicos e detalhes no núcleo. As linhas de legenda usam a projeção dos grupos 3D e são atualizadas durante a renderização. As camadas têm flutuação discreta, desativada com movimento reduzido. O carregamento separado e a pausa fora da viewport permanecem.

A referência adicional é `my-portfolio/public/design-site-2.png`. O navegador automatizado estava indisponível nesta etapa: composição, ancoragem visual, estados selecionados, fallback, desempenho e responsividade ainda precisam de validação em dispositivos reais. A reconstrução artística completa e fluxos entre níveis continuam pendentes.

## Capability Deep Dive

Os seis controles da escultura abrem uma narrativa na Hero com foco, tecnologias selecionáveis e projetos relacionados. Os capítulos e o retorno são acessíveis por botões; Escape retorna à visão geral. A cena continua montada e ajusta o enquadramento conforme a área e o capítulo. Transições de conteúdo usam GSAP e respeitam movimento reduzido. As áreas de estudo sem evidência nos projetos são identificadas como tal.

A inspeção visual e os testes interativos nos 18 estados, inclusive toque, teclado, fallback WebGL e tamanhos de tela, permanecem pendentes porque o navegador automatizado estava indisponível.
