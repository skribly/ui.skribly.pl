import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { F as t, H as n, Ht as r, Jt as i, N as a, P as o, Qt as s, Ut as c, Vt as l, Wt as u, Xt as d, Yt as f, Zt as p, j as m, qt as h } from "./useOverflow.7j_41BBS.js";
import { r as g } from "./useFormReset.B-_g8wwV.js";
import { a as _, c as v, i as y, n as b, o as x, s as S } from "./useFormValidation.B_U_AIbJ.js";
import { n as C } from "./Text.diwsWZcL.js";
import { t as w } from "./useToggle.BpDby4Yb.js";
import { n as T } from "./react-dom.B9zIfLd2.js";
import { i as E } from "./ToggleButton.B29D5Lu8.js";
import { t as D } from "./useControlledState.DijOhE0s.js";
import { t as O } from "./VisuallyHidden.CyBsnN3z.js";
var k = new WeakMap();
function A(e, r) {
	let { isDisabled: i, name: a, form: o, validationBehavior: s = `aria` } = e, { isInvalid: c, validationErrors: l, validationDetails: u } = r.displayValidation, { labelProps: d, fieldProps: f, descriptionProps: m, errorMessageProps: h } = b({
		...e,
		labelElementType: `span`,
		isInvalid: c,
		errorMessage: e.errorMessage || l
	});
	k.set(r, {
		name: a,
		form: o,
		descriptionId: m.id,
		errorMessageId: h.id,
		validationBehavior: s
	});
	let g = n(e, { labelable: !0 }), { focusWithinProps: _ } = t({
		onBlurWithin: e.onBlur,
		onFocusWithin: e.onFocus,
		onFocusWithinChange: e.onFocusChange
	});
	return {
		groupProps: p(g, {
			role: `group`,
			"aria-disabled": i || void 0,
			...f,
			..._
		}),
		labelProps: d,
		descriptionProps: m,
		errorMessageProps: h,
		isInvalid: c,
		validationErrors: l,
		validationDetails: u
	};
}
var j = e(T(), 1);
function M(e, t, n) {
	let { labelProps: r, inputProps: i, descriptionProps: a, errorMessageProps: o, isSelected: s, isPressed: c, isDisabled: l, isReadOnly: u, isInvalid: d, validationErrors: f, validationDetails: m } = w(e, t, n), { isIndeterminate: h } = e;
	return (0, j.useEffect)(() => {
		n.current && (n.current.indeterminate = !!h);
	}), {
		labelProps: p(r, (0, j.useMemo)(() => ({ onMouseDown: (e) => e.preventDefault() }), [])),
		inputProps: i,
		descriptionProps: a,
		errorMessageProps: o,
		isSelected: s,
		isPressed: c,
		isDisabled: l,
		isReadOnly: u,
		isInvalid: d,
		validationErrors: f,
		validationDetails: m
	};
}
function N(e, t, n) {
	let r = E({
		isReadOnly: e.isReadOnly || t.isReadOnly,
		isSelected: t.isSelected(e.value),
		defaultSelected: t.defaultValue.includes(e.value),
		onChange(n) {
			n ? t.addValue(e.value) : t.removeValue(e.value), e.onChange && e.onChange(n);
		}
	}), { name: i, form: a, descriptionId: o, errorMessageId: s, validationBehavior: c } = k.get(t);
	c = e.validationBehavior ?? c;
	let { realtimeValidation: l } = v({
		...e,
		value: r.isSelected,
		name: void 0,
		validationBehavior: `aria`
	}), u = (0, j.useRef)(S), d = () => {
		t.setInvalid(e.value, l.isInvalid ? l : u.current);
	};
	(0, j.useEffect)(d);
	let f = t.realtimeValidation.isInvalid ? t.realtimeValidation : l, p = c === `native` ? t.displayValidation : f, m = M({
		...e,
		isReadOnly: e.isReadOnly || t.isReadOnly,
		isDisabled: e.isDisabled || t.isDisabled,
		name: e.name || i,
		form: e.form || a,
		isRequired: e.isRequired ?? t.isRequired,
		validationBehavior: c,
		[x]: {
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
		...m,
		inputProps: {
			...m.inputProps,
			"aria-describedby": [
				m.inputProps[`aria-describedby`],
				t.isInvalid ? s : null,
				o
			].filter(Boolean).join(` `) || void 0
		}
	};
}
function P(e = {}) {
	let [t, n] = D(e.value, e.defaultValue || [], e.onChange), [r] = (0, j.useState)(t), i = !!e.isRequired && t.length === 0, a = (0, j.useRef)(new Map()), o = v({
		...e,
		value: t
	}), s = o.displayValidation.isInvalid;
	return {
		...o,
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
			let n = new Map(a.current);
			t.isInvalid ? n.set(e, t) : n.delete(e), a.current = n, o.updateValidation(_(...n.values()));
		},
		validationState: e.validationState ?? (s ? `invalid` : null),
		isInvalid: s,
		isRequired: i
	};
}
var F = (0, j.createContext)(null), I = (0, j.createContext)(null), L = (0, j.createContext)(null), R = (0, j.createContext)(null), z = (0, j.forwardRef)(function(e, t) {
	[e, t] = r(e, t, L);
	let { validationBehavior: i } = f(y) || {}, a = e.validationBehavior ?? i ?? `native`, o = P({
		...e,
		validationBehavior: a
	}), [s, d] = u(!e[`aria-label`] && !e[`aria-labelledby`]), { groupProps: _, labelProps: v, descriptionProps: b, errorMessageProps: x, ...S } = A({
		...e,
		label: d,
		validationBehavior: a
	}, o), w = c({
		...e,
		values: {
			isDisabled: o.isDisabled,
			isReadOnly: o.isReadOnly,
			isRequired: e.isRequired || !1,
			isInvalid: o.isInvalid,
			state: o
		},
		defaultClassName: `react-aria-CheckboxGroup`
	}), T = n(e, { global: !0 });
	return j.createElement(h.div, {
		...p(T, w, _),
		ref: t,
		slot: e.slot || void 0,
		"data-readonly": o.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-invalid": o.isInvalid || void 0,
		"data-disabled": e.isDisabled || void 0
	}, j.createElement(l, { values: [
		[R, o],
		[m, {
			...v,
			ref: s,
			elementType: `span`
		}],
		[C, { slots: {
			description: b,
			errorMessage: x
		} }],
		[g, S]
	] }, w.children));
}), B = (0, j.createContext)(null), V = (0, j.forwardRef)(function(e, t) {
	let { inputRef: i = null, ...a } = e;
	[e, t] = r(a, t, I);
	let o = (0, j.useContext)(R), [s, u] = H(e, i), { descriptionProps: d, errorMessageProps: f, isSelected: m, isDisabled: _, isReadOnly: v, isInvalid: y, validationDetails: b, validationErrors: x } = s, S = c({
		...e,
		defaultClassName: `react-aria-CheckboxField`,
		values: {
			isSelected: m,
			isIndeterminate: e.isIndeterminate || !1,
			isDisabled: _,
			isReadOnly: v,
			isInvalid: y,
			isRequired: e.isRequired || !1
		}
	}), w = n(e, { global: !0 });
	return delete w.id, delete w.onClick, j.createElement(h.div, {
		...p(w, S),
		ref: t,
		slot: e.slot || void 0,
		"data-selected": m || void 0,
		"data-indeterminate": e.isIndeterminate || void 0,
		"data-disabled": _ || void 0,
		"data-readonly": v || void 0,
		"data-invalid": y || void 0,
		"data-required": e.isRequired || void 0
	}, j.createElement(l, { values: [
		[B, {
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
		[g, o ? null : {
			isInvalid: y,
			validationDetails: b,
			validationErrors: x
		}]
	] }, S.children));
});
function H(e, t) {
	let { validationBehavior: n } = f(y) || {}, r = e.validationBehavior ?? n ?? `native`, a = (0, j.useContext)(R), o = d((0, j.useMemo)(() => s(t, e.inputRef === void 0 ? null : e.inputRef), [t, e.inputRef])), c = {
		...i(e),
		children: typeof e.children == `function` || e.children,
		value: e.value,
		validationBehavior: r
	};
	return [a ? N(c, a, o) : M(c, E(e), o), o];
}
var U = (0, j.forwardRef)(function(e, t) {
	let { inputRef: n = null, ...i } = e;
	[e, t] = r(i, t, F);
	let [a, o] = H(e, n);
	return j.createElement(B.Provider, { value: {
		...a,
		inputRef: o,
		defaultClassName: `react-aria-Checkbox`,
		isIndeterminate: e.isIndeterminate,
		isRequired: e.isRequired
	} }, j.createElement(W, {
		...e,
		ref: t
	}));
}), W = (0, j.forwardRef)(function(e, t) {
	let { labelProps: r, inputProps: i, isSelected: s, isDisabled: l, isReadOnly: u, isPressed: d, isInvalid: f, inputRef: m, defaultClassName: g, isIndeterminate: _, isRequired: v } = (0, j.useContext)(B), { isFocused: y, isFocusVisible: b, focusProps: x } = o(), S = l || u, { hoverProps: C, isHovered: w } = a({
		...e,
		isDisabled: S
	}), T = c({
		...e,
		defaultClassName: g,
		values: {
			isSelected: s,
			isIndeterminate: _ || !1,
			isPressed: d,
			isHovered: w,
			isFocused: y,
			isFocusVisible: b,
			isDisabled: l,
			isReadOnly: u,
			isInvalid: f,
			isRequired: v || !1
		}
	}), E = n(e, { global: !0 });
	return delete E.id, delete E.onClick, j.createElement(h.label, {
		...p(E, r, C, T),
		ref: t,
		slot: e.slot || void 0,
		"data-selected": s || void 0,
		"data-indeterminate": _ || void 0,
		"data-pressed": d || void 0,
		"data-hovered": w || void 0,
		"data-focused": y || void 0,
		"data-focus-visible": b || void 0,
		"data-disabled": l || void 0,
		"data-readonly": u || void 0,
		"data-invalid": f || void 0,
		"data-required": v || void 0
	}, j.createElement(O, { elementType: `span` }, j.createElement(`input`, {
		...p(i, x),
		ref: m
	})), T.children);
});
export { F as a, V as i, z as n, I as o, W as r, U as t };
