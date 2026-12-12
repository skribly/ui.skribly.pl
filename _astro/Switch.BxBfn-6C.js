import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { H as t, Ht as n, Jt as r, N as i, P as a, Qt as o, Ut as s, Vt as c, Xt as l, Yt as u, Zt as d, qt as f } from "./useOverflow.7j_41BBS.js";
import { r as p } from "./useFormReset.B-_g8wwV.js";
import { i as m } from "./useFormValidation.B_U_AIbJ.js";
import { n as h } from "./Text.diwsWZcL.js";
import { t as g } from "./useToggle.BpDby4Yb.js";
import { n as _ } from "./react-dom.B9zIfLd2.js";
import { i as v } from "./ToggleButton.B29D5Lu8.js";
import { t as y } from "./VisuallyHidden.CyBsnN3z.js";
function b(e, t, n) {
	let { labelProps: r, inputProps: i, isSelected: a, ...o } = g(e, t, n);
	return {
		labelProps: r,
		inputProps: {
			...i,
			role: `switch`,
			checked: a
		},
		isSelected: a,
		...o
	};
}
var x = e(_(), 1), S = (0, x.createContext)(null), C = (0, x.createContext)(null), w = (0, x.createContext)(null), T = (0, x.forwardRef)(function(e, i) {
	let { inputRef: a = null, ...g } = e;
	[e, i] = n(g, i, S);
	let { validationBehavior: _ } = u(m) || {}, y = e.validationBehavior ?? _ ?? `native`, T = l((0, x.useMemo)(() => o(a, e.inputRef === void 0 ? null : e.inputRef), [a, e.inputRef])), E = v(e), D = b({
		...r(e),
		children: typeof e.children == `function` || e.children,
		validationBehavior: y
	}, E, T), { descriptionProps: O, errorMessageProps: k, isSelected: A, isDisabled: j, isReadOnly: M, isInvalid: N, validationDetails: P, validationErrors: F } = D, I = s({
		...e,
		defaultClassName: `react-aria-SwitchField`,
		values: {
			isSelected: A,
			isDisabled: j,
			isReadOnly: M,
			isInvalid: N,
			isRequired: e.isRequired || !1,
			state: E
		}
	}), L = t(e, { global: !0 });
	return delete L.id, delete L.onClick, x.createElement(f.div, {
		...d(L, I),
		ref: i,
		slot: e.slot || void 0,
		"data-selected": A || void 0,
		"data-disabled": j || void 0,
		"data-readonly": M || void 0,
		"data-invalid": N || void 0,
		"data-required": e.isRequired || void 0
	}, x.createElement(c, { values: [
		[C, E],
		[w, {
			...D,
			inputRef: T,
			defaultClassName: `react-aria-SwitchButton`,
			isRequired: e.isRequired
		}],
		[h, { slots: {
			description: O,
			errorMessage: k
		} }],
		[p, {
			isInvalid: N,
			validationDetails: P,
			validationErrors: F
		}]
	] }, I.children));
}), E = (0, x.forwardRef)(function(e, n) {
	let { labelProps: r, inputProps: o, isSelected: c, isDisabled: l, isReadOnly: u, isPressed: p, isInvalid: m, inputRef: h, defaultClassName: g, isRequired: _ } = (0, x.useContext)(w), { isFocused: v, isFocusVisible: b, focusProps: S } = a(), T = l || u, E = (0, x.useContext)(C), { hoverProps: D, isHovered: O } = i({
		...e,
		isDisabled: T
	}), k = s({
		...e,
		defaultClassName: g,
		values: {
			isSelected: c,
			isPressed: p,
			isHovered: O,
			isFocused: v,
			isFocusVisible: b,
			isDisabled: l,
			isReadOnly: u,
			isInvalid: m,
			isRequired: _ || !1,
			state: E
		}
	}), A = t(e, { global: !0 });
	return delete A.id, delete A.onClick, x.createElement(f.label, {
		...d(A, r, D, k),
		ref: n,
		slot: e.slot || void 0,
		"data-selected": c || void 0,
		"data-pressed": p || void 0,
		"data-hovered": O || void 0,
		"data-focused": v || void 0,
		"data-focus-visible": b || void 0,
		"data-disabled": l || void 0,
		"data-readonly": u || void 0,
		"data-invalid": m || void 0,
		"data-required": _ || void 0
	}, x.createElement(y, { elementType: `span` }, x.createElement(`input`, {
		...d(o, S),
		ref: h
	})), k.children);
});
export { E as n, T as t };
