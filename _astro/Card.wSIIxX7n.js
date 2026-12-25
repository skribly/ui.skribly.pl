import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _, g } from "./useOverflow.B66oVrUV.js";
var i = r(n(), 1), a = g(), o = i.createContext(null), s = {
	raised: `bg-surface shadow-sm`,
	flat: `bg-surface`,
	sunken: `bg-sunken`
}, c = {
	none: ``,
	sm: `p-3`,
	md: `p-4`
}, l = new Set([
	`section`,
	`article`,
	`aside`
]);
function u({ as: r = `div`, variant: n = `raised`, padding: g = `md`, className: u, children: d, ...f }) {
	let p = i.useId(), [m, h] = i.useState(null), e = i.useCallback((r) => (h(r), () => h((n) => n === r ? null : n)), []), t = i.useMemo(() => ({
		titleId: p,
		register: e
	}), [p, e]), v = l.has(r) && m && !f[`aria-label`] && !f[`aria-labelledby`];
	return a.jsx(o.Provider, {
		value: t,
		children: a.jsx(r, {
			...f,
			...v ? { "aria-labelledby": m } : {},
			className: _(`min-w-0 rounded-lg border border-border text-fg`, s[n], c[g], u),
			children: d
		})
	});
}
function d({ actions: r, className: n, children: g, ...i }) {
	return a.jsxs(`div`, {
		...i,
		className: _(`flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border px-4 py-3`, n),
		children: [a.jsx(`div`, {
			className: `min-w-0 flex-1`,
			children: g
		}), r ? a.jsx(`div`, {
			className: `flex flex-wrap items-center gap-2`,
			children: r
		}) : null]
	});
}
var f = {
	1: `h1`,
	2: `h2`,
	3: `h3`,
	4: `h4`,
	5: `h5`,
	6: `h6`
};
function p({ level: r = 2, icon: n, id: g, className: s, children: c, ...l }) {
	let u = i.useContext(o), d = g ?? u?.titleId, p = u?.register;
	i.useEffect(() => p && d ? p(d) : void 0, [p, d]);
	let m = f[r];
	return a.jsxs(m, {
		...l,
		...d ? { id: d } : {},
		className: _(`flex min-w-0 items-center gap-2 text-title font-semibold text-fg`, s),
		children: [n ? a.jsx(`span`, {
			"aria-hidden": `true`,
			className: `flex shrink-0 text-muted [&_svg]:size-4`,
			children: n
		}) : null, a.jsx(`span`, {
			className: `min-w-0 break-words`,
			children: c
		})]
	});
}
function m({ className: r, ...n }) {
	return a.jsx(`div`, {
		...n,
		className: _(`min-w-0 p-4 text-body`, r)
	});
}
var h = {
	start: `justify-start`,
	end: `justify-end`,
	between: `justify-between`
};
function e({ align: r = `end`, className: n, ...g }) {
	return a.jsx(`div`, {
		...g,
		className: _(`flex flex-wrap items-center gap-2 border-t border-border px-4 py-3`, h[r], n)
	});
}
export { p as a, d as i, m as n, e as r, u as t };
