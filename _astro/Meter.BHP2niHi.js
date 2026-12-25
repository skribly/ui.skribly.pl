import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as t, Ht as u, T as e, Ut as i, Wt as a, Zt as o, j as s, qt as c, w as l } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var d = r(n(), 1), f = d.createContext(null), p = d.forwardRef(function(r, n) {
	[r, n] = u(r, n, f);
	let { value: p = 0, minValue: m = 0, maxValue: h = 100 } = r;
	p = e(p, m, h);
	let g = h - m, [_, v] = a(!r[`aria-label`] && !r[`aria-labelledby`]), { meterProps: y, labelProps: b } = function(r) {
		let { progressBarProps: t, labelProps: u } = l(r);
		return {
			meterProps: {
				...t,
				role: `meter`
			},
			labelProps: u
		};
	}({
		...r,
		label: v
	}), x = g === 0 ? 0 : (p - m) / g * 100, S = i({
		...r,
		defaultClassName: `react-aria-Meter`,
		values: {
			percentage: x,
			valueText: y[`aria-valuetext`]
		}
	}), C = t(r, { global: !0 });
	return d.createElement(c.div, {
		...o(C, S, y),
		ref: n,
		slot: r.slot || void 0
	}, d.createElement(s.Provider, { value: {
		...b,
		ref: _,
		elementType: `span`
	} }, S.children));
});
export { p as t };
