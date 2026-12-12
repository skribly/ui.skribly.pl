import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { n as t } from "./react-dom.B9zIfLd2.js";
import { $ as n, A as r, D as i, H as a, Ht as o, L as s, N as c, O as l, P as u, Pt as d, T as f, Ut as p, Vt as m, Wt as h, X as g, Yt as _, Zt as v, _ as y, at as b, g as x, j as S, kt as C, q as w, qt as T } from "./useOverflow.7j_41BBS.js";
import { t as E } from "./useMove.Dh-hH97Y.js";
import { t as D } from "./useFormReset.B-_g8wwV.js";
import { t as O } from "./useControlledState.DijOhE0s.js";
import { t as k } from "./VisuallyHidden.CyBsnN3z.js";
import { f as A, n as j } from "./styles.DP1Vu3kA.js";
var M = new WeakMap();
function N(e, t) {
	let n = M.get(e);
	if (!n) throw Error(`Unknown slider state`);
	return `${n.id}-${t}`;
}
var P = e(t(), 1);
function F(e, t, i) {
	let { labelProps: a, fieldProps: o } = r(e), c = e.orientation === `vertical`;
	M.set(t, {
		id: a.id ?? o.id,
		"aria-describedby": e[`aria-describedby`],
		"aria-details": e[`aria-details`]
	});
	let { direction: l } = n(), { addGlobalListener: u, removeGlobalListener: d } = s(), p = (0, P.useRef)(null), m = l === `rtl`, h = (0, P.useRef)(null), { moveProps: g } = E({
		onMoveStart() {
			h.current = null;
		},
		onMove({ deltaX: e, deltaY: n }) {
			if (!i.current) return;
			let { height: r, width: a } = i.current.getBoundingClientRect(), o = c ? r : a;
			h.current == null && p.current != null && (h.current = t.getThumbPercent(p.current) * o);
			let s = c ? n : e;
			if ((c || m) && (s = -s), h.current += s, p.current != null && i.current) {
				let e = f(h.current / o, 0, 1);
				t.setThumbPercent(p.current, e);
			}
		},
		onMoveEnd() {
			p.current != null && (t.setThumbDragging(p.current, !1), p.current = null);
		}
	}), _ = (0, P.useRef)(void 0), y = (n, r, a, o) => {
		if (i.current && !e.isDisabled && t.values.every((e, n) => !t.isThumbDragging(n))) {
			let { height: e, width: s, top: d, left: f } = i.current.getBoundingClientRect(), m = c ? e : s, h = ((c ? o : a) - (c ? d : f)) / m;
			(l === `rtl` || c) && (h = 1 - h);
			let g = t.getPercentValue(h), v, y = t.values.findIndex((e) => g - e < 0);
			if (y === 0) v = y;
			else if (y === -1) v = t.values.length - 1;
			else {
				let e = t.values[y - 1], n = t.values[y];
				v = Math.abs(e - g) < Math.abs(n - g) ? y - 1 : y;
			}
			v >= 0 && t.isThumbEditable(v) ? (n.preventDefault(), p.current = v, t.setFocusedThumb(v), _.current = r, t.setThumbDragging(p.current, !0), t.setThumbValue(v, g), u(window, `mouseup`, x, !1), u(window, `touchend`, x, !1), u(window, `pointerup`, x, !1)) : p.current = null;
		}
	}, x = (e) => {
		(e.pointerId ?? e.changedTouches?.[0].identifier) === _.current && (p.current != null && (t.setThumbDragging(p.current, !1), p.current = null), d(window, `mouseup`, x, !1), d(window, `touchend`, x, !1), d(window, `pointerup`, x, !1));
	};
	return `htmlFor` in a && a.htmlFor && (delete a.htmlFor, a.onClick = () => {
		document.getElementById(N(t, 0))?.focus(), b(`keyboard`);
	}), {
		labelProps: a,
		groupProps: {
			role: `group`,
			...o
		},
		trackProps: v({
			onMouseDown(e) {
				e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || y(e, void 0, e.clientX, e.clientY);
			},
			onPointerDown(e) {
				e.pointerType === `mouse` && (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey) || y(e, e.pointerId, e.clientX, e.clientY);
			},
			onTouchStart(e) {
				y(e, e.changedTouches[0].identifier, e.changedTouches[0].clientX, e.changedTouches[0].clientY);
			},
			style: {
				position: `relative`,
				touchAction: `none`
			}
		}, g),
		outputProps: {
			htmlFor: t.values.map((e, n) => N(t, n)).join(` `),
			"aria-live": `off`
		}
	};
}
function I(e, t) {
	let { index: i = 0, isRequired: a, validationState: o, isInvalid: c, trackRef: l, inputRef: u, orientation: p = t.orientation, name: m, form: h } = e, _ = e.isDisabled || t.isDisabled, y = p === `vertical`, { direction: b } = n(), { addGlobalListener: x, removeGlobalListener: S } = s(), T = M.get(t), { labelProps: O, fieldProps: k } = r({
		...e,
		id: N(t, i),
		"aria-labelledby": `${T.id} ${e[`aria-labelledby`] ?? ``}`.trim()
	}), A = t.values[i], j = (0, P.useCallback)(() => {
		u.current && C(u.current);
	}, [u]), F = t.focusedThumb === i;
	(0, P.useEffect)(() => {
		F && j();
	}, [F, j]);
	let I = b === `rtl`, L = (0, P.useRef)(null), R = (e) => {
		t.setThumbDragging(i, !0), e(), t.setThumbDragging(i, !1);
	}, { keyboardProps: z } = g({
		shortcuts: {
			PageUp: () => R(() => {
				t.incrementThumb(i, t.pageSize);
			}),
			PageDown: () => R(() => {
				t.decrementThumb(i, t.pageSize);
			}),
			Home: () => R(() => {
				t.setThumbValue(i, t.getThumbMinValue(i));
			}),
			End: () => R(() => {
				t.setThumbValue(i, t.getThumbMaxValue(i));
			})
		},
		allowRepeats: !0
	}), { moveProps: B } = E({
		onMoveStart() {
			L.current = null, t.setThumbDragging(i, !0);
		},
		onMove({ deltaX: e, deltaY: n, pointerType: r, shiftKey: a }) {
			let { getThumbPercent: o, setThumbPercent: s, decrementThumb: c, incrementThumb: u, step: d, pageSize: p } = t;
			if (!l.current) return;
			let { width: m, height: h } = l.current.getBoundingClientRect(), g = y ? h : m;
			if (L.current ??= o(i) * g, r === `keyboard`) e > 0 && I || e < 0 && !I || n > 0 ? c(i, a ? p : d) : u(i, a ? p : d);
			else {
				let t = y ? n : e;
				(y || I) && (t = -t), L.current += t, s(i, f(L.current / g, 0, 1));
			}
		},
		onMoveEnd() {
			t.setThumbDragging(i, !1);
		}
	});
	t.setThumbEditable(i, !_);
	let { focusableProps: V } = w(v(e, {
		onFocus: () => t.setFocusedThumb(i),
		onBlur: () => t.setFocusedThumb(void 0)
	}), u), H = (0, P.useRef)(void 0), U = (e) => {
		j(), H.current = e, t.setThumbDragging(i, !0), x(window, `mouseup`, W, !1), x(window, `touchend`, W, !1), x(window, `pointerup`, W, !1);
	}, W = (e) => {
		(e.pointerId ?? e.changedTouches?.[0].identifier) === H.current && (j(), t.setThumbDragging(i, !1), S(window, `mouseup`, W, !1), S(window, `touchend`, W, !1), S(window, `pointerup`, W, !1));
	}, G = t.getThumbPercent(i);
	(y || b === `rtl`) && (G = 1 - G);
	let K = _ ? {} : v(z, B, {
		onMouseDown: (e) => {
			e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || U();
		},
		onPointerDown: (e) => {
			e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || U(e.pointerId);
		},
		onTouchStart: (e) => {
			U(e.changedTouches[0].identifier);
		}
	});
	return D(u, t.defaultValues[i], (e) => {
		t.setThumbValue(i, e);
	}), {
		inputProps: v(V, k, {
			type: `range`,
			tabIndex: _ ? void 0 : 0,
			min: t.getThumbMinValue(i),
			max: t.getThumbMaxValue(i),
			step: t.step,
			value: A,
			name: m,
			form: h,
			disabled: _,
			"aria-orientation": p,
			"aria-valuetext": t.getThumbValueLabel(i),
			"aria-required": a || void 0,
			"aria-invalid": c || o === `invalid` || void 0,
			"aria-errormessage": e[`aria-errormessage`],
			"aria-describedby": [T[`aria-describedby`], e[`aria-describedby`]].filter(Boolean).join(` `),
			"aria-details": [T[`aria-details`], e[`aria-details`]].filter(Boolean).join(` `),
			onChange: (e) => {
				t.setThumbValue(i, parseFloat(d(e).value));
			}
		}),
		thumbProps: {
			...K,
			style: {
				position: `absolute`,
				[y ? `top` : `left`]: `${G * 100}%`,
				transform: `translate(-50%, -50%)`,
				touchAction: `none`
			}
		},
		labelProps: O,
		isDragging: t.isThumbDragging(i),
		isDisabled: _,
		isFocused: F
	};
}
var L = 0, R = 100, z = 1;
function B(e) {
	let { isDisabled: t = !1, minValue: n = L, maxValue: r = R, numberFormatter: a, step: o = z, orientation: s = `horizontal` } = e, c = (0, P.useMemo)(() => {
		let e = (r - n) / 10;
		return e = i(e, 0, e + o, o), Math.max(e, o);
	}, [
		o,
		r,
		n
	]), l = (0, P.useCallback)((e) => e?.map((t, a) => {
		let s = a === 0 ? n : e[a - 1], c = a === e.length - 1 ? r : e[a + 1];
		return i(t, s, c, o);
	}), [
		n,
		r,
		o
	]), u = (0, P.useMemo)(() => l(H(e.value)), [e.value, l]), d = (0, P.useMemo)(() => l(H(e.defaultValue) ?? [n]), [
		e.defaultValue,
		n,
		l
	]), p = U(e.value, e.defaultValue, e.onChange), m = U(e.value, e.defaultValue, e.onChangeEnd), [h, g] = O(u, d, p), [_] = (0, P.useState)(h), [v, y] = (0, P.useState)(Array(h.length).fill(!1)), b = (0, P.useRef)(Array(h.length).fill(!0)), [x, S] = (0, P.useState)(void 0), C = (0, P.useRef)(h), w = (0, P.useRef)(v), T = (e) => {
		C.current = e, g(e);
	}, E = (e) => {
		w.current = e, y(e);
	};
	function D(e) {
		return (e - n) / (r - n);
	}
	function k(e) {
		return e === 0 ? n : h[e - 1];
	}
	function A(e) {
		return e === h.length - 1 ? r : h[e + 1];
	}
	function j(e) {
		return b.current[e];
	}
	function M(e, t) {
		b.current[e] = t;
	}
	function N(e, n) {
		if (t || !j(e)) return;
		let r = k(e), a = A(e);
		n = i(n, r, a, o);
		let s = V(C.current, e, n);
		T(s);
	}
	function F(e, n) {
		if (t || !j(e)) return;
		n && (C.current = h);
		let r = w.current[e];
		w.current = V(w.current, e, n), E(w.current), m && r && !w.current.some(Boolean) && m(C.current);
	}
	let I = (0, P.useRef)(null);
	function B(e = h) {
		switch (typeof e == `number` && (e = [e]), e.length) {
			case 0: return ``;
			case 1: return a.format(e[0]);
			case 2: return a.formatRange(e[0], e[1]);
			default: {
				let t = e.map((e) => a.format(e)), n = I.current;
				return n && n.resolvedOptions().locale === a.resolvedOptions().locale || (n = I.current = new Intl.ListFormat(a.resolvedOptions().locale, { type: `unit` })), n.format(t);
			}
		}
	}
	function W(e, t) {
		N(e, K(t));
	}
	function G(e) {
		return Math.round((e - n) / o) * o + n;
	}
	function K(e) {
		let t = e * (r - n) + n;
		return f(G(t), n, r);
	}
	function q(e, t = 1) {
		let a = Math.max(t, o);
		N(e, i(h[e] + a, n, r, o));
	}
	function J(e, t = 1) {
		let a = Math.max(t, o);
		N(e, i(h[e] - a, n, r, o));
	}
	return {
		values: h,
		defaultValues: e.defaultValue === void 0 ? _ : d,
		getThumbValue: (e) => h[e],
		setThumbValue: N,
		setThumbPercent: W,
		isThumbDragging: (e) => v[e],
		setThumbDragging: F,
		focusedThumb: x,
		setFocusedThumb: S,
		getThumbPercent: (e) => D(h[e]),
		getValuePercent: D,
		getThumbValueLabel: (e) => B(h[e]),
		getFormattedValue: B,
		getThumbMinValue: k,
		getThumbMaxValue: A,
		getPercentValue: K,
		isThumbEditable: j,
		setThumbEditable: M,
		incrementThumb: q,
		decrementThumb: J,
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
var W = (0, P.createContext)(null), G = (0, P.createContext)(null), K = (0, P.createContext)(null), q = (0, P.createContext)(null), J = (0, P.createContext)(null), Y = (0, P.forwardRef)(function(e, t) {
	[e, t] = o(e, t, W);
	let n = (0, P.useRef)(null), r = l(e.formatOptions), i = B({
		...e,
		numberFormatter: r
	}), [s, c] = h(!e[`aria-label`] && !e[`aria-labelledby`]), { groupProps: u, trackProps: d, labelProps: f, outputProps: g } = F({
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
		[J, g],
		[S, {
			...f,
			ref: s
		}]
	] }, P.createElement(T.div, {
		...v(y, _, u),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": i.orientation,
		"data-disabled": i.isDisabled || void 0
	}));
}), X = (0, P.forwardRef)(function(e, t) {
	[e, t] = o(e, t, J);
	let { children: n, style: r, className: i, render: a, ...s } = e, c = (0, P.useContext)(G), l = p({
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
	return P.createElement(T.output, {
		...s,
		...l,
		ref: t,
		"data-orientation": c.orientation || void 0,
		"data-disabled": c.isDisabled || void 0
	});
}), Z = (0, P.forwardRef)(function(e, t) {
	[e, t] = o(e, t, K);
	let n = (0, P.useContext)(G), { onHoverStart: r, onHoverEnd: i, onHoverChange: a, ...s } = e, { hoverProps: l, isHovered: u } = c({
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
	return P.createElement(T.div, {
		...v(s, l),
		...d,
		ref: t,
		"data-hovered": u || void 0,
		"data-orientation": n.orientation || void 0,
		"data-disabled": n.isDisabled || void 0
	});
}), Q = (0, P.forwardRef)(function(e, t) {
	let { inputRef: n = null } = e, r = (0, P.useContext)(G), { ref: i } = _(K), { index: o = 0 } = e, s = (0, P.useRef)(null), l = n || s, [d, f] = h(!e[`aria-label`] && !e[`aria-labelledby`]), { thumbProps: g, inputProps: y, labelProps: b, isDragging: x, isFocused: C, isDisabled: w } = I({
		...e,
		index: o,
		trackRef: i,
		inputRef: l,
		label: f
	}, r), { focusProps: E, isFocusVisible: D } = u(), { hoverProps: O, isHovered: A } = c(e), j = p({
		...e,
		defaultClassName: `react-aria-SliderThumb`,
		values: {
			state: r,
			isHovered: A,
			isDragging: x,
			isFocused: C,
			isFocusVisible: D,
			isDisabled: w
		}
	}), M = a(e, { global: !0 });
	return delete M.id, P.createElement(T.div, {
		...v(M, g, O),
		...j,
		ref: t,
		style: {
			...g.style,
			...j.style
		},
		"data-hovered": A || void 0,
		"data-dragging": x || void 0,
		"data-focused": C || void 0,
		"data-focus-visible": D || void 0,
		"data-disabled": w || void 0
	}, P.createElement(k, null, P.createElement(`input`, {
		ref: l,
		...v(y, E)
	})), P.createElement(m, { values: [[S, {
		...b,
		ref: d
	}]] }, j.children));
}), ee = (0, P.forwardRef)(function(e, t) {
	[e, t] = o(e, t, q);
	let n = (0, P.useContext)(G), { onHoverStart: r, onHoverEnd: i, onHoverChange: a, ...s } = e, { hoverProps: l, isHovered: u } = c({
		onHoverStart: r,
		onHoverEnd: i,
		onHoverChange: a
	}), d = e.offset == null ? n.getThumbMinValue(0) : f(e.offset, n.getThumbMinValue(0), n.getThumbMaxValue(0)), m = n.values.length > 1 ? n.getThumbPercent(0) * 100 : n.getValuePercent(d) * 100, h = n.values.length > 0 ? n.getThumbPercent(n.values.length - 1) * 100 : 0, g = Math.min(m, h), _ = Math.max(0, Math.max(m, h) - g), y = p({
		...e,
		defaultClassName: `react-aria-SliderFill`,
		defaultStyle: n.orientation === `vertical` ? {
			position: `absolute`,
			bottom: `${g}%`,
			height: `${_}%`,
			width: `100%`
		} : {
			position: `absolute`,
			insetInlineStart: `${g}%`,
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
	return P.createElement(T.div, {
		...v(s, l),
		...y,
		ref: t,
		"data-hovered": u || void 0,
		"data-orientation": n.orientation || void 0,
		"data-disabled": n.isDisabled || void 0
	});
}), $ = x();
function te({ label: e, description: t, thumbLabels: r, showBounds: i = !1, className: a, ...o }) {
	let s = (0, P.useId)(), { locale: c } = n(), l = (0, P.useMemo)(() => new Intl.NumberFormat(c, o.formatOptions), [c, o.formatOptions]), u = o.minValue ?? 0, d = o.maxValue ?? 100;
	return (0, $.jsxs)(Y, {
		...o,
		className: y(`group/range flex min-w-0 flex-col gap-1.5`, a),
		children: [
			(0, $.jsxs)(`div`, {
				className: `flex flex-wrap items-baseline justify-between gap-x-3`,
				children: [(0, $.jsx)(A, { children: e }), (0, $.jsx)(X, { className: `text-caption font-medium text-fg tabular-nums` })]
			}),
			(0, $.jsx)(Z, {
				className: `relative mx-2.5 h-6 cursor-default before:absolute before:inset-x-0 before:top-1/2 before:h-1.5 before:-translate-y-1/2 before:rounded-full before:border before:border-border-strong before:bg-sunken group-data-disabled/range:cursor-not-allowed`,
				children: ({ state: e }) => (0, $.jsxs)($.Fragment, { children: [(0, $.jsx)(ee, { className: `top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-accent group-data-disabled/range:bg-muted forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none` }), (e.values.length > 1 ? [`start`, `end`] : [`only`]).map((e, n) => (0, $.jsx)(Q, {
					index: n,
					...r?.[n] ? { "aria-label": r[n] } : {},
					...t ? { "aria-describedby": s } : {},
					className: y(`top-1/2 size-5 -translate-y-1/2 rounded-full border-2 border-accent bg-surface shadow-sm transition-transform before:absolute before:-inset-[3px] before:rounded-full data-hovered:scale-110 data-dragging:scale-110 data-disabled:border-muted motion-reduce:data-hovered:scale-100 motion-reduce:data-dragging:scale-100 forced-colors:border-[ButtonText]`, j)
				}, e))] })
			}),
			i ? (0, $.jsxs)(`div`, {
				"aria-hidden": `true`,
				className: `flex justify-between text-caption text-muted tabular-nums`,
				children: [(0, $.jsx)(`span`, { children: l.format(u) }), (0, $.jsx)(`span`, { children: l.format(d) })]
			}) : null,
			t ? (0, $.jsx)(`p`, {
				id: s,
				className: `text-caption break-words text-muted`,
				children: t
			}) : null
		]
	});
}
export { X as a, I as c, J as i, F as l, Z as n, K as o, G as r, B as s, te as t };
