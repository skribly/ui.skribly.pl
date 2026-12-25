import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as i, g as e } from "./useOverflow.B66oVrUV.js";
import { t } from "./LetterMark.D00ir-ex.js";
var a = r(n(), 1), o = e(), s = {
	xs: 20,
	sm: 24,
	md: 32,
	lg: 40,
	xl: 56
};
function c({ name: r, initials: n, src: e, unassignedLabel: c, decorative: l = !1, color: u, size: d = `sm`, className: f }) {
	let p = s[d], m = a.useMemo(() => ({
		width: `${p / 16}rem`,
		height: `${p / 16}rem`
	}), [p]);
	return r ? o.jsx(t, {
		letters: n ?? function(r) {
			let n = r.trim().split(/[\s._-]+/u).filter(Boolean), i = n[0] ?? ``, e = n.length > 1 ? n.at(-1) ?? `` : ``;
			return (Array.from(i)[0] ?? ``).concat(Array.from(e)[0] ?? ``).toLocaleUpperCase();
		}(r),
		label: l ? void 0 : r,
		color: u,
		src: e,
		size: p,
		shape: `circle`,
		className: f
	}) : o.jsx(`span`, {
		...c && !l ? {
			role: `img`,
			"aria-label": c
		} : { "aria-hidden": !0 },
		style: m,
		className: i(`inline-block shrink-0 rounded-full border border-dashed border-border-strong`, f)
	});
}
export { c as t };
