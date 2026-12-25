import { r, t } from "./motion.BJZ2ChkW.js";
function n(r = window) {
	return r.CSS?.supports?.(`animation-timeline: view()`) ?? !1;
}
function e(r) {
	let t = Number.parseFloat(r.style.getPropertyValue(`--sk-reveal-start`));
	return Number.isFinite(t) ? Math.round(t / 6) * 60 : 0;
}
(function(i = document, a = window) {
	if (n(a) || !r(a) || a.IntersectionObserver === void 0) return;
	let o = [...i.querySelectorAll(`[data-sk-reveal]:not([data-sk-reveal-state])`)], s = new a.IntersectionObserver((r) => {
		for (let t of r) t.isIntersecting && t.target instanceof HTMLElement && (t.target.style.transitionDelay = `${e(t.target)}ms`, t.target.dataset.skRevealState = `done`, s.unobserve(t.target));
	}, {
		rootMargin: `0px 0px -10% 0px`,
		threshold: .05
	});
	for (let r of o) r.getBoundingClientRect().top < a.innerHeight ? r.dataset.skRevealState = `done` : (r.dataset.skRevealState = `pending`, s.observe(r));
	a.addEventListener(t, () => {
		if (!r(a)) {
			s.disconnect();
			for (let r of o) r.dataset.skRevealState = `done`;
		}
	});
})();
