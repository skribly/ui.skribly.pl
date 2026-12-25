import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as t, Ht as n, Pt as x, Qt as i, Tt as a, Ut as o, Vt as k, Xt as c, Zt as l, bt as u, nn as d, qt as y, tn as b } from "./useOverflow.B66oVrUV.js";
import { _, f, g, h, i as v, m, p, r } from "./Dialog.DW1XNDfu.js";
import { n as S, t as C } from "./ariaHideOutside.CksMZp_t.js";
import { n as w } from "./react-dom.D67QX-DD.js";
import { g as T } from "./useCollection.B72urF6F.js";
import { t as E } from "./useOverlayTriggerState.WnjWp6S5.js";
import { n as D, t as O } from "./animation.CIN5H_Sv.js";
import { s } from "./Autocomplete.CTpFc7fG.js";
var A = e(w(), 1), j = typeof document < `u` && window.visualViewport;
function M() {
	return {
		width: j ? Math.min(j.width * j.scale, document.documentElement.clientWidth) : document.documentElement.clientWidth,
		height: j ? j.height * j.scale : document.documentElement.clientHeight
	};
}
var N = A.createContext(null), P = A.createContext(null), F = A.forwardRef(function(e, t) {
	if (A.useContext(P)) return A.createElement(R, {
		...e,
		modalRef: t
	}, e.children);
	let { isDismissable: n, isKeyboardDismissDisabled: x, isOpen: i, defaultOpen: a, onOpenChange: o, children: k, isEntering: c, isExiting: l, UNSTABLE_portalContainer: u, shouldCloseOnInteractOutside: d, ...y } = e;
	return A.createElement(I, {
		isDismissable: n,
		isKeyboardDismissDisabled: x,
		isOpen: i,
		defaultOpen: a,
		onOpenChange: o,
		isEntering: c,
		isExiting: l,
		UNSTABLE_portalContainer: u,
		shouldCloseOnInteractOutside: d
	}, A.createElement(R, {
		...y,
		modalRef: t
	}, k));
}), I = A.forwardRef(function(e, t) {
	[e, t] = n(e, t, N);
	let x = A.useContext(v), i = E(e), a = e.isOpen != null || e.defaultOpen != null || !x ? i : x, o = c(t), k = A.useRef(null), l = O(o, a.isOpen, e.onExit), u = A.useRef(null), d = O(k, a.isOpen, (e) => u.current?.(e)), y = l || d || e.isExiting || !1, _ = b();
	return !a.isOpen && !y || _ ? null : A.createElement(L, {
		...e,
		state: a,
		isExiting: y,
		overlayRef: o,
		modalRef: k,
		onExitRef: u
	});
});
function L({ UNSTABLE_portalContainer: e, UNSTABLE_deferUntilEntered: n, ...i }) {
	let c = i.modalRef, { state: m } = i, [w, E] = A.useState(!1), O = D(i.overlayRef, w, i.onEnter) || i.isEntering || !1, N = !!n && (!w || O), { modalProps: F, underlayProps: I } = function(e, t, n) {
		let { overlayProps: x, underlayProps: i } = _({
			...e,
			isOpen: t.isOpen,
			onClose: t.close
		}, n);
		h({
			isDisabled: !t.isOpen,
			UNSTABLE_overrideFocus: e.UNSTABLE_overrideFocus
		}), f();
		let { isEntering: a } = e;
		return A.useEffect(() => {
			if (t.isOpen && n.current) return a ? C(n.current) : S([n.current], { shouldUseInert: !0 });
		}, [
			t.isOpen,
			a,
			n
		]), {
			modalProps: l(x),
			underlayProps: i
		};
	}({
		...i,
		isEntering: N
	}, m, c), L = A.useContext(r), R = n ? function(e, t) {
		if (e && `slots` in e && e.slots) {
			let n = {};
			for (let x in e.slots) n[x] = {
				...e.slots[x],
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
	}(L, { isEntering: N }) : L, z = o({
		...i,
		defaultClassName: `react-aria-ModalOverlay`,
		values: {
			isEntering: O,
			isExiting: i.isExiting,
			state: m
		}
	}), B = function() {
		let e = b(), t = A.useRef(null), [n, i] = A.useState(() => e ? {
			width: 0,
			height: 0
		} : M());
		return A.useEffect(() => {
			let e = (e) => {
				i((t) => e.width === t.width && e.height === t.height ? t : e);
			}, n = () => {
				j && j.scale > 1 || e(M());
			}, o = (n) => {
				j && j.scale > 1 || s(x(n)) && (t.current = g((t) => {
					t || e({
						width: document.documentElement.clientWidth,
						height: document.documentElement.clientHeight
					});
				}));
			};
			return e(M()), a() && u() && window.addEventListener(`blur`, o, !0), j ? j.addEventListener(`resize`, n) : window.addEventListener(`resize`, n), () => {
				t.current?.(), a() && u() && window.removeEventListener(`blur`, o, !0), j ? j.removeEventListener(`resize`, n) : window.removeEventListener(`resize`, n);
			};
		}, []), n;
	}(), V, H;
	if (typeof document < `u`) {
		let e = T(document.body) ? document.body : document.scrollingElement || document.documentElement, t = e.getBoundingClientRect().width % 1, n = e.getBoundingClientRect().height % 1;
		V = e.scrollWidth - t, H = e.scrollHeight - n;
	}
	let U = {
		...z.style,
		"--visual-viewport-width": B.width + `px`,
		"--visual-viewport-height": B.height + `px`,
		"--page-width": V === void 0 ? void 0 : V + `px`,
		"--page-height": H === void 0 ? void 0 : H + `px`
	};
	return d(() => g(() => E(!0)), []), A.createElement(p, {
		isExiting: i.isExiting,
		portalContainer: e
	}, A.createElement(y.div, {
		...l(t(i, { global: !0 }), I),
		...z,
		style: U,
		ref: i.overlayRef,
		"data-entering": O || void 0,
		"data-exiting": i.isExiting || void 0
	}, A.createElement(k, { values: [
		[P, {
			modalProps: F,
			modalRef: c,
			isExiting: i.isExiting,
			onExitRef: i.onExitRef,
			isOpen: w,
			isDismissable: i.isDismissable
		}],
		[v, m],
		[r, R]
	] }, z.children)));
}
function R(e) {
	let { modalProps: n, modalRef: x, isExiting: a, onExitRef: k, isDismissable: u, isOpen: b } = A.useContext(P), _ = A.useContext(v), f = A.useMemo(() => i(e.modalRef, x), [e.modalRef, x]), g = c(f), h = D(g, b, e.onEnter), p = o({
		...e,
		defaultClassName: `react-aria-Modal`,
		values: {
			isEntering: h,
			isExiting: a,
			state: _
		}
	});
	return d(() => {
		k && (k.current = e.onExit);
	}), A.createElement(y.div, {
		...l(t(e, { global: !0 }), n),
		...p,
		ref: g,
		"data-entering": h || void 0,
		"data-exiting": a || void 0
	}, u && A.createElement(m, { onDismiss: _.close }), p.children);
}
export { I as n, F as t };
