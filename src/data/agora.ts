/**
 * Painel "agora" da abertura. É o que deixa o site vivo: atualizar aqui quando o foco mudar.
 * O último commit é lido da API pública do GitHub; se ela falhar, o painel mostra só estas linhas.
 */
export const agora: { rotulo: string; texto: string }[] = [
  { rotulo: 'construindo', texto: 'portais para câmaras municipais' },
  { rotulo: 'escrevendo', texto: 'o padrão outbox na prática' },
  { rotulo: 'estudando', texto: 'tráfego pago e Google Ads' },
]

export const githubUser = 'Gustavo16378'
