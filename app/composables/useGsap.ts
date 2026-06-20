// Composable para importar GSAP de forma segura en SSR.
// GSAP sólo puede ejecutarse en el cliente (browser), por lo que
// se importa dinámicamente dentro de onMounted.

export const useGsap = async () => {
  if (import.meta.server) return null

  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  gsap.registerPlugin(ScrollTrigger)

  return { gsap, ScrollTrigger }
}
