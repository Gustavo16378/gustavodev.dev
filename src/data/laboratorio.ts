/** O que ele constrói por gosto, sem cliente pedindo. */
export interface Experimento {
  id: 'buraco-negro' | 'cardapio'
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
    id: 'cardapio',
    tag: 'produto · pedido pelo whatsapp',
    titulo: 'Cardápio digital',
    texto: 'Cardápio de cafeteria com pedido direto no WhatsApp, feito pro TORRA.',
    url: 'https://cardapio-torra.pages.dev',
  },
]
