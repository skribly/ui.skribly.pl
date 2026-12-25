import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { R as t, Xt as a, Y as e, Zt as i } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var o = r(n(), 1), s = o.forwardRef(({ children: r, ...n }, s) => {
	let c = o.useRef(!1), l = o.useContext(t), u = i(l || {}, {
		...n,
		register() {
			c.current = !0, l && l.register();
		}
	});
	return u.ref = a(s || l?.ref), e(l, u.ref), o.useEffect(() => {
		c.current ||= !0;
	}, []), o.createElement(t.Provider, { value: u }, r);
});
function c({ children: r }) {
	let a = o.useMemo(() => ({ register: () => {} }), []);
	return o.createElement(t.Provider, { value: a }, r);
}
export { c as n, s as t };
