import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { n as t } from "./react-dom.B9zIfLd2.js";
import { H as n, Ht as r, N as i, P as a, Pt as o, U as s, Ut as c, Zt as l, q as u, qt as d } from "./useOverflow.7j_41BBS.js";
import { t as f } from "./useControlledState.DijOhE0s.js";
import { t as p } from "./useFormReset.B-_g8wwV.js";
import { c as m, n as h, t as g } from "./useFormValidation.B_U_AIbJ.js";
var _ = e(t(), 1), v = (0, _.createContext)({}), y = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, b = s(function(e, t) {
	[e, t] = r(e, t, v);
	let { hoverProps: n, isHovered: o } = i({
		...e,
		isDisabled: e.disabled
	}), { isFocused: s, isFocusVisible: u, focusProps: f } = a({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), p = !!e[`aria-invalid`] && e[`aria-invalid`] !== `false`, m = c({
		...e,
		values: {
			isHovered: o,
			isFocused: s,
			isFocusVisible: u,
			isDisabled: e.disabled || !1,
			isInvalid: p
		},
		defaultClassName: `react-aria-Input`
	});
	return _.createElement(d.input, {
		...l(y(e), f, n),
		...m,
		ref: t,
		"data-focused": s || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": o || void 0,
		"data-focus-visible": u || void 0,
		"data-invalid": p || void 0
	});
});
function x(e, t) {
	let { inputElementType: r = `input`, isDisabled: i = !1, isRequired: a = !1, isReadOnly: s = !1, type: c = `text`, validationBehavior: d = `aria` } = e, [v, y] = f(e.value, e.defaultValue || ``, e.onChange), { focusableProps: b } = u(e, t), x = m({
		...e,
		value: v
	}), { isInvalid: S, validationErrors: C, validationDetails: w } = x.displayValidation, { labelProps: T, fieldProps: E, descriptionProps: D, errorMessageProps: O } = h({
		...e,
		isInvalid: S,
		errorMessage: e.errorMessage || C
	}), k = n(e, { labelable: !0 }), A = {
		type: c,
		pattern: e.pattern
	}, [j] = (0, _.useState)(v);
	return p(t, e.defaultValue ?? j, y), g(e, x, t), {
		labelProps: T,
		inputProps: l(k, r === `input` ? A : void 0, {
			disabled: i,
			readOnly: s,
			required: a && d === `native`,
			"aria-required": a && d === `aria` || void 0,
			"aria-invalid": S || void 0,
			"aria-errormessage": e[`aria-errormessage`],
			"aria-activedescendant": e[`aria-activedescendant`],
			"aria-autocomplete": e[`aria-autocomplete`],
			"aria-haspopup": e[`aria-haspopup`],
			"aria-controls": e[`aria-controls`],
			value: v,
			onChange: (e) => y(o(e).value),
			autoComplete: e.autoComplete,
			autoCapitalize: e.autoCapitalize,
			maxLength: e.maxLength,
			minLength: e.minLength,
			name: e.name,
			form: e.form,
			placeholder: e.placeholder,
			inputMode: e.inputMode,
			autoCorrect: e.autoCorrect,
			spellCheck: e.spellCheck,
			enterKeyHint: e.enterKeyHint,
			onCopy: e.onCopy,
			onCut: e.onCut,
			onPaste: e.onPaste,
			onCompositionEnd: e.onCompositionEnd,
			onCompositionStart: e.onCompositionStart,
			onCompositionUpdate: e.onCompositionUpdate,
			onSelect: e.onSelect,
			onBeforeInput: e.onBeforeInput,
			onInput: e.onInput,
			...b,
			...E
		}),
		descriptionProps: D,
		errorMessageProps: O,
		isInvalid: S,
		validationErrors: C,
		validationDetails: w
	};
}
export { v as n, b as r, x as t };
