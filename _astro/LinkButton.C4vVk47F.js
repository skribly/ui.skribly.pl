import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { d, g as e } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Link.C_AS1Bun.js";
import { n as a } from "./Button.BowyvRdH.js";
var o = r(n(), 1), s = e(), c = o.forwardRef(function({ variant: r = `outline`, size: e = `md`, newTabLabel: n, className: o, children: c, target: l, rel: u, ...i }, f) {
	let p = l === `_blank`;
	return s.jsxs(t, {
		...i,
		...l === void 0 ? {} : { target: l },
		...u === void 0 ? p ? { rel: `noopener noreferrer` } : {} : { rel: u },
		ref: f,
		className: a(r, e, o),
		children: [
			c,
			p ? s.jsx(d, {
				name: `action.external`,
				"aria-hidden": !0
			}) : null,
			p && n ? s.jsx(`span`, {
				className: `sr-only`,
				children: ` (${n})`
			}) : null
		]
	});
});
export { c as t };
