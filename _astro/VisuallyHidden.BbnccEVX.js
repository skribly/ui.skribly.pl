import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { F as t, Zt as e } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var i = r(n(), 1), a = {
	border: 0,
	clip: `rect(0 0 0 0)`,
	clipPath: `inset(50%)`,
	height: `1px`,
	margin: `-1px`,
	overflow: `hidden`,
	padding: 0,
	position: `absolute`,
	width: `1px`,
	whiteSpace: `nowrap`
};
function o(r = {}) {
	let { style: e, isFocusable: n } = r, [o, s] = i.useState(!1), { focusWithinProps: c } = t({
		isDisabled: !n,
		onFocusWithinChange: (r) => s(r)
	}), l = i.useMemo(() => o ? e : e ? {
		...a,
		...e
	} : a, [o]);
	return { visuallyHiddenProps: {
		...c,
		style: l
	} };
}
function s(r) {
	let { children: t, elementType: n = `div`, isFocusable: a, style: s, ...c } = r, { visuallyHiddenProps: l } = o(r);
	return i.createElement(n, e(c, l), t);
}
export { o as n, s as t };
