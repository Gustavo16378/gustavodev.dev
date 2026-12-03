import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import { Grain } from './components/Grain'
import { Cursor } from './components/Cursor'
import { BarraRolagem } from './components/BarraRolagem'

const root = document.getElementById('root')
if (!root) throw new Error('#root não encontrado')

// A home é uma página só; /blog e /blog/<slug> são o blog; qualquer outro caminho é a página de não encontrado.
const isHome = ['/', '/index.html'].includes(window.location.pathname)
const isBlog = /^\/blog(\/|$)/.test(window.location.pathname)

// Cada página baixa só o código dela: quem abre um artigo não carrega as animações da home, e a home não
// carrega o leitor do blog. O HTML de cada página já pede o pedaço certo com modulepreload (scripts/paginas-blog.ts),
// então separar não cria uma espera a mais.
const App = lazy(() => import('./App'))
const BlogApp = lazy(() => import('./components/blog/Blog').then((m) => ({ default: m.BlogApp })))
const NotFound = lazy(() => import('./components/NotFound').then((m) => ({ default: m.NotFound })))

// O preloader estático do index.html: na home o Preloader o substitui; nas outras páginas ele só sai.
if (!isHome) document.getElementById('boot')?.remove()

createRoot(root).render(
  <StrictMode>
    <Suspense fallback={null}>
      {isHome ? (
        <App />
      ) : (
        <>
          {isBlog ? <BlogApp /> : <NotFound />}
          <Grain />
          <Cursor />
        </>
      )}
    </Suspense>
    <BarraRolagem />
  </StrictMode>,
)
