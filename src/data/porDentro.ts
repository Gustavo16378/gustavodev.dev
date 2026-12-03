/** Projetos contados pelo lado técnico. O case com o resultado pro cliente fica no site da GDEV TECH. */
export interface ProjetoPorDentro {
  id: string
  nome: string
  selo: string
  linha: string
  camadas: { nome: string; valor: string }[]
  decisao: string
  numero: { valor: string; legenda: string }
  print: { desktop: string; celular: string; alt: string; legenda: string }
  extraCelular?: { src: string; alt: string }
  repo?: string
  caseUrl?: string
}

const dentro = (nome: string) => ({
  desktop: `/prints/dentro/${nome}-desktop-1200.webp`,
  celular: `/prints/dentro/${nome}-mobile-480.webp`,
})

export const porDentro: ProjetoPorDentro[] = [
  {
    id: 'capi',
    nome: 'Capi',
    selo: 'hackarun 2026 · 2º lugar entre 46 equipes',
    linha: 'App do Capim Dourado Shopping que liga a busca no celular à loja física. Fiquei no design e no desenvolvimento.',
    camadas: [
      { nome: 'tela', valor: 'PWA em React e TypeScript' },
      { nome: 'ia', valor: 'busca por texto, foto ou link' },
      { nome: 'api', valor: 'Cloudflare Pages Functions' },
      { nome: 'banco', valor: 'D1' },
    ],
    decisao: 'três painéis no mesmo app, um pro cliente, um pro lojista e um pro shopping, cada um vendo só o que é dele.',
    numero: { valor: '+600', legenda: 'testes automatizados' },
    print: { ...dentro('capi-ia'), alt: 'A assistente Capi procurando no shopping o produto de uma foto', legenda: 'a Capi procura nas lojas o produto de uma foto' },
    repo: 'https://github.com/Gustavo16378/capi-capim-dourado',
  },
  {
    id: 'arte-de-amar',
    nome: 'Arte de Amar',
    selo: 'projeto integrador · unitins · custo zero',
    linha: 'Site e painel da ONG que atende crianças e famílias, feito em grupo no Projeto Integrador de Sistemas de Informação da UNITINS, com Állany Miguel, Amanda Ribeiro, Cauã Coelho e Tallita Gabriela. Fiquei com o desenvolvimento.',
    camadas: [
      { nome: 'tela', valor: 'React, Vite e GSAP' },
      { nome: 'painel', valor: '/admin com login e auditoria' },
      { nome: 'api', valor: 'Cloudflare Pages Functions' },
      { nome: 'banco', valor: 'D1, no plano gratuito' },
    ],
    decisao: 'painel próprio em vez de um CMS pronto. Só os campos que a diretoria usa, sem nada pra aprender além disso.',
    numero: { valor: '359', legenda: 'testes, e só o domínio é pago' },
    print: { ...dentro('arte-de-amar-painel'), alt: 'Painel da diretoria da Arte de Amar com projetos, fotos e voluntários', legenda: 'painel da diretoria, com dados de exemplo' },
    repo: 'https://github.com/Gustavo16378/arte-de-amar',
  },
  {
    id: 'stewer',
    nome: 'Stewer Gabriel',
    selo: 'site, painel e app de agendamento',
    linha: 'Visagista que troca o conteúdo do site sozinho e organiza a agenda pelo app.',
    camadas: [
      { nome: 'app', valor: 'React Native com Expo' },
      { nome: 'api', valor: 'Quarkus, com JWT e 3 papéis' },
      { nome: 'banco', valor: 'PostgreSQL no Neon' },
      { nome: 'site', valor: 'React, painel com Pages Functions e D1' },
    ],
    decisao: 'site e agenda como sistemas separados no mesmo domínio. O site fica na Cloudflare, e a agenda tem API e banco próprios.',
    numero: { valor: '66', legenda: 'rotas na API da agenda' },
    print: { ...dentro('stewer-painel'), alt: 'Painel do site do Stewer Gabriel', legenda: 'painel do site e, no celular, o app da agenda' },
    extraCelular: { src: '/prints/dentro/stewer-app-mobile-480.webp', alt: 'App de agenda do Stewer no celular' },
    repo: 'https://github.com/Gustavo16378/stewer-agenda-api',
  },
]
