import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as y, Ht as h, Jt as m, N, P, U as o, Ut as s, Vt as c, Wt as l, Yt as u, Zt as d, j, qt as p } from "./useOverflow.B66oVrUV.js";
import { r } from "./useFormReset.6gptUsZy.js";
import { n } from "./Autocomplete.CTpFc7fG.js";
import { i } from "./useFormValidation.Op5tptm0.js";
import { n as _ } from "./Group.Bu8pTxgc.js";
import { n as v, t } from "./useTextField.Cx9944x6.js";
import { n as b } from "./react-dom.D67QX-DD.js";
import { n as x } from "./Text.h36NFjvb.js";
var S = e(b(), 1), C = S.createContext({}), w = (e) => {
	let { onHoverStart: y, onHoverChange: h, onHoverEnd: m, ...N } = e;
	return N;
}, T = S.forwardRef(function(e, y) {
	[e, y] = h(e, y, C);
	let { hoverProps: m, isHovered: o } = N(e), { isFocused: c, isFocusVisible: l, focusProps: u } = P({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), j = !!e[`aria-invalid`] && e[`aria-invalid`] !== `false`, r = s({
		...e,
		values: {
			isHovered: o,
			isFocused: c,
			isFocusVisible: l,
			isDisabled: e.disabled || !1,
			isInvalid: j
		},
		defaultClassName: `react-aria-TextArea`
	});
	return S.createElement(p.textarea, {
		...d(w(e), u, m),
		...r,
		ref: y,
		"data-focused": c || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": o || void 0,
		"data-focus-visible": l || void 0,
		"data-invalid": j || void 0
	});
}), E = S.createContext(null), D = o(function(e, N) {
	[e, N] = h(e, N, E);
	let { validationBehavior: P } = u(i) || {}, o = e.validationBehavior ?? P ?? `native`, d = S.useRef(null);
	[e, d] = h(e, d, n);
	let [b, w] = l(!e[`aria-label`] && !e[`aria-labelledby`]), [T, D] = S.useState(`input`), { labelProps: O, inputProps: k, descriptionProps: A, errorMessageProps: f, ...M } = t({
		...m(e),
		inputElementType: T,
		label: w,
		validationBehavior: o
	}, d), g = S.useCallback((e) => {
		d.current = e, e && D(e instanceof HTMLTextAreaElement ? `textarea` : `input`);
	}, [d]), a = s({
		...e,
		values: {
			isDisabled: e.isDisabled || !1,
			isInvalid: M.isInvalid,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: `react-aria-TextField`
	}), F = y(e, { global: !0 });
	return delete F.id, S.createElement(p.div, {
		...F,
		...a,
		ref: N,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": M.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}, S.createElement(c, { values: [
		[j, {
			...O,
			ref: b
		}],
		[v, {
			...k,
			ref: g
		}],
		[C, {
			...k,
			ref: g
		}],
		[_, {
			role: `presentation`,
			isInvalid: M.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[x, { slots: {
			description: A,
			errorMessage: f
		} }],
		[r, M]
	] }, a.children));
});
export { T as n, D as t };
