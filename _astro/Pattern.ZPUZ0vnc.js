import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as t, g as e } from "./useOverflow.B66oVrUV.js";
import { r as i } from "./marks.feXJd38t.js";
var a = r(n(), 1), o = e();
function s({ pattern: r, product: n, as: e = `div`, className: s, children: c }) {
	let l = a.useMemo(() => n ? { "--sk-product": `var(--sk-${i[n].colour})` } : void 0, [n]), u = c == null;
	return o.jsx(e, {
		className: t(`sk-pattern`, `sk-pattern--${r}`, s),
		style: l,
		...u ? { "aria-hidden": !0 } : {},
		children: c
	});
}
export { s as t };
