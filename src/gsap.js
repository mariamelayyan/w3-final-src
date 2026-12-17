import { gsap } from "gsap";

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