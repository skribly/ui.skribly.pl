import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as g, Ht as h, Jt as p, N, P, Qt as o, Ut as s, Vt as c, Xt as l, Yt as u, Zt as d, qt as f } from "./useOverflow.B66oVrUV.js";
import { r } from "./useFormReset.6gptUsZy.js";
import { i } from "./useFormValidation.Op5tptm0.js";
import { n } from "./Text.h36NFjvb.js";
import { t } from "./useToggle.DWH_c-QI.js";
import { n as _ } from "./react-dom.D67QX-DD.js";
import { t as v } from "./useToggleState.BB57Oj5l.js";
import { t as y } from "./VisuallyHidden.BbnccEVX.js";
var b = e(_(), 1), x = b.createContext(null), S = b.createContext(null), C = b.createContext(null), w = b.forwardRef(function(e, N) {
	let { inputRef: P = null, ..._ } = e;
	[e, N] = h(_, N, x);
	let { validationBehavior: y } = u(i) || {}, w = e.validationBehavior ?? y ?? `native`, T = l(b.useMemo(() => o(P, e.inputRef === void 0 ? null : e.inputRef), [P, e.inputRef])), E = v(e), D = function(e, g, h) {
		let { labelProps: p, inputProps: N, isSelected: P, ...o } = t(e, g, h);
		return {
			labelProps: p,
			inputProps: {
				...N,
				role: `switch`,
				checked: P
			},
			isSelected: P,
			...o
		};
	}({
		...p(e),
		children: typeof e.children == `function` || e.children,
		validationBehavior: w
	}, E, T), { descriptionProps: O, errorMessageProps: k, isSelected: A, isDisabled: j, isReadOnly: M, isInvalid: m, validationDetails: a, validationErrors: F } = D, I = s({
		...e,
		defaultClassName: `react-aria-SwitchField`,
		values: {
			isSelected: A,
			isDisabled: j,
			isReadOnly: M,
			isInvalid: m,
			isRequired: e.isRequired || !1,
			state: E
		}
	}), L = g(e, { global: !0 });
	return delete L.id, delete L.onClick, b.createElement(f.div, {
		...d(L, I),
		ref: N,
		slot: e.slot || void 0,
		"data-selected": A || void 0,
		"data-disabled": j || void 0,
		"data-readonly": M || void 0,
		"data-invalid": m || void 0,
		"data-required": e.isRequired || void 0
	}, b.createElement(c, { values: [
		[S, E],
		[C, {
			...D,
			inputRef: T,
			defaultClassName: `react-aria-SwitchButton`,
			isRequired: e.isRequired
		}],
		[n, { slots: {
			description: O,
			errorMessage: k
		} }],
		[r, {
			isInvalid: m,
			validationDetails: a,
			validationErrors: F
		}]
	] }, I.children));
}), T = b.forwardRef(function(e, h) {
	let { labelProps: p, inputProps: o, isSelected: c, isDisabled: l, isReadOnly: u, isPressed: r, isInvalid: i, inputRef: n, defaultClassName: t, isRequired: _ } = b.useContext(C), { isFocused: v, isFocusVisible: x, focusProps: w } = P(), T = l || u, E = b.useContext(S), { hoverProps: D, isHovered: O } = N({
		...e,
		isDisabled: T
	}), k = s({
		...e,
		defaultClassName: t,
		values: {
			isSelected: c,
			isPressed: r,
			isHovered: O,
			isFocused: v,
			isFocusVisible: x,
			isDisabled: l,
			isReadOnly: u,
			isInvalid: i,
			isRequired: _ || !1,
			state: E
		}
	}), A = g(e, { global: !0 });
	return delete A.id, delete A.onClick, b.createElement(f.label, {
		...d(A, p, D, k),
		ref: h,
		slot: e.slot || void 0,
		"data-selected": c || void 0,
		"data-pressed": r || void 0,
		"data-hovered": O || void 0,
		"data-focused": v || void 0,
		"data-focus-visible": x || void 0,
		"data-disabled": l || void 0,
		"data-readonly": u || void 0,
		"data-invalid": i || void 0,
		"data-required": _ || void 0
	}, b.createElement(y, { elementType: `span` }, b.createElement(`input`, {
		...d(o, w),
		ref: n
	})), k.children);
});
export { T as n, w as t };
