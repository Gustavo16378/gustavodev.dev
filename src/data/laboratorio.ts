/** O que ele constrói por gosto, sem cliente pedindo. */
export interface Experimento {
  id: 'buraco-negro' | 'cs2' | 'cardapio'
  tag: string
  titulo: string
  texto: string
  url?: string
}

export const laboratorio: Experimento[] = [
  {
    id: 'buraco-negro',
    tag: 'física · webgl · tempo real',
    titulo: 'Buraco negro no navegador',
    texto: 'Simulação que curva a luz em volta do buraco negro em tempo real, no estilo do Gargantua de Interestelar.',
    url: 'https://buraco-negro.pages.dev',
  },
  {
    id: 'cs2',
    tag: 'dados · próximo da fila',
    titulo: 'Analisador de demos do CS2',
    texto: 'Mapa de calor, replay das rodadas e perfil de cada jogador, lidos direto das demos.',
  },
  {
    id: 'cardapio',
    tag: 'produto · pedido pelo whatsapp',
    titulo: 'Cardápio digital',
    texto: 'Cardápio de cafeteria com pedido direto no WhatsApp, feito pro TORRA.',
    url: 'https://cardapio-torra.pages.dev',
  },
]
