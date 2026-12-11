import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches) {
	motion.add("(prefers-reduced-motion: no-preference)", () => {
		const progress = document.querySelector("#scroll-progress");

		if (progress instanceof HTMLElement) {
			gsap.set(progress, { transformOrigin: "left center", scaleX: 0 });
			gsap.to(progress, {
				scaleX: 1,
				ease: "none",
				scrollTrigger: {
					trigger: document.documentElement,
					start: "top top",
					end: "bottom bottom",
					scrub: true,
				},
			});
		}

		const homeHero = document.querySelector("[data-home-hero]");
		if (homeHero) {
			const introItems = homeHero.querySelectorAll("[data-home-intro]");
			gsap.timeline({ defaults: { ease: "power2.out" } })
				.from(homeHero.querySelector("img"), { scale: 1.06, opacity: 0.55, duration: 1.2 })
				.from(introItems, { y: 28, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.75");
		}

		const innerHeader = document.querySelector("[data-page-header]");
		if (innerHeader) {
			gsap.from(innerHeader.querySelectorAll("p, h1"), {
				y: 20,
				opacity: 0,
				duration: 0.65,
				stagger: 0.1,
				ease: "power2.out",
			});
		}

		document.querySelectorAll(".reveal").forEach((element) => {
			gsap.from(element, {
				y: 36,
				opacity: 0,
				duration: 0.7,
				ease: "power2.out",
				scrollTrigger: {
					trigger: element,
					start: "top 88%",
					toggleActions: "play none none none",
				},
			});
		});

		return () => {
			ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
		};
	});
}
