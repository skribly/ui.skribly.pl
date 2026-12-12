import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { H as t, Ht as n, Jt as r, N as i, P as a, U as o, Ut as s, Vt as c, Wt as l, Yt as u, Zt as d, j as f, qt as p } from "./useOverflow.7j_41BBS.js";
import { r as m } from "./useFormReset.B-_g8wwV.js";
import { n as h } from "./Autocomplete.CNndoq1L.js";
import { i as g } from "./useFormValidation.B_U_AIbJ.js";
import { n as _ } from "./Group.DnvAwul0.js";
import { n as v, t as y } from "./useTextField.CN1Fkbz1.js";
import { n as b } from "./react-dom.B9zIfLd2.js";
import { n as x } from "./Text.diwsWZcL.js";
var S = e(b(), 1), C = (0, S.createContext)({}), w = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, T = (0, S.forwardRef)(function(e, t) {
	[e, t] = n(e, t, C);
	let { hoverProps: r, isHovered: o } = i(e), { isFocused: c, isFocusVisible: l, focusProps: u } = a({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), f = !!e[`aria-invalid`] && e[`aria-invalid`] !== `false`, m = s({
		...e,
		values: {
			isHovered: o,
			isFocused: c,
			isFocusVisible: l,
			isDisabled: e.disabled || !1,
			isInvalid: f
		},
		defaultClassName: `react-aria-TextArea`
	});
	return S.createElement(p.textarea, {
		...d(w(e), u, r),
		...m,
		ref: t,
		"data-focused": c || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": o || void 0,
		"data-focus-visible": l || void 0,
		"data-invalid": f || void 0
	});
}), E = (0, S.createContext)(null), D = o(function(e, i) {
	[e, i] = n(e, i, E);
	let { validationBehavior: a } = u(g) || {}, o = e.validationBehavior ?? a ?? `native`, d = (0, S.useRef)(null);
	[e, d] = n(e, d, h);
	let [b, w] = l(!e[`aria-label`] && !e[`aria-labelledby`]), [T, D] = (0, S.useState)(`input`), { labelProps: O, inputProps: k, descriptionProps: A, errorMessageProps: j, ...M } = y({
		...r(e),
		inputElementType: T,
		label: w,
		validationBehavior: o
	}, d), N = (0, S.useCallback)((e) => {
		d.current = e, e && D(e instanceof HTMLTextAreaElement ? `textarea` : `input`);
	}, [d]), P = s({
		...e,
		values: {
			isDisabled: e.isDisabled || !1,
			isInvalid: M.isInvalid,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: `react-aria-TextField`
	}), F = t(e, { global: !0 });
	return delete F.id, S.createElement(p.div, {
		...F,
		...P,
		ref: i,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": M.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}, S.createElement(c, { values: [
		[f, {
			...O,
			ref: b
		}],
		[v, {
			...k,
			ref: N
		}],
		[C, {
			...k,
			ref: N
		}],
		[_, {
			role: `presentation`,
			isInvalid: M.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[x, { slots: {
			description: A,
			errorMessage: j
		} }],
		[m, M]
	] }, P.children));
});
export { T as n, D as t };
