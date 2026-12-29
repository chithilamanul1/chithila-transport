export function scrollToSection(id: string, smooth = true) {
  const target = document.getElementById(id)
  if (!target) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: smooth && !still ? 'smooth' : 'auto', block: 'start' })
}
