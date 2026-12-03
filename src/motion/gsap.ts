import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Só os plugins que o site usa. Draggable, Inertia e Observer eram do palco de projetos antigo e saíram
// com ele: juntos pesavam uns 25 KB comprimidos no carregamento do celular.
gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }
