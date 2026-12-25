import { _, d, g, y } from "./useOverflow.B66oVrUV.js";
import { t } from "./Link.C_AS1Bun.js";
import { t as a } from "./Tip.CHYERwh3.js";
var o = g();
function s(_) {
	switch (_) {
		case `ok`: return o.jsx(d, {
			name: `status.ok`,
			"aria-hidden": !0
		});
		case `warn`: return o.jsx(d, {
			name: `status.warning`,
			"aria-hidden": !0
		});
		case `danger`: return o.jsx(d, {
			name: `status.failed`,
			"aria-hidden": !0
		});
		case `info`: return o.jsx(d, {
			name: `status.info`,
			"aria-hidden": !0
		});
		default: return null;
	}
}
var c = {
	neutral: ``,
	accent: `text-accent-text`,
	ok: `text-ok`,
	warn: `text-warn`,
	danger: `text-danger`,
	info: `text-info`
}, l = `inline-flex min-h-6 max-w-full items-center gap-1.5 [&_svg]:size-3.5 [&_svg]:shrink-0`, u = `rounded-sm px-1 -mx-1 transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50`;
function i({ children: d, icon: g, tone: i = `neutral`, onPress: f, href: p, tip: m, isLive: h = !1, isDisabled: n, container: e, className: v }) {
	let r = g ?? s(i), b = o.jsxs(o.Fragment, { children: [r ? o.jsx(`span`, {
		"aria-hidden": !0,
		className: `inline-flex`,
		children: r
	}) : null, o.jsx(`span`, {
		className: `min-w-0 truncate`,
		children: d
	})] }), x = _(l, c[i], v), S = n === void 0 ? {} : { isDisabled: n }, C;
	return C = p ? o.jsx(t, {
		...S,
		href: p,
		className: _(x, u, `no-underline data-hovered:underline`),
		children: b
	}) : f ? o.jsx(y, {
		...S,
		onPress: f,
		className: _(x, u),
		children: b
	}) : o.jsx(`span`, {
		className: x,
		children: b
	}), m && (p || f) && (C = o.jsx(a, {
		content: m,
		placement: `top`,
		container: e,
		children: C
	})), h ? o.jsx(`output`, {
		className: `inline-flex max-w-full`,
		children: C
	}) : C;
}
export { s as n, c as r, i as t };
