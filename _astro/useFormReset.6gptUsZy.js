import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { H as a, Ut as e, nt as i } from "./useOverflow.B66oVrUV.js";
import { t } from "./Text.h36NFjvb.js";
var o = r(n(), 1), s = o.createContext(null), c = o.forwardRef(function(r, n) {
	return o.useContext(s)?.isInvalid ? o.createElement(l, {
		...r,
		ref: n
	}) : null;
}), l = o.forwardRef((r, n) => {
	let i = o.useContext(s), { elementType: c, ...l } = r, u = a(l, { global: !0 }), d = e({
		...l,
		defaultClassName: `react-aria-FieldError`,
		defaultChildren: i.validationErrors.length === 0 ? void 0 : i.validationErrors.join(` `),
		values: i
	});
	return d.children == null ? null : o.createElement(t, {
		slot: `errorMessage`,
		elementType: c,
		...u,
		...d,
		ref: n
	});
});
function u(r, n, a) {
	let e = i((r) => {
		a && !r.defaultPrevented && a(n);
	});
	o.useEffect(() => {
		let n = r?.current?.form;
		return n?.addEventListener(`reset`, e), () => {
			n?.removeEventListener(`reset`, e);
		};
	}, [r]);
}
export { c as n, s as r, u as t };
