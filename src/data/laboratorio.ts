/** O que ele constrói por gosto, sem cliente pedindo. */
export interface Experimento {
  id: 'buraco-negro' | 'cs2' | 'coado'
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
  },
  {
    id: 'cs2',
    tag: 'dados · próximo da fila',
    titulo: 'Analisador de demos do CS2',
    texto: 'Mapa de calor, replay das rodadas e perfil de cada jogador, lidos direto das demos.',
  },
  {
    id: 'coado',
    tag: 'produto · saas',
    titulo: 'Coado',
    texto: 'Cardápio digital pra cafeterias. Começou no cardápio do TORRA e virou produto.',
  },
]
