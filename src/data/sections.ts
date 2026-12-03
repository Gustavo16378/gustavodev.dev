export type SectionId =
  | 'abertura'
  | 'gdev'
  | 'historia'
  | 'textos'
  | 'por-dentro'
  | 'laboratorio'
  | 'stack'
  | 'redes'
  | 'contato'

export interface SectionInfo {
  id: SectionId
  /** Rótulo em minúsculas mostrado no HUD e no menu. */
  label: string
  /** Aparece na navegação do topo no computador (a partir de 1280 px, onde ela substitui o botão menu). */
  nav?: boolean
  /** Seção de fundo claro: o HUD troca de cor junto quando ela está no meio da tela. */
  clara?: boolean
}

export const sections: SectionInfo[] = [
  { id: 'abertura', label: 'abertura' },
  { id: 'gdev', clara: true, label: 'GDEV TECH', nav: true },
  { id: 'historia', label: 'história', nav: true },
  { id: 'textos', clara: true, label: 'blog', nav: true },
  { id: 'por-dentro', label: 'por dentro', nav: true },
  { id: 'laboratorio', clara: true, label: 'laboratório', nav: true },
  { id: 'stack', label: 'stack', nav: true },
  { id: 'redes', clara: true, label: 'redes', nav: true },
  { id: 'contato', label: 'contato', nav: true },
]

export const sectionIndex = (id: SectionId): number => sections.findIndex((s) => s.id === id)

export const pad2 = (n: number): string => String(n).padStart(2, '0')
