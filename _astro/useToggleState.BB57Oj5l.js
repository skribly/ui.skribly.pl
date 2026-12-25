import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { t } from "./useControlledState.CEBVubR6.js";
import { n } from "./react-dom.D67QX-DD.js";
var e = r(n(), 1);
function i(r = {}) {
	let { isReadOnly: n } = r, [i, a] = t(r.isSelected, r.defaultSelected || !1, r.onChange), [o] = e.useState(i);
	return {
		isSelected: i,
		defaultSelected: r.defaultSelected ?? o,
		setSelected: function(r) {
			n || a(r);
		},
		toggle: function() {
			n || a(!i);
		}
	};
}
export { i as t };
