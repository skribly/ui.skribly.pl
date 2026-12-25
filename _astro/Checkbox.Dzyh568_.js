import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { F as t, H as n, Ht as r, Jt as y, N, P, Qt as s, Ut as v, Vt as l, Wt as u, Xt as d, Yt as f, Zt as p, j, qt as h } from "./useOverflow.B66oVrUV.js";
import { r as g } from "./useFormReset.6gptUsZy.js";
import { a, c, i, n as b, o, s as S } from "./useFormValidation.Op5tptm0.js";
import { n as C } from "./Text.h36NFjvb.js";
import { t as w } from "./useToggle.DWH_c-QI.js";
import { n as T } from "./react-dom.D67QX-DD.js";
import { t as E } from "./useToggleState.BB57Oj5l.js";
import { t as D } from "./useControlledState.CEBVubR6.js";
import { t as O } from "./VisuallyHidden.BbnccEVX.js";
var k = new WeakMap(), A = e(T(), 1);
function m(e, t, n) {
	let { labelProps: r, inputProps: y, descriptionProps: N, errorMessageProps: P, isSelected: s, isPressed: v, isDisabled: l, isReadOnly: u, isInvalid: d, validationErrors: f, validationDetails: j } = w(e, t, n), { isIndeterminate: h } = e;
	return A.useEffect(() => {
		n.current && (n.current.indeterminate = !!h);
	}), {
		labelProps: p(r, A.useMemo(() => ({ onMouseDown: (e) => e.preventDefault() }), [])),
		inputProps: y,
		descriptionProps: N,
		errorMessageProps: P,
		isSelected: s,
		isPressed: v,
		isDisabled: l,
		isReadOnly: u,
		isInvalid: d,
		validationErrors: f,
		validationDetails: j
	};
}
function M(e = {}) {
	let [t, n] = D(e.value, e.defaultValue || [], e.onChange), [r] = A.useState(t), y = !!e.isRequired && t.length === 0, N = A.useRef(new Map()), P = c({
		...e,
		value: t
	}), s = P.displayValidation.isInvalid;
	return {
		...P,
		value: t,
		defaultValue: e.defaultValue ?? r,
		setValue(t) {
			e.isReadOnly || e.isDisabled || n(t);
		},
		isDisabled: e.isDisabled || !1,
		isReadOnly: e.isReadOnly || !1,
		isSelected(e) {
			return t.includes(e);
		},
		addValue(t) {
			e.isReadOnly || e.isDisabled || n((e) => e.includes(t) ? e : e.concat(t));
		},
		removeValue(r) {
			e.isReadOnly || e.isDisabled || t.includes(r) && n(t.filter((e) => e !== r));
		},
		toggleValue(r) {
			e.isReadOnly || e.isDisabled || (t.includes(r) ? n(t.filter((e) => e !== r)) : n(t.concat(r)));
		},
		setInvalid(e, t) {
			let n = new Map(N.current);
			t.isInvalid ? n.set(e, t) : n.delete(e), N.current = n, P.updateValidation(a(...n.values()));
		},
		validationState: e.validationState ?? (s ? `invalid` : null),
		isInvalid: s,
		isRequired: y
	};
}
var _ = A.createContext(null), x = A.createContext(null), F = A.createContext(null), I = A.createContext(null), L = A.forwardRef(function(e, y) {
	[e, y] = r(e, y, F);
	let { validationBehavior: N } = f(i) || {}, P = e.validationBehavior ?? N ?? `native`, s = M({
		...e,
		validationBehavior: P
	}), [d, a] = u(!e[`aria-label`] && !e[`aria-labelledby`]), { groupProps: c, labelProps: o, descriptionProps: S, errorMessageProps: w, ...T } = function(e, r) {
		let { isDisabled: y, name: N, form: P, validationBehavior: s = `aria` } = e, { isInvalid: v, validationErrors: l, validationDetails: u } = r.displayValidation, { labelProps: d, fieldProps: f, descriptionProps: j, errorMessageProps: h } = b({
			...e,
			labelElementType: `span`,
			isInvalid: v,
			errorMessage: e.errorMessage || l
		});
		k.set(r, {
			name: N,
			form: P,
			descriptionId: j.id,
			errorMessageId: h.id,
			validationBehavior: s
		});
		let g = n(e, { labelable: !0 }), { focusWithinProps: a } = t({
			onBlurWithin: e.onBlur,
			onFocusWithin: e.onFocus,
			onFocusWithinChange: e.onFocusChange
		});
		return {
			groupProps: p(g, {
				role: `group`,
				"aria-disabled": y || void 0,
				...f,
				...a
			}),
			labelProps: d,
			descriptionProps: j,
			errorMessageProps: h,
			isInvalid: v,
			validationErrors: l,
			validationDetails: u
		};
	}({
		...e,
		label: a,
		validationBehavior: P
	}, s), E = v({
		...e,
		values: {
			isDisabled: s.isDisabled,
			isReadOnly: s.isReadOnly,
			isRequired: e.isRequired || !1,
			isInvalid: s.isInvalid,
			state: s
		},
		defaultClassName: `react-aria-CheckboxGroup`
	}), D = n(e, { global: !0 });
	return A.createElement(h.div, {
		...p(D, E, c),
		ref: y,
		slot: e.slot || void 0,
		"data-readonly": s.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-invalid": s.isInvalid || void 0,
		"data-disabled": e.isDisabled || void 0
	}, A.createElement(l, { values: [
		[I, s],
		[j, {
			...o,
			ref: d,
			elementType: `span`
		}],
		[C, { slots: {
			description: S,
			errorMessage: w
		} }],
		[g, T]
	] }, E.children));
}), R = A.createContext(null), z = A.forwardRef(function(e, t) {
	let { inputRef: y = null, ...N } = e;
	[e, t] = r(N, t, x);
	let P = A.useContext(I), [s, u] = B(e, y), { descriptionProps: d, errorMessageProps: f, isSelected: j, isDisabled: a, isReadOnly: c, isInvalid: i, validationDetails: b, validationErrors: o } = s, S = v({
		...e,
		defaultClassName: `react-aria-CheckboxField`,
		values: {
			isSelected: j,
			isIndeterminate: e.isIndeterminate || !1,
			isDisabled: a,
			isReadOnly: c,
			isInvalid: i,
			isRequired: e.isRequired || !1
		}
	}), w = n(e, { global: !0 });
	return delete w.id, delete w.onClick, A.createElement(h.div, {
		...p(w, S),
		ref: t,
		slot: e.slot || void 0,
		"data-selected": j || void 0,
		"data-indeterminate": e.isIndeterminate || void 0,
		"data-disabled": a || void 0,
		"data-readonly": c || void 0,
		"data-invalid": i || void 0,
		"data-required": e.isRequired || void 0
	}, A.createElement(l, { values: [
		[R, {
			...s,
			inputRef: u,
			defaultClassName: `react-aria-CheckboxButton`,
			isIndeterminate: e.isIndeterminate,
			isRequired: e.isRequired
		}],
		[C, { slots: {
			description: d,
			errorMessage: f
		} }],
		[g, P ? null : {
			isInvalid: i,
			validationDetails: b,
			validationErrors: o
		}]
	] }, S.children));
});
function B(e, t) {
	let { validationBehavior: n } = f(i) || {}, r = e.validationBehavior ?? n ?? `native`, N = A.useContext(I), P = d(A.useMemo(() => s(t, e.inputRef === void 0 ? null : e.inputRef), [t, e.inputRef])), v = {
		...y(e),
		children: typeof e.children == `function` || e.children,
		value: e.value,
		validationBehavior: r
	};
	return [N ? function(e, t, n) {
		let r = E({
			isReadOnly: e.isReadOnly || t.isReadOnly,
			isSelected: t.isSelected(e.value),
			defaultSelected: t.defaultValue.includes(e.value),
			onChange(n) {
				n ? t.addValue(e.value) : t.removeValue(e.value), e.onChange && e.onChange(n);
			}
		}), { name: y, form: N, descriptionId: P, errorMessageId: s, validationBehavior: v } = k.get(t);
		v = e.validationBehavior ?? v;
		let { realtimeValidation: l } = c({
			...e,
			value: r.isSelected,
			name: void 0,
			validationBehavior: `aria`
		}), u = A.useRef(S), d = () => {
			t.setInvalid(e.value, l.isInvalid ? l : u.current);
		};
		A.useEffect(d);
		let f = t.realtimeValidation.isInvalid ? t.realtimeValidation : l, p = v === `native` ? t.displayValidation : f, j = m({
			...e,
			isReadOnly: e.isReadOnly || t.isReadOnly,
			isDisabled: e.isDisabled || t.isDisabled,
			name: e.name || y,
			form: e.form || N,
			isRequired: e.isRequired ?? t.isRequired,
			validationBehavior: v,
			[o]: {
				realtimeValidation: f,
				displayValidation: p,
				resetValidation: t.resetValidation,
				commitValidation: t.commitValidation,
				updateValidation(e) {
					u.current = e, d();
				}
			}
		}, r, n);
		return {
			...j,
			inputProps: {
				...j.inputProps,
				"aria-describedby": [
					j.inputProps[`aria-describedby`],
					t.isInvalid ? s : null,
					P
				].filter(Boolean).join(` `) || void 0
			}
		};
	}(v, N, P) : m(v, E(e), P), P];
}
var V = A.forwardRef(function(e, t) {
	let { inputRef: n = null, ...y } = e;
	[e, t] = r(y, t, _);
	let [N, P] = B(e, n);
	return A.createElement(R.Provider, { value: {
		...N,
		inputRef: P,
		defaultClassName: `react-aria-Checkbox`,
		isIndeterminate: e.isIndeterminate,
		isRequired: e.isRequired
	} }, A.createElement(H, {
		...e,
		ref: t
	}));
}), H = A.forwardRef(function(e, t) {
	let { labelProps: r, inputProps: y, isSelected: s, isDisabled: l, isReadOnly: u, isPressed: d, isInvalid: f, inputRef: j, defaultClassName: g, isIndeterminate: a, isRequired: c } = A.useContext(R), { isFocused: i, isFocusVisible: b, focusProps: o } = P(), S = l || u, { hoverProps: C, isHovered: w } = N({
		...e,
		isDisabled: S
	}), T = v({
		...e,
		defaultClassName: g,
		values: {
			isSelected: s,
			isIndeterminate: a || !1,
			isPressed: d,
			isHovered: w,
			isFocused: i,
			isFocusVisible: b,
			isDisabled: l,
			isReadOnly: u,
			isInvalid: f,
			isRequired: c || !1
		}
	}), E = n(e, { global: !0 });
	return delete E.id, delete E.onClick, A.createElement(h.label, {
		...p(E, r, C, T),
		ref: t,
		slot: e.slot || void 0,
		"data-selected": s || void 0,
		"data-indeterminate": a || void 0,
		"data-pressed": d || void 0,
		"data-hovered": w || void 0,
		"data-focused": i || void 0,
		"data-focus-visible": b || void 0,
		"data-disabled": l || void 0,
		"data-readonly": u || void 0,
		"data-invalid": f || void 0,
		"data-required": c || void 0
	}, A.createElement(O, { elementType: `span` }, A.createElement(`input`, {
		...p(y, o),
		ref: j
	})), T.children);
});
export { _ as a, z as i, L as n, x as o, H as r, V as t };
