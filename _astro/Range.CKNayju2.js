import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { $, A, D as i, H as a, Ht as o, L as s, N as c, O as l, P as u, Pt as d, T, Ut as p, Vt as m, Wt as h, X, Yt as _, Zt as v, _ as y, at as b, g as n, j, kt as C, q, qt as x } from "./useOverflow.B66oVrUV.js";
import { t as E } from "./useMove.Di13k7fz.js";
import { t as D } from "./useFormReset.6gptUsZy.js";
import { t as O } from "./useControlledState.CEBVubR6.js";
import { t as k } from "./VisuallyHidden.BbnccEVX.js";
import { f, n as S } from "./styles.Cf-t-_1x.js";
var M = new WeakMap();
function N(e, t) {
	let n = M.get(e);
	if (!n) throw Error(`Unknown slider state`);
	return `${n.id}-${t}`;
}
var P = e(t(), 1);
function F(e, t, n) {
	let { labelProps: r, fieldProps: i } = A(e), a = e.orientation === `vertical`;
	M.set(t, {
		id: r.id ?? i.id,
		"aria-describedby": e[`aria-describedby`],
		"aria-details": e[`aria-details`]
	});
	let { direction: o } = $(), { addGlobalListener: c, removeGlobalListener: l } = s(), u = P.useRef(null), d = o === `rtl`, p = P.useRef(null), { moveProps: m } = E({
		onMoveStart() {
			p.current = null;
		},
		onMove({ deltaX: e, deltaY: r }) {
			if (!n.current) return;
			let { height: i, width: o } = n.current.getBoundingClientRect(), s = a ? i : o;
			p.current == null && u.current != null && (p.current = t.getThumbPercent(u.current) * s);
			let c = a ? r : e;
			if ((a || d) && (c = -c), p.current += c, u.current != null && n.current) {
				let e = T(p.current / s, 0, 1);
				t.setThumbPercent(u.current, e);
			}
		},
		onMoveEnd() {
			u.current != null && (t.setThumbDragging(u.current, !1), u.current = null);
		}
	}), h = P.useRef(void 0), X = (r, i, s, l) => {
		if (n.current && !e.isDisabled && t.values.every((e, n) => !t.isThumbDragging(n))) {
			let { height: e, width: d, top: T, left: p } = n.current.getBoundingClientRect(), m = a ? e : d, X = ((a ? l : s) - (a ? T : p)) / m;
			(o === `rtl` || a) && (X = 1 - X);
			let v = t.getPercentValue(X), y, b = t.values.findIndex((e) => v - e < 0);
			if (b === 0) y = b;
			else if (b === -1) y = t.values.length - 1;
			else {
				let e = t.values[b - 1], n = t.values[b];
				y = Math.abs(e - v) < Math.abs(n - v) ? b - 1 : b;
			}
			y >= 0 && t.isThumbEditable(y) ? (r.preventDefault(), u.current = y, t.setFocusedThumb(y), h.current = i, t.setThumbDragging(u.current, !0), t.setThumbValue(y, v), c(window, `mouseup`, _, !1), c(window, `touchend`, _, !1), c(window, `pointerup`, _, !1)) : u.current = null;
		}
	}, _ = (e) => {
		(e.pointerId ?? e.changedTouches?.[0].identifier) === h.current && (u.current != null && (t.setThumbDragging(u.current, !1), u.current = null), l(window, `mouseup`, _, !1), l(window, `touchend`, _, !1), l(window, `pointerup`, _, !1));
	};
	return `htmlFor` in r && r.htmlFor && (delete r.htmlFor, r.onClick = () => {
		document.getElementById(N(t, 0))?.focus(), b(`keyboard`);
	}), {
		labelProps: r,
		groupProps: {
			role: `group`,
			...i
		},
		trackProps: v({
			onMouseDown(e) {
				e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || X(e, void 0, e.clientX, e.clientY);
			},
			onPointerDown(e) {
				e.pointerType === `mouse` && (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey) || X(e, e.pointerId, e.clientX, e.clientY);
			},
			onTouchStart(e) {
				X(e, e.changedTouches[0].identifier, e.changedTouches[0].clientX, e.changedTouches[0].clientY);
			},
			style: {
				position: `relative`,
				touchAction: `none`
			}
		}, m),
		outputProps: {
			htmlFor: t.values.map((e, n) => N(t, n)).join(` `),
			"aria-live": `off`
		}
	};
}
function I(e, t) {
	let { index: n = 0, isRequired: r, validationState: i, isInvalid: a, trackRef: o, inputRef: c, orientation: l = t.orientation, name: u, form: p } = e, m = e.isDisabled || t.isDisabled, h = l === `vertical`, { direction: _ } = $(), { addGlobalListener: y, removeGlobalListener: b } = s(), j = M.get(t), { labelProps: x, fieldProps: O } = A({
		...e,
		id: N(t, n),
		"aria-labelledby": `${j.id} ${e[`aria-labelledby`] ?? ``}`.trim()
	}), k = t.values[n], f = P.useCallback(() => {
		c.current && C(c.current);
	}, [c]), S = t.focusedThumb === n;
	P.useEffect(() => {
		S && f();
	}, [S, f]);
	let F = _ === `rtl`, I = P.useRef(null), L = (e) => {
		t.setThumbDragging(n, !0), e(), t.setThumbDragging(n, !1);
	}, { keyboardProps: R } = X({
		shortcuts: {
			PageUp: () => L(() => {
				t.incrementThumb(n, t.pageSize);
			}),
			PageDown: () => L(() => {
				t.decrementThumb(n, t.pageSize);
			}),
			Home: () => L(() => {
				t.setThumbValue(n, t.getThumbMinValue(n));
			}),
			End: () => L(() => {
				t.setThumbValue(n, t.getThumbMaxValue(n));
			})
		},
		allowRepeats: !0
	}), { moveProps: z } = E({
		onMoveStart() {
			I.current = null, t.setThumbDragging(n, !0);
		},
		onMove({ deltaX: e, deltaY: r, pointerType: i, shiftKey: a }) {
			let { getThumbPercent: s, setThumbPercent: c, decrementThumb: l, incrementThumb: u, step: d, pageSize: p } = t;
			if (!o.current) return;
			let { width: m, height: X } = o.current.getBoundingClientRect(), _ = h ? X : m;
			if (I.current ??= s(n) * _, i === `keyboard`) e > 0 && F || e < 0 && !F || r > 0 ? l(n, a ? p : d) : u(n, a ? p : d);
			else {
				let t = h ? r : e;
				(h || F) && (t = -t), I.current += t, c(n, T(I.current / _, 0, 1));
			}
		},
		onMoveEnd() {
			t.setThumbDragging(n, !1);
		}
	});
	t.setThumbEditable(n, !m);
	let { focusableProps: B } = q(v(e, {
		onFocus: () => t.setFocusedThumb(n),
		onBlur: () => t.setFocusedThumb(void 0)
	}), c), V = P.useRef(void 0), H = (e) => {
		f(), V.current = e, t.setThumbDragging(n, !0), y(window, `mouseup`, U, !1), y(window, `touchend`, U, !1), y(window, `pointerup`, U, !1);
	}, U = (e) => {
		(e.pointerId ?? e.changedTouches?.[0].identifier) === V.current && (f(), t.setThumbDragging(n, !1), b(window, `mouseup`, U, !1), b(window, `touchend`, U, !1), b(window, `pointerup`, U, !1));
	}, W = t.getThumbPercent(n);
	(h || _ === `rtl`) && (W = 1 - W);
	let G = m ? {} : v(R, z, {
		onMouseDown: (e) => {
			e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || H();
		},
		onPointerDown: (e) => {
			e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || H(e.pointerId);
		},
		onTouchStart: (e) => {
			H(e.changedTouches[0].identifier);
		}
	});
	return D(c, t.defaultValues[n], (e) => {
		t.setThumbValue(n, e);
	}), {
		inputProps: v(B, O, {
			type: `range`,
			tabIndex: m ? void 0 : 0,
			min: t.getThumbMinValue(n),
			max: t.getThumbMaxValue(n),
			step: t.step,
			value: k,
			name: u,
			form: p,
			disabled: m,
			"aria-orientation": l,
			"aria-valuetext": t.getThumbValueLabel(n),
			"aria-required": r || void 0,
			"aria-invalid": a || i === `invalid` || void 0,
			"aria-errormessage": e[`aria-errormessage`],
			"aria-describedby": [j[`aria-describedby`], e[`aria-describedby`]].filter(Boolean).join(` `),
			"aria-details": [j[`aria-details`], e[`aria-details`]].filter(Boolean).join(` `),
			onChange: (e) => {
				t.setThumbValue(n, parseFloat(d(e).value));
			}
		}),
		thumbProps: {
			...G,
			style: {
				position: `absolute`,
				[h ? `top` : `left`]: `${W * 100}%`,
				transform: `translate(-50%, -50%)`,
				touchAction: `none`
			}
		},
		labelProps: x,
		isDragging: t.isThumbDragging(n),
		isDisabled: m,
		isFocused: S
	};
}
var L = 0, R = 100, z = 1;
function B(e) {
	let { isDisabled: t = !1, minValue: n = L, maxValue: r = R, numberFormatter: a, step: o = z, orientation: s = `horizontal` } = e, c = P.useMemo(() => {
		let e = (r - n) / 10;
		return e = i(e, 0, e + o, o), Math.max(e, o);
	}, [
		o,
		r,
		n
	]), l = P.useCallback((e) => e?.map((t, a) => {
		let s = a === 0 ? n : e[a - 1], c = a === e.length - 1 ? r : e[a + 1];
		return i(t, s, c, o);
	}), [
		n,
		r,
		o
	]), u = P.useMemo(() => l(H(e.value)), [e.value, l]), d = P.useMemo(() => l(H(e.defaultValue) ?? [n]), [
		e.defaultValue,
		n,
		l
	]), p = U(e.value, e.defaultValue, e.onChange), m = U(e.value, e.defaultValue, e.onChangeEnd), [h, X] = O(u, d, p), [_] = P.useState(h), [v, y] = P.useState(Array(h.length).fill(!1)), b = P.useRef(Array(h.length).fill(!0)), [$, j] = P.useState(void 0), C = P.useRef(h), q = P.useRef(v), x = (e) => {
		C.current = e, X(e);
	}, E = (e) => {
		q.current = e, y(e);
	};
	function D(e) {
		return (e - n) / (r - n);
	}
	function k(e) {
		return e === 0 ? n : h[e - 1];
	}
	function f(e) {
		return e === h.length - 1 ? r : h[e + 1];
	}
	function S(e) {
		return b.current[e];
	}
	function M(e, n) {
		if (t || !S(e)) return;
		let r = k(e), a = f(e);
		n = i(n, r, a, o);
		let s = V(C.current, e, n);
		x(s);
	}
	let N = P.useRef(null);
	function F(e = h) {
		switch (typeof e == `number` && (e = [e]), e.length) {
			case 0: return ``;
			case 1: return a.format(e[0]);
			case 2: return a.formatRange(e[0], e[1]);
			default: {
				let t = e.map((e) => a.format(e)), n = N.current;
				return n && n.resolvedOptions().locale === a.resolvedOptions().locale || (n = N.current = new Intl.ListFormat(a.resolvedOptions().locale, { type: `unit` })), n.format(t);
			}
		}
	}
	function I(e) {
		let t = e * (r - n) + n;
		return T(function(e) {
			return Math.round((e - n) / o) * o + n;
		}(t), n, r);
	}
	return {
		values: h,
		defaultValues: e.defaultValue === void 0 ? _ : d,
		getThumbValue: (e) => h[e],
		setThumbValue: M,
		setThumbPercent: function(e, t) {
			M(e, I(t));
		},
		isThumbDragging: (e) => v[e],
		setThumbDragging: function(e, n) {
			if (t || !S(e)) return;
			n && (C.current = h);
			let r = q.current[e];
			q.current = V(q.current, e, n), E(q.current), m && r && !q.current.some(Boolean) && m(C.current);
		},
		focusedThumb: $,
		setFocusedThumb: j,
		getThumbPercent: (e) => D(h[e]),
		getValuePercent: D,
		getThumbValueLabel: (e) => F(h[e]),
		getFormattedValue: F,
		getThumbMinValue: k,
		getThumbMaxValue: f,
		getPercentValue: I,
		isThumbEditable: S,
		setThumbEditable: function(e, t) {
			b.current[e] = t;
		},
		incrementThumb: function(e, t = 1) {
			let a = Math.max(t, o);
			M(e, i(h[e] + a, n, r, o));
		},
		decrementThumb: function(e, t = 1) {
			let a = Math.max(t, o);
			M(e, i(h[e] - a, n, r, o));
		},
		step: o,
		pageSize: c,
		orientation: s,
		isDisabled: t
	};
}
function V(e, t, n) {
	return e[t] === n ? e : [
		...e.slice(0, t),
		n,
		...e.slice(t + 1)
	];
}
function H(e) {
	if (e != null) return Array.isArray(e) ? e : [e];
}
function U(e, t, n) {
	return (r) => {
		typeof e == `number` || typeof t == `number` ? n?.(r[0]) : n?.(r);
	};
}
var W = P.createContext(null), G = P.createContext(null), K = P.createContext(null), w = P.createContext(null), J = P.createContext(null), Y = P.forwardRef(function(e, t) {
	[e, t] = o(e, t, W);
	let n = P.useRef(null), r = l(e.formatOptions), i = B({
		...e,
		numberFormatter: r
	}), [s, c] = h(!e[`aria-label`] && !e[`aria-labelledby`]), { groupProps: u, trackProps: d, labelProps: T, outputProps: X } = F({
		...e,
		label: c
	}, i, n), _ = p({
		...e,
		values: {
			orientation: i.orientation,
			isDisabled: i.isDisabled,
			state: i
		},
		defaultClassName: `react-aria-Slider`
	}), y = a(e, { global: !0 });
	return delete y.id, P.createElement(m, { values: [
		[G, i],
		[K, {
			...d,
			ref: n
		}],
		[J, X],
		[j, {
			...T,
			ref: s
		}]
	] }, P.createElement(x.div, {
		...v(y, _, u),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": i.orientation,
		"data-disabled": i.isDisabled || void 0
	}));
}), g = P.forwardRef(function(e, t) {
	[e, t] = o(e, t, J);
	let { children: n, style: r, className: i, render: a, ...s } = e, c = P.useContext(G), l = p({
		className: i,
		style: r,
		children: n,
		render: a,
		defaultChildren: c.getFormattedValue(),
		defaultClassName: `react-aria-SliderOutput`,
		values: {
			orientation: c.orientation,
			isDisabled: c.isDisabled,
			state: c
		}
	});
	return P.createElement(x.output, {
		...s,
		...l,
		ref: t,
		"data-orientation": c.orientation || void 0,
		"data-disabled": c.isDisabled || void 0
	});
}), Z = P.forwardRef(function(e, t) {
	[e, t] = o(e, t, K);
	let n = P.useContext(G), { onHoverStart: r, onHoverEnd: i, onHoverChange: a, ...s } = e, { hoverProps: l, isHovered: u } = c({
		onHoverStart: r,
		onHoverEnd: i,
		onHoverChange: a
	}), d = p({
		...e,
		defaultClassName: `react-aria-SliderTrack`,
		values: {
			orientation: n.orientation,
			isDisabled: n.isDisabled,
			isHovered: u,
			state: n
		}
	});
	return P.createElement(x.div, {
		...v(s, l),
		...d,
		ref: t,
		"data-hovered": u || void 0,
		"data-orientation": n.orientation || void 0,
		"data-disabled": n.isDisabled || void 0
	});
}), ee = P.forwardRef(function(e, t) {
	let { inputRef: n = null } = e, r = P.useContext(G), { ref: i } = _(K), { index: o = 0 } = e, s = P.useRef(null), l = n || s, [d, T] = h(!e[`aria-label`] && !e[`aria-labelledby`]), { thumbProps: X, inputProps: y, labelProps: b, isDragging: $, isFocused: C, isDisabled: q } = I({
		...e,
		index: o,
		trackRef: i,
		inputRef: l,
		label: T
	}, r), { focusProps: E, isFocusVisible: D } = u(), { hoverProps: O, isHovered: f } = c(e), S = p({
		...e,
		defaultClassName: `react-aria-SliderThumb`,
		values: {
			state: r,
			isHovered: f,
			isDragging: $,
			isFocused: C,
			isFocusVisible: D,
			isDisabled: q
		}
	}), M = a(e, { global: !0 });
	return delete M.id, P.createElement(x.div, {
		...v(M, X, O),
		...S,
		ref: t,
		style: {
			...X.style,
			...S.style
		},
		"data-hovered": f || void 0,
		"data-dragging": $ || void 0,
		"data-focused": C || void 0,
		"data-focus-visible": D || void 0,
		"data-disabled": q || void 0
	}, P.createElement(k, null, P.createElement(`input`, {
		ref: l,
		...v(y, E)
	})), P.createElement(m, { values: [[j, {
		...b,
		ref: d
	}]] }, S.children));
}), te = P.forwardRef(function(e, t) {
	[e, t] = o(e, t, w);
	let n = P.useContext(G), { onHoverStart: r, onHoverEnd: i, onHoverChange: a, ...s } = e, { hoverProps: l, isHovered: u } = c({
		onHoverStart: r,
		onHoverEnd: i,
		onHoverChange: a
	}), d = e.offset == null ? n.getThumbMinValue(0) : T(e.offset, n.getThumbMinValue(0), n.getThumbMaxValue(0)), m = n.values.length > 1 ? n.getThumbPercent(0) * 100 : n.getValuePercent(d) * 100, h = n.values.length > 0 ? n.getThumbPercent(n.values.length - 1) * 100 : 0, X = Math.min(m, h), _ = Math.max(0, Math.max(m, h) - X), y = p({
		...e,
		defaultClassName: `react-aria-SliderFill`,
		defaultStyle: n.orientation === `vertical` ? {
			position: `absolute`,
			bottom: `${X}%`,
			height: `${_}%`,
			width: `100%`
		} : {
			position: `absolute`,
			insetInlineStart: `${X}%`,
			width: `${_}%`,
			height: `100%`
		},
		values: {
			orientation: n.orientation,
			isDisabled: n.isDisabled,
			isHovered: u,
			state: n
		}
	});
	return P.createElement(x.div, {
		...v(s, l),
		...y,
		ref: t,
		"data-hovered": u || void 0,
		"data-orientation": n.orientation || void 0,
		"data-disabled": n.isDisabled || void 0
	});
}), Q = n();
function r({ label: e, description: t, thumbLabels: n, showBounds: r = !1, className: i, ...a }) {
	let o = P.useId(), { locale: s } = $(), c = P.useMemo(() => new Intl.NumberFormat(s, a.formatOptions), [s, a.formatOptions]), l = a.minValue ?? 0, u = a.maxValue ?? 100;
	return Q.jsxs(Y, {
		...a,
		className: y(`group/range flex min-w-0 flex-col gap-1.5`, i),
		children: [
			Q.jsxs(`div`, {
				className: `flex flex-wrap items-baseline justify-between gap-x-3`,
				children: [Q.jsx(f, { children: e }), Q.jsx(g, { className: `text-caption font-medium text-fg tabular-nums` })]
			}),
			Q.jsx(Z, {
				className: `relative mx-2.5 h-6 cursor-default before:absolute before:inset-x-0 before:top-1/2 before:h-1.5 before:-translate-y-1/2 before:rounded-full before:border before:border-border-strong before:bg-sunken group-data-disabled/range:cursor-not-allowed`,
				children: ({ state: e }) => Q.jsxs(Q.Fragment, { children: [Q.jsx(te, { className: `top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-accent group-data-disabled/range:bg-muted forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none` }), (e.values.length > 1 ? [`start`, `end`] : [`only`]).map((e, r) => Q.jsx(ee, {
					index: r,
					...n?.[r] ? { "aria-label": n[r] } : {},
					...t ? { "aria-describedby": o } : {},
					className: y(`top-1/2 size-5 -translate-y-1/2 rounded-full border-2 border-accent bg-surface shadow-sm transition-transform before:absolute before:-inset-[3px] before:rounded-full data-hovered:scale-110 data-dragging:scale-110 data-disabled:border-muted motion-reduce:data-hovered:scale-100 motion-reduce:data-dragging:scale-100 forced-colors:border-[ButtonText]`, S)
				}, e))] })
			}),
			r ? Q.jsxs(`div`, {
				"aria-hidden": `true`,
				className: `flex justify-between text-caption text-muted tabular-nums`,
				children: [Q.jsx(`span`, { children: c.format(l) }), Q.jsx(`span`, { children: c.format(u) })]
			}) : null,
			t ? Q.jsx(`p`, {
				id: o,
				className: `text-caption break-words text-muted`,
				children: t
			}) : null
		]
	});
}
export { g as a, I as c, J as i, F as l, Z as n, K as o, G as r, B as s, r as t };
