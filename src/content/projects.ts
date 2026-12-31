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
      pt: 'Sistema para registrar laudos de equipamentos e consultar datas de inspeção e validade. Desenvolvi a aplicação e a importação de registros do Excel.',
      en: 'A system for recording equipment inspection reports and checking inspection dates and report validity. I built the application and implemented Excel imports.',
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
  steps: [
    {
      title: { pt: 'O problema', en: 'The problem' },
      body: {
        pt: 'A empresa precisava registrar laudos de equipamentos e permitir que os clientes consultassem as datas de inspeção e a validade dos laudos.',
        en: 'The company needed to record equipment inspection reports and let customers check inspection dates and report validity.',
      },
    },
    {
      title: { pt: 'Minha responsabilidade', en: 'My role' },
      body: {
        pt: 'Desenvolvi a aplicação sozinho, da interface em React ao backend em Java com Spring Boot. Também integrei os dados que a empresa já usava.',
        en: 'I built the application independently, from the React interface to the Java and Spring Boot backend. I also integrated the company’s existing data.',
      },
    },
    {
      title: { pt: 'Decisões técnicas', en: 'Technical decisions' },
      body: {
        pt: 'Usei Apache POI para importar os registros das planilhas Excel da empresa. Tratei buscas vazias e outros casos de borda na consulta e corrigi falhas na atualização de cadastros de usuários.',
        en: 'I used Apache POI to import records from the company’s Excel spreadsheets. I handled empty searches and other search edge cases and fixed errors when updating user profiles.',
      },
    },
    {
      title: { pt: 'Resultado', en: 'Outcome' },
      body: {
        pt: 'O sistema reúne os laudos em um só lugar. Com o código de rastreio ou o número de série, o cliente pode consultar a data da inspeção e a validade do laudo.',
        en: 'The system brings inspection reports together in one place. Customers can use a tracking code or serial number to check the inspection date and report validity.',
      },
    },
  ] satisfies readonly { title: LocalizedText; body: LocalizedText }[],
  disclosure: {
    pt: 'Projeto comercial desenvolvido para uma empresa do setor de engenharia elétrica. O código-fonte permanece privado. As capturas são apresentadas com autorização da empresa e utilizam dados de clientes, equipamentos e assinaturas exclusivamente demonstrativos.',
    en: "Commercial project developed for an electrical engineering company. The source code remains private. Screenshots are shared with the company's permission and contain sample customer data, equipment records, and signatures used exclusively for demonstration purposes.",
  } satisfies LocalizedText,
} as const;
