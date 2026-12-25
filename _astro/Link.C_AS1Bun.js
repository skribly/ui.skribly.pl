import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as t, Ht as p, I as e, N as i, P as a, Ut as o, Zt as s, ft as c, mt as l, q as u, qt as d, ut as f } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var m = r(n(), 1), h = m.createContext(null), g = m.forwardRef(function(r, n) {
	[r, n] = p(r, n, h);
	let g = r.href && !r.isDisabled ? `a` : `span`, { linkProps: _, isPressed: v } = function(r, p) {
		let { elementType: i = `a`, onPress: a, onPressStart: o, onPressEnd: d, onPressChange: n, onClick: m, isDisabled: h, ...g } = r, _ = {};
		i !== `a` && (_ = {
			role: `link`,
			tabIndex: h ? void 0 : 0
		});
		let { focusableProps: v } = u(r, p), { pressProps: y, isPressed: b } = e({
			onPress: a,
			onPressStart: o,
			onPressEnd: d,
			onPressChange: n,
			onClick: m,
			isDisabled: h,
			ref: p
		}), x = t(g, { labelable: !0 }), S = s(v, y), C = l(), w = c(r);
		return {
			isPressed: b,
			linkProps: s(x, w, {
				...S,
				..._,
				"aria-disabled": h || void 0,
				"aria-current": r[`aria-current`],
				onClick: (t) => {
					y.onClick?.(t), f(t, C, r.href, r.routerOptions);
				}
			})
		};
	}({
		...r,
		elementType: g
	}, n), y = d[g], { hoverProps: b, isHovered: x } = i(r), { focusProps: S, isFocused: C, isFocusVisible: w } = a(), T = o({
		...r,
		defaultClassName: `react-aria-Link`,
		values: {
			isCurrent: !!r[`aria-current`],
			isDisabled: r.isDisabled || !1,
			isPressed: v,
			isHovered: x,
			isFocused: C,
			isFocusVisible: w
		}
	}), E = t(r, { global: !0 });
	return delete E.onClick, m.createElement(y, {
		ref: n,
		slot: r.slot || void 0,
		...s(E, T, _, b, S),
		"data-focused": C || void 0,
		"data-hovered": x || void 0,
		"data-pressed": v || void 0,
		"data-focus-visible": w || void 0,
		"data-current": !!r[`aria-current`] || void 0,
		"data-disabled": r.isDisabled || void 0
	}, T.children);
});
export { h as n, g as t };
