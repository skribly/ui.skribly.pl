import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { Ht as t, N as s, P as e, Ut as i, Zt as a, qt as o } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var c = r(n(), 1), l = c.createContext({}), u = c.forwardRef(function(r, n) {
	[r, n] = t(r, n, l);
	let { isDisabled: u, isInvalid: d, isReadOnly: f, onHoverStart: p, onHoverChange: m, onHoverEnd: h, ...g } = r;
	u ??= !!r[`aria-disabled`] && r[`aria-disabled`] !== `false`, d ??= !!r[`aria-invalid`] && r[`aria-invalid`] !== `false`;
	let { hoverProps: _, isHovered: v } = s({
		onHoverStart: p,
		onHoverChange: m,
		onHoverEnd: h,
		isDisabled: u
	}), { isFocused: y, isFocusVisible: b, focusProps: x } = e({ within: !0 }), S = i({
		...r,
		values: {
			isHovered: v,
			isFocusWithin: y,
			isFocusVisible: b,
			isDisabled: u,
			isInvalid: d
		},
		defaultClassName: `react-aria-Group`
	});
	return c.createElement(o.div, {
		...a(g, x, _),
		...S,
		ref: n,
		role: r.role ?? `group`,
		slot: r.slot ?? void 0,
		"data-focus-within": y || void 0,
		"data-hovered": v || void 0,
		"data-focus-visible": b || void 0,
		"data-disabled": u || void 0,
		"data-invalid": d || void 0,
		"data-readonly": f || void 0
	}, S.children);
});
export { l as n, u as t };
