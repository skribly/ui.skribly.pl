import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { _ as t, f as n, g as r, y as i } from "./useOverflow.7j_41BBS.js";
import { n as a } from "./react-dom.B9zIfLd2.js";
import { t as o } from "./Group.DnvAwul0.js";
import { r as s } from "./Button.Uy4gpDi2.js";
var c = e(a(), 1), l = r(), u = n(`chevron.up`), d = n(`chevron.left`), f = n(`chevron.down`), p = n(`chevron.right`), m = `inline-flex size-6 min-h-6 min-w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent text-muted transition-colors duration-(--sk-duration-fast) data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-40 data-disabled:data-hovered:bg-transparent forced-colors:data-disabled:text-[GrayText] forced-colors:data-disabled:opacity-100`;
function h({ onMove: e, previousLabel: n, nextLabel: r, label: a, isFirst: h = !1, isLast: g = !1, isDisabled: _ = !1, orientation: v = `vertical`, className: y }) {
	let b = (0, c.useRef)(null), x = (0, c.useRef)(null), S = (0, c.useRef)(null);
	(0, c.useLayoutEffect)(() => {
		let e = S.current;
		if (e === null) return;
		S.current = null;
		let t = e === `previous` ? b.current : x.current, n = e === `previous` ? x.current : b.current, r = t && !t.disabled ? t : n;
		r && !r.disabled && document.activeElement !== r && r.focus();
	});
	let C = (0, c.useCallback)(() => {
		S.current = `previous`, e(`previous`);
	}, [e]), w = (0, c.useCallback)(() => {
		S.current = `next`, e(`next`);
	}, [e]), T = v === `vertical`, E = T ? u : d, D = T ? f : p;
	return (0, l.jsxs)(o, {
		...a === void 0 ? {} : { "aria-label": a },
		className: t(`inline-flex shrink-0`, T ? `flex-col` : `flex-row`, y),
		children: [(0, l.jsx)(i, {
			ref: b,
			"aria-label": n,
			isDisabled: _ || h,
			onPress: C,
			className: t(m, s),
			children: (0, l.jsx)(E, {
				"aria-hidden": !0,
				className: t(`size-3.5`, !T && `rtl:rotate-180`)
			})
		}), (0, l.jsx)(i, {
			ref: x,
			"aria-label": r,
			isDisabled: _ || g,
			onPress: w,
			className: t(m, s),
			children: (0, l.jsx)(D, {
				"aria-hidden": !0,
				className: t(`size-3.5`, !T && `rtl:rotate-180`)
			})
		})]
	});
}
export { h as t };
