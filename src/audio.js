import musiqueUrl from './assets/audio/soundza-dark-dungeon-ambience.mp3'
import clicUrl from './assets/audio/soundza-button-tick.mp3'

const bouton = document.querySelector('#bouton-son')
const icone = bouton.querySelector('span')
const musique = new Audio(musiqueUrl)
const clic = new Audio(clicUrl)
musique.loop = true

bouton.addEventListener('click', () => {
    clic.play()
    if (musique.paused) {
        musique.play()
        icone.className = 'icon-volume-2'
        bouton.setAttribute('aria-label', 'Couper la musique')
    } else {
        musique.pause()
        icone.className = 'icon-volume-off'
        bouton.setAttribute('aria-label', 'Activer la musique')
    }
})