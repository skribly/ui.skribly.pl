import { r } from "./motion.BJZ2ChkW.js";
function t({ y: r, previous: t, height: n, visible: e }) {
	if (r <= n * 1.5) return !1;
	let i = r - t;
	return Math.abs(i) < 8 ? e : i < 0;
}
var n = document.querySelector(`[data-sk-back-to-top]`);
n && function(n, e = window) {
	if (`skReady` in n.dataset) return;
	n.dataset.skReady = ``;
	let i = e.document, a = e.scrollY, o = 0, s = () => {
		o = 0;
		let r = e.scrollY, i = t({
			y: r,
			previous: a,
			height: e.innerHeight,
			visible: `visible` in n.dataset
		});
		(Math.abs(r - a) >= 8 || r <= e.innerHeight * 1.5) && (a = r), n.toggleAttribute(`data-visible`, i);
	};
	e.addEventListener(`scroll`, () => {
		o === 0 && (o = e.requestAnimationFrame(s));
	}, { passive: !0 }), n.addEventListener(`click`, () => {
		e.scrollTo({
			top: 0,
			behavior: r(e) ? `smooth` : `instant`
		});
		let t = function(r) {
			let t = r.querySelector(`.sk-skip-link`)?.getAttribute(`href`) ?? `#content`, n = t.startsWith(`#`) ? decodeURIComponent(t.slice(1)) : `content`;
			return r.getElementById(n) ?? r.getElementById(`content`);
		}(i);
		t && (t.hasAttribute(`tabindex`) || t.setAttribute(`tabindex`, `-1`), t.focus({ preventScroll: !0 }));
	}), s();
}(n);
