import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { H as t, Ht as n, I as r, N as i, P as a, Ut as o, Zt as s, ft as c, mt as l, q as u, qt as d, ut as f } from "./useOverflow.7j_41BBS.js";
import { n as p } from "./react-dom.B9zIfLd2.js";
function m(e, n) {
	let { elementType: i = `a`, onPress: a, onPressStart: o, onPressEnd: d, onPressChange: p, onClick: m, isDisabled: h, ...g } = e, _ = {};
	i !== `a` && (_ = {
		role: `link`,
		tabIndex: h ? void 0 : 0
	});
	let { focusableProps: v } = u(e, n), { pressProps: y, isPressed: b } = r({
		onPress: a,
		onPressStart: o,
		onPressEnd: d,
		onPressChange: p,
		onClick: m,
		isDisabled: h,
		ref: n
	}), x = t(g, { labelable: !0 }), S = s(v, y), C = l(), w = c(e);
	return {
		isPressed: b,
		linkProps: s(x, w, {
			...S,
			..._,
			"aria-disabled": h || void 0,
			"aria-current": e[`aria-current`],
			onClick: (t) => {
				y.onClick?.(t), f(t, C, e.href, e.routerOptions);
			}
		})
	};
}
var h = e(p(), 1), g = (0, h.createContext)(null), _ = (0, h.forwardRef)(function(e, r) {
	[e, r] = n(e, r, g);
	let c = e.href && !e.isDisabled ? `a` : `span`, { linkProps: l, isPressed: u } = m({
		...e,
		elementType: c
	}, r), f = d[c], { hoverProps: p, isHovered: _ } = i(e), { focusProps: v, isFocused: y, isFocusVisible: b } = a(), x = o({
		...e,
		defaultClassName: `react-aria-Link`,
		values: {
			isCurrent: !!e[`aria-current`],
			isDisabled: e.isDisabled || !1,
			isPressed: u,
			isHovered: _,
			isFocused: y,
			isFocusVisible: b
		}
	}), S = t(e, { global: !0 });
	return delete S.onClick, h.createElement(f, {
		ref: r,
		slot: e.slot || void 0,
		...s(S, x, l, p, v),
		"data-focused": y || void 0,
		"data-hovered": _ || void 0,
		"data-pressed": u || void 0,
		"data-focus-visible": b || void 0,
		"data-current": !!e[`aria-current`] || void 0,
		"data-disabled": e.isDisabled || void 0
	}, x.children);
});
export { g as n, _ as t };
