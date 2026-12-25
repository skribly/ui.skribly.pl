import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as t, Ht as n, K as r, N, Ut as m, Vt as o, Zt as s, ct as c, en as l, it as u, q as d, qt as f, tn as p } from "./useOverflow.B66oVrUV.js";
import { a, n as h, t as g } from "./useOverlayTriggerState.WnjWp6S5.js";
import { n as _ } from "./PortalProvider.C5mMaruI.js";
import { n as v, t as y } from "./react-dom.D67QX-DD.js";
import { n as b, t as x } from "./animation.CIN5H_Sv.js";
var S = e(v(), 1), C = 1500, w = 500, T = {}, E = 0, D = !1, O = null, k = null;
function A(e = {}) {
	let { delay: t = C, closeDelay: n = w } = e, { isOpen: r, open: N, close: m } = g(e), [o, s] = S.useState(!1), c = S.useMemo(() => `${++E}`, []), l = S.useRef(null), u = S.useRef(m), d = () => {
		T[c] = a;
	}, f = () => {
		for (let e in T) e !== c && (T[e](!0, !0), delete T[e]);
	}, p = (e) => {
		l.current && clearTimeout(l.current), l.current = null, f(), d(), s(!!e), D = !0, N(), O &&= (clearTimeout(O), null), k &&= (clearTimeout(k), null);
	}, a = (e, t) => {
		s(!!t), e || n <= 0 ? (l.current && clearTimeout(l.current), l.current = null, u.current()) : l.current ||= setTimeout(() => {
			l.current = null, u.current();
		}, n), O &&= (clearTimeout(O), null), D && (k && clearTimeout(k), k = setTimeout(() => {
			delete T[c], k = null, D = !1;
		}, Math.max(w, n)));
	}, h = () => {
		f(), d(), !r && !D ? (O && clearTimeout(O), O = setTimeout(() => {
			O = null, D = !0, p(!1);
		}, t)) : r || p(!0);
	};
	return S.useEffect(() => {
		u.current = m;
	}, [m]), S.useEffect(() => () => {
		l.current && clearTimeout(l.current), T[c] && delete T[c];
	}, [c]), {
		isOpen: r,
		shouldSkipAnimation: o,
		open: (e) => {
			!e && t > 0 && !l.current ? h() : p(D);
		},
		close: a
	};
}
var j = e(y(), 1), M = S.createContext(null);
function i(e) {
	let { children: t } = e, n = S.useContext(M), [r, N] = S.useState(0), m = S.useMemo(() => ({
		parent: n,
		modalCount: r,
		addModal() {
			N((e) => e + 1), n && n.addModal();
		},
		removeModal() {
			N((e) => e - 1), n && n.removeModal();
		}
	}), [n, r]);
	return S.createElement(M.Provider, { value: m }, t);
}
function P(e) {
	let { modalProviderProps: t } = function() {
		let e = S.useContext(M);
		return { modalProviderProps: { "aria-hidden": e && e.modalCount > 0 ? !0 : void 0 } };
	}();
	return S.createElement(`div`, {
		"data-overlay-container": !0,
		...e,
		...t
	});
}
function F(e) {
	return S.createElement(i, null, S.createElement(P, e));
}
function I(e) {
	let t = p(), { portalContainer: n = t ? null : document.body, ...r } = e, { getContainer: N } = _();
	if (!e.portalContainer && N && (n = N()), S.useEffect(() => {
		if (n?.closest(`[data-overlay-container]`)) throw Error(`An OverlayContainer must not be inside another container. Please change the portalContainer prop.`);
	}, [n]), !n) return null;
	let m = S.createElement(F, r);
	return j.createPortal(m, n);
}
var L = S.createContext(null), R = S.createContext(null);
function z(e) {
	let t = A(e), n = S.useRef(null), { triggerProps: m, tooltipProps: f } = function(e, t, n) {
		let { isDisabled: r, trigger: m, shouldCloseOnPress: o = !0 } = e, f = l(), p = S.useRef(!1), a = S.useRef(!1), h = () => {
			(p.current || a.current) && t.open(a.current);
		}, g = (e) => {
			!p.current && !a.current && t.close(e);
		};
		S.useEffect(() => {
			let e = (e) => {
				n && n.current && e.key === `Escape` && (e.stopPropagation(), t.close(!0));
			};
			if (t.isOpen) return document.addEventListener(`keydown`, e, !0), () => {
				document.removeEventListener(`keydown`, e, !0);
			};
		}, [n, t]);
		let _ = () => {
			m !== `focus` && (u() === `pointer` ? p.current = !0 : p.current = !1, h());
		}, v = () => {
			m !== `focus` && (a.current = !1, p.current = !1, g());
		}, y = () => {
			o && (a.current = !1, p.current = !1, g(!0));
		}, b = () => {
			c() && (a.current = !0, h());
		}, x = () => {
			a.current = !1, p.current = !1, g(!0);
		}, { hoverProps: C } = N({
			isDisabled: r,
			onHoverStart: _,
			onHoverEnd: v
		}), { focusableProps: w } = d({
			isDisabled: r,
			onFocus: b,
			onBlur: x
		}, n);
		return {
			triggerProps: {
				"aria-describedby": t.isOpen ? f : void 0,
				...s(w, C, {
					onPointerDown: y,
					onKeyDown: y
				}),
				tabIndex: void 0
			},
			tooltipProps: { id: f }
		};
	}(e, t, n);
	return S.createElement(o, { values: [[L, t], [R, {
		...f,
		triggerRef: n
	}]] }, S.createElement(r, {
		...m,
		ref: n
	}, e.children));
}
var B = S.forwardRef(function({ UNSTABLE_portalContainer: e, ...t }, r) {
	[t, r] = n(t, r, R);
	let N = S.useContext(L), m = A(t), o = t.isOpen != null || t.defaultOpen != null || !N ? m : N, s = x(r, o.isOpen), c = t.isExiting || !o.shouldSkipAnimation && s || !1;
	return !o.isOpen && !c ? null : S.createElement(I, { portalContainer: e }, S.createElement(V, {
		...t,
		tooltipRef: r,
		isExiting: c
	}));
});
function V(e) {
	let n = S.useContext(L), r = S.useRef(null), { overlayProps: o, arrowProps: c, placement: l, triggerAnchorPoint: u } = h({
		placement: e.placement || `top`,
		targetRef: e.triggerRef,
		overlayRef: e.tooltipRef,
		arrowRef: r,
		offset: e.offset,
		crossOffset: e.crossOffset,
		isOpen: n.isOpen,
		arrowBoundaryOffset: e.arrowBoundaryOffset,
		shouldFlip: e.shouldFlip,
		containerPadding: e.containerPadding,
		onClose: () => n.close(!0)
	}), d = b(e.tooltipRef, !!l), p = e.isEntering || !n.shouldSkipAnimation && d || !1, g = m({
		...e,
		defaultClassName: `react-aria-Tooltip`,
		values: {
			placement: l,
			isEntering: p,
			isExiting: e.isExiting,
			state: n
		}
	});
	e = s(e, o);
	let { tooltipProps: _ } = function(e, n) {
		let r = t(e, { labelable: !0 }), { hoverProps: m } = N({
			onHoverStart: () => n?.open(!0),
			onHoverEnd: () => n?.close()
		});
		return { tooltipProps: s(r, m, { role: `tooltip` }) };
	}(e, n), v = t(e, { global: !0 });
	return S.createElement(f.div, {
		...s(v, g, _),
		ref: e.tooltipRef,
		style: {
			...o.style,
			"--trigger-anchor-point": u ? `${u.x}px ${u.y}px` : void 0,
			...g.style
		},
		"data-placement": l ?? void 0,
		"data-entering": p || void 0,
		"data-exiting": e.isExiting || void 0
	}, S.createElement(a.Provider, { value: {
		...c,
		placement: l,
		ref: r
	} }, g.children));
}
export { z as n, A as r, B as t };
