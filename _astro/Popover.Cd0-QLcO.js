import { n, t, u, v } from "./Dialog.DW1XNDfu.js";
import { o } from "./useOverlayTriggerState.WnjWp6S5.js";
import { _, g } from "./useOverflow.B66oVrUV.js";
import { n as s, r, t as l } from "./portal.-REG5w-J.js";
var e = g();
function d({ trigger: g, children: d, title: f, label: p, placement: m = `bottom`, showArrow: h = !1, headingLevel: i = 2, isOpen: a, defaultOpen: c, onOpenChange: y, container: b, className: x }) {
	return e.jsxs(t, {
		...s(a, c, y),
		children: [g, e.jsxs(u, {
			...r(b),
			placement: m,
			offset: h ? 10 : 6,
			containerPadding: 12,
			className: _(l, `z-(--sk-z-modal) w-max max-w-[min(22rem,calc(100vw-1.5rem))] overflow-y-auto text-body`, x),
			children: [h ? e.jsx(o, {
				className: `group`,
				children: e.jsx(`svg`, {
					"data-sk-drawn": `overlay`,
					"aria-hidden": !0,
					viewBox: `0 0 12 12`,
					className: `block size-3 fill-surface stroke-border group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90`,
					children: e.jsx(`path`, { d: `M0 0 L6 6 L12 0` })
				})
			}) : null, e.jsx(n, {
				...f === void 0 && p !== void 0 ? { "aria-label": p } : {},
				className: `p-3 outline-none [overflow-wrap:anywhere]`,
				children: ({ close: n }) => e.jsxs(e.Fragment, { children: [f === void 0 ? null : e.jsx(v, {
					slot: `title`,
					level: i,
					className: `mb-1 text-body font-semibold`,
					children: f
				}), typeof d == `function` ? d(n) : d] })
			})]
		})]
	});
}
export { d as t };
