import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"
import capture1 from './assets/images/capture-1.webp'
import capture2 from './assets/images/capture-2.webp'
import capture3 from './assets/images/capture-3.webp'
import capture4 from './assets/images/capture-4.webp'
import capture5 from './assets/images/capture-5.webp'
import capture6 from './assets/images/capture-6.webp'

if (document.querySelector("#galerie")) {
    document.querySelector('#capture-1').href = capture1
    document.querySelector('#capture-2').href = capture2
    document.querySelector('#capture-3').href = capture3
    document.querySelector('#capture-4').href = capture4
    document.querySelector('#capture-5').href = capture5
    document.querySelector('#capture-6').href = capture6

    const galerie = new PhotoSwipeLightbox({
        gallery: "#galerie",
        children: "a",
        pswpModule: () => import('photoswipe')
    })

    galerie.init()
}