import { r as e } from "./motion.BJZ2ChkW.js";
import { n as t } from "./strings.C1POu10y.js";
var n = {
	scale: 1,
	x: 0,
	y: 0
};
function r(e) {
	return Math.min(5, Math.max(1, e));
}
function i(e, t, i) {
	let a = r(e.scale);
	if (a === 1) return n;
	let o = Math.max(0, (i.width * a - t.width) / 2), s = Math.max(0, (i.height * a - t.height) / 2);
	return {
		scale: a,
		x: Math.min(o, Math.max(-o, e.x)),
		y: Math.min(s, Math.max(-s, e.y))
	};
}
function a(e, t, n, a, o) {
	let s = r(t), c = s / e.scale;
	return i({
		scale: s,
		x: n.x - (n.x - e.x) * c,
		y: n.y - (n.y - e.y) * c
	}, a, o);
}
function o(e, t, n, r, a) {
	return i({
		...e,
		x: e.x + t,
		y: e.y + n
	}, r, a);
}
function s(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function c(e, t, n) {
	return Math.min(n - 1, Math.max(0, e + t));
}
var l = `http://www.w3.org/2000/svg`, u = {
	"action.close": [`M18 6 6 18`, `m6 6 12 12`],
	"action.add": [`M5 12h14`, `M12 5v14`],
	"action.remove": [`M5 12h14`],
	"action.reset": [`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, `M3 3v5h5`],
	"chevron.left": [`m15 18-6-6 6-6`],
	"chevron.right": [`m9 18 6-6-6-6`]
};
function d(e) {
	return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
}
function f(e) {
	return !(!(e instanceof HTMLImageElement) || e.closest(`[data-sk-lightbox="off"]`) || e.closest(`a[href], button, header, footer, nav, dialog, astro-island, .sk-lightbox`) || !e.hasAttribute(`alt`) || e.alt.trim() === `` || e.getAttribute(`role`) === `presentation` || e.getAttribute(`aria-hidden`) === `true`);
}
function p(e) {
	let t = e.closest(`figure`)?.querySelector(`figcaption`)?.textContent?.trim() ?? ``;
	return {
		image: e,
		src: e.dataset.skFull || e.currentSrc || e.src,
		alt: e.alt,
		caption: t
	};
}
function m(e, t = document) {
	let n = e.closest(`[data-sk-lightbox-group]`);
	if (!n) {
		let t = e.closest(`figure`)?.parentElement;
		t && t.querySelectorAll(`:scope > figure`).length > 1 && (n = t);
	}
	if (!n) return [e];
	let r = [...n.querySelectorAll(`img`)].filter(f);
	return r.includes(e) && t ? r : [e];
}
function h(e, n = {}) {
	if (`skLightboxReady` in e.dataset) return;
	let r = t(d(e.ownerDocument), n);
	e.dataset.skLightboxReady = ``, e.setAttribute(`role`, `button`), e.setAttribute(`aria-haspopup`, `dialog`), e.setAttribute(`aria-label`, `${r.lightboxOpen}: ${e.alt}`), e.hasAttribute(`tabindex`) || (e.tabIndex = 0);
}
var g = null;
function _(r, f = window, h = {}) {
	let _ = f.document, v = t(d(_), h), y = m(r).map(p), b = Math.max(0, y.findIndex((e) => e.image === r)), x = y.length, S = n, C = new Map(), w = null, T = 0, E = !1;
	g?.close();
	let D = _.createElement(`dialog`);
	D.className = `sk-lightbox`, D.setAttribute(`aria-label`, v.lightboxDialog);
	let O = (e, t, n = ``) => {
		let r = _.createElement(`button`);
		return r.type = `button`, r.className = `sk-icon-button sk-lightbox__button ${n}`.trim(), r.setAttribute(`aria-label`, t), r.append(function(e, t) {
			let n = e.createElementNS(l, `svg`);
			for (let [e, r] of Object.entries({
				"aria-hidden": `true`,
				class: `sk-icon`,
				"data-icon": t,
				focusable: `false`,
				viewBox: `0 0 24 24`,
				width: `20`,
				height: `20`,
				fill: `none`,
				stroke: `currentColor`,
				"stroke-width": `1.75`,
				"stroke-linecap": `round`,
				"stroke-linejoin": `round`
			})) n.setAttribute(e, r);
			for (let r of u[t]) {
				let t = e.createElementNS(l, `path`);
				t.setAttribute(`d`, r), n.append(t);
			}
			return n;
		}(_, e)), r;
	}, k = _.createElement(`div`);
	k.className = `sk-lightbox__bar`;
	let A = _.createElement(`p`);
	A.className = `sk-lightbox__position`, A.setAttribute(`aria-live`, `polite`);
	let j = O(`action.remove`, v.lightboxZoomOut), M = O(`action.reset`, v.lightboxZoomReset), N = O(`action.add`, v.lightboxZoomIn), P = O(`action.close`, v.lightboxClose);
	k.append(A, j, M, N, P);
	let F = _.createElement(`div`);
	F.className = `sk-lightbox__stage`;
	let I = _.createElement(`img`);
	I.className = `sk-lightbox__image`, I.draggable = !1, F.append(I);
	let L = O(`chevron.left`, v.lightboxPrevious, `sk-lightbox__previous`), R = O(`chevron.right`, v.lightboxNext, `sk-lightbox__next`), z = _.createElement(`div`);
	z.className = `sk-lightbox__middle`, z.append(F);
	let B = _.createElement(`p`);
	B.className = `sk-lightbox__caption`;
	let V = _.createElement(`nav`);
	V.className = `sk-lightbox__thumbs`, V.setAttribute(`aria-label`, v.lightboxThumbnails);
	let H = _.createElement(`ul`), U = y.map((e, t) => {
		let n = _.createElement(`li`), r = _.createElement(`button`);
		r.type = `button`, r.setAttribute(`aria-label`, `${v.lightboxShow} ${t + 1}: ${e.alt}`);
		let i = _.createElement(`img`);
		return i.alt = ``, i.draggable = !1, i.src = e.src, r.append(i), r.addEventListener(`click`, () => J(t)), n.append(r), H.append(n), r;
	});
	V.append(H), x > 1 && z.append(L, R), D.append(k, z, B), x > 1 && D.append(V);
	let W = () => {
		let e = F.getBoundingClientRect();
		return {
			stage: {
				width: e.width,
				height: e.height
			},
			fitted: {
				width: I.offsetWidth,
				height: I.offsetHeight
			}
		};
	}, G = (e) => {
		let t = F.getBoundingClientRect();
		return {
			x: e.clientX - t.left - t.width / 2,
			y: e.clientY - t.top - t.height / 2
		};
	}, K = () => {
		I.style.transform = `translate(${S.x}px, ${S.y}px) scale(${S.scale})`, D.toggleAttribute(`data-zoomed`, S.scale > 1), j.disabled = S.scale <= 1, M.disabled = S.scale <= 1, N.disabled = S.scale >= 5;
	}, q = (e) => {
		S = e, K();
	}, J = (e) => {
		b = c(e, 0, x);
		let t = y[b];
		I.src = t.src, I.alt = t.alt, B.textContent = t.caption, B.hidden = t.caption === ``, A.textContent = `${b + 1} / ${x}`, A.hidden = x < 2, L.disabled = b === 0, R.disabled = b === x - 1, U.forEach((e, t) => {
			t === b ? e.setAttribute(`aria-current`, `true`) : e.removeAttribute(`aria-current`);
		}), U[b]?.scrollIntoView?.({
			block: `nearest`,
			inline: `center`
		}), q(n);
	}, Y = (e) => {
		let t = c(b, e, x);
		t !== b && J(t);
	}, X = (e) => {
		if (S.scale > 1) q(n);
		else {
			let { stage: t, fitted: r } = W();
			q(a(n, 2.5, G(e), t, r));
		}
	}, Z = (e) => {
		let { stage: t, fitted: n } = W();
		q(function(e, t, n, r, i) {
			return a(e, e.scale * t, n, r, i);
		}(S, e, {
			x: 0,
			y: 0
		}, t, n));
	};
	N.addEventListener(`click`, () => Z(1.5)), j.addEventListener(`click`, () => Z(1 / 1.5)), M.addEventListener(`click`, () => q(n)), L.addEventListener(`click`, () => Y(-1)), R.addEventListener(`click`, () => Y(1)), P.addEventListener(`click`, () => D.close()), F.addEventListener(`wheel`, (e) => {
		e.preventDefault();
		let { stage: t, fitted: n } = W();
		q(a(S, S.scale * Math.exp(-e.deltaY * .0015 * (e.ctrlKey ? 4 : 1)), G(e), t, n));
	}, { passive: !1 }), F.addEventListener(`pointerdown`, (e) => {
		F.setPointerCapture?.(e.pointerId), C.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		let [t, n] = [...C.values()];
		w = {
			start: {
				x: e.clientX,
				y: e.clientY
			},
			origin: S,
			pinch: t && n ? s(t, n) : 0,
			moved: !1
		};
	}), F.addEventListener(`pointermove`, (e) => {
		if (!C.has(e.pointerId) || !w) return;
		C.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		let { stage: t, fitted: n } = W(), [r, o] = [...C.values()];
		if (r && o && w.pinch > 0) {
			let e = function(e, t) {
				return {
					x: (e.x + t.x) / 2,
					y: (e.y + t.y) / 2
				};
			}(r, o), i = F.getBoundingClientRect(), c = {
				x: e.x - i.left - i.width / 2,
				y: e.y - i.top - i.height / 2
			};
			w.moved = !0, q(a(w.origin, w.origin.scale * (s(r, o) / w.pinch), c, t, n));
			return;
		}
		let c = e.clientX - w.start.x, l = e.clientY - w.start.y;
		Math.abs(c) + Math.abs(l) > 4 && (w.moved = !0), w.origin.scale > 1 && q(i({
			...w.origin,
			x: w.origin.x + c,
			y: w.origin.y + l
		}, t, n));
	});
	let Q = (e) => {
		let t = w, n = C.size > 1;
		if (C.delete(e.pointerId), t) {
			if (C.size > 0) {
				let [e] = [...C.values()];
				e && (w = {
					start: e,
					origin: S,
					pinch: 0,
					moved: !0
				});
			} else if (w = null, !n) {
				if (t.origin.scale === 1 && S.scale === 1) {
					let n = function(e, t) {
						return Math.abs(e) < 48 || Math.abs(e) < Math.abs(t) * 1.5 ? 0 : e < 0 ? 1 : -1;
					}(e.clientX - t.start.x, e.clientY - t.start.y);
					if (n !== 0) {
						Y(n);
						return;
					}
				}
				!t.moved && e.target === F ? D.close() : t.moved || (e.pointerType === `mouse` ? E = !0 : e.timeStamp - T < 320 ? (T = 0, X(e)) : T = e.timeStamp);
			}
		}
	};
	return F.addEventListener(`pointerup`, Q), F.addEventListener(`pointercancel`, Q), F.addEventListener(`click`, (e) => {
		E && e.detail < 2 && X(e), E = !1;
	}), D.addEventListener(`keydown`, (e) => {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		let t = S.scale > 1, { stage: r, fitted: i } = W();
		switch (e.key) {
			case `+`:
			case `=`:
				Z(1.5);
				break;
			case `-`:
			case `_`:
				Z(1 / 1.5);
				break;
			case `0`:
				q(n);
				break;
			case `ArrowLeft`:
				t ? q(o(S, 48, 0, r, i)) : Y(-1);
				break;
			case `ArrowRight`:
				t ? q(o(S, -48, 0, r, i)) : Y(1);
				break;
			case `ArrowUp`:
				if (!t) return;
				q(o(S, 0, 48, r, i));
				break;
			case `ArrowDown`:
				if (!t) return;
				q(o(S, 0, -48, r, i));
				break;
			case `Home`:
				Y(-x);
				break;
			case `End`:
				Y(x);
				break;
			default: return;
		}
		e.preventDefault();
	}), D.addEventListener(`click`, (e) => {
		e.target === D && D.close();
	}), D.addEventListener(`close`, () => {
		D.remove(), g === D && (g = null), _.documentElement.classList.remove(`sk-lightbox-open`), r.isConnected && r.focus({ preventScroll: !0 });
	}), _.body.append(D), g = D, _.documentElement.classList.add(`sk-lightbox-open`), D.dataset.motion = e(f) ? `on` : `off`, J(b), D.showModal(), P.focus({ preventScroll: !0 }), D;
}
(function(e = document, t = window, n = {}) {
	let r = (e) => {
		for (let t of e.querySelectorAll(`main img, [data-sk-lightbox] img`)) f(t) && h(t, n);
	};
	r(e);
	let i = 0;
	new MutationObserver(() => {
		i === 0 && (i = t.requestAnimationFrame(() => {
			i = 0, r(e);
		}));
	}).observe(e.body, {
		childList: !0,
		subtree: !0
	});
	let a = (e) => {
		let r = e instanceof Element ? e.closest(`img[data-sk-lightbox-ready]`) : null;
		return r ? (_(r, t, n), !0) : !1;
	};
	e.addEventListener(`click`, (e) => {
		e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || a(e.target);
	}), e.addEventListener(`keydown`, (e) => {
		(e.key === `Enter` || e.key === ` `) && a(e.target) && e.preventDefault();
	});
})(document, window);
