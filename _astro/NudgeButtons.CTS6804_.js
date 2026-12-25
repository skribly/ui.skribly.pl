import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { _, f, g, y } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Group.Bu8pTxgc.js";
import { r as s } from "./Button.BowyvRdH.js";
var c = r(n(), 1), l = g(), u = f(`chevron.up`), d = f(`chevron.left`), a = f(`chevron.down`), p = f(`chevron.right`), m = `inline-flex size-6 min-h-6 min-w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent text-muted transition-colors duration-(--sk-duration-fast) data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-40 data-disabled:data-hovered:bg-transparent forced-colors:data-disabled:text-[GrayText] forced-colors:data-disabled:opacity-100`;
function h({ onMove: r, previousLabel: f, nextLabel: g, label: n, isFirst: h = !1, isLast: e = !1, isDisabled: o = !1, orientation: v = `vertical`, className: i }) {
	let b = c.useRef(null), x = c.useRef(null), S = c.useRef(null);
	c.useLayoutEffect(() => {
		let r = S.current;
		if (r === null) return;
		S.current = null;
		let _ = r === `previous` ? b.current : x.current, f = r === `previous` ? x.current : b.current, g = _ && !_.disabled ? _ : f;
		g && !g.disabled && document.activeElement !== g && g.focus();
	});
	let C = c.useCallback(() => {
		S.current = `previous`, r(`previous`);
	}, [r]), w = c.useCallback(() => {
		S.current = `next`, r(`next`);
	}, [r]), T = v === `vertical`, E = T ? u : d, D = T ? a : p;
	return l.jsxs(t, {
		...n === void 0 ? {} : { "aria-label": n },
		className: _(`inline-flex shrink-0`, T ? `flex-col` : `flex-row`, i),
		children: [l.jsx(y, {
			ref: b,
			"aria-label": f,
			isDisabled: o || h,
			onPress: C,
			className: _(m, s),
			children: l.jsx(E, {
				"aria-hidden": !0,
				className: _(`size-3.5`, !T && `rtl:rotate-180`)
			})
		}), l.jsx(y, {
			ref: x,
			"aria-label": g,
			isDisabled: o || e,
			onPress: w,
			className: _(m, s),
			children: l.jsx(D, {
				"aria-hidden": !0,
				className: _(`size-3.5`, !T && `rtl:rotate-180`)
			})
		})]
	});
}
export { h as t };
