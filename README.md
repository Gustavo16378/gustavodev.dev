# gustavodev.dev

Site pessoal de Gustavo Barbosa Lima, desenvolvedor full-stack em Palmas (TO). Mostra como eu construo: os textos que escrevo, os projetos pelo lado técnico, o que eu faço por gosto, a stack, a história e o currículo pra recrutador. Quem quer contratar um projeto vai pra [GDEV TECH](https://gdevtech.com.br).

No ar em **[gustavodev.dev](https://gustavodev.dev)**.

## O que tem no site

| Seção | O que mostra |
|---|---|
| Abertura | Nome, foto e os dois caminhos principais (textos e projetos por dentro) |
| Blog | Os textos publicados no LinkedIn, com o mais lido em destaque e os mais recentes em cards |
| Por dentro | Capi, Arte de Amar e Stewer pelo lado técnico: camadas, a decisão que mais pesou e o número que mostra o cuidado |
| Laboratório | O que eu faço sem cliente pedindo (buraco negro em tempo real e cardápio digital) |
| Stack | As tecnologias por grupo, com a logo de cada uma na cor da marca |
| GDEV TECH | A empresa, as frentes de serviço e o link pro site dela |
| História | Do hardware aos 13 anos até a GDEV TECH, com os currículos em PDF |
| Redes | LinkedIn, GitHub e Instagram, cada um com o seu papel |
| Contato | E-mail e WhatsApp |

Fora da home:

- `/blog`: todos os textos, com filtro por tema.
- `/blog/<texto>`: a página de cada texto, com capa, tempo de leitura e o link pra conversa no LinkedIn.
- Painel do recrutador: abre pelo botão "recrutador?" e junta a stack, a experiência, o contato e os currículos num lugar só.

## Stack

- React 18, TypeScript e Vite
- Tailwind CSS 4, com as cores só em `src/styles/tokens.css`
- GSAP (ScrollTrigger, Observer, Draggable e Inertia) e Lenis
- Fontes servidas pelo próprio site: Tanker (títulos), Synonym (texto) e Commit Mono
- Playwright nos testes de ponta a ponta, em desktop e em celular
- Cloudflare Pages

## Rodando

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # checa os tipos, gera o dist/, as páginas do blog e o sitemap
npm run preview    # serve o dist/ como em produção
npm run test:e2e   # testes de ponta a ponta (sobe o preview sozinho)
```

## Onde está cada coisa

```
src/
  data/             o conteúdo de cada seção; pra atualizar o site, quase sempre basta mexer aqui
    blog.ts         os textos do blog (corpo, capa, temas, data e link do post no LinkedIn)
    porDentro.ts    os projetos contados pelo lado técnico
    laboratorio.ts  os experimentos
    stack.ts        as tecnologias por grupo
    sections.ts     a ordem das seções e quais têm fundo claro
  components/       um arquivo por seção, mais HUD, menu, painel do recrutador, faixas e fundos
    blog/           a lista, a página de cada texto e a capa desenhada em código
  motion/           GSAP, Lenis e a entrada das seções ao rolar (useReveal.ts)
  styles/           tokens de cor, fontes e estilos globais (tema claro, fundos, hover)
scripts/
  paginas-blog.ts   plugin do build: HTML de /blog e de cada texto, e o sitemap
public/             fontes, fotos, prints, ícones, personagem, CVs, og.png e robots.txt
tests/e2e/          testes da home e do blog
```

## Como algumas coisas funcionam

- **Seções claras:** blog, laboratório, GDEV TECH e redes usam a classe `.secao-clara`, que troca a paleta só dentro da seção. O topo e o rodapé do HUD mudam de cor sozinhos conforme a seção que está embaixo deles.
- **Animações:** os atributos no HTML dizem o que anima (`data-titulo`, `data-revelar`, `data-parallax`, `data-contar`, `data-pop`) e o `useReveal` liga tudo. Com movimento reduzido no aparelho, nada se mexe e tudo já aparece no lugar.
- **Novo texto no blog:** é um item a mais em `src/data/blog.ts`. A página, a capa, a entrada no sitemap e a prévia de link saem no build.
- **Tamanho das seções:** títulos e espaçamentos acompanham a altura da tela, então cada seção cabe numa tela de notebook.

## Testes e deploy

- O GitHub Actions roda o build e os testes de ponta a ponta (desktop e celular) a cada push. Se algum falhar, o commit fica vermelho.
- Cloudflare Pages, projeto `meu-portifolio`: build `npm run build`, saída `dist`. A branch `main` responde em gustavodev.dev, e cada branch ganha uma prévia própria.

Os originais em alta (prints, poses do personagem, vídeos e fotos) ficam fora do repositório, em `C:\Users\Gustavo\Documents\gustavodev-originais`.
