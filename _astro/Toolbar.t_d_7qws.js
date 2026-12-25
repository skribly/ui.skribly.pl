import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as t, Ht as s, Ut as e, Zt as i, qt as a } from "./useOverflow.B66oVrUV.js";
import { r as o } from "./ToggleButton.D_Ym4VsN.js";
import { n } from "./react-dom.D67QX-DD.js";
var c = r(n(), 1), l = c.createContext({}), u = c.forwardRef(function(r, n) {
	[r, n] = s(r, n, l);
	let { toolbarProps: u } = o(r, n), d = e({
		...r,
		values: { orientation: r.orientation || `horizontal` },
		defaultClassName: `react-aria-Toolbar`
	}), f = t(r, { global: !0 });
	return delete f.id, c.createElement(a.div, {
		...i(f, d, u),
		ref: n,
		slot: r.slot || void 0,
		"data-orientation": r.orientation || `horizontal`
	}, d.children);
});
export { u as t };
