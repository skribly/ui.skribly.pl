import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { n as t } from "./react-dom.B9zIfLd2.js";
import { $ as n, At as r, Bt as i, H as a, Ht as o, Mt as s, Nt as c, Pt as l, T as u, Ut as d, bt as f, jt as p, nn as m, nt as h, qt as g } from "./useOverflow.7j_41BBS.js";
import { t as _ } from "./useControlledState.DijOhE0s.js";
var v = e(t(), 1), y = (0, v.createContext)({ placement: `bottom` }), b = (0, v.forwardRef)(function(e, t) {
	[e, t] = o(e, t, y);
	let n = e.placement, r = {
		position: `absolute`,
		transform: n === `top` || n === `bottom` ? `translateX(-50%)` : `translateY(-50%)`
	};
	n != null && (r[n] = `100%`);
	let i = d({
		...e,
		defaultClassName: `react-aria-OverlayArrow`,
		values: { placement: n }
	});
	i.style && Object.keys(i.style).forEach((e) => i.style[e] === void 0 && delete i.style[e]);
	let s = a(e);
	return v.createElement(g.div, {
		...s,
		...i,
		style: {
			...r,
			...i.style
		},
		ref: t,
		"data-placement": n
	});
}), x = {
	top: `top`,
	bottom: `top`,
	left: `left`,
	right: `left`
}, S = {
	top: `bottom`,
	bottom: `top`,
	left: `right`,
	right: `left`
}, C = {
	top: `left`,
	left: `top`
}, w = {
	top: `height`,
	left: `width`
}, T = {
	width: `totalWidth`,
	height: `totalHeight`
}, E = {}, D = () => typeof document < `u` ? window.visualViewport : null;
function O(e, t) {
	let n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = {}, l = (t?.scale ?? 1) > 1;
	if (e.tagName === `BODY` || e.tagName === `HTML`) {
		let l = document.documentElement;
		i = l.clientWidth, a = l.clientHeight, n = t?.width ?? i, r = t?.height ?? a, c.top = l.scrollTop || e.scrollTop, c.left = l.scrollLeft || e.scrollLeft, t && (o = Math.max(0, t.pageTop - (c.top ?? 0)), s = Math.max(0, t.pageLeft - (c.left ?? 0)));
	} else ({width: n, height: r, top: o, left: s} = z(e, !1)), c.top = e.scrollTop, c.left = e.scrollLeft, i = n, a = r;
	return f() && (e.tagName === `BODY` || e.tagName === `HTML`) && l && (c.top = 0, c.left = 0, o = t?.pageTop ?? 0, s = t?.pageLeft ?? 0), {
		width: n,
		height: r,
		totalWidth: i,
		totalHeight: a,
		scroll: c,
		top: o,
		left: s
	};
}
function k(e) {
	return {
		top: e.scrollTop,
		left: e.scrollLeft,
		width: e.scrollWidth,
		height: e.scrollHeight
	};
}
function A(e, t, n, r, i, a, o) {
	let s = i.scroll[e] ?? 0, c = r[w[e]], l = o[e] + r.scroll[x[e]] + a, u = o[e] + r.scroll[x[e]] + c - a, d = t - s + r.scroll[x[e]] + o[e] - r[x[e]], f = t - s + n + r.scroll[x[e]] + o[e] - r[x[e]];
	return d < l ? l - d : f > u ? Math.max(u - f, l - d) : 0;
}
function j(e) {
	let t = window.getComputedStyle(e);
	return {
		top: parseInt(t.marginTop, 10) || 0,
		bottom: parseInt(t.marginBottom, 10) || 0,
		left: parseInt(t.marginLeft, 10) || 0,
		right: parseInt(t.marginRight, 10) || 0
	};
}
function M(e) {
	if (E[e]) return E[e];
	let [t, n] = e.split(` `), r = x[t] || `right`, i = C[r];
	x[n] || (n = `center`);
	let a = w[r], o = w[i];
	return E[e] = {
		placement: t,
		crossPlacement: n,
		axis: r,
		crossAxis: i,
		size: a,
		crossSize: o
	}, E[e];
}
function N(e, t, n, r, i, a, o, s, c, l, d) {
	let { placement: f, crossPlacement: p, axis: m, crossAxis: h, size: g, crossSize: _ } = r, v = {};
	v[h] = e[h] ?? 0, p === `center` ? v[h] += ((e[_] ?? 0) - (n[_] ?? 0)) / 2 : p !== h && (v[h] += (e[_] ?? 0) - (n[_] ?? 0)), v[h] += a;
	let y = e[h] - n[_] + c + l, b = e[h] + e[_] - c - l;
	if (v[h] = u(v[h], y, b), f === m) {
		let t = s ? d[g] : d[T[g]];
		v[S[m]] = Math.floor(t - e[m] + i);
	} else v[m] = Math.floor(e[m] + e[g] + i);
	return v;
}
function P(e, t, n, r, i, a, o, s, c, l, u) {
	let d = (e.top == null ? c[T.height] - (e.bottom ?? 0) - o : e.top) - (c.scroll.top ?? 0), f = l ? n.top : 0, p = {
		top: Math.max(t.top + f, (u?.offsetTop ?? t.top) + f),
		bottom: Math.min(t.top + t.height + f, (u?.offsetTop ?? 0) + (u?.height ?? 0))
	};
	return s === `top` ? Math.max(0, d + o - p.top - ((i.top ?? 0) + (i.bottom ?? 0) + a)) : Math.max(0, p.bottom - d - ((i.top ?? 0) + (i.bottom ?? 0) + a));
}
function F(e, t, n, r, i, a, o, s) {
	let { placement: c, axis: l, size: u } = a;
	return c === l ? Math.max(0, n[l] - (o.scroll[l] ?? 0) - (e[l] + (s ? t[l] : 0)) - (r[l] ?? 0) - r[S[l]] - i) : Math.max(0, e[u] + e[l] + (s ? t[l] : 0) - n[l] - n[u] + (o.scroll[l] ?? 0) - (r[l] ?? 0) - r[S[l]] - i);
}
function I(e, t, n, r, i, a, o, s, c, l, d, f, p, m, h, g, _, v) {
	let y = M(e), { size: b, crossAxis: C, crossSize: w, placement: T, crossPlacement: E } = y, D = N(t, s, n, y, d, f, l, p, h, g, c), O = d, k = F(s, l, t, i, a + d, y, c, _);
	if (o && n[b] > k) {
		let e = M(`${S[T]} ${E}`), r = N(t, s, n, e, d, f, l, p, h, g, c);
		F(s, l, t, i, a + d, e, c, _) > k && (y = e, D = r, O = d);
	}
	let j = `bottom`;
	y.axis === `top` ? y.placement === `top` ? j = `top` : y.placement === `bottom` && (j = `bottom`) : y.crossAxis === `top` && (y.crossPlacement === `top` ? j = `bottom` : y.crossPlacement === `bottom` && (j = `top`));
	let I = A(C, D[C], n[w], s, c, a, l);
	D[C] += I;
	let L = P(D, s, l, p, i, a, n.height, j, c, _, v);
	m && m < L && (L = m), n.height = Math.min(n.height, L), D = N(t, s, n, y, O, f, l, p, h, g, c), I = A(C, D[C], n[w], s, c, a, l), D[C] += I;
	let R = {}, z = t[C] - D[C] - i[x[C]], B = z + .5 * t[w], V = h / 2 + g, H = x[C] === `left` ? (i.left ?? 0) + (i.right ?? 0) : (i.top ?? 0) + (i.bottom ?? 0), U = n[w] - H - h / 2 - g, W = t[C] + h / 2 - (D[C] + i[x[C]]), G = t[C] + t[w] - h / 2 - (D[C] + i[x[C]]), K = u(B, W, G);
	R[C] = u(K, V, U), {placement: T, crossPlacement: E} = y, h ? z = R[C] : E === `right` ? z += t[w] : E === `center` && (z += t[w] / 2);
	let q = T === `left` || T === `top` ? n[b] : 0, J = {
		x: T === `top` || T === `bottom` ? z : q,
		y: T === `left` || T === `right` ? z : q
	};
	return {
		position: D,
		maxHeight: L,
		arrowOffsetLeft: R.left,
		arrowOffsetTop: R.top,
		placement: T,
		triggerAnchorPoint: J
	};
}
function L(e) {
	let { placement: t, targetNode: n, overlayNode: i, scrollNode: a, padding: o, shouldFlip: s, boundaryElement: c, offset: l, crossOffset: u, maxHeight: d, arrowSize: f = 0, arrowBoundaryOffset: p = 0, targetRect: m } = e, h = D(), g = i instanceof HTMLElement ? V(i) : document.documentElement, _ = g === document.documentElement, v = window.getComputedStyle(g).position, y = !!v && v !== `static`, b = _ ? z(n, !1, m) : B(n, g, !1, m);
	if (!_) {
		let { marginTop: e, marginLeft: t } = window.getComputedStyle(n);
		b.top += parseInt(e, 10) || 0, b.left += parseInt(t, 10) || 0;
	}
	let x = z(i, !0), S = j(i);
	x.width += (S.left ?? 0) + (S.right ?? 0), x.height += (S.top ?? 0) + (S.bottom ?? 0);
	let C = k(a), w = O(c, h), T = O(g, h), E;
	if ((c.tagName === `BODY` || c.tagName === `HTML`) && !_) {
		let e = R(g, !1);
		E = {
			top: -(e.top - w.top),
			left: -(e.left - w.left),
			width: 0,
			height: 0
		};
	} else E = (c.tagName === `BODY` || c.tagName === `HTML`) && _ ? {
		top: 0,
		left: 0,
		width: 0,
		height: 0
	} : B(c, g, !1);
	let A = r(c, g);
	return I(t, b, x, C, S, o, s, w, T, E, l, u, y, d, f, p, A, h);
}
function R(e, t) {
	let { top: n, left: r, width: i, height: a } = e.getBoundingClientRect();
	return t && e instanceof e.ownerDocument.defaultView.HTMLElement && (i = e.offsetWidth, a = e.offsetHeight), {
		top: n,
		left: r,
		width: i,
		height: a
	};
}
function z(e, t, n) {
	let { top: r, left: i, width: a, height: o } = n || R(e, t), { scrollTop: s, scrollLeft: c, clientTop: l, clientLeft: u } = document.documentElement;
	return {
		top: r + s - l,
		left: i + c - u,
		width: a,
		height: o
	};
}
function B(e, t, n, r) {
	let i = window.getComputedStyle(e), a;
	if (i.position === `fixed`) a = r || R(e, n);
	else {
		a = z(e, n, r);
		let i = z(t, n), o = window.getComputedStyle(t);
		i.top += (parseInt(o.borderTopWidth, 10) || 0) - t.scrollTop, i.left += (parseInt(o.borderLeftWidth, 10) || 0) - t.scrollLeft, a.top -= i.top, a.left -= i.left;
	}
	return a.top -= parseInt(i.marginTop, 10) || 0, a.left -= parseInt(i.marginLeft, 10) || 0, a;
}
function V(e) {
	let t = e.offsetParent;
	if (t && t === document.body && window.getComputedStyle(t).position === `static` && !H(t) && (t = document.documentElement), t == null) for (t = e.parentElement; t && !H(t);) t = t.parentElement;
	return t || document.documentElement;
}
function H(e) {
	let t = window.getComputedStyle(e);
	return t.transform !== `none` || /transform|perspective/.test(t.willChange) || t.filter !== `none` || t.contain === `paint` || `backdropFilter` in t && t.backdropFilter !== `none` || `WebkitBackdropFilter` in t && t.WebkitBackdropFilter !== `none`;
}
var U = new WeakMap();
function W(e) {
	let { triggerRef: t, isOpen: n, onClose: a } = e;
	(0, v.useEffect)(() => !n || a === null ? void 0 : i(c(t.current), `scroll`, (e) => {
		let n = l(e);
		if (!t.current || n instanceof Node && !r(n, t.current) || n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) return;
		let i = a || U.get(t.current);
		i && i();
	}, !0), [
		n,
		a,
		t
	]);
}
function G() {
	return window.ResizeObserver !== void 0;
}
function K(e) {
	let { ref: t, box: n, onResize: r } = e, i = h(r);
	(0, v.useEffect)(() => {
		let e = t?.current;
		if (e) {
			if (G()) {
				let t = new window.ResizeObserver((e) => {
					e.length && i();
				});
				return t.observe(e, { box: n }), () => {
					e && t.unobserve(e);
				};
			}
			return window.addEventListener(`resize`, i, !1), () => {
				window.removeEventListener(`resize`, i, !1);
			};
		}
	}, [t, n]);
}
var q = typeof document < `u` ? window.visualViewport : null;
function J(e) {
	let { direction: t } = n(), { arrowSize: r, targetRef: a, overlayRef: o, arrowRef: l, scrollRef: u = o, placement: d = `bottom`, containerPadding: f = 12, shouldFlip: h = !0, boundaryElement: g = typeof document < `u` ? document.body : null, offset: _ = 0, crossOffset: y = 0, shouldUpdatePosition: b = !0, isOpen: x = !0, onClose: S, maxHeight: C, arrowBoundaryOffset: w = 0, getTargetRect: T } = e, [E, D] = (0, v.useState)(null), O = [
		b,
		d,
		o.current,
		a.current,
		l?.current,
		u.current,
		f,
		h,
		g,
		_,
		y,
		x,
		t,
		C,
		w,
		r
	], k = (0, v.useRef)(q?.scale);
	(0, v.useEffect)(() => {
		x && (k.current = q?.scale);
	}, [x]);
	let A = (0, v.useCallback)(() => {
		if (b === !1 || !x || !o.current || !a.current || !g || q?.scale !== k.current) return;
		let e = null;
		if (u.current && p(u.current)) {
			let t = s()?.getBoundingClientRect(), n = u.current.getBoundingClientRect();
			e = {
				type: `top`,
				offset: (t?.top ?? 0) - n.top
			}, e.offset > n.height / 2 && (e.type = `bottom`, e.offset = (t?.bottom ?? 0) - n.bottom);
		}
		let n = o.current;
		!C && o.current && (n.style.top = `0px`, n.style.bottom = ``, n.style.maxHeight = (window.visualViewport?.height ?? window.innerHeight) + `px`);
		let i = L({
			placement: X(d, t),
			overlayNode: o.current,
			targetNode: a.current,
			scrollNode: u.current || o.current,
			padding: f,
			shouldFlip: h,
			boundaryElement: g,
			offset: _,
			crossOffset: y,
			maxHeight: C,
			arrowSize: r ?? (l?.current ? R(l.current, !0).width : 0),
			arrowBoundaryOffset: w,
			targetRect: T?.(a.current)
		});
		if (!i.position) return;
		n.style.top = ``, n.style.bottom = ``, n.style.left = ``, n.style.right = ``, Object.keys(i.position).forEach((e) => n.style[e] = i.position[e] + `px`), n.style.maxHeight = i.maxHeight == null ? `` : i.maxHeight + `px`;
		let c = s();
		if (e && c && u.current) {
			let t = c.getBoundingClientRect(), n = u.current.getBoundingClientRect(), r = t[e.type] - n[e.type];
			u.current.scrollTop += r - e.offset;
		}
		D(i);
	}, O);
	m(A, O), Y(A), K({
		ref: o,
		onResize: A
	}), K({
		ref: a,
		onResize: A
	});
	let j = (0, v.useRef)(!1);
	m(() => {
		let e, t = () => {
			j.current = !0, clearTimeout(e), e = setTimeout(() => {
				j.current = !1;
			}, 500), A();
		}, n = () => {
			j.current && t();
		};
		q?.addEventListener(`resize`, t), q?.addEventListener(`scroll`, n);
		let r = i(c(window), `scroll`, n);
		return () => {
			q?.removeEventListener(`resize`, t), q?.removeEventListener(`scroll`, n), r();
		};
	}, [A]);
	let M = (0, v.useCallback)(() => {
		j.current || S?.();
	}, [S, j]);
	return W({
		triggerRef: a,
		isOpen: x,
		onClose: S && M
	}), {
		overlayProps: { style: {
			position: E ? `absolute` : `fixed`,
			top: E ? void 0 : 0,
			left: E ? void 0 : 0,
			zIndex: 1e5,
			...E?.position,
			maxHeight: E?.maxHeight ?? `100vh`
		} },
		placement: E?.placement ?? null,
		triggerAnchorPoint: E?.triggerAnchorPoint ?? null,
		arrowProps: {
			"aria-hidden": `true`,
			role: `presentation`,
			style: {
				left: E?.arrowOffsetLeft,
				top: E?.arrowOffsetTop
			}
		},
		updatePosition: A
	};
}
function Y(e) {
	m(() => (window.addEventListener(`resize`, e, !1), () => {
		window.removeEventListener(`resize`, e, !1);
	}), [e]);
}
function X(e, t) {
	return t === `rtl` ? e.replace(`start`, `right`).replace(`end`, `left`) : e.replace(`start`, `left`).replace(`end`, `right`);
}
function Z(e) {
	let [t, n] = _(e.isOpen, e.defaultOpen || !1, e.onOpenChange), [r, i] = (0, v.useState)(null);
	return {
		isOpen: t,
		setOpen: n,
		open: (0, v.useCallback)(() => {
			n(!0);
		}, [n]),
		close: (0, v.useCallback)(() => {
			n(!1);
		}, [n]),
		toggle: (0, v.useCallback)(() => {
			n(!t);
		}, [n, t]),
		point: r,
		setPoint: i
	};
}
export { y as a, U as i, J as n, b as o, K as r, Z as t };
