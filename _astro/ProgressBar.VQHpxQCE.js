import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { C as t, M as e, _, g, l, o } from "./useOverflow.B66oVrUV.js";
var c = r(n(), 1), s = g(), u = {
	accent: `bg-accent`,
	ok: `bg-ok`,
	info: `bg-info`,
	warn: `bg-warn`,
	danger: `bg-danger`
};
function d({ percentage: r, tone: n, size: t, busy: e = !1 }) {
	let g = c.useMemo(() => ({ width: `${Math.min(100, Math.max(0, r))}%` }), [r]);
	return s.jsx(`span`, {
		className: _(`relative block w-full overflow-hidden rounded-full border border-transparent bg-hover`, t === `md` ? `h-2` : `h-1.5`),
		children: s.jsx(`span`, {
			style: g,
			className: _(`block h-full rounded-full transition-[width] duration-(--sk-duration-slow) ease-out forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none`, u[n], e && `animate-pulse motion-reduce:animate-none in-[.a11y-reduce-motion]:animate-none`)
		})
	});
}
function f({ id: r, tone: n, children: t }) {
	return s.jsxs(`span`, {
		id: r,
		className: _(`inline-flex items-center gap-1 font-medium`, n === `accent` ? `text-accent-text` : l[n]),
		children: [n === `accent` ? null : s.jsx(o, {
			tone: n,
			className: `size-3.5`
		}), t]
	});
}
function p({ label: r, hideLabel: n = !1, description: g, tone: l = `accent`, status: o, showValue: u = !0, size: p = `md`, className: m, ...h }) {
	let a = c.useId(), i = c.useId(), v = [
		h[`aria-describedby`],
		o ? a : null,
		g ? i : null
	].filter(Boolean).join(` `);
	return s.jsx(t, {
		...h,
		...v ? { "aria-describedby": v } : {},
		className: _(`flex w-full min-w-0 flex-col gap-1.5 text-body text-fg`, m),
		children: ({ percentage: t, valueText: c, isIndeterminate: m }) => s.jsxs(s.Fragment, { children: [
			s.jsxs(`span`, {
				className: _(`flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5`, n && !o && (m || !u) && `sr-only`),
				children: [s.jsx(e, {
					className: _(`min-w-0 font-medium wrap-break-word`, n && `sr-only`),
					children: r
				}), s.jsxs(`span`, {
					className: `ms-auto inline-flex flex-wrap items-baseline gap-x-2 text-caption text-muted tabular-nums`,
					children: [o ? s.jsx(f, {
						id: a,
						tone: l,
						children: o
					}) : null, u && !m ? s.jsx(`span`, {
						"aria-hidden": !0,
						children: c
					}) : null]
				})]
			}),
			s.jsx(d, {
				percentage: m ? 40 : t ?? 0,
				tone: l,
				size: p,
				busy: m
			}),
			g ? s.jsx(`span`, {
				id: i,
				className: `text-caption text-muted wrap-break-word`,
				children: g
			}) : null
		] })
	});
}
export { f as n, d as r, p as t };
