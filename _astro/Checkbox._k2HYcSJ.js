import { _ as e, d, g as n } from "./useOverflow.B66oVrUV.js";
import { i, r } from "./Checkbox.Dzyh568_.js";
import { d as a, i as o, p, u } from "./styles.Cf-t-_1x.js";
var l = n();
function c({ children: n, description: c, errorMessage: t, status: f, requiredLabel: s, className: m, ...h }) {
	return l.jsxs(i, {
		...h,
		className: e(`flex min-w-0 flex-col gap-1`, m),
		children: [
			l.jsxs(r, {
				className: `group flex min-h-6 w-fit max-w-full cursor-default items-start gap-2.5 py-0.5 text-body text-fg data-disabled:cursor-not-allowed data-disabled:text-muted`,
				children: [l.jsxs(`span`, {
					"aria-hidden": `true`,
					className: e(`mt-0.5 grid size-4 shrink-0 place-items-center rounded-sm border border-border-strong bg-input text-accent-fg transition-colors group-data-hovered:border-muted group-data-pressed:scale-95 group-data-selected:border-accent group-data-selected:bg-accent group-data-indeterminate:border-accent group-data-indeterminate:bg-accent group-data-invalid:border-danger group-data-disabled:border-border group-data-disabled:bg-sunken group-data-disabled:text-muted motion-reduce:group-data-pressed:scale-100 forced-colors:group-data-selected:bg-[Highlight] forced-colors:group-data-indeterminate:bg-[Highlight]`, o),
					children: [l.jsx(d, {
						name: `action.check`,
						strokeWidth: 3,
						className: `hidden size-3 group-[[data-selected]:not([data-indeterminate])]:block forced-colors:text-[HighlightText]`
					}), l.jsx(d, {
						name: `action.remove`,
						strokeWidth: 3,
						className: `hidden size-3 group-data-indeterminate:block forced-colors:text-[HighlightText]`
					})]
				}), l.jsxs(`span`, {
					className: `min-w-0 break-words`,
					children: [n, l.jsx(p, {
						isRequired: h.isRequired,
						requiredLabel: s
					})]
				})]
			}),
			l.jsx(a, {
				description: c,
				status: f,
				className: `pl-6.5`
			}),
			l.jsx(u, {
				className: `pl-6.5`,
				children: t
			})
		]
	});
}
export { c as t };
