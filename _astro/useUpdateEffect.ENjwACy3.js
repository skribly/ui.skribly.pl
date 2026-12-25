import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { nt as t } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var e = r(n(), 1);
function i(r, n) {
	let i = e.useRef(!0), a = e.useRef(null), o = t(r);
	e.useEffect(() => (i.current = !0, () => {
		i.current = !1;
	}), []), e.useEffect(() => {
		let r = a.current;
		i.current ? i.current = !1 : (!r || n.some((t, n) => !Object.is(t, r[n]))) && o(), a.current = n;
	}, n);
}
export { i as t };
