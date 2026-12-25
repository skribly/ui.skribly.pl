import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { t } from "./Tooltip.BBANOn1_.js";
import { n } from "./react-dom.D67QX-DD.js";
import { g as e } from "./useOverflow.B66oVrUV.js";
var i = r(n(), 1), a = i.createContext(null);
function o() {
	return i.useContext(a);
}
var s = i.createContext(!1);
function c(r, t) {
	let n = r ?? t?.root ?? null;
	return n ? { UNSTABLE_portalContainer: n } : {};
}
var l = e();
function u({ content: r, children: n, placement: e = `bottom`, container: i }) {
	let a = o();
	return l.jsx(t, {
		content: r,
		placement: e,
		delay: 500,
		container: i ?? a?.root ?? null,
		children: n
	});
}
export { o as a, c as i, s as n, a as r, u as t };
