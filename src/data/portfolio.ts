export const profile = {
  name: 'Vinícius Alkimin',
  fullName: 'Vinícius Gonçalves Alkimin',
  role: 'Engenheiro de Software',
  specialty: 'Backend Java & Go',
  location: 'São Paulo, Brasil',
  email: 'viniciusg_alkimin@hotmail.com',
  phone: '(11) 96424-8736',
  whatsapp: '5511964248736',
  github: 'https://github.com/viniciusalkimin',
  linkedin: 'https://www.linkedin.com/in/viniciusalkimin/',
  cv: '/files/Curriculo_Vinicius_Alkimin_2026.pdf',
  site: 'https://viniciusalkimin.github.io',
  legacy: '/legacy/index.html',
  summary:
    'Engenheiro de Software com experiência no desenvolvimento, evolução e sustentação de aplicações backend e plataformas web. Atua principalmente com Java, Spring Framework, Go, cloud e arquitetura de microsserviços.',
  bio: [
    'Vivência em ambientes de produto e consultoria, com desenvolvimento de APIs REST, integração entre serviços, processamento assíncrono, modernização de aplicações legadas e trabalho com bancos de dados relacionais e NoSQL.',
    'Experiência em AWS, Microsoft Azure, CI/CD, observabilidade (Datadog, New Relic, Grafana, Kibana e OpenTelemetry), IA generativa, arquitetura hexagonal e práticas de engenharia de software voltadas à qualidade, escalabilidade, disponibilidade e confiabilidade.',
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: 'Mercado Livre',
    role: 'Engenheiro de Software',
    period: '08/2024 — 12/2026',
    current: true,
    summary:
      'Atuação no projeto de Proximity Delivery, área de alta criticidade voltada à operação de sellers, com integrações de big sellers e sustentação de sistemas em produção.',
    highlights: [
      'Desenvolvimento backend com Java, Go e Python sobre a plataforma proprietária Fury para cloud, infraestrutura e armazenamento de dados.',
      'Integrações com serviços de dados e otimização de performance, com foco em escalabilidade, alta disponibilidade e confiabilidade.',
      'Modernização da arquitetura da plataforma de Proximity Delivery, com redução de 2% nos cancelamentos automáticos de pedidos.',
      'Implementação de métricas e monitoramento no Datadog para observabilidade e acompanhamento da saúde dos serviços.',
      'Uso de IA generativa e execuções agênticas (agentic workflows) no desenvolvimento de software com GitHub Copilot, Cursor, Codex e Claude Code.',
    ],
    stack: ['Java', 'Go', 'Python', 'Fury', 'Datadog', 'IA generativa'],
  },
  {
    company: 'Deal Technologies',
    role: 'Analista de Desenvolvimento Pleno',
    period: '11/2022 — 07/2024',
    summary:
      'Atuação em projetos para Veloe e B3, desenvolvendo aplicações Java e Spring Framework em ambientes AWS e Microsoft Azure.',
    highlights: [
      'Soluções com arquitetura de microsserviços e arquitetura hexagonal, aplicando princípios SOLID e APIs REST.',
      'Utilização de Azure DevOps em processos de integração contínua.',
      'Trabalho com bancos relacionais e NoSQL: Amazon RDS, Oracle, SQL Server, DynamoDB e DocumentDB.',
      'Comunicação assíncrona por meio de Amazon SQS e SNS.',
    ],
    stack: ['Java', 'Spring Framework', 'AWS', 'Azure', 'Azure DevOps', 'SQS', 'SNS'],
  },
  {
    company: 'Serasa Experian',
    role: 'Analista de Desenvolvimento Júnior',
    period: '04/2022 — 10/2022',
    summary:
      'Atuação no CORE da empresa, na divisão de dívidas (inclusão, consulta e exclusão), com suporte a incidentes e sustentação.',
    highlights: [
      'Desenvolvimento de aplicações Java e Spring Framework em ambiente AWS.',
      'Modernização de aplicações legadas Java, migrando sistemas monolíticos com JSP e Servlets, executados em IBM WebSphere on-premises, para arquitetura de microsserviços em cloud AWS.',
      'Orquestração de contêineres via Rancher e automação de processos com Jenkins Pipelines.',
    ],
    stack: ['Java', 'Spring Framework', 'AWS', 'Rancher', 'Jenkins', 'WebSphere'],
  },
  {
    company: 'Solutis Tecnologia',
    role: 'Analista de Desenvolvimento Júnior',
    period: '08/2021 — 04/2022',
    summary:
      'Participação em programa de treinamento com foco em Java, Spring Framework, Spring Boot, Spring Batch e Hibernate.',
    highlights: [
      'Contato com os padrões e a stack tecnológica do Santander, incluindo Jab Arsenal, DevOps (pipelines e Jenkins), cloud services (OpenShift e Azure) e arquitetura de microsserviços.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Batch', 'Hibernate', 'OpenShift', 'Azure'],
  },
];

export const earlierExperience = [
  { role: 'Especialista de Produtos', company: 'Golden Distribuidora', period: '2018 — 2021' },
  { role: 'Analista de Pesquisa de Mercado', company: 'Coleção Indústria e Comércio', period: '2016 — 2018' },
  { role: 'Assistente de Produtos', company: 'Alcatéia Engenharia de Sistemas', period: '2015 — 2016' },
  { role: 'Analista de Suporte', company: 'Blocktime Tecnologia', period: '2014 — 2015' },
];

export const stackGroups = [
  {
    title: 'Linguagens',
    items: ['Java', 'Go', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Backend & Frameworks',
    items: [
      'Spring Framework',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Batch',
      'Spring Data',
      'Hibernate',
    ],
  },
  {
    title: 'Arquitetura & APIs',
    items: [
      'Microsserviços',
      'Arquitetura Hexagonal',
      'APIs REST',
      'Integração entre sistemas',
      'SOLID',
      'BFF',
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Microsoft Azure', 'Azure DevOps', 'Jenkins', 'Rancher', 'OpenShift', 'Fury'],
  },
  {
    title: 'Mensageria & Dados',
    items: [
      'Apache Kafka',
      'RabbitMQ',
      'Amazon SQS',
      'Amazon SNS',
      'DynamoDB',
      'DocumentDB',
      'MongoDB',
      'PostgreSQL',
      'Oracle',
      'SQL Server',
    ],
  },
  {
    title: 'Observabilidade & IA',
    items: [
      'Datadog',
      'New Relic',
      'Grafana',
      'Kibana',
      'OpenTelemetry',
      'GitHub Copilot',
      'Cursor',
      'Codex',
      'Claude Code',
    ],
  },
];

export const education = [
  {
    course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    institution: 'Universidade Estácio de Sá',
    period: 'Concluído em 2022',
  },
  {
    course: 'Técnico em Informática / Desenvolvimento de Sistemas',
    institution: 'ETEC Jorge Street',
    period: 'Concluído em 2013',
  },
];

export const courses = [
  'Formação Java e Orientação a Objetos',
  'Formação Spring Framework',
  'Formação Java e Spring Boot',
  'Formação Engenharia de Software',
  'Formação Aprofunde em Java com Arquitetura e Padrões de Projeto',
  'Formação Aprofunde em Java com Arquitetura de Microsserviços, Spring e RabbitMQ',
  'Formação Modelagem de Dados',
  'Formação Aprenda a Programar em JavaScript com Foco no Back-end',
  'Cisco CCNA 5.0 Routing and Switching',
];

export const navigation = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Stack', href: '#stack' },
  { label: 'Formação', href: '#formacao' },
  { label: 'Contato', href: '#contato' },
];
