import { n, t } from "./Switch.a6Fk-U6G.js";
import { _ as e, d, g as o } from "./useOverflow.B66oVrUV.js";
import { d as a, i, u } from "./styles.Cf-t-_1x.js";
var c = o();
function l({ className: n }) {
	return c.jsx(`span`, {
		"aria-hidden": `true`,
		className: e(`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-border-strong bg-sunken p-0.5 transition-colors group-data-hovered:border-muted group-data-selected:border-accent group-data-selected:bg-accent group-data-disabled:border-border group-data-disabled:opacity-60 forced-colors:group-data-selected:bg-[Highlight]`, i, n),
		children: c.jsx(`span`, {
			className: `grid size-3.5 place-items-center rounded-full bg-muted text-accent shadow-sm transition-transform duration-(--sk-duration-base) ease-out group-data-pressed:scale-90 group-data-selected:translate-x-4 group-data-selected:bg-accent-fg rtl:group-data-selected:-translate-x-4 forced-colors:bg-[CanvasText] forced-colors:group-data-selected:bg-[HighlightText] motion-reduce:group-data-pressed:scale-100`,
			children: c.jsx(d, {
				name: `action.check`,
				strokeWidth: 3.5,
				className: `invisible size-2.5 group-data-selected:visible forced-colors:text-[Highlight]`
			})
		})
	});
}
function s({ children: d, description: o, errorMessage: i, status: s, labelPosition: r = `end`, className: f, ...p }) {
	return c.jsxs(t, {
		...p,
		className: e(`flex min-w-0 flex-col gap-1`, f),
		children: [
			c.jsxs(n, {
				className: e(`group flex min-h-6 w-fit max-w-full cursor-default items-center gap-2.5 text-body text-fg data-disabled:cursor-not-allowed data-disabled:text-muted`, r === `start` && `flex-row-reverse`),
				children: [c.jsx(l, {}), c.jsx(`span`, {
					className: `min-w-0 break-words`,
					children: d
				})]
			}),
			c.jsx(a, {
				description: o,
				status: s,
				className: r === `end` ? `pl-11.5` : void 0
			}),
			c.jsx(u, {
				className: r === `end` ? `pl-11.5` : void 0,
				children: i
			})
		]
	});
}
export { l as n, s as t };
