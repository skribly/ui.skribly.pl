import { a as e, i as t, n, r, t as i } from "./cookie.BKpUOl8C.js";
import { r as a } from "./motion.BJZ2ChkW.js";
var o = `sk-theme`, s = [
	`light`,
	`dark`,
	`contrast`,
	`system`
];
function c(e) {
	return typeof e == `string` && s.includes(e);
}
function l(e, t) {
	let i = n(e, o);
	if (c(i)) return i;
	let a = r(t, o);
	return c(a) ? a : `system`;
}
function u(e, t) {
	t === `system` ? e.removeAttribute(`data-theme`) : e.setAttribute(`data-theme`, t), e.dataset.themeChoice = t;
}
function d(n, r = document, a = i(r.defaultView ?? void 0)) {
	t(r, o, n), e(a, o, n);
}
function f(e) {
	let t = e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue(`background-color`);
	if (t) for (let n of e.querySelectorAll(`meta[name="theme-color"]`)) n.content = t;
}
function p(e, t) {
	for (let n of e.querySelectorAll(`[data-sk-theme-switch] input[type="radio"]`)) n.checked = n.value === t;
}
function m(e, t) {
	u(e.documentElement, t), d(t, e), p(e, t), f(e), e.dispatchEvent(new CustomEvent(`sk-theme-change`, { detail: t }));
}
function h(e, t, n) {
	let r = e.defaultView;
	if (!r || !n || typeof e.startViewTransition != `function` || !a(r)) {
		m(e, t);
		return;
	}
	let i = n.getBoundingClientRect(), o = i.left + i.width / 2, s = i.top + i.height / 2, c = Math.hypot(Math.max(o, r.innerWidth - o), Math.max(s, r.innerHeight - s));
	e.documentElement.classList.add(`sk-theme-switching`);
	let l = e.startViewTransition(() => m(e, t));
	l.ready.then(() => e.documentElement.animate({ clipPath: [`circle(0px at ${o}px ${s}px)`, `circle(${c}px at ${o}px ${s}px)`] }, {
		duration: 480,
		easing: `cubic-bezier(0.2, 0, 0, 1)`,
		pseudoElement: `::view-transition-new(root)`
	})).catch(() => void 0), l.finished.finally(() => e.documentElement.classList.remove(`sk-theme-switching`)).catch(() => void 0);
}
(function(e = document) {
	let t = l(e.cookie, i(e.defaultView ?? void 0));
	u(e.documentElement, t), p(e, t), f(e);
	for (let t of e.querySelectorAll(`[data-sk-theme-switch]:not([data-sk-ready])`)) t.dataset.skReady = ``, t.addEventListener(`change`, (t) => {
		let n = t.target;
		n instanceof HTMLInputElement && c(n.value) && h(e, n.value, n.closest(`label`));
	});
	if (`skThemeBound` in e.documentElement.dataset) return;
	e.documentElement.dataset.skThemeBound = ``;
	let n = () => {
		let t = l(e.cookie, i(e.defaultView ?? void 0));
		t !== e.documentElement.dataset.themeChoice && (u(e.documentElement, t), p(e, t), f(e));
	};
	e.defaultView?.addEventListener(`pageshow`, n), e.addEventListener(`visibilitychange`, () => {
		e.visibilityState === `visible` && n();
	});
})();
