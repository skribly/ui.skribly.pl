import { t } from "./TextField.BqOBg4tw.js";
import { _, g } from "./useOverflow.B66oVrUV.js";
import { r } from "./useTextField.Cx9944x6.js";
import { d, f, l, t as s, u } from "./styles.Cf-t-_1x.js";
var o = g();
function c({ className: t, ...g }) {
	return o.jsx(r, {
		...g,
		className: _(l, t)
	});
}
function i({ label: g, description: r, errorMessage: l, status: i, requiredLabel: a, optionalLabel: p, placeholder: m, className: h, inputClassName: n, ...e }) {
	return o.jsxs(t, {
		...e,
		className: _(s, h),
		children: [
			o.jsx(f, {
				isRequired: e.isRequired,
				requiredLabel: a,
				optionalLabel: p,
				children: g
			}),
			o.jsx(c, {
				...m === void 0 ? {} : { placeholder: m },
				...n === void 0 ? {} : { className: n }
			}),
			o.jsx(d, {
				description: r,
				status: i
			}),
			o.jsx(u, { children: l })
		]
	});
}
export { c as n, i as t };
