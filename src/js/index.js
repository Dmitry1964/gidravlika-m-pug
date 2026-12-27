import '../sass/style.scss'
import './banner.js'
import './banner-footer.js'

const counter = document.querySelector('.counter')
let count = 0

counter?.addEventListener('click', () => {
  count += 1
  counter.textContent = `Счётчик: ${count}`
})
