import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as t, F, H, Ht as E, I, Jt as o, N, P as c, Pt as l, Qt as u, Ut as d, Vt as f, Wt as p, X as m, Xt as h, Yt as g, Zt as _, en as v, j, q, qt as x, zt as S } from "./useOverflow.B66oVrUV.js";
import { r, t as w } from "./useFormReset.6gptUsZy.js";
import { c as T, i, n, t as O } from "./useFormValidation.Op5tptm0.js";
import { c as k, r as A, s } from "./FocusScope.DUyiifMt.js";
import { n as M } from "./Text.h36NFjvb.js";
import { t as y } from "./useSlot.bj-iJqqT.js";
import { n as P } from "./react-dom.D67QX-DD.js";
import { t as D } from "./useControlledState.CEBVubR6.js";
import { t as a } from "./VisuallyHidden.BbnccEVX.js";
var L = new WeakMap(), R = e(P(), 1), z = Math.round(Math.random() * 1e10), B = 0, V = R.createContext(null), C = R.createContext(null), U = R.createContext(null), W = R.forwardRef(function(e, I) {
	[e, I] = E(e, I, V);
	let { validationBehavior: o } = g(i) || {}, N = e.validationBehavior ?? o ?? `native`, c = function(e) {
		let t = R.useMemo(() => e.name || `radio-group-${z}-${++B}`, [e.name]), [F, H] = D(e.value, e.defaultValue ?? null, e.onChange), [E] = R.useState(F), [I, o] = R.useState(null), N = T({
			...e,
			value: F
		}), c = (t) => {
			!e.isReadOnly && !e.isDisabled && (H(t), N.commitValidation());
		}, l = N.displayValidation.isInvalid;
		return {
			...N,
			name: t,
			selectedValue: F,
			defaultSelectedValue: e.value === void 0 ? e.defaultValue ?? null : E,
			setSelectedValue: c,
			lastFocusedValue: I,
			setLastFocusedValue: o,
			isDisabled: e.isDisabled || !1,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1,
			validationState: e.validationState || (l ? `invalid` : null),
			isInvalid: l
		};
	}({
		...e,
		validationBehavior: N
	}), [u, h] = p(!e[`aria-label`] && !e[`aria-labelledby`]), { radioGroupProps: q, labelProps: w, descriptionProps: O, errorMessageProps: s, ...y } = function(e, E) {
		let { name: I, form: o, isReadOnly: N, isRequired: c, isDisabled: u, orientation: d = `vertical`, validationBehavior: f = `aria` } = e, { direction: p } = t(), { isInvalid: h, validationErrors: g, validationDetails: j } = E.displayValidation, { labelProps: q, fieldProps: x, descriptionProps: r, errorMessageProps: w } = n({
			...e,
			labelElementType: `span`,
			isInvalid: E.isInvalid,
			errorMessage: e.errorMessage || g
		}), T = H(e, { labelable: !0 }), { focusWithinProps: i } = F({
			onBlurWithin(t) {
				e.onBlur?.(t), E.selectedValue || E.setLastFocusedValue(null);
			},
			onFocusWithin: e.onFocus,
			onFocusWithinChange: e.onFocusChange
		});
		function O(e, t) {
			let F = A(t.currentTarget, {
				from: l(t),
				accept: (e) => e instanceof S(e).HTMLInputElement && e.type === `radio`
			}), H;
			return e === `next` ? (H = F.nextNode(), H ||= (F.currentNode = t.currentTarget, F.firstChild())) : (H = F.previousNode(), H ||= (F.currentNode = t.currentTarget, F.lastChild())), H ? (H.focus(), E.setSelectedValue(H.value), !0) : !1;
		}
		let { keyboardProps: k } = m({
			shortcuts: {
				ArrowRight: (e) => O(p === `rtl` && d !== `vertical` ? `prev` : `next`, e),
				ArrowLeft: (e) => O(p === `rtl` && d !== `vertical` ? `next` : `prev`, e),
				ArrowDown: (e) => O(`next`, e),
				ArrowUp: (e) => O(`prev`, e)
			},
			allowRepeats: !0
		}), s = v(I);
		return L.set(E, {
			name: s,
			form: o,
			descriptionId: r.id,
			errorMessageId: w.id,
			validationBehavior: f
		}), {
			radioGroupProps: _(T, {
				role: `radiogroup`,
				...k,
				"aria-invalid": E.isInvalid || void 0,
				"aria-errormessage": e[`aria-errormessage`],
				"aria-readonly": N || void 0,
				"aria-required": c || void 0,
				"aria-disabled": u || void 0,
				"aria-orientation": d,
				...x,
				...i
			}),
			labelProps: q,
			descriptionProps: r,
			errorMessageProps: w,
			isInvalid: h,
			validationErrors: g,
			validationDetails: j
		};
	}({
		...e,
		label: h,
		validationBehavior: N
	}, c), P = d({
		...e,
		values: {
			orientation: e.orientation || `vertical`,
			isDisabled: c.isDisabled,
			isReadOnly: c.isReadOnly,
			isRequired: c.isRequired,
			isInvalid: c.isInvalid,
			state: c
		},
		defaultClassName: `react-aria-RadioGroup`
	}), a = H(e, { global: !0 });
	return R.createElement(x.div, {
		..._(a, P, q),
		ref: I,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || `vertical`,
		"data-invalid": c.isInvalid || void 0,
		"data-disabled": c.isDisabled || void 0,
		"data-readonly": c.isReadOnly || void 0,
		"data-required": c.isRequired || void 0
	}, R.createElement(f, { values: [
		[U, c],
		[j, {
			...w,
			ref: u,
			elementType: `span`
		}],
		[M, { slots: {
			description: O,
			errorMessage: s
		} }],
		[r, y]
	] }, R.createElement(k, null, P.children)));
}), G = R.createContext(null), K = R.forwardRef(function(e, t) {
	let { inputRef: F = null, ...N } = e;
	[e, t] = E(N, t, C);
	let c = R.useContext(U), l = h(R.useMemo(() => u(F, e.inputRef === void 0 ? null : e.inputRef), [F, e.inputRef])), p = function(e, t, F) {
		let { value: E, children: o, "aria-label": N, "aria-labelledby": c, onPressStart: l, onPressEnd: u, onPressChange: d, onPress: f, onPressUp: p, onClick: m } = e, h = e.isDisabled || t.isDisabled, g = t.selectedValue === E, v = (e) => {
			e.stopPropagation(), t.setSelectedValue(E);
		}, { pressProps: j, isPressed: x } = I({
			onPressStart: l,
			onPressEnd: u,
			onPressChange: d,
			onPress: f,
			onPressUp: p,
			onClick: m,
			isDisabled: h
		}), { pressProps: S, isPressed: r } = I({
			onPressStart: l,
			onPressEnd: u,
			onPressChange: d,
			onPressUp: p,
			onClick: m,
			isDisabled: h,
			onPress(e) {
				f?.(e), t.setSelectedValue(E), F.current?.focus();
			}
		}), { focusableProps: T } = q(_(e, { onFocus: () => t.setLastFocusedValue(E) }), F), i = _(j, T), n = H(e, { labelable: !0 }), k = -1;
		t.selectedValue == null ? (t.lastFocusedValue === E || t.lastFocusedValue == null) && (k = 0) : t.selectedValue === E && (k = 0), h && (k = void 0);
		let { name: A, form: s, descriptionId: M, errorMessageId: P, validationBehavior: D } = L.get(t);
		w(F, t.defaultSelectedValue, t.setSelectedValue), O({ validationBehavior: D }, t, F);
		let a = y();
		return {
			labelProps: _(S, R.useMemo(() => ({
				onClick: (e) => e.preventDefault(),
				onMouseDown: (e) => e.preventDefault()
			}), [])),
			inputProps: _(n, {
				...i,
				type: `radio`,
				name: A,
				form: s,
				tabIndex: k,
				disabled: h,
				required: t.isRequired && D === `native`,
				checked: g,
				value: E,
				onChange: v,
				"aria-describedby": [
					e[`aria-describedby`],
					a.id,
					t.isInvalid ? P : null,
					M
				].filter(Boolean).join(` `) || void 0
			}),
			descriptionProps: a,
			isDisabled: h,
			isSelected: g,
			isPressed: x || r
		};
	}({
		...o(e),
		children: typeof e.children == `function` || e.children
	}, c, l), { descriptionProps: m, isSelected: g, isDisabled: v } = p, j = d({
		...e,
		defaultClassName: `react-aria-RadioField`,
		values: {
			isSelected: g,
			isDisabled: v,
			isReadOnly: c.isReadOnly,
			isInvalid: c.isInvalid,
			isRequired: c.isRequired
		}
	}), S = H(e, { global: !0 });
	return delete S.id, delete S.onClick, R.createElement(x.div, {
		..._(S, j),
		ref: t,
		"data-selected": g || void 0,
		"data-disabled": v || void 0,
		"data-readonly": c.isReadOnly || void 0,
		"data-invalid": c.isInvalid || void 0,
		"data-required": c.isRequired || void 0
	}, R.createElement(f, { values: [
		[s, { isSelected: g }],
		[G, {
			...p,
			inputRef: l,
			defaultClassName: `react-aria-RadioButton`
		}],
		[M, { slots: { description: m } }]
	] }, j.children));
}), b = R.forwardRef(function(e, t) {
	let { labelProps: F, inputProps: E, isSelected: I, isDisabled: o, isPressed: l, defaultClassName: u, inputRef: f } = R.useContext(G), p = R.useContext(U), { isFocused: m, isFocusVisible: h, focusProps: g } = c(), v = o || p.isReadOnly, { hoverProps: j, isHovered: q } = N({
		...e,
		isDisabled: v
	}), S = d({
		...e,
		defaultClassName: u,
		values: {
			isSelected: I,
			isPressed: l,
			isHovered: q,
			isFocused: m,
			isFocusVisible: h,
			isDisabled: o,
			isReadOnly: p.isReadOnly,
			isInvalid: p.isInvalid,
			isRequired: p.isRequired
		}
	}), r = H(e, { global: !0 });
	return delete r.id, delete r.onClick, R.createElement(x.label, {
		..._(r, F, j, S),
		ref: t,
		"data-selected": I || void 0,
		"data-pressed": l || void 0,
		"data-hovered": q || void 0,
		"data-focused": m || void 0,
		"data-focus-visible": h || void 0,
		"data-disabled": o || void 0,
		"data-readonly": p.isReadOnly || void 0,
		"data-invalid": p.isInvalid || void 0,
		"data-required": p.isRequired || void 0
	}, R.createElement(a, { elementType: `span` }, R.createElement(`input`, {
		..._(E, g),
		ref: f
	})), S.children);
});
export { W as n, b as r, K as t };
