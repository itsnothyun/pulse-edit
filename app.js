const panel = document.querySelector('.softbox-panel')
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (panel && finePointer && !reducedMotion) {
  panel.addEventListener('pointermove', (event) => {
    const bounds = panel.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    panel.style.setProperty('--light-x', `${x.toFixed(1)}%`)
    panel.style.setProperty('--light-y', `${y.toFixed(1)}%`)
  })
}
