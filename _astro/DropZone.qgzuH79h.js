import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $t as t, At as m, Et as r, H, Ht as a, N, P, Pt as c, Ut as l, Vt as u, Xt as d, Z as f, Zt as p, b, kt as h, nt as g, qt as _, rn as v, tt as y } from "./useOverflow.B66oVrUV.js";
import { n } from "./SearchField.CmMFZEGn.js";
import { n as x } from "./Text.h36NFjvb.js";
import { D, S, t as w } from "./useDrop.rI9qI3Ty.js";
import { n as T } from "./react-dom.D67QX-DD.js";
import { n as E } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { t as C } from "./VisuallyHidden.BbnccEVX.js";
var O = e(T(), 1), k = new Map();
function A(e, t) {
	let m = k.get(e);
	if (!m) {
		let t = new Set(), r = (e) => {
			for (let m of t) m(e);
		};
		m = {
			listener: r,
			handlers: t
		}, k.set(e, m), document.addEventListener(e, r);
	}
	return m.handlers.add(t), () => {
		m.handlers.delete(t), m.handlers.size === 0 && (document.removeEventListener(e, m.listener), k.delete(e));
	};
}
var j = O.createContext(null), M = O.forwardRef(function(e, T) {
	let { isDisabled: k = !1 } = e;
	[e, T] = a(e, T, j);
	let M = d(T), o = O.useRef(null), { dropProps: s, dropButtonProps: F, isDropTarget: I } = w({
		...e,
		ref: o,
		hasDropButton: !0
	}), { buttonProps: L } = b(F || {}, o), { hoverProps: R, isHovered: z } = N(e), { focusProps: B, isFocused: V, isFocusVisible: i } = P(), U = E(function(e) {
		return e && e.__esModule ? e.default : e;
	}(n), `react-aria-components`), W = t(), G = e[`aria-label`] || U.format(`dropzoneLabel`), K = [W, e[`aria-labelledby`]].filter(Boolean).join(` `), q = y({
		"aria-label": G,
		"aria-labelledby": K
	}), { clipboardProps: J } = function(e) {
		let { isDisabled: t } = e, m = O.useRef(!1), { focusProps: r } = f({ onFocusChange: (e) => {
			m.current = e;
		} }), H = g((t) => {
			m.current && e.getItems && t.preventDefault();
		}), a = g((t) => {
			m.current && e.getItems && (t.preventDefault(), t.clipboardData && (D(t.clipboardData, e.getItems({ action: `copy` })), e.onCopy?.()));
		}), N = g((t) => {
			m.current && e.onCut && e.getItems && t.preventDefault();
		}), P = g((t) => {
			m.current && e.onCut && e.getItems && (t.preventDefault(), t.clipboardData && (D(t.clipboardData, e.getItems({ action: `cut` })), e.onCut()));
		}), c = g((t) => {
			m.current && e.onPaste && t.preventDefault();
		}), l = g((t) => {
			if (m.current && e.onPaste && (t.preventDefault(), t.clipboardData)) {
				let m = S(t.clipboardData);
				e.onPaste(m);
			}
		});
		return O.useEffect(() => {
			if (!t) return v(A(`beforecopy`, H), A(`copy`, a), A(`beforecut`, N), A(`cut`, P), A(`beforepaste`, c), A(`paste`, l));
		}, [t]), { clipboardProps: r };
	}({
		isDisabled: k,
		onPaste: (t) => e.onDrop?.({
			type: `drop`,
			items: t,
			x: 0,
			y: 0,
			dropOperation: `copy`
		})
	}), Y = l({
		...e,
		values: {
			isHovered: z,
			isFocused: V,
			isFocusVisible: i,
			isDropTarget: I,
			isDisabled: k
		},
		defaultClassName: `react-aria-DropZone`
	}), X = H(e, { global: !0 });
	return delete X.id, O.createElement(u, { values: [[x, {
		id: W,
		slot: `label`
	}]] }, O.createElement(_.div, {
		...p(X, Y, s, R),
		slot: e.slot || void 0,
		ref: M,
		onClick: (e) => {
			let t = c(e);
			for (; t && m(M.current, t) && !r(t);) {
				if (t === M.current && o.current) {
					h(o.current);
					break;
				}
				t = t.parentElement;
			}
		},
		"data-hovered": z || void 0,
		"data-focused": V || void 0,
		"data-focus-visible": i || void 0,
		"data-drop-target": I || void 0,
		"data-disabled": k || void 0
	}, O.createElement(C, null, O.createElement(`button`, {
		...p(L, B, J, q),
		ref: o
	})), Y.children));
});
export { M as t };
