import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { _, d, g, y } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { n as o, t } from "./ToggleButton.D_Ym4VsN.js";
import { t as c } from "./ChipCount.BxbuaA9-.js";
var l = r(n(), 1), u = g(), a = _(`group inline-flex h-control-sm min-w-6 cursor-pointer items-center gap-1.5 rounded-md border border-border-strong bg-surface px-2.5 text-caption font-medium whitespace-nowrap text-fg transition-colors [&_svg]:size-3.5 [&_svg]:shrink-0`, `data-hovered:bg-hover data-pressed:bg-sunken data-disabled:cursor-not-allowed data-disabled:opacity-50`, `data-selected:border-accent data-selected:bg-accent-soft data-selected:text-accent-text data-selected:data-hovered:bg-accent-soft`, `forced-colors:data-selected:border-2 forced-colors:data-selected:border-[Highlight]`);
function f({ label: r, chips: g, selected: n, onChange: f, selectionMode: p = `multiple`, clearLabel: m, isDisabled: h = !1, className: e }) {
	let s = l.useCallback((r) => f(r === `all` ? g.map((r) => r.id) : [...r]), [g, f]), v = l.useRef(null), i = l.useRef(!1), b = l.useCallback(() => {
		i.current = !0, f([]);
	}, [f]);
	l.useEffect(() => {
		!i.current || n.length > 0 || (i.current = !1, v.current?.querySelector(`button:not([disabled])`)?.focus());
	}, [n]);
	let x = l.useMemo(() => new Set(n), [n]);
	return u.jsxs(`div`, {
		className: _(`flex min-w-0 flex-wrap items-center gap-2`, e),
		children: [u.jsx(o, {
			ref: v,
			"aria-label": r,
			selectionMode: p,
			...p === `single` ? { disallowEmptySelection: !0 } : {},
			selectedKeys: x,
			onSelectionChange: s,
			isDisabled: h,
			className: `flex min-w-0 flex-wrap gap-1.5`,
			children: g.map((r) => u.jsxs(t, {
				id: r.id,
				...r.ariaLabel === void 0 ? {} : { "aria-label": r.ariaLabel },
				...r.isDisabled ? { isDisabled: !0 } : {},
				className: a,
				children: [
					u.jsx(d, {
						name: `action.check`,
						"aria-hidden": `true`,
						className: `hidden group-data-selected:block`
					}),
					u.jsx(`span`, {
						"aria-hidden": `true`,
						className: `contents group-data-selected:hidden`,
						children: r.icon
					}),
					u.jsx(`span`, {
						className: `max-w-[14rem] truncate`,
						children: r.label
					}),
					r.count === void 0 ? null : ` `,
					r.count === void 0 ? null : u.jsx(c, {
						value: r.count,
						...r.countLabel === void 0 ? {} : { label: r.countLabel }
					})
				]
			}, r.id))
		}), m && p === `multiple` && n.length > 0 ? u.jsxs(y, {
			onPress: b,
			isDisabled: h,
			className: `inline-flex h-control-sm cursor-pointer items-center gap-1 rounded-md px-2 text-caption font-medium text-accent-text underline-offset-2 data-hovered:underline data-pressed:bg-sunken`,
			children: [u.jsx(d, {
				name: `action.close`,
				"aria-hidden": `true`,
				className: `size-3.5`
			}), m]
		}) : null]
	});
}
export { f as t };
