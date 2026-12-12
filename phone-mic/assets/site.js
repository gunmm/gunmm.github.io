const menus = [...document.querySelectorAll('header details')]
function closeMenus(except) {
  for (const menu of menus) if (menu !== except) menu.open = false
}
document.addEventListener('click', event => {
  const current = event.target.closest('header details')
  closeMenus(event.target.closest('a') ? null : current)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const open = menus.find(el => el.open)
    if (open) {
      closeMenus()
      open.querySelector('summary').focus()
    }
  }
})
document.addEventListener('focusin',event => closeMenus(event.target.closest('header details')))
const demo = document.querySelector('#demo')
if (demo?.showModal) {
  const slides = [...demo.querySelectorAll('.slide')]
  const tabs = [...demo.querySelectorAll('[data-slide]')]
  const setStep = index => {
    tabs.forEach((tab,i) => tab.setAttribute('aria-pressed', String(i === index)))
    slides.forEach((slide,i) => { slide.hidden = i !== index })
    demo.scrollTop = 0
  }
  document.querySelector('[data-demo]').addEventListener('click',event => {
    if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setStep(0)
    demo.showModal()
  })
  tabs.forEach((tab,i) => tab.addEventListener('click', () => setStep(i)))
  demo.querySelector('.dismiss').addEventListener('click', () => demo.close())
  demo.addEventListener('click',event => {if (event.target === demo) demo.close()})
}
