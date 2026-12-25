import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as o, g as e } from "./useOverflow.B66oVrUV.js";
import { a, i, t } from "./Button.BowyvRdH.js";
import { n as s, t as c } from "./Tooltip.oVS-aLvo.js";
var l = r(n(), 1), u = e();
function d({ content: r, container: n, placement: o = `top`, isDisabled: e = !1, children: i }) {
	return u.jsxs(s, {
		delay: 500,
		closeDelay: 150,
		isDisabled: e,
		children: [i, u.jsx(c, {
			placement: o,
			offset: 6,
			className: a,
			...n ? { UNSTABLE_portalContainer: n } : {},
			children: r
		})]
	});
}
var f = l.forwardRef(function({ label: r, size: n = `md`, variant: e = `ghost`, tooltip: a = !0, tooltipPlacement: s = `top`, container: c, className: l, ...f }, p) {
	let m = u.jsx(t, {
		...f,
		ref: p,
		"aria-label": r,
		size: n,
		variant: e,
		className: o(i[n], l)
	});
	return a ? u.jsx(d, {
		content: r,
		container: c,
		placement: s,
		children: m
	}) : m;
});
export { d as n, f as t };
