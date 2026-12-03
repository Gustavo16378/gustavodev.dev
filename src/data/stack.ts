/** Stack por grupo, com a logo de cada tecnologia (public/icones/, pintada na cor da marca pelo IconeTech). Sem ícone: marcador âmbar. */
export interface ItemStack {
  nome: string
  detalhe?: string
  icone?: string
}

export const stackGroups: { label: string; items: ItemStack[] }[] = [
  {
    label: 'front',
    items: [
      { nome: 'React', detalhe: 'com Vite', icone: 'react' },
      { nome: 'TypeScript', icone: 'typescript' },
      { nome: 'JavaScript', icone: 'javascript' },
      { nome: 'Tailwind CSS', icone: 'tailwindcss' },
      { nome: 'GSAP', detalhe: 'animação e rolagem', icone: 'gsap' },
    ],
  },
  {
    label: 'back',
    items: [
      { nome: 'Java', detalhe: '17, 21 e 25', icone: 'java' },
      { nome: 'Spring Boot', icone: 'springboot' },
      { nome: 'Quarkus', detalhe: 'com Panache', icone: 'quarkus' },
      { nome: 'Node.js', icone: 'nodedotjs' },
      { nome: 'APIs REST', detalhe: 'JWT e OAuth' },
    ],
  },
  {
    label: 'dados e filas',
    items: [
      { nome: 'PostgreSQL', icone: 'postgresql' },
      { nome: 'MySQL', icone: 'mysql' },
      { nome: 'Cloudflare D1', icone: 'cloudflare' },
      { nome: 'JPA e Hibernate', icone: 'hibernate' },
      { nome: 'Flyway', detalhe: 'migrações', icone: 'flyway' },
      { nome: 'RabbitMQ', detalhe: 'mensageria', icone: 'rabbitmq' },
    ],
  },
  {
    label: 'mobile',
    items: [
      { nome: 'React Native', icone: 'react' },
      { nome: 'Expo', detalhe: 'celular e web', icone: 'expo' },
    ],
  },
  {
    label: 'infra e deploy',
    items: [
      { nome: 'Docker', icone: 'docker' },
      { nome: 'Cloudflare', detalhe: 'Pages, Workers e D1', icone: 'cloudflare' },
      { nome: 'GitHub Actions', detalhe: 'CI/CD', icone: 'githubactions' },
      { nome: 'Render e Neon', icone: 'render' },
      { nome: 'Git', icone: 'git' },
    ],
  },
  {
    label: 'qualidade e arquitetura',
    items: [
      { nome: 'JUnit', icone: 'junit5' },
      { nome: 'Testes E2E', detalhe: 'Playwright' },
      { nome: 'SOLID e Clean Code' },
      { nome: 'DDD' },
      { nome: 'Microsserviços' },
    ],
  },
  {
    label: 'ferramentas',
    items: [
      { nome: 'Figma', icone: 'figma' },
      { nome: 'Swagger e Postman', icone: 'swagger' },
      { nome: 'Claude Code e MCP', detalhe: 'IA no dia a dia', icone: 'claude' },
    ],
  },
  {
    label: 'idiomas',
    items: [
      { nome: 'Português', detalhe: 'nativo' },
      { nome: 'Inglês', detalhe: 'B2' },
    ],
  },
]
