import { t } from "./Keyboard.CuX_SWYz.js";
import { _ as e, g as n } from "./useOverflow.B66oVrUV.js";
var r = n(), i = `inline-flex h-[1.375rem] min-w-[1.375rem] shrink-0 items-center justify-center rounded-sm border border-b-2 border-border-strong bg-surface px-1.5 font-mono text-caption leading-none font-medium whitespace-nowrap text-muted`;
function a({ children: n, label: a, className: o }) {
	return r.jsx(t, {
		className: e(i, o),
		children: a === void 0 ? n : r.jsxs(r.Fragment, { children: [r.jsx(`span`, {
			"aria-hidden": !0,
			children: n
		}), r.jsx(`span`, {
			className: `sr-only`,
			children: a
		})] })
	});
}
export { a as t };
