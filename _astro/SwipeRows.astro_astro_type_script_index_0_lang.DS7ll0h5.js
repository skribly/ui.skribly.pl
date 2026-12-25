import { r as e } from "./motion.BJZ2ChkW.js";
import { n as t } from "./strings.C1POu10y.js";
var n = `http://www.w3.org/2000/svg`, r = 0;
function i(e) {
	return !(e instanceof HTMLElement) || e.closest(`[data-sk-swipe="off"]`) || e.closest(`astro-island`) || `skSwipeReady` in e.dataset || [...e.children].filter((e) => e instanceof HTMLElement).length < 2 ? !1 : e.matches(`.sk-features, .card-grid, [data-sk-swipe]`) ? !0 : e.querySelector(`:scope > .sk-card, :scope > .sk-feature, :scope > * > .sk-card, :scope > * > .sk-feature`) !== null;
}
function a(e, t, r, i) {
	let a = e.createElement(`button`);
	return a.type = `button`, a.className = `sk-icon-button sk-swipe-bar__${r}`, a.setAttribute(`aria-label`, t), a.setAttribute(`aria-controls`, i), a.append(function(e) {
		let t = e.createElementNS(n, `svg`);
		for (let [e, n] of Object.entries({
			"aria-hidden": `true`,
			class: `sk-icon`,
			"data-icon": `chevron.right`,
			focusable: `false`,
			viewBox: `0 0 24 24`,
			width: `20`,
			height: `20`,
			fill: `none`,
			stroke: `currentColor`,
			"stroke-width": `1.75`,
			"stroke-linecap": `round`,
			"stroke-linejoin": `round`
		})) t.setAttribute(e, n);
		let r = e.createElementNS(n, `path`);
		return r.setAttribute(`d`, `m9 18 6-6-6-6`), t.append(r), t;
	}(e)), a;
}
function o(e, t) {
	if (t.length === 0) return 0;
	let n = getComputedStyle(e).direction === `rtl`, r = e.getBoundingClientRect(), i = e.scrollWidth - e.clientWidth;
	if (i > 0 && Math.abs(e.scrollLeft) >= i - 4) return t.length - 1;
	let a = 0, o = 1 / 0;
	return t.forEach((e, t) => {
		let i = e.getBoundingClientRect(), s = Math.abs(n ? r.right - i.right : i.left - r.left);
		s < o && (o = s, a = t);
	}), a;
}
function s(n, i = window, s = {}) {
	let c = i.document, l = t(function(e) {
		return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
	}(c), s), u = [...n.children].filter((e) => e instanceof HTMLElement);
	n.dataset.skSwipeReady = ``, r += 1, n.id ||= `sk-swipe-${r}`, !n.hasAttribute(`aria-label`) && !n.hasAttribute(`aria-labelledby`) && n.setAttribute(`aria-label`, function(e) {
		let t = e;
		for (let e = 0; t && e < 4; e += 1) {
			let e = t.previousElementSibling;
			for (; e;) {
				if (/^H[1-6]$/.test(e.tagName)) return e.textContent?.trim() || null;
				let t = e.querySelector(`h1, h2, h3, h4, h5, h6`);
				if (t) return t.textContent?.trim() || null;
				e = e.previousElementSibling;
			}
			t = t.parentElement;
		}
		return null;
	}(n) ?? l.swipeRow);
	let d = c.createElement(`div`);
	d.className = `sk-swipe-bar`, d.dataset.skSwipeBar = ``;
	let f = a(c, l.swipePrevious, `previous`, n.id), p = a(c, l.swipeNext, `next`, n.id), m = c.createElement(`span`);
	m.className = `sk-swipe-bar__position`, m.setAttribute(`aria-hidden`, `true`);
	let h = c.createElement(`p`);
	h.className = `sk-swipe-bar__hint`, h.textContent = l.swipeHint, d.append(f, m, p, h), n.after(d);
	let g = i.matchMedia?.(`(max-width: 47.99rem)`), _ = 0, v = () => {
		_ = 0;
		let e = o(n, u), t = n.scrollWidth - n.clientWidth, r = Math.abs(n.scrollLeft);
		f.disabled = r <= 4, p.disabled = t <= 4 || r >= t - 4, m.textContent = `${e + 1} / ${u.length}`;
	}, y = (t) => {
		u[Math.max(0, Math.min(u.length - 1, t))]?.scrollIntoView({
			behavior: e(i) ? `smooth` : `instant`,
			block: `nearest`,
			inline: `start`
		});
	}, b = () => {
		g?.matches ?? !1 ? (n.tabIndex = 0, /^(UL|OL)$/.test(n.tagName) || n.setAttribute(`role`, `region`)) : (n.removeAttribute(`tabindex`), n.getAttribute(`role`) === `region` && n.removeAttribute(`role`)), v();
	};
	n.addEventListener(`scroll`, () => {
		d.dataset.skSwipeMoved = ``, _ === 0 && (_ = i.requestAnimationFrame(v));
	}, { passive: !0 }), f.addEventListener(`click`, () => y(o(n, u) - 1)), p.addEventListener(`click`, () => y(o(n, u) + 1)), n.addEventListener(`keydown`, (e) => {
		if (!(g?.matches ?? !1) || e.target !== n) return;
		let t = getComputedStyle(n).direction === `rtl`, r = e.key === `ArrowRight` ? 1 : e.key === `ArrowLeft` ? -1 : 0;
		if (r !== 0) y(o(n, u) + (t ? -r : r));
		else if (e.key === `Home`) y(0);
		else if (e.key === `End`) y(u.length - 1);
		else return;
		e.preventDefault();
	}), g?.addEventListener?.(`change`, b), typeof ResizeObserver == `function` && new ResizeObserver(v).observe(n), b();
}
(function(e = window, t = {}) {
	for (let n of e.document.querySelectorAll(`.sk-grid, .sk-features, .card-grid, [data-sk-swipe]`)) i(n) && s(n, e, t);
})(window);
