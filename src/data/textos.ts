/**
 * Textos técnicos (a parte de blog). Por enquanto só a vitrine da home: cada texto ganha a própria página quando
 * for publicado, a partir dos posts de arquitetura do LinkedIn. `url` vazio = ainda sem página.
 */
export interface Texto {
  tema: string
  titulo: string
  resumo?: string
  url?: string
  emBreve?: boolean
}

export const destaque: Texto = {
  tema: 'concorrência · banco de dados',
  titulo: 'Dois clientes, o mesmo horário: como a agenda decide quem fica',
  resumo:
    'O que acontece quando duas pessoas marcam o mesmo horário no mesmo segundo, e o que eu coloquei na API da agenda pra só uma delas conseguir.',
}

export const outros: Texto[] = [
  { tema: 'transação', titulo: 'O pedido salvou e o estoque não' },
  { tema: 'idempotência', titulo: 'Quando o cliente clica duas vezes em pagar' },
  { tema: 'mensageria', titulo: 'Mensagem que some no caminho entre dois sistemas' },
  { tema: 'outbox', titulo: 'Salvar e avisar sem perder nenhum dos dois', emBreve: true },
]
