import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { Bt as t, nt as e } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var i = r(n(), 1);
function a(r, n, a, o) {
	let s = e(a), c = a == null;
	i.useEffect(() => {
		if (!(c || r.current == null)) return t(r.current, n, s, o);
	}, [
		r,
		n,
		o,
		c
	]);
}
export { a as t };
