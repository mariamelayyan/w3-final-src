import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"
gsap.registerPlugin(ScrollTrigger)
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
gsap.registerPlugin(DrawSVGPlugin)
import { SplitText } from "gsap/SplitText"
gsap.registerPlugin(SplitText)

if (document.querySelector(".hero")) {
    const timeline = gsap.timeline({ defaults: { duration: 0.8, ease: "power2.out" } })

    timeline
        .from(".hero h1", { y: -60, autoAlpha: 0 })
        .from(".hero p", { y: 30, autoAlpha: 0 }, "-=0.4")
        .fromTo(
            ".hero .btn",
            { scale: 0.8, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1 },
            "-=0.3"
        )
        .to(".hero .btn", {
            scale: 0.9,
            duration: 0.15,
            ease: "power1.in"
        })
        .to(".hero .btn", {
            scale: 1,
            duration: 0.2,
            ease: "back.out(2)"
        });
}

if (document.querySelector("#galerie")) {
    gsap.from(".parcours path", {
        drawSVG: 0,
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: ".parcours",
            start: "top 80%",
            end: "bottom 60%",
            scrub: 1,
            markers: true,
        }
    })
    gsap.from("#galerie a", {
        y: 30,
        autoAlpha: 0,
        stagger: 0.15,
        scrollTrigger: {
            trigger: "#galerie",
            start: "10% 80%",
            end: "90% 90%",
            toggleActions: "play none none reverse",
        },
    })
}

const titre = document.querySelector("h1")

if (document.querySelector("#galerie") && titre) {
    document.fonts.ready.then(() => {
        const decoupe = SplitText.create(titre, { type: "words, chars" })
        gsap.from(decoupe.chars, { 
            y: 15,
            autoAlpha: 0,
            stagger: 0.05,
        })
    })
}