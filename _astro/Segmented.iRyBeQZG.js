import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { o } from "./FocusScope.DUyiifMt.js";
import { n as e, t } from "./ToggleButton.D_Ym4VsN.js";
import { _ as a, g as i } from "./useOverflow.B66oVrUV.js";
var s = r(n(), 1), c = i(), l = {
	sm: `h-control-sm px-2 text-caption`,
	md: `h-control-md px-3 text-body`
};
function u({ label: r, options: n, value: i, onChange: u, size: d = `md`, isDisabled: f = !1, className: p }) {
	let m = s.useMemo(() => [i], [i]), h = s.useCallback((r) => {
		if (r === `all`) return;
		let [n] = [...r];
		n !== void 0 && u(String(n));
	}, [u]);
	return c.jsx(e, {
		"aria-label": r,
		selectionMode: `single`,
		disallowEmptySelection: !0,
		selectedKeys: m,
		onSelectionChange: h,
		isDisabled: f,
		className: a(`inline-flex max-w-full flex-wrap gap-0.5 rounded-lg border border-border bg-sunken p-0.5 data-disabled:opacity-50`, p),
		children: n.map((r) => c.jsxs(t, {
			id: r.value,
			...r.ariaLabel === void 0 ? {} : { "aria-label": r.ariaLabel },
			...r.isDisabled ? { isDisabled: !0 } : {},
			className: a(`relative inline-flex min-w-6 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent font-medium text-muted transition-colors [&_svg]:size-4 [&_svg]:shrink-0`, `data-hovered:text-fg data-pressed:text-fg data-selected:text-fg data-disabled:cursor-not-allowed data-disabled:opacity-50`, `forced-colors:data-selected:border-[Highlight]`, l[d]),
			children: [c.jsx(o, { className: `absolute inset-0 rounded-md bg-surface shadow-sm transition-[translate,width] duration-(--sk-duration-base) ease-out motion-reduce:transition-none forced-colors:border-2 forced-colors:border-[Highlight]` }), c.jsxs(`span`, {
				className: `relative inline-flex items-center gap-1.5`,
				children: [r.icon, r.label]
			})]
		}, r.value))
	});
}
export { u as t };
