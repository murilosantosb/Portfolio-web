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
