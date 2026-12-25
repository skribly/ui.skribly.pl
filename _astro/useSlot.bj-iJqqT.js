import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { en as t, nn as e } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var i = r(n(), 1);
function a(r = !0) {
	let [t, n] = i.useState(r), a = i.useRef(!1), o = i.useCallback((r) => {
		a.current = !0, n(!!r);
	}, []);
	return e(() => {
		a.current || n(!1);
	}, []), [o, t];
}
function o(r = !0) {
	let e = t(), [n, i] = a(r);
	return {
		id: i ? e : void 0,
		ref: n
	};
}
export { o as t };
