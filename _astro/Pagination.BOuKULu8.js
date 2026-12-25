import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { _, d, g, y } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Link.C_AS1Bun.js";
var s = r(n(), 1);
function c(r, _, d = 1) {
	if (_ <= d * 2 + 5) return Array.from({ length: Math.max(_, 0) }, (r, _) => _ + 1);
	let g = Math.max(2, Math.min(r - d, _ - d * 2 - 2)), y = Math.min(_ - 1, Math.max(r + d, d * 2 + 3)), n = Array.from({ length: y - g + 1 }, (r, _) => g + _);
	return [
		1,
		...g > 2 ? [`gap-start`] : [],
		...n,
		...y < _ - 1 ? [`gap-end`] : [],
		_
	];
}
var l = g(), u = `inline-flex h-control-sm min-w-control-sm pointer-coarse:h-11 pointer-coarse:min-w-11 cursor-pointer items-center justify-center gap-1 rounded-md border border-border-strong bg-surface px-2 text-caption font-medium text-fg no-underline transition-colors data-hovered:bg-hover data-pressed:bg-sunken data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 [&_svg]:size-4`, a = `aria-[current=page]:border-accent aria-[current=page]:bg-accent aria-[current=page]:text-accent-fg aria-[current=page]:font-semibold forced-colors:aria-[current=page]:border-2 forced-colors:aria-[current=page]:border-[Highlight]`;
function f({ page: r, getHref: _, onChange: d, isDisabled: g = !1, isCurrent: n = !1, label: c, rel: u, className: a, children: f }) {
	let p = s.useCallback((_) => d?.(r), [d, r]), m = {
		...c === void 0 ? {} : { "aria-label": c },
		...n ? { "aria-current": `page` } : {},
		className: a
	};
	return _ ? l.jsx(t, {
		...m,
		...g ? { isDisabled: !0 } : {
			href: _(r),
			onPress: p
		},
		...u ? { rel: u } : {},
		children: f
	}) : l.jsx(y, {
		...m,
		isDisabled: g,
		onPress: p,
		children: f
	});
}
function p({ label: r, page: g, pageCount: y, getHref: n, onChange: t, previousLabel: s, nextLabel: p, firstLabel: m, lastLabel: h, pageLabel: e, statusLabel: o, summary: v, siblings: i = 1, className: b }) {
	let x = c(g, y, i);
	return l.jsxs(`nav`, {
		"aria-label": r,
		className: _(`@container flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 text-caption`, b),
		children: [v ? l.jsx(`p`, {
			className: `m-0 text-muted`,
			children: v
		}) : null, l.jsxs(`div`, {
			className: `flex items-center gap-1`,
			children: [
				m === void 0 ? null : l.jsx(f, {
					page: 1,
					getHref: n,
					onChange: t,
					isDisabled: g <= 1,
					label: m,
					className: _(u, `@md:hidden`),
					children: l.jsx(d, {
						name: `chevron.double-left`,
						"aria-hidden": `true`
					})
				}),
				l.jsxs(f, {
					page: g - 1,
					getHref: n,
					onChange: t,
					isDisabled: g <= 1,
					rel: `prev`,
					className: u,
					children: [l.jsx(d, {
						name: `chevron.left`,
						"aria-hidden": `true`
					}), l.jsx(`span`, {
						className: `sr-only @sm:not-sr-only`,
						children: s
					})]
				}),
				l.jsx(`ul`, {
					className: `m-0 hidden list-none items-center gap-1 p-0 @md:flex`,
					children: x.map((r) => typeof r == `number` ? l.jsx(`li`, { children: l.jsx(f, {
						page: r,
						getHref: n,
						onChange: t,
						isCurrent: r === g,
						label: e(r),
						className: _(u, a),
						children: r
					}) }, r) : l.jsx(`li`, {
						"aria-hidden": `true`,
						className: `inline-grid min-w-6 place-items-center text-muted`,
						children: `…`
					}, r))
				}),
				l.jsx(`p`, {
					"aria-live": `polite`,
					className: `m-0 px-2 font-medium whitespace-nowrap text-fg @md:hidden`,
					children: o(g, y)
				}),
				l.jsxs(f, {
					page: g + 1,
					getHref: n,
					onChange: t,
					isDisabled: g >= y,
					rel: `next`,
					className: u,
					children: [l.jsx(`span`, {
						className: `sr-only @sm:not-sr-only`,
						children: p
					}), l.jsx(d, {
						name: `chevron.right`,
						"aria-hidden": `true`
					})]
				}),
				h === void 0 ? null : l.jsx(f, {
					page: y,
					getHref: n,
					onChange: t,
					isDisabled: g >= y,
					label: h,
					className: _(u, `@md:hidden`),
					children: l.jsx(d, {
						name: `chevron.double-right`,
						"aria-hidden": `true`
					})
				})
			]
		})]
	});
}
export { p as t };
