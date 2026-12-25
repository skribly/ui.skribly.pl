import { _ as e, g as c } from "./useOverflow.B66oVrUV.js";
import { t } from "./Text.h36NFjvb.js";
import { n, r, t as a } from "./RadioGroup.CqNjS-Zb.js";
import { d, f, i, u } from "./styles.Cf-t-_1x.js";
var l = c();
function o({ children: c, description: n, className: d, ...f }) {
	return l.jsxs(a, {
		...f,
		className: e(`flex min-w-0 flex-col gap-0.5`, d),
		children: [l.jsxs(r, {
			className: `group flex min-h-6 w-fit max-w-full cursor-default items-start gap-2.5 py-0.5 text-body text-fg data-disabled:cursor-not-allowed data-disabled:text-muted`,
			children: [l.jsx(`span`, {
				"aria-hidden": `true`,
				className: e(`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-border-strong bg-input transition-colors group-data-hovered:border-muted group-data-selected:border-accent group-data-invalid:border-danger group-data-disabled:border-border group-data-disabled:bg-sunken`, i),
				children: l.jsx(`span`, { className: `size-2 scale-0 rounded-full bg-accent transition-transform group-data-selected:scale-100 group-data-disabled:bg-muted forced-colors:bg-[Highlight] motion-reduce:transition-none` })
			}), l.jsx(`span`, {
				className: `min-w-0 break-words`,
				children: c
			})]
		}), n ? l.jsx(t, {
			slot: `description`,
			className: `pl-6.5 text-caption break-words text-muted`,
			children: n
		}) : null]
	});
}
function s({ label: c, description: t, errorMessage: r, status: a, requiredLabel: i, optionalLabel: o, orientation: s = `vertical`, children: p, className: m, ...h }) {
	return l.jsxs(n, {
		...h,
		orientation: s,
		className: e(`flex min-w-0 flex-col gap-1.5`, m),
		children: [
			l.jsx(f, {
				isRequired: h.isRequired,
				requiredLabel: i,
				optionalLabel: o,
				children: c
			}),
			l.jsx(`div`, {
				className: e(`flex gap-x-5 gap-y-1`, s === `horizontal` ? `flex-row flex-wrap` : `flex-col`),
				children: p
			}),
			l.jsx(d, {
				description: t,
				status: a
			}),
			l.jsx(u, { children: r })
		]
	});
}
export { o as n, s as t };
