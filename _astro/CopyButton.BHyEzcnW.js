import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { _, d, f, g } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { i, t } from "./Button.BowyvRdH.js";
import { n as c } from "./IconButton.BjJkKtVw.js";
var l = r(n(), 1), u = g(), a = {
	idle: f(`action.copy`),
	copied: f(`action.check`),
	failed: f(`status.error`)
};
function e({ text: r, label: f, copiedLabel: g, failedLabel: n, iconOnly: e = !1, resetAfter: p = 2e3, onCopy: m, onCopyError: h, container: o, variant: s = `outline`, size: v = `md`, className: y, onHoverChange: b, onFocusChange: x, ...S }) {
	let [C, w] = l.useState(`idle`), [T, E] = l.useState(!1), [D, O] = l.useState(!1), k = l.useRef(0);
	l.useEffect(() => {
		if (C !== `copied` || T || D) return;
		let r = setTimeout(() => w(`idle`), p);
		return () => clearTimeout(r);
	}, [
		C,
		T,
		D,
		p
	]);
	let A = l.useCallback(async () => {
		let _ = ++k.current;
		try {
			let d = typeof r == `function` ? await r() : r;
			await navigator.clipboard.writeText(d), _ === k.current && w(`copied`), m?.(d);
		} catch (r) {
			_ === k.current && w(`failed`), h?.(r);
		}
	}, [
		r,
		m,
		h
	]), j = l.useCallback(() => {
		w(`idle`), A();
	}, [A]), M = l.useCallback((r) => {
		E(r), b?.(r);
	}, [b]), N = l.useCallback((r) => {
		O(r), x?.(r);
	}, [x]), P = a[C], F = s === `outline` || s === `ghost` ? {
		idle: ``,
		copied: `text-ok`,
		failed: `text-danger`
	}[C] : ``, I = C === `copied` ? g : f, L = C === `failed`, R = u.jsxs(t, {
		...S,
		variant: s,
		size: v,
		onPress: j,
		onHoverChange: M,
		onFocusChange: N,
		"data-state": C,
		...e ? { "aria-label": f } : {},
		className: _(e && i[v], y),
		children: [u.jsx(P, {
			"aria-hidden": !0,
			className: F
		}), e ? null : u.jsx(`span`, {
			className: `min-w-0`,
			children: I
		})]
	});
	return u.jsxs(`span`, {
		className: `inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1`,
		children: [e ? u.jsx(c, {
			content: I,
			container: o,
			children: R
		}) : R, u.jsx(`output`, {
			"aria-live": `polite`,
			className: L ? `inline-flex max-w-full items-start gap-1 text-caption text-danger` : `sr-only`,
			children: L ? u.jsxs(u.Fragment, { children: [u.jsx(d, {
				name: `status.error`,
				"aria-hidden": !0,
				className: `mt-px size-3.5 shrink-0`
			}), u.jsx(`span`, {
				className: `min-w-0 wrap-break-word`,
				children: n
			})] }) : C === `copied` ? g : null
		})]
	});
}
export { e as t };
