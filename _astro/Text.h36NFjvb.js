import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { Ht as t, U as i, qt as e } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var a = r(n(), 1), o = a.createContext({}), s = i(function(r, i) {
	[r, i] = t(r, i, o);
	let { elementType: n = `span`, ...s } = r, c = e[n];
	return a.createElement(c, {
		className: `react-aria-Text`,
		...s,
		ref: i
	});
});
export { o as n, s as t };
