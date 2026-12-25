import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { H, I, Pt as r, Zt as i, q as a } from "./useOverflow.B66oVrUV.js";
import { t } from "./useFormReset.6gptUsZy.js";
import { c, o, t as l } from "./useFormValidation.Op5tptm0.js";
import { t as u } from "./useSlot.bj-iJqqT.js";
import { n } from "./react-dom.D67QX-DD.js";
var f = e(n(), 1);
function p(e, n, p) {
	let { isDisabled: m = !1, isReadOnly: h = !1, value: g, name: _, form: v, children: y, isRequired: b, validationBehavior: x = `aria`, "aria-label": S, "aria-labelledby": C, "aria-describedby": w, onPressStart: T, onPressEnd: E, onPressChange: D, onPress: O, onPressUp: k, onClick: A } = e, j = c({
		...e,
		value: n.isSelected
	}), { isInvalid: M, validationErrors: N, validationDetails: P } = j.displayValidation;
	l(e, j, p);
	let F = (e) => {
		e.stopPropagation(), n.setSelected(r(e).checked);
	}, { pressProps: d, isPressed: L } = I({
		onPressStart: T,
		onPressEnd: E,
		onPressChange: D,
		onPress: O,
		onPressUp: k,
		onClick: A,
		isDisabled: m
	}), [R, z] = f.useState(!1), { pressProps: B } = I({
		onPressStart(e) {
			e.pointerType === `keyboard` || e.pointerType === `virtual` ? e.continuePropagation() : (T?.(e), D?.(!0), z(!0));
		},
		onPressEnd(e) {
			e.pointerType === `keyboard` || e.pointerType === `virtual` ? e.continuePropagation() : (E?.(e), D?.(!1), z(!1));
		},
		onPressUp(e) {
			e.pointerType === `keyboard` || e.pointerType === `virtual` ? e.continuePropagation() : k?.(e);
		},
		onClick: A,
		onPress(H) {
			if (H.pointerType === `keyboard` || H.pointerType === `virtual`) {
				H.continuePropagation();
				return;
			}
			O?.(H), n.toggle(), p.current?.focus();
			let { [o]: I } = e, { commitValidation: r } = I || j;
			r();
		},
		isDisabled: m || h
	}), { focusableProps: V } = a(e, p), s = i(d, V), U = H(e, { labelable: !0 });
	t(p, n.defaultSelected, n.setSelected);
	let W = u(), G = u();
	return {
		labelProps: i(B, { onClick: (e) => e.preventDefault() }),
		inputProps: i(U, {
			checked: n.isSelected,
			"aria-required": b && x === `aria` || void 0,
			required: b && x === `native`,
			"aria-invalid": M || e.validationState === `invalid` || void 0,
			"aria-errormessage": e[`aria-errormessage`],
			"aria-controls": e[`aria-controls`],
			"aria-readonly": h || void 0,
			"aria-describedby": [
				W.id,
				G.id,
				w
			].filter(Boolean).join(` `) || void 0,
			onChange: F,
			disabled: m,
			...g == null ? {} : { value: g },
			name: _,
			form: v,
			type: `checkbox`,
			...s
		}),
		descriptionProps: W,
		errorMessageProps: G,
		isSelected: n.isSelected,
		isPressed: L || R,
		isDisabled: m,
		isReadOnly: h,
		isInvalid: M || e.validationState === `invalid`,
		validationErrors: N,
		validationDetails: P
	};
}
export { p as t };
