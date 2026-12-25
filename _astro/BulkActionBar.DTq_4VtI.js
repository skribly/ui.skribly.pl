import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _, d, g, v, y } from "./useOverflow.B66oVrUV.js";
import { t } from "./Toolbar.t_d_7qws.js";
var c = r(n(), 1), l = g();
function u({ count: r, countLabel: n, "aria-label": g, children: u, onClear: e, clearLabel: f, sticky: p = !1, announce: m = !1, className: h }) {
	let i = r === 0, s = c.useRef(null), a = c.useRef(null), o = c.useRef(-1 / 0), b = c.useCallback(() => {
		o.current = performance.now();
	}, []), x = c.useMemo(() => ({
		isDisabled: i,
		onPressStart: b
	}), [i, b]);
	return c.useEffect(() => {
		if (!i || performance.now() - o.current > 2e3) return;
		let r = document.activeElement;
		(!r || r === document.body || s.current?.contains(r)) && a.current?.focus();
	}, [i]), l.jsxs(t, {
		ref: s,
		"aria-label": g,
		"data-empty": i || void 0,
		className: _(`flex min-h-control-lg flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border px-3 py-2 text-body transition-colors`, i ? `border-border bg-surface text-muted` : `border-accent bg-accent-soft text-fg shadow-[inset_3px_0_0_var(--sk-accent)]`, p && !i && `sticky bottom-2 z-(--sk-z-sticky) shadow-md`, h),
		children: [
			l.jsx(`span`, {
				ref: a,
				tabIndex: -1,
				...m ? {
					"aria-live": `polite`,
					"aria-atomic": !0
				} : {},
				className: `me-auto min-w-0 rounded-sm font-medium tabular-nums outline-hidden [overflow-wrap:anywhere] focus-visible:outline-solid focus-visible:outline-(length:--sk-focus-width) focus-visible:outline-focus`,
				children: n(r)
			}),
			l.jsx(v.Provider, {
				value: x,
				children: l.jsx(`div`, {
					className: `flex flex-wrap items-center gap-2`,
					children: u
				})
			}),
			e && !i ? l.jsxs(y, {
				onPress: e,
				onPressStart: b,
				className: `inline-flex h-control-sm min-w-6 items-center gap-1 rounded-md px-2 text-caption font-medium text-fg outline-hidden data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-hovered:bg-hover data-pressed:bg-selected`,
				children: [l.jsx(d, {
					name: `action.close`,
					"aria-hidden": `true`,
					className: `size-3.5`
				}), f]
			}) : null
		]
	});
}
export { u as t };
