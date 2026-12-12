import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { H as t, Ht as n, Pt as r, Qt as i, Tt as a, Ut as o, Vt as s, Xt as c, Zt as l, bt as u, nn as d, qt as f, tn as p } from "./useOverflow.7j_41BBS.js";
import { _ as m, f as h, g, h as _, i as v, m as y, p as b, r as x } from "./Dialog.DONF57wZ.js";
import { n as S, t as C } from "./ariaHideOutside.BZq-oB49.js";
import { n as w } from "./react-dom.B9zIfLd2.js";
import { g as T } from "./useCollection.Bt84NdY_.js";
import { t as E } from "./useOverlayTriggerState.pfFp3TQR.js";
import { n as D, t as O } from "./animation.LM7Lw6Q6.js";
import { s as k } from "./Autocomplete.CNndoq1L.js";
var A = e(w(), 1);
function j(e, t, n) {
	let { overlayProps: r, underlayProps: i } = m({
		...e,
		isOpen: t.isOpen,
		onClose: t.close
	}, n);
	_({
		isDisabled: !t.isOpen,
		UNSTABLE_overrideFocus: e.UNSTABLE_overrideFocus
	}), h();
	let { isEntering: a } = e;
	return (0, A.useEffect)(() => {
		if (t.isOpen && n.current) return a ? C(n.current) : S([n.current], { shouldUseInert: !0 });
	}, [
		t.isOpen,
		a,
		n
	]), {
		modalProps: l(r),
		underlayProps: i
	};
}
var M = typeof document < `u` && window.visualViewport;
function N() {
	let e = p(), t = (0, A.useRef)(null), [n, i] = (0, A.useState)(() => e ? {
		width: 0,
		height: 0
	} : P());
	return (0, A.useEffect)(() => {
		let e = (e) => {
			i((t) => e.width === t.width && e.height === t.height ? t : e);
		}, n = () => {
			M && M.scale > 1 || e(P());
		}, o = (n) => {
			M && M.scale > 1 || k(r(n)) && (t.current = g((t) => {
				t || e({
					width: document.documentElement.clientWidth,
					height: document.documentElement.clientHeight
				});
			}));
		};
		return e(P()), a() && u() && window.addEventListener(`blur`, o, !0), M ? M.addEventListener(`resize`, n) : window.addEventListener(`resize`, n), () => {
			t.current?.(), a() && u() && window.removeEventListener(`blur`, o, !0), M ? M.removeEventListener(`resize`, n) : window.removeEventListener(`resize`, n);
		};
	}, []), n;
}
function P() {
	return {
		width: M ? Math.min(M.width * M.scale, document.documentElement.clientWidth) : document.documentElement.clientWidth,
		height: M ? M.height * M.scale : document.documentElement.clientHeight
	};
}
var F = (0, A.createContext)(null), I = (0, A.createContext)(null), L = (0, A.forwardRef)(function(e, t) {
	if ((0, A.useContext)(I)) return A.createElement(H, {
		...e,
		modalRef: t
	}, e.children);
	let { isDismissable: n, isKeyboardDismissDisabled: r, isOpen: i, defaultOpen: a, onOpenChange: o, children: s, isEntering: c, isExiting: l, UNSTABLE_portalContainer: u, shouldCloseOnInteractOutside: d, ...f } = e;
	return A.createElement(z, {
		isDismissable: n,
		isKeyboardDismissDisabled: r,
		isOpen: i,
		defaultOpen: a,
		onOpenChange: o,
		isEntering: c,
		isExiting: l,
		UNSTABLE_portalContainer: u,
		shouldCloseOnInteractOutside: d
	}, A.createElement(H, {
		...f,
		modalRef: t
	}, s));
});
function R(e, t) {
	[e, t] = n(e, t, F);
	let r = (0, A.useContext)(v), i = E(e), a = e.isOpen != null || e.defaultOpen != null || !r ? i : r, o = c(t), s = (0, A.useRef)(null), l = O(o, a.isOpen, e.onExit), u = (0, A.useRef)(null), d = O(s, a.isOpen, (e) => u.current?.(e)), f = l || d || e.isExiting || !1, m = p();
	return !a.isOpen && !f || m ? null : A.createElement(B, {
		...e,
		state: a,
		isExiting: f,
		overlayRef: o,
		modalRef: s,
		onExitRef: u
	});
}
var z = (0, A.forwardRef)(R);
function B({ UNSTABLE_portalContainer: e, UNSTABLE_deferUntilEntered: n, ...r }) {
	let i = r.modalRef, { state: a } = r, [c, u] = (0, A.useState)(!1), p = D(r.overlayRef, c, r.onEnter) || r.isEntering || !1, m = !!n && (!c || p), { modalProps: h, underlayProps: _ } = j({
		...r,
		isEntering: m
	}, a, i), y = (0, A.useContext)(x), S = n ? V(y, { isEntering: m }) : y, C = o({
		...r,
		defaultClassName: `react-aria-ModalOverlay`,
		values: {
			isEntering: p,
			isExiting: r.isExiting,
			state: a
		}
	}), w = N(), E, O;
	if (typeof document < `u`) {
		let e = T(document.body) ? document.body : document.scrollingElement || document.documentElement, t = e.getBoundingClientRect().width % 1, n = e.getBoundingClientRect().height % 1;
		E = e.scrollWidth - t, O = e.scrollHeight - n;
	}
	let k = {
		...C.style,
		"--visual-viewport-width": w.width + `px`,
		"--visual-viewport-height": w.height + `px`,
		"--page-width": E === void 0 ? void 0 : E + `px`,
		"--page-height": O === void 0 ? void 0 : O + `px`
	};
	return d(() => g(() => u(!0)), []), A.createElement(b, {
		isExiting: r.isExiting,
		portalContainer: e
	}, A.createElement(f.div, {
		...l(t(r, { global: !0 }), _),
		...C,
		style: k,
		ref: r.overlayRef,
		"data-entering": p || void 0,
		"data-exiting": r.isExiting || void 0
	}, A.createElement(s, { values: [
		[I, {
			modalProps: h,
			modalRef: i,
			isExiting: r.isExiting,
			onExitRef: r.onExitRef,
			isOpen: c,
			isDismissable: r.isDismissable
		}],
		[v, a],
		[x, S]
	] }, C.children)));
}
function V(e, t) {
	if (e && `slots` in e && e.slots) {
		let n = {};
		for (let r in e.slots) n[r] = {
			...e.slots[r],
			...t
		};
		return {
			...e,
			slots: n
		};
	}
	return {
		...e,
		...t
	};
}
function H(e) {
	let { modalProps: n, modalRef: r, isExiting: a, onExitRef: s, isDismissable: u, isOpen: p } = (0, A.useContext)(I), m = (0, A.useContext)(v), h = (0, A.useMemo)(() => i(e.modalRef, r), [e.modalRef, r]), g = c(h), _ = D(g, p, e.onEnter), b = o({
		...e,
		defaultClassName: `react-aria-Modal`,
		values: {
			isEntering: _,
			isExiting: a,
			state: m
		}
	});
	return d(() => {
		s && (s.current = e.onExit);
	}), A.createElement(f.div, {
		...l(t(e, { global: !0 }), n),
		...b,
		ref: g,
		"data-entering": _ || void 0,
		"data-exiting": a || void 0
	}, u && A.createElement(y, { onDismiss: m.close }), b.children);
}
export { z as n, L as t };
