import '../sass/style.scss'

const counter = document.querySelector('.counter')
let count = 0

counter?.addEventListener('click', () => {
  count += 1
  counter.textContent = `Счётчик: ${count}`
})
