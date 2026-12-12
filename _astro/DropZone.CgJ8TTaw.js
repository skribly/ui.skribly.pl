import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $t as t, At as n, Et as r, H as i, Ht as a, N as o, P as s, Pt as c, Ut as l, Vt as u, Xt as d, Z as f, Zt as p, b as m, kt as h, nt as g, qt as _, rn as v, tt as y } from "./useOverflow.7j_41BBS.js";
import { n as b } from "./SearchField.B8OXZ_7t.js";
import { n as x } from "./Text.diwsWZcL.js";
import { D as S, S as C, t as w } from "./useDrop.SVmqNfvZ.js";
import { n as T } from "./react-dom.B9zIfLd2.js";
import { n as E } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { t as D } from "./VisuallyHidden.CyBsnN3z.js";
var O = e(T(), 1), k = new Map();
function A(e, t) {
	let n = k.get(e);
	if (!n) {
		let t = new Set(), r = (e) => {
			for (let n of t) n(e);
		};
		n = {
			listener: r,
			handlers: t
		}, k.set(e, n), document.addEventListener(e, r);
	}
	return n.handlers.add(t), () => {
		n.handlers.delete(t), n.handlers.size === 0 && (document.removeEventListener(e, n.listener), k.delete(e));
	};
}
function j(e) {
	let { isDisabled: t } = e, n = (0, O.useRef)(!1), { focusProps: r } = f({ onFocusChange: (e) => {
		n.current = e;
	} }), i = g((t) => {
		n.current && e.getItems && t.preventDefault();
	}), a = g((t) => {
		n.current && e.getItems && (t.preventDefault(), t.clipboardData && (S(t.clipboardData, e.getItems({ action: `copy` })), e.onCopy?.()));
	}), o = g((t) => {
		n.current && e.onCut && e.getItems && t.preventDefault();
	}), s = g((t) => {
		n.current && e.onCut && e.getItems && (t.preventDefault(), t.clipboardData && (S(t.clipboardData, e.getItems({ action: `cut` })), e.onCut()));
	}), c = g((t) => {
		n.current && e.onPaste && t.preventDefault();
	}), l = g((t) => {
		if (n.current && e.onPaste && (t.preventDefault(), t.clipboardData)) {
			let n = C(t.clipboardData);
			e.onPaste(n);
		}
	});
	return (0, O.useEffect)(() => {
		if (!t) return v(A(`beforecopy`, i), A(`copy`, a), A(`beforecut`, o), A(`cut`, s), A(`beforepaste`, c), A(`paste`, l));
	}, [t]), { clipboardProps: r };
}
function M(e) {
	return e && e.__esModule ? e.default : e;
}
var N = (0, O.createContext)(null), P = (0, O.forwardRef)(function(e, f) {
	let { isDisabled: g = !1 } = e;
	[e, f] = a(e, f, N);
	let v = d(f), S = (0, O.useRef)(null), { dropProps: C, dropButtonProps: T, isDropTarget: k } = w({
		...e,
		ref: S,
		hasDropButton: !0
	}), { buttonProps: A } = m(T || {}, S), { hoverProps: P, isHovered: F } = o(e), { focusProps: I, isFocused: L, isFocusVisible: R } = s(), z = E(M(b), `react-aria-components`), B = t(), V = e[`aria-label`] || z.format(`dropzoneLabel`), H = [B, e[`aria-labelledby`]].filter(Boolean).join(` `), U = y({
		"aria-label": V,
		"aria-labelledby": H
	}), { clipboardProps: W } = j({
		isDisabled: g,
		onPaste: (t) => e.onDrop?.({
			type: `drop`,
			items: t,
			x: 0,
			y: 0,
			dropOperation: `copy`
		})
	}), G = l({
		...e,
		values: {
			isHovered: F,
			isFocused: L,
			isFocusVisible: R,
			isDropTarget: k,
			isDisabled: g
		},
		defaultClassName: `react-aria-DropZone`
	}), K = i(e, { global: !0 });
	return delete K.id, O.createElement(u, { values: [[x, {
		id: B,
		slot: `label`
	}]] }, O.createElement(_.div, {
		...p(K, G, C, P),
		slot: e.slot || void 0,
		ref: v,
		onClick: (e) => {
			let t = c(e);
			for (; t && n(v.current, t) && !r(t);) {
				if (t === v.current && S.current) {
					h(S.current);
					break;
				}
				t = t.parentElement;
			}
		},
		"data-hovered": F || void 0,
		"data-focused": L || void 0,
		"data-focus-visible": R || void 0,
		"data-drop-target": k || void 0,
		"data-disabled": g || void 0
	}, O.createElement(D, null, O.createElement(`button`, {
		...p(A, I, W, U),
		ref: S
	})), G.children));
});
export { P as t };
