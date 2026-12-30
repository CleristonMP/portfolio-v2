import type { Skill } from './contracts';
export const skills: readonly Skill[] = [
  {
    id: 'java-spring',
    name: 'Java & Spring Boot',
    icon: 'server',
    editorial: {
      state: 'pending',
      pendingFields: ['proficiencyEvidence'],
    },
  },
  {
    id: 'react-typescript',
    name: 'React & TypeScript',
    icon: 'code',
    editorial: {
      state: 'pending',
      pendingFields: ['proficiencyEvidence'],
    },
  },
  {
    id: 'android-mobile',
    name: 'Android & Kotlin',
    icon: 'smartphone',
    editorial: {
      state: 'pending',
      pendingFields: ['proficiencyEvidence'],
    },
  },
  {
    id: 'javascript-node',
    name: 'JavaScript',
    icon: 'layers',
    editorial: {
      state: 'pending',
      pendingFields: ['proficiencyEvidence'],
    },
  },
  {
    id: 'sql-data',
    name: 'PostgreSQL & SQL',
    icon: 'database',
    editorial: {
      state: 'pending',
      pendingFields: ['proficiencyEvidence'],
    },
  },
  {
    id: 'software-architecture',
    name: 'Software Architecture',
    icon: 'book',
    editorial: {
      state: 'pending',
      pendingFields: ['proficiencyEvidence'],
    },
  },
];
