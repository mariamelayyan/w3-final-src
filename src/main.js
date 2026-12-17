import './style.css'
import './gsap.js'
import "./contact.js"
import "./galerie.js"
import './audio.js'

const interrupteur = document.querySelector(".theme-controller")

if (localStorage.getItem('theme') === 'dark') {
    interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
    if (interrupteur.checked) {
        localStorage.setItem('theme', 'dark')
    } else {
        localStorage.setItem('theme', 'light')
    }
})
