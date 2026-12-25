import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
var t = r(n(), 1), e = typeof document < `u` || parseInt(t.version, 10) >= 19 ? t.useInsertionEffect ?? t.useLayoutEffect : () => {};
function i(r, n, i) {
	let [a, o] = t.useState(r || n), s = t.useRef(a), c = t.useRef(r !== void 0), l = r !== void 0;
	t.useEffect(() => {
		c.current, c.current = l;
	}, [l]);
	let u = l ? r : a;
	e(() => {
		s.current = u;
	});
	let [, d] = t.useReducer(() => ({}), {});
	return [u, t.useCallback((r, ...n) => {
		let t = typeof r == `function` ? r(s.current) : r;
		Object.is(s.current, t) || (s.current = t, o(t), d(), i?.(t, ...n));
	}, [i])];
}
export { i as t };
