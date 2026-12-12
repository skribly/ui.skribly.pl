import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, F as n, H as r, Ht as i, I as a, Jt as o, N as s, P as c, Pt as l, Qt as u, Ut as d, Vt as f, Wt as p, X as m, Xt as h, Yt as g, Zt as _, en as v, j as y, q as b, qt as x, zt as S } from "./useOverflow.7j_41BBS.js";
import { r as C, t as w } from "./useFormReset.B-_g8wwV.js";
import { c as T, i as E, n as D, t as O } from "./useFormValidation.B_U_AIbJ.js";
import { c as k, r as A, s as j } from "./FocusScope.B2Y9HiZ4.js";
import { n as M } from "./Text.diwsWZcL.js";
import { t as N } from "./useSlot.qFk2lg9Q.js";
import { n as P } from "./react-dom.B9zIfLd2.js";
import { t as F } from "./useControlledState.DijOhE0s.js";
import { t as I } from "./VisuallyHidden.CyBsnN3z.js";
var L = new WeakMap(), R = e(P(), 1);
function z(e, t, n) {
	let { value: i, children: o, "aria-label": s, "aria-labelledby": c, onPressStart: l, onPressEnd: u, onPressChange: d, onPress: f, onPressUp: p, onClick: m } = e, h = e.isDisabled || t.isDisabled, g = t.selectedValue === i, v = (e) => {
		e.stopPropagation(), t.setSelectedValue(i);
	}, { pressProps: y, isPressed: x } = a({
		onPressStart: l,
		onPressEnd: u,
		onPressChange: d,
		onPress: f,
		onPressUp: p,
		onClick: m,
		isDisabled: h
	}), { pressProps: S, isPressed: C } = a({
		onPressStart: l,
		onPressEnd: u,
		onPressChange: d,
		onPressUp: p,
		onClick: m,
		isDisabled: h,
		onPress(e) {
			f?.(e), t.setSelectedValue(i), n.current?.focus();
		}
	}), { focusableProps: T } = b(_(e, { onFocus: () => t.setLastFocusedValue(i) }), n), E = _(y, T), D = r(e, { labelable: !0 }), k = -1;
	t.selectedValue == null ? (t.lastFocusedValue === i || t.lastFocusedValue == null) && (k = 0) : t.selectedValue === i && (k = 0), h && (k = void 0);
	let { name: A, form: j, descriptionId: M, errorMessageId: P, validationBehavior: F } = L.get(t);
	w(n, t.defaultSelectedValue, t.setSelectedValue), O({ validationBehavior: F }, t, n);
	let I = N();
	return {
		labelProps: _(S, (0, R.useMemo)(() => ({
			onClick: (e) => e.preventDefault(),
			onMouseDown: (e) => e.preventDefault()
		}), [])),
		inputProps: _(D, {
			...E,
			type: `radio`,
			name: A,
			form: j,
			tabIndex: k,
			disabled: h,
			required: t.isRequired && F === `native`,
			checked: g,
			value: i,
			onChange: v,
			"aria-describedby": [
				e[`aria-describedby`],
				I.id,
				t.isInvalid ? P : null,
				M
			].filter(Boolean).join(` `) || void 0
		}),
		descriptionProps: I,
		isDisabled: h,
		isSelected: g,
		isPressed: x || C
	};
}
function B(e, i) {
	let { name: a, form: o, isReadOnly: s, isRequired: c, isDisabled: u, orientation: d = `vertical`, validationBehavior: f = `aria` } = e, { direction: p } = t(), { isInvalid: h, validationErrors: g, validationDetails: y } = i.displayValidation, { labelProps: b, fieldProps: x, descriptionProps: C, errorMessageProps: w } = D({
		...e,
		labelElementType: `span`,
		isInvalid: i.isInvalid,
		errorMessage: e.errorMessage || g
	}), T = r(e, { labelable: !0 }), { focusWithinProps: E } = n({
		onBlurWithin(t) {
			e.onBlur?.(t), i.selectedValue || i.setLastFocusedValue(null);
		},
		onFocusWithin: e.onFocus,
		onFocusWithinChange: e.onFocusChange
	});
	function O(e, t) {
		let n = A(t.currentTarget, {
			from: l(t),
			accept: (e) => e instanceof S(e).HTMLInputElement && e.type === `radio`
		}), r;
		return e === `next` ? (r = n.nextNode(), r ||= (n.currentNode = t.currentTarget, n.firstChild())) : (r = n.previousNode(), r ||= (n.currentNode = t.currentTarget, n.lastChild())), r ? (r.focus(), i.setSelectedValue(r.value), !0) : !1;
	}
	let { keyboardProps: k } = m({
		shortcuts: {
			ArrowRight: (e) => O(p === `rtl` && d !== `vertical` ? `prev` : `next`, e),
			ArrowLeft: (e) => O(p === `rtl` && d !== `vertical` ? `next` : `prev`, e),
			ArrowDown: (e) => O(`next`, e),
			ArrowUp: (e) => O(`prev`, e)
		},
		allowRepeats: !0
	}), j = v(a);
	return L.set(i, {
		name: j,
		form: o,
		descriptionId: C.id,
		errorMessageId: w.id,
		validationBehavior: f
	}), {
		radioGroupProps: _(T, {
			role: `radiogroup`,
			...k,
			"aria-invalid": i.isInvalid || void 0,
			"aria-errormessage": e[`aria-errormessage`],
			"aria-readonly": s || void 0,
			"aria-required": c || void 0,
			"aria-disabled": u || void 0,
			"aria-orientation": d,
			...x,
			...E
		}),
		labelProps: b,
		descriptionProps: C,
		errorMessageProps: w,
		isInvalid: h,
		validationErrors: g,
		validationDetails: y
	};
}
var V = Math.round(Math.random() * 1e10), H = 0;
function U(e) {
	let t = (0, R.useMemo)(() => e.name || `radio-group-${V}-${++H}`, [e.name]), [n, r] = F(e.value, e.defaultValue ?? null, e.onChange), [i] = (0, R.useState)(n), [a, o] = (0, R.useState)(null), s = T({
		...e,
		value: n
	}), c = (t) => {
		!e.isReadOnly && !e.isDisabled && (r(t), s.commitValidation());
	}, l = s.displayValidation.isInvalid;
	return {
		...s,
		name: t,
		selectedValue: n,
		defaultSelectedValue: e.value === void 0 ? e.defaultValue ?? null : i,
		setSelectedValue: c,
		lastFocusedValue: a,
		setLastFocusedValue: o,
		isDisabled: e.isDisabled || !1,
		isReadOnly: e.isReadOnly || !1,
		isRequired: e.isRequired || !1,
		validationState: e.validationState || (l ? `invalid` : null),
		isInvalid: l
	};
}
var W = (0, R.createContext)(null), G = (0, R.createContext)(null), K = (0, R.createContext)(null), q = (0, R.forwardRef)(function(e, t) {
	[e, t] = i(e, t, W);
	let { validationBehavior: n } = g(E) || {}, a = e.validationBehavior ?? n ?? `native`, o = U({
		...e,
		validationBehavior: a
	}), [s, c] = p(!e[`aria-label`] && !e[`aria-labelledby`]), { radioGroupProps: l, labelProps: u, descriptionProps: m, errorMessageProps: h, ...v } = B({
		...e,
		label: c,
		validationBehavior: a
	}, o), b = d({
		...e,
		values: {
			orientation: e.orientation || `vertical`,
			isDisabled: o.isDisabled,
			isReadOnly: o.isReadOnly,
			isRequired: o.isRequired,
			isInvalid: o.isInvalid,
			state: o
		},
		defaultClassName: `react-aria-RadioGroup`
	}), S = r(e, { global: !0 });
	return R.createElement(x.div, {
		..._(S, b, l),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || `vertical`,
		"data-invalid": o.isInvalid || void 0,
		"data-disabled": o.isDisabled || void 0,
		"data-readonly": o.isReadOnly || void 0,
		"data-required": o.isRequired || void 0
	}, R.createElement(f, { values: [
		[K, o],
		[y, {
			...u,
			ref: s,
			elementType: `span`
		}],
		[M, { slots: {
			description: m,
			errorMessage: h
		} }],
		[C, v]
	] }, R.createElement(k, null, b.children)));
}), J = (0, R.createContext)(null), Y = (0, R.forwardRef)(function(e, t) {
	let { inputRef: n = null, ...a } = e;
	[e, t] = i(a, t, G);
	let s = R.useContext(K), c = h((0, R.useMemo)(() => u(n, e.inputRef === void 0 ? null : e.inputRef), [n, e.inputRef])), l = z({
		...o(e),
		children: typeof e.children == `function` || e.children
	}, s, c), { descriptionProps: p, isSelected: m, isDisabled: g } = l, v = d({
		...e,
		defaultClassName: `react-aria-RadioField`,
		values: {
			isSelected: m,
			isDisabled: g,
			isReadOnly: s.isReadOnly,
			isInvalid: s.isInvalid,
			isRequired: s.isRequired
		}
	}), y = r(e, { global: !0 });
	return delete y.id, delete y.onClick, R.createElement(x.div, {
		..._(y, v),
		ref: t,
		"data-selected": m || void 0,
		"data-disabled": g || void 0,
		"data-readonly": s.isReadOnly || void 0,
		"data-invalid": s.isInvalid || void 0,
		"data-required": s.isRequired || void 0
	}, R.createElement(f, { values: [
		[j, { isSelected: m }],
		[J, {
			...l,
			inputRef: c,
			defaultClassName: `react-aria-RadioButton`
		}],
		[M, { slots: { description: p } }]
	] }, v.children));
}), X = (0, R.forwardRef)(function(e, t) {
	let { labelProps: n, inputProps: i, isSelected: a, isDisabled: o, isPressed: l, defaultClassName: u, inputRef: f } = (0, R.useContext)(J), p = R.useContext(K), { isFocused: m, isFocusVisible: h, focusProps: g } = c(), v = o || p.isReadOnly, { hoverProps: y, isHovered: b } = s({
		...e,
		isDisabled: v
	}), S = d({
		...e,
		defaultClassName: u,
		values: {
			isSelected: a,
			isPressed: l,
			isHovered: b,
			isFocused: m,
			isFocusVisible: h,
			isDisabled: o,
			isReadOnly: p.isReadOnly,
			isInvalid: p.isInvalid,
			isRequired: p.isRequired
		}
	}), C = r(e, { global: !0 });
	return delete C.id, delete C.onClick, R.createElement(x.label, {
		..._(C, n, y, S),
		ref: t,
		"data-selected": a || void 0,
		"data-pressed": l || void 0,
		"data-hovered": b || void 0,
		"data-focused": m || void 0,
		"data-focus-visible": h || void 0,
		"data-disabled": o || void 0,
		"data-readonly": p.isReadOnly || void 0,
		"data-invalid": p.isInvalid || void 0,
		"data-required": p.isRequired || void 0
	}, R.createElement(I, { elementType: `span` }, R.createElement(`input`, {
		..._(i, g),
		ref: f
	})), S.children);
});
export { q as n, X as r, Y as t };
