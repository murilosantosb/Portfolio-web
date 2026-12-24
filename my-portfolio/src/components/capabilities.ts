import type { IconType } from 'react-icons'
import {
  SiLangchain,
  SiSpring,
  SiOpenai,
  SiOllama,
  SiPython,
  SiPandas,
  SiScikitlearn,
  SiPytorch,
  SiTypescript,
  SiNodedotjs,
  SiReact,
  SiApachespark,
  SiDatabricks,
  SiDocker,
  SiLinux,
  SiGit,
  SiAmazonwebservices,
  SiRender,
  SiVercel,
} from 'react-icons/si'
import { FaJava, FaDatabase, FaBrain, FaCloud } from 'react-icons/fa6'

type Technology = { name: string; icon: IconType; practice: string }
type Project = {
  name: string
  image?: string
  anchor?: string
  description: string
}
export type Capability = {
  name: string
  short: string
  focus: string
  technologies: Technology[]
  projects: Project[]
}
const tech = (name: string, icon: IconType, practice: string): Technology => ({
  name,
  icon,
  practice,
})
const finance: Project = {
  name: 'Finance.ai',
  image: '/finance-ai.png',
  anchor: 'finance-ai',
  description:
    'Aplicação full-stack com agente que consulta transações e gera relatórios contextualizados.',
}
const wave: Project = {
  name: 'WavePass',
  image: '/wavepass-cover.webp',
  anchor: 'wavepass',
  description:
    'Projeto em equipe no SENAI: desenvolvi o backend, a autenticação e a integração de IA.',
}
const prism: Project = {
  name: 'PrismAI',
  image: '/PrismAI.png',
  anchor: 'prismai',
  description:
    'Em desenvolvimento: plataforma multimodal que integra agentes, ferramentas e modelos de IA.',
}
const churn: Project = {
  name: 'Customer Churn Analytics Pipeline',
  image: '/customer-churn.png',
  anchor: 'churn',
  description:
    'Pipeline de tratamento e análise de dados para modelagem de cancelamento.',
}
const pet: Project = {
  name: 'PetClassifier',
  image: '/pet-classifier.png',
  anchor: 'pet-classifier',
  description:
    'Rede neural em PyTorch para classificar imagens de cães e gatos.',
}
const aiExperiments: Project = {
  name: 'Projetos pessoais e experimentações',
  description:
    'Experimento agentes, bancos vetoriais, embeddings e modelos locais.',
}
const dataExperiments: Project = {
  name: 'Projetos pessoais de engenharia de dados',
  description:
    'Experimento pandas, PySpark, Databricks e arquitetura Medalhão.',
}
const containers: Project = {
  name: 'Projetos pessoais',
  description:
    'Crio ambientes com Docker Compose para aplicações backend e bancos PostgreSQL.',
}
const awsLab: Project = {
  name: 'Laboratório AWS — Container Deployment',
  description:
    'Publiquei uma imagem Docker no ECR e executei a aplicação em uma instância EC2.',
}
export const capabilities: Capability[] = [
  {
    name: 'Engenharia de Software',
    short: 'Software',
    focus:
      'Desenvolvo aplicações Full-Stack, APIs REST e arquiteturas de software com foco em organização, manutenção e evolução dos sistemas.',
    technologies: [
      tech('Java', FaJava, 'Desenvolvo serviços Java, como a API do WavePass.'),
      tech(
        'Spring Boot',
        SiSpring,
        'Desenvolvi a API REST, as regras de negócio e a autenticação do WavePass.',
      ),
      tech(
        'TypeScript',
        SiTypescript,
        'Utilizo tipagem no desenvolvimento de aplicações como o Finance.ai.',
      ),
      tech(
        'Node.js',
        SiNodedotjs,
        'Construo serviços com Express e exploro NestJS e Fastify para APIs estruturadas.',
      ),
      tech(
        'Python',
        SiPython,
        'Desenvolvo aplicações e automações e exploro APIs com FastAPI.',
      ),
      tech(
        'React',
        SiReact,
        'Construo interfaces com React e Next.js, como no Finance.ai.',
      ),
    ],
    projects: [finance, wave, prism],
  },
  {
    name: 'Engenharia de Dados',
    short: 'Dados',
    focus:
      'Desenvolvo pipelines ETL, processos de tratamento de dados e aplicações estruturadas em arquitetura Medalhão.',
    technologies: [
      tech(
        'Python',
        SiPython,
        'Desenvolvo pipelines e processos de transformação, como no projeto Churn.',
      ),
      tech(
        'pandas',
        SiPandas,
        'Utilizo para limpar, transformar e analisar dados no pipeline Churn.',
      ),
      tech(
        'PySpark',
        SiApachespark,
        'Utilizo em experimentos pessoais de processamento e transformação de dados.',
      ),
      tech(
        'Databricks',
        SiDatabricks,
        'Desenvolvo experimentos pessoais de engenharia de dados e arquitetura Medalhão.',
      ),
      tech(
        'SQL',
        FaDatabase,
        'Organizo e consulto dados estruturados, incluindo SQLite no projeto Churn.',
      ),
    ],
    projects: [churn, dataExperiments],
  },
  {
    name: 'Inteligência Artificial',
    short: 'IA',
    focus:
      'Desenvolvo agentes de IA e aplicações integradas a modelos de linguagem, com foco em orquestração, Tool Calling e arquiteturas RAG.',
    technologies: [
      tech(
        'LangChain',
        SiLangchain,
        'Crio agentes com Tool Calling e experimento embeddings, ChromaDB e Pinecone enquanto aprofundo estudos em RAG.',
      ),
      tech(
        'LangGraph',
        FaBrain,
        'Orquestro agentes e fluxos de execução em projetos pessoais.',
      ),
      tech(
        'Spring AI',
        SiSpring,
        'Integrei modelos de linguagem ao backend Java do assistente WavePass.',
      ),
      tech(
        'OpenAI',
        SiOpenai,
        'Exploro o consumo de modelos e APIs em aplicações de IA.',
      ),
      tech(
        'Groq',
        FaBrain,
        'Integro modelos de linguagem aos assistentes do Finance.ai e WavePass.',
      ),
      tech(
        'Ollama',
        SiOllama,
        'Executo modelos localmente usando os recursos da minha máquina e GPU.',
      ),
    ],
    projects: [finance, wave, prism, aiExperiments],
  },
  {
    name: 'Machine Learning',
    short: 'Machine Learning',
    focus:
      'Aplico fundamentos de regressão, classificação e redes neurais, aprofundando meus conhecimentos em treinamento e avaliação de modelos.',
    technologies: [
      tech(
        'Python',
        SiPython,
        'Desenvolvo experimentos de aprendizado de máquina nos projetos Churn e PetClassifier.',
      ),
      tech(
        'PyTorch',
        SiPytorch,
        'Construí e avaliei uma rede neural convolucional no PetClassifier.',
      ),
      tech(
        'scikit-learn',
        SiScikitlearn,
        'Utilizo para modelagem de cancelamento no projeto Churn.',
      ),
      tech(
        'pandas',
        SiPandas,
        'Preparo e transformo dados para análise e modelagem no Churn.',
      ),
    ],
    projects: [churn, pet],
  },
  {
    name: 'DevOps',
    short: 'DevOps',
    focus:
      'Desenvolvo ambientes conteinerizados e processos de implantação de aplicações, aprofundando minhas práticas de automação e infraestrutura.',
    technologies: [
      tech(
        'Docker',
        SiDocker,
        'Utilizo Dockerfile e Docker Compose para criar imagens, configurar ambientes e executar containers, incluindo builds multi-stage.',
      ),
      tech(
        'Git',
        SiGit,
        'Versiono código e organizo projetos e colaboração no GitHub.',
      ),
      tech(
        'Linux',
        SiLinux,
        'Configuro ambientes e executo serviços, como no laboratório de containers na AWS.',
      ),
    ],
    projects: [wave, containers, awsLab],
  },
  {
    name: 'Cloud Computing',
    short: 'Cloud',
    focus:
      'Exploro soluções de infraestrutura e implantação em AWS e Azure, com experiência prática em execução de containers na nuvem.',
    technologies: [
      tech(
        'AWS',
        SiAmazonwebservices,
        'Executei um container no EC2 com imagem publicada no ECR e estudo armazenamento no S3.',
      ),
      tech(
        'Azure',
        FaCloud,
        'Aprofundo conhecimentos em Virtual Machines e AI Foundry.',
      ),
      tech(
        'Vercel',
        SiVercel,
        'Utilizo para a implantação do frontend do Finance.ai.',
      ),
      tech(
        'Render',
        SiRender,
        'Utilizo para hospedar o backend do Finance.ai.',
      ),
    ],
    projects: [awsLab, finance],
  },
]
