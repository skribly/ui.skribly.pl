import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { H as f, Ht as r, N as i, P as a, Pt as o, U as s, Ut as m, Zt as l, q as u, qt as d } from "./useOverflow.B66oVrUV.js";
import { t } from "./useControlledState.CEBVubR6.js";
import { t as p } from "./useFormReset.6gptUsZy.js";
import { c, n as h, t as g } from "./useFormValidation.Op5tptm0.js";
var _ = e(n(), 1), v = _.createContext({}), y = (e) => {
	let { onHoverStart: n, onHoverChange: f, onHoverEnd: r, ...i } = e;
	return i;
}, b = s(function(e, n) {
	[e, n] = r(e, n, v);
	let { hoverProps: f, isHovered: o } = i({
		...e,
		isDisabled: e.disabled
	}), { isFocused: s, isFocusVisible: u, focusProps: t } = a({
		isTextInput: !0,
		autoFocus: e.autoFocus
	}), p = !!e[`aria-invalid`] && e[`aria-invalid`] !== `false`, c = m({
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
		...l(y(e), t, f),
		...c,
		ref: n,
		"data-focused": s || void 0,
		"data-disabled": e.disabled || void 0,
		"data-hovered": o || void 0,
		"data-focus-visible": u || void 0,
		"data-invalid": p || void 0
	});
});
function x(e, n) {
	let { inputElementType: r = `input`, isDisabled: i = !1, isRequired: a = !1, isReadOnly: s = !1, type: m = `text`, validationBehavior: d = `aria` } = e, [v, y] = t(e.value, e.defaultValue || ``, e.onChange), { focusableProps: b } = u(e, n), x = c({
		...e,
		value: v
	}), { isInvalid: S, validationErrors: C, validationDetails: w } = x.displayValidation, { labelProps: T, fieldProps: E, descriptionProps: D, errorMessageProps: O } = h({
		...e,
		isInvalid: S,
		errorMessage: e.errorMessage || C
	}), k = f(e, { labelable: !0 }), A = {
		type: m,
		pattern: e.pattern
	}, [j] = _.useState(v);
	return p(n, e.defaultValue ?? j, y), g(e, x, n), {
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
			[parseInt(_.version, 10) >= 17 ? `enterKeyHint` : `enterkeyhint`]: e.enterKeyHint,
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
