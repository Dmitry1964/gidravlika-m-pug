import Swiper from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const bannerSliders = document.querySelectorAll('.banner_swiper')

bannerSliders.forEach((slider) => {
  new Swiper(slider, {
    modules: [Autoplay, Pagination],
    loop: true,
    speed: 800,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: slider.querySelector('.swiper-pagination'),
      clickable: true,
    },
  })
})
