import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { r as t } from "./FocusScope.DUyiifMt.js";
import { nn as e } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var i = r(n(), 1);
function a(r, n) {
	let a = n?.isDisabled, [o, s] = i.useState(!1);
	return e(() => {
		if (r?.current && !a) {
			let e = () => {
				if (r.current) {
					let e = t(r.current, { tabbable: !0 });
					s(!!e.nextNode());
				}
			};
			e();
			let n = new MutationObserver(e);
			return n.observe(r.current, {
				subtree: !0,
				childList: !0,
				attributes: !0,
				attributeFilter: [`tabIndex`, `disabled`]
			}), () => {
				n.disconnect();
			};
		}
	}), !a && o;
}
export { a as t };
