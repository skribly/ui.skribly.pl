import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { $ as n, At as r, Bt as i, H as a, Ht as o, Mt as s, Nt as c, Pt as l, T, Ut as d, bt as f, jt as p, nn as m, nt as h, qt as g } from "./useOverflow.B66oVrUV.js";
import { t as _ } from "./useControlledState.CEBVubR6.js";
var v = e(t(), 1), y = v.createContext({ placement: `bottom` }), b = v.forwardRef(function(e, t) {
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
}, u = {
	width: `totalWidth`,
	height: `totalHeight`
}, E = {}, D = () => typeof document < `u` ? window.visualViewport : null;
function O(e, t) {
	let n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = {}, l = (t?.scale ?? 1) > 1;
	if (e.tagName === `BODY` || e.tagName === `HTML`) {
		let l = document.documentElement;
		i = l.clientWidth, a = l.clientHeight, n = t?.width ?? i, r = t?.height ?? a, c.top = l.scrollTop || e.scrollTop, c.left = l.scrollLeft || e.scrollLeft, t && (o = Math.max(0, t.pageTop - (c.top ?? 0)), s = Math.max(0, t.pageLeft - (c.left ?? 0)));
	} else ({width: n, height: r, top: o, left: s} = P(e, !1)), c.top = e.scrollTop, c.left = e.scrollLeft, i = n, a = r;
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
function k(e, t, n, r, i, a, o) {
	let s = i.scroll[e] ?? 0, c = r[w[e]], l = o[e] + r.scroll[x[e]] + a, T = o[e] + r.scroll[x[e]] + c - a, d = t - s + r.scroll[x[e]] + o[e] - r[x[e]], f = t - s + n + r.scroll[x[e]] + o[e] - r[x[e]];
	return d < l ? l - d : f > T ? Math.max(T - f, l - d) : 0;
}
function A(e) {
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
function j(e, t, n, r, i, a, o, s, c, l, d) {
	let { placement: f, crossPlacement: p, axis: m, crossAxis: h, size: g, crossSize: _ } = r, v = {};
	v[h] = e[h] ?? 0, p === `center` ? v[h] += ((e[_] ?? 0) - (n[_] ?? 0)) / 2 : p !== h && (v[h] += (e[_] ?? 0) - (n[_] ?? 0)), v[h] += a;
	let y = e[h] - n[_] + c + l, b = e[h] + e[_] - c - l;
	if (v[h] = T(v[h], y, b), f === m) {
		let t = s ? d[g] : d[u[g]];
		v[S[m]] = Math.floor(t - e[m] + i);
	} else v[m] = Math.floor(e[m] + e[g] + i);
	return v;
}
function M(e, t, n, r, i, a, o, s) {
	let { placement: c, axis: l, size: T } = a;
	return c === l ? Math.max(0, n[l] - (o.scroll[l] ?? 0) - (e[l] + (s ? t[l] : 0)) - (r[l] ?? 0) - r[S[l]] - i) : Math.max(0, e[T] + e[l] + (s ? t[l] : 0) - n[l] - n[T] + (o.scroll[l] ?? 0) - (r[l] ?? 0) - r[S[l]] - i);
}
function N(e, t) {
	let { top: n, left: r, width: i, height: a } = e.getBoundingClientRect();
	return t && e instanceof e.ownerDocument.defaultView.HTMLElement && (i = e.offsetWidth, a = e.offsetHeight), {
		top: n,
		left: r,
		width: i,
		height: a
	};
}
function P(e, t, n) {
	let { top: r, left: i, width: a, height: o } = n || N(e, t), { scrollTop: s, scrollLeft: c, clientTop: l, clientLeft: T } = document.documentElement;
	return {
		top: r + s - l,
		left: i + c - T,
		width: a,
		height: o
	};
}
function F(e, t, n, r) {
	let i = window.getComputedStyle(e), a;
	if (i.position === `fixed`) a = r || N(e, n);
	else {
		a = P(e, n, r);
		let i = P(t, n), o = window.getComputedStyle(t);
		i.top += (parseInt(o.borderTopWidth, 10) || 0) - t.scrollTop, i.left += (parseInt(o.borderLeftWidth, 10) || 0) - t.scrollLeft, a.top -= i.top, a.left -= i.left;
	}
	return a.top -= parseInt(i.marginTop, 10) || 0, a.left -= parseInt(i.marginLeft, 10) || 0, a;
}
function I(e) {
	let t = window.getComputedStyle(e);
	return t.transform !== `none` || /transform|perspective/.test(t.willChange) || t.filter !== `none` || t.contain === `paint` || `backdropFilter` in t && t.backdropFilter !== `none` || `WebkitBackdropFilter` in t && t.WebkitBackdropFilter !== `none`;
}
var L = new WeakMap();
function R(e) {
	let { ref: t, box: n, onResize: r } = e, i = h(r);
	v.useEffect(() => {
		let e = t?.current;
		if (e) {
			if (window.ResizeObserver !== void 0) {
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
var z = typeof document < `u` ? window.visualViewport : null;
function B(e) {
	let { direction: t } = n(), { arrowSize: a, targetRef: o, overlayRef: d, arrowRef: f, scrollRef: h = d, placement: g = `bottom`, containerPadding: _ = 12, shouldFlip: y = !0, boundaryElement: b = typeof document < `u` ? document.body : null, offset: C = 0, crossOffset: w = 0, shouldUpdatePosition: E = !0, isOpen: B = !0, onClose: V, maxHeight: H, arrowBoundaryOffset: U = 0, getTargetRect: W } = e, [G, K] = v.useState(null), q = [
		E,
		g,
		d.current,
		o.current,
		f?.current,
		h.current,
		_,
		y,
		b,
		C,
		w,
		B,
		t,
		H,
		U,
		a
	], J = v.useRef(z?.scale);
	v.useEffect(() => {
		B && (J.current = z?.scale);
	}, [B]);
	let Y = v.useCallback(() => {
		if (E === !1 || !B || !d.current || !o.current || !b || z?.scale !== J.current) return;
		let e = null;
		if (h.current && p(h.current)) {
			let t = s()?.getBoundingClientRect(), n = h.current.getBoundingClientRect();
			(e = {
				type: `top`,
				offset: (t?.top ?? 0) - n.top
			}).offset > n.height / 2 && (e.type = `bottom`, e.offset = (t?.bottom ?? 0) - n.bottom);
		}
		let n = d.current;
		!H && d.current && (n.style.top = `0px`, n.style.bottom = ``, n.style.maxHeight = (window.visualViewport?.height ?? window.innerHeight) + `px`);
		let i = function(e) {
			let { placement: t, targetNode: n, overlayNode: i, scrollNode: a, padding: o, shouldFlip: s, boundaryElement: c, offset: l, crossOffset: d, maxHeight: f, arrowSize: p = 0, arrowBoundaryOffset: m = 0, targetRect: h } = e, g = D(), _ = i instanceof HTMLElement ? function(e) {
				let t = e.offsetParent;
				if (t && t === document.body && window.getComputedStyle(t).position === `static` && !I(t) && (t = document.documentElement), t == null) for (t = e.parentElement; t && !I(t);) t = t.parentElement;
				return t || document.documentElement;
			}(i) : document.documentElement, v = _ === document.documentElement, y = window.getComputedStyle(_).position, b = !!y && y !== `static`, C = v ? P(n, !1, h) : F(n, _, !1, h);
			if (!v) {
				let { marginTop: e, marginLeft: t } = window.getComputedStyle(n);
				C.top += parseInt(e, 10) || 0, C.left += parseInt(t, 10) || 0;
			}
			let w = P(i, !0), E = function(e) {
				let t = window.getComputedStyle(e);
				return {
					top: parseInt(t.marginTop, 10) || 0,
					bottom: parseInt(t.marginBottom, 10) || 0,
					left: parseInt(t.marginLeft, 10) || 0,
					right: parseInt(t.marginRight, 10) || 0
				};
			}(i);
			w.width += (E.left ?? 0) + (E.right ?? 0), w.height += (E.top ?? 0) + (E.bottom ?? 0);
			let L = function(e) {
				return {
					top: e.scrollTop,
					left: e.scrollLeft,
					width: e.scrollWidth,
					height: e.scrollHeight
				};
			}(a), R = O(c, g), z = O(_, g), B;
			if ((c.tagName === `BODY` || c.tagName === `HTML`) && !v) {
				let e = N(_, !1);
				B = {
					top: -(e.top - R.top),
					left: -(e.left - R.left),
					width: 0,
					height: 0
				};
			} else B = (c.tagName === `BODY` || c.tagName === `HTML`) && v ? {
				top: 0,
				left: 0,
				width: 0,
				height: 0
			} : F(c, _, !1);
			let V = r(c, _);
			return function(e, t, n, r, i, a, o, s, c, l, d, f, p, m, h, g, _, v) {
				let y = A(e), { size: b, crossAxis: C, crossSize: w, placement: E, crossPlacement: D } = y, O = j(t, s, n, y, d, f, l, p, h, g, c), N = d, P = M(s, l, t, i, a + d, y, c, _);
				if (o && n[b] > P) {
					let e = A(`${S[E]} ${D}`), r = j(t, s, n, e, d, f, l, p, h, g, c);
					M(s, l, t, i, a + d, e, c, _) > P && (y = e, O = r, N = d);
				}
				let F = `bottom`;
				y.axis === `top` ? y.placement === `top` ? F = `top` : y.placement === `bottom` && (F = `bottom`) : y.crossAxis === `top` && (y.crossPlacement === `top` ? F = `bottom` : y.crossPlacement === `bottom` && (F = `top`));
				let I = k(C, O[C], n[w], s, c, a, l);
				O[C] += I;
				let L = function(e, t, n, r, i, a, o, s, c, l, T) {
					let d = (e.top == null ? c[u.height] - (e.bottom ?? 0) - o : e.top) - (c.scroll.top ?? 0), f = l ? n.top : 0, p = {
						top: Math.max(t.top + f, (T?.offsetTop ?? t.top) + f),
						bottom: Math.min(t.top + t.height + f, (T?.offsetTop ?? 0) + (T?.height ?? 0))
					};
					return s === `top` ? Math.max(0, d + o - p.top - ((i.top ?? 0) + (i.bottom ?? 0) + a)) : Math.max(0, p.bottom - d - ((i.top ?? 0) + (i.bottom ?? 0) + a));
				}(O, s, l, p, i, a, n.height, F, c, _, v);
				m && m < L && (L = m), n.height = Math.min(n.height, L), O = j(t, s, n, y, N, f, l, p, h, g, c), I = k(C, O[C], n[w], s, c, a, l), O[C] += I;
				let R = {}, z = t[C] - O[C] - i[x[C]], B = z + .5 * t[w], V = h / 2 + g, H = x[C] === `left` ? (i.left ?? 0) + (i.right ?? 0) : (i.top ?? 0) + (i.bottom ?? 0), U = n[w] - H - h / 2 - g, W = t[C] + h / 2 - (O[C] + i[x[C]]), G = t[C] + t[w] - h / 2 - (O[C] + i[x[C]]), K = T(B, W, G);
				R[C] = T(K, V, U), {placement: E, crossPlacement: D} = y, h ? z = R[C] : D === `right` ? z += t[w] : D === `center` && (z += t[w] / 2);
				let q = E === `left` || E === `top` ? n[b] : 0, J = {
					x: E === `top` || E === `bottom` ? z : q,
					y: E === `left` || E === `right` ? z : q
				};
				return {
					position: O,
					maxHeight: L,
					arrowOffsetLeft: R.left,
					arrowOffsetTop: R.top,
					placement: E,
					triggerAnchorPoint: J
				};
			}(t, C, w, L, E, o, s, R, z, B, l, d, b, f, p, m, V, g);
		}({
			placement: function(e, t) {
				return t === `rtl` ? e.replace(`start`, `right`).replace(`end`, `left`) : e.replace(`start`, `left`).replace(`end`, `right`);
			}(g, t),
			overlayNode: d.current,
			targetNode: o.current,
			scrollNode: h.current || d.current,
			padding: _,
			shouldFlip: y,
			boundaryElement: b,
			offset: C,
			crossOffset: w,
			maxHeight: H,
			arrowSize: a ?? (f?.current ? N(f.current, !0).width : 0),
			arrowBoundaryOffset: U,
			targetRect: W?.(o.current)
		});
		if (!i.position) return;
		n.style.top = ``, n.style.bottom = ``, n.style.left = ``, n.style.right = ``, Object.keys(i.position).forEach((e) => n.style[e] = i.position[e] + `px`), n.style.maxHeight = i.maxHeight == null ? `` : i.maxHeight + `px`;
		let c = s();
		if (e && c && h.current) {
			let t = c.getBoundingClientRect(), n = h.current.getBoundingClientRect(), r = t[e.type] - n[e.type];
			h.current.scrollTop += r - e.offset;
		}
		K(i);
	}, q);
	m(Y, q), function(e) {
		m(() => (window.addEventListener(`resize`, e, !1), () => {
			window.removeEventListener(`resize`, e, !1);
		}), [e]);
	}(Y), R({
		ref: d,
		onResize: Y
	}), R({
		ref: o,
		onResize: Y
	});
	let X = v.useRef(!1);
	m(() => {
		let e, t = () => {
			X.current = !0, clearTimeout(e), e = setTimeout(() => {
				X.current = !1;
			}, 500), Y();
		}, n = () => {
			X.current && t();
		};
		z?.addEventListener(`resize`, t), z?.addEventListener(`scroll`, n);
		let r = i(c(window), `scroll`, n);
		return () => {
			z?.removeEventListener(`resize`, t), z?.removeEventListener(`scroll`, n), r();
		};
	}, [Y]);
	let Z = v.useCallback(() => {
		X.current || V?.();
	}, [V, X]);
	return function(e) {
		let { triggerRef: t, isOpen: n, onClose: a } = e;
		v.useEffect(() => !n || a === null ? void 0 : i(c(t.current), `scroll`, (e) => {
			let n = l(e);
			if (!t.current || n instanceof Node && !r(n, t.current) || n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) return;
			let i = a || L.get(t.current);
			i && i();
		}, !0), [
			n,
			a,
			t
		]);
	}({
		triggerRef: o,
		isOpen: B,
		onClose: V && Z
	}), {
		overlayProps: { style: {
			position: G ? `absolute` : `fixed`,
			top: G ? void 0 : 0,
			left: G ? void 0 : 0,
			zIndex: 1e5,
			...G?.position,
			maxHeight: G?.maxHeight ?? `100vh`
		} },
		placement: G?.placement ?? null,
		triggerAnchorPoint: G?.triggerAnchorPoint ?? null,
		arrowProps: {
			"aria-hidden": `true`,
			role: `presentation`,
			style: {
				left: G?.arrowOffsetLeft,
				top: G?.arrowOffsetTop
			}
		},
		updatePosition: Y
	};
}
function V(e) {
	let [t, n] = _(e.isOpen, e.defaultOpen || !1, e.onOpenChange), [r, i] = v.useState(null);
	return {
		isOpen: t,
		setOpen: n,
		open: v.useCallback(() => {
			n(!0);
		}, [n]),
		close: v.useCallback(() => {
			n(!1);
		}, [n]),
		toggle: v.useCallback(() => {
			n(!t);
		}, [n, t]),
		point: r,
		setPoint: i
	};
}
export { y as a, L as i, B as n, b as o, R as r, V as t };
