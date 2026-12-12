import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { H as t, Ht as n, Ut as r, Zt as i, qt as a } from "./useOverflow.7j_41BBS.js";
import { r as o } from "./ToggleButton.B29D5Lu8.js";
import { n as s } from "./react-dom.B9zIfLd2.js";
var c = e(s(), 1), l = (0, c.createContext)({}), u = (0, c.forwardRef)(function(e, s) {
	[e, s] = n(e, s, l);
	let { toolbarProps: u } = o(e, s), d = r({
		...e,
		values: { orientation: e.orientation || `horizontal` },
		defaultClassName: `react-aria-Toolbar`
	}), f = t(e, { global: !0 });
	return delete f.id, c.createElement(a.div, {
		...i(f, d, u),
		ref: s,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || `horizontal`
	}, d.children);
});
export { u as t };
