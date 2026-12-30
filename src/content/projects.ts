import { media } from './media';
import type { LocalizedText, Project } from './contracts';

// Only confirmed technologies are published; unresolved stacks stay absent.
export const projects: readonly Project[] = [
  {
    slug: 'reports-registry',
    title: 'Reports Registry',
    category: {
      pt: 'Projeto comercial',
      en: 'Commercial project',
    },
    description: {
      pt: 'Uma empresa de engenharia elétrica precisava registrar laudos de equipamentos e permitir que seus clientes consultassem datas de inspeção e validade. Desenvolvi o sistema sozinho e implementei a importação de laudos por planilhas Excel.',
      en: 'An electrical engineering company needed to record equipment inspection reports and let clients check inspection dates and report validity. I built the system on my own and implemented report imports from Excel spreadsheets.',
    },
    image: media.reportsCover,
    nature: 'commercial',
    functionalStatus: 'implemented',
    codeVisibility: 'private',
    editorial: {
      state: 'pending',
      pendingFields: ['finalEditorialReview'],
    },
    stack: [
      'Java',
      'Spring Boot',
      'React',
      'JavaScript',
      'Apache POI',
      'Heroku',
    ],
  },
  {
    slug: 'audience-counter',
    title: 'Audience-Counter',
    category: {
      pt: 'Aplicativo Android publicado',
      en: 'Published Android app',
    },
    description: {
      pt: 'O app permite contar pessoas diretamente ou por fileiras e consultar contagens salvas. Desenvolvi o app Android sozinho em Kotlin, com assistência parcial do Gemini. Está disponível na Google Play.',
      en: 'The app lets users count people directly or by row and review saved counts. I built the Android app on my own in Kotlin, with partial assistance from Gemini. It is available on Google Play.',
    },
    image: media.audienceCover,
    nature: 'own-product',
    functionalStatus: 'published',
    codeVisibility: 'public',
    editorial: {
      state: 'pending',
      pendingFields: ['finalEditorialReview'],
    },
    stack: ['Kotlin'],
    platforms: ['Android'],
    links: {
      repository: {
        url: 'https://github.com/CleristonMP/audience-counter',
        verification: 'confirmed',
      },
      store: {
        url: 'https://play.google.com/store/apps/details?id=com.cmp.audiencecounter',
        verification: 'confirmed',
      },
    },
  },
  {
    slug: 'webmatriculas',
    title: 'Web Matrículas',
    category: {
      pt: 'Sistema independente • não implantado',
      en: 'Independent project • not deployed',
    },
    description: {
      pt: 'O sistema reúne a gestão de matrículas, alunos e turmas escolares. Fiz a análise e modelei o sistema em UML antes de implementá-lo sozinho, sem assistência de IA. O sistema não entrou em operação na escola.',
      en: 'The system brings school enrollment, student and class management together. I analyzed, modeled and built it on my own, using UML before coding and working without AI assistance. The system was not put into operation at the school.',
    },
    image: media.enrollmentCover,
    nature: 'independent',
    functionalStatus: 'not-deployed',
    codeVisibility: 'public',
    editorial: {
      state: 'pending',
      pendingFields: ['finalEditorialReview'],
    },
    stack: [
      'Java',
      'Spring Boot',
      'React',
      'JavaScript',
      'TypeScript',
      'PostgreSQL',
    ],
    links: {
      repository: {
        url: 'https://github.com/CleristonMP/web-matriculas-api',
        verification: 'confirmed',
      },
    },
  },
  {
    slug: 'dscommerce',
    title: 'DS Commerce',
    category: {
      pt: 'Projeto educacional',
      en: 'Educational project',
    },
    description: {
      pt: 'O projeto educacional reproduz o percurso de uma loja virtual, do catálogo ao carrinho. Implementei o projeto seguindo integralmente a Formação Desenvolvedor Moderno, da DevSuperior, sem adaptações próprias. Integração de pagamentos não implementada.',
      en: 'This educational project recreates an online shopping flow from catalog to cart. I implemented it by following DevSuperior’s Formação Desenvolvedor Moderno in full, without my own adaptations. Payment integration was not implemented.',
    },
    image: media.commerceCover,
    nature: 'educational',
    functionalStatus: 'implemented',
    codeVisibility: 'public',
    editorial: {
      state: 'pending',
      pendingFields: ['finalEditorialReview'],
    },
    stack: [
      'Java',
      'Spring Boot',
      'React',
      'JavaScript',
      'TypeScript',
      'PostgreSQL',
    ],
    links: {
      backendRepository: {
        url: 'https://github.com/CleristonMP/dscommerce',
        verification: 'confirmed',
      },
      frontendRepository: {
        url: 'https://github.com/CleristonMP/dscommerce-frontend',
        verification: 'confirmed',
      },
    },
  },
];

// Explicit editorial grouping; both viewports consume these same records.
export const featuredProjects = projects.filter((project) =>
  ['reports-registry', 'audience-counter', 'webmatriculas'].includes(
    project.slug,
  ),
);
export const secondaryProjects = projects.filter(
  (project) => project.slug === 'dscommerce',
);

export const reportsRegistryCase = {
  id: 'reports-registry-case',
  image: media.reportsImport,
  category: {
    pt: 'Projeto comercial · Código privado',
    en: 'Commercial project · Private source code',
  } satisfies LocalizedText,
  context: {
    pt: 'Desenvolvi individualmente um sistema para registrar laudos de equipamentos e permitir a consulta de validade e datas de inspeção.',
    en: 'I independently developed a system for recording equipment inspection reports and checking validity and inspection dates.',
  } satisfies LocalizedText,
  technologies: {
    pt: 'Java, Spring Boot, React, JavaScript, Apache POI e Heroku.',
    en: 'Java, Spring Boot, React, JavaScript, Apache POI and Heroku.',
  } satisfies LocalizedText,
  implementation: {
    pt: 'Utilizei Apache POI para ler planilhas Excel e importar registros de laudos. O projeto também envolveu corrigir erros na atualização de usuários e tratar casos de borda nas buscas, incluindo buscas vazias. Essas experiências ampliaram meu aprendizado em importação de dados e tratamento de erros.',
    en: 'I used Apache POI to read Excel spreadsheets and import inspection report records. The project also involved fixing user update errors and handling search edge cases, including empty searches. These experiences strengthened my understanding of data imports and error handling.',
  } satisfies LocalizedText,
  disclosure: {
    pt: 'Projeto comercial desenvolvido para uma empresa do setor de engenharia elétrica. O código-fonte permanece privado. As capturas são apresentadas com autorização da empresa e utilizam dados de clientes, equipamentos e assinaturas exclusivamente demonstrativos.',
    en: "Commercial project developed for an electrical engineering company. The source code remains private. Screenshots are shared with the company's permission and contain sample customer data, equipment records, and signatures used exclusively for demonstration purposes.",
  } satisfies LocalizedText,
} as const;
