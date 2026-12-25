import { o } from "./useOverlayTriggerState.WnjWp6S5.js";
import { n, t } from "./Tooltip.oVS-aLvo.js";
import { _ as a, g } from "./useOverflow.B66oVrUV.js";
import { r } from "./portal.-REG5w-J.js";
var e = g();
function s({ content: g, children: s, placement: c = `top`, delay: l = 600, closeDelay: u = 300, isDisabled: d = !1, isOpen: f, defaultOpen: p, onOpenChange: m, container: h, className: i }) {
	return e.jsxs(n, {
		delay: l,
		closeDelay: u,
		isDisabled: d,
		...f === void 0 ? {} : { isOpen: f },
		...p === void 0 ? {} : { defaultOpen: p },
		...m === void 0 ? {} : { onOpenChange: m },
		children: [s, e.jsxs(t, {
			...r(h),
			placement: c,
			offset: 8,
			containerPadding: 12,
			className: a(`z-(--sk-z-toast) max-w-[min(18rem,calc(100vw-1.5rem))] rounded-md border border-border bg-surface px-2.5 py-1.5 text-caption font-medium text-fg shadow-md [overflow-wrap:anywhere] data-entering:animate-fade data-exiting:animate-fade data-exiting:[animation-direction:reverse] motion-reduce:animate-none`, i),
			children: [e.jsx(o, {
				className: `group`,
				children: e.jsx(`svg`, {
					"data-sk-drawn": `overlay`,
					"aria-hidden": !0,
					viewBox: `0 0 10 10`,
					className: `block size-2.5 fill-surface stroke-border group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90`,
					children: e.jsx(`path`, { d: `M0 0 L5 5 L10 0` })
				})
			}), g]
		})]
	});
}
export { s as t };
