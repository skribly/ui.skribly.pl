import { t } from "./VisuallyHidden.BbnccEVX.js";
import { g as e } from "./useOverflow.B66oVrUV.js";
var n = e();
function r({ elementType: e = `span`, isFocusable: r = !1, children: i, id: a, className: o }) {
	return n.jsx(t, {
		elementType: e,
		isFocusable: r,
		...a === void 0 ? {} : { id: a },
		...o === void 0 ? {} : { className: o },
		children: i
	});
}
export { r as t };
