/** Contato. Mesmo e-mail em todo lugar: contato, painel do recrutador, rodapé e JSON-LD (index.html). */
export const contact = {
  email: 'gustavo@gustavodev.dev',
  whatsappDisplay: '(63) 99111-4551',
  whatsappUrl: 'https://wa.me/5563991114551?text=Oi%20Gustavo',
}

/** CVs em PDF (public/), baixados pela história e pelo painel do recrutador. */
export const cvs = [
  { label: 'CV (PT)', longo: 'Currículo em português', href: '/cv-gustavo-lima.pdf', lang: 'pt-BR', language: 'português' },
  { label: 'CV (EN)', longo: 'Currículo em inglês', href: '/cv-gustavo-lima-en.pdf', lang: 'en', language: 'inglês' },
]

/** Redes, cada uma com o papel dela. Sem ícone oficial (LinkedIn): ícone de traço próprio. */
export const social = [
  { label: 'linkedin', rede: 'LinkedIn', handle: 'Gustavo Barbosa Lima', papel: 'Onde eu publico os textos de back-end e falo de carreira.', url: 'https://www.linkedin.com/in/gustavo-barbosa-lima-341886278' },
  { label: 'github', rede: 'GitHub', handle: 'Gustavo16378', papel: 'O código dos projetos, dos experimentos e dos estudos.', url: 'https://github.com/Gustavo16378', icone: 'github' },
  { label: 'instagram', rede: 'Instagram', handle: '@ogustavo_dev', papel: 'Os projetos em vídeo e os bastidores.', url: 'https://www.instagram.com/ogustavo_dev', icone: 'instagram' },
  { label: 'gdevtech', rede: 'Instagram', handle: '@gdevtech', papel: 'A página da GDEV TECH.', url: 'https://www.instagram.com/gdevtech', icone: 'instagram' },
]
