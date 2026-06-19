import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add("(prefers-reduced-motion: no-preference)", () => {
	const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
	const sectionTriggers: ScrollTrigger[] = [];
	const sectionTweens: gsap.core.Tween[] = [];

	heroTimeline
		.from("[data-hero-item]", {
			y: 28,
			duration: 0.8,
			stagger: 0.1,
		})
		.from("[data-dashboard]", {
			x: 34,
			duration: 1,
		}, "-=0.65")
		.from("[data-metric]", {
			y: 10,
			duration: 0.45,
			stagger: 0.08,
		}, "-=0.5")
		.from("[data-dashboard-status]", {
			scale: 0.9,
			duration: 0.45,
		}, "-=0.2");

	const revealGroup = (
		triggerSelector: string,
		itemSelector: string,
		y: number,
		start: string,
	) => {
		const trigger = document.querySelector<HTMLElement>(triggerSelector);
		const items = gsap.utils.toArray<HTMLElement>(itemSelector);

		if (!trigger || items.length === 0) return;

		sectionTriggers.push(
			ScrollTrigger.create({
				trigger,
				start,
				once: true,
				onEnter: () => {
					sectionTweens.push(
						gsap.fromTo(
							items,
							{ y, scale: 0.985 },
							{
								y: 0,
								scale: 1,
								duration: 0.7,
								stagger: 0.12,
								ease: "power2.out",
								clearProps: "transform",
							},
						),
					);
				},
			}),
		);
	};

	revealGroup("[data-services-grid]", "[data-service-card]", 32, "top 82%");
	revealGroup("[data-process-grid]", "[data-process-step]", 24, "top 84%");

	const statusTween = gsap.to("[data-dashboard-status]", {
		y: -4,
		duration: 1.8,
		repeat: -1,
		yoyo: true,
		ease: "sine.inOut",
	});

	requestAnimationFrame(() => ScrollTrigger.refresh());
	document.fonts?.ready.then(() => ScrollTrigger.refresh());

	return () => {
		heroTimeline.kill();
		statusTween.kill();
		sectionTweens.forEach((tween) => tween.kill());
		sectionTriggers.forEach((trigger) => trigger.kill());
	};
});
