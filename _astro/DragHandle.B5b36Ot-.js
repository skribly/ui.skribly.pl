import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { _ as t, f as a, g as e, y as i } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { r as o } from "./Button.BowyvRdH.js";
var s = r(n(), 1), c = e(), l = a(`action.drag`), u = a(`action.drag-horizontal`), d = s.forwardRef(function({ label: r, orientation: a = `vertical`, className: e, ...n }, s) {
	let d = a === `vertical` ? l : u;
	return c.jsx(i, {
		...n,
		ref: s,
		slot: `drag`,
		"aria-label": r,
		className: t(`inline-flex size-6 min-h-6 min-w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-md border border-transparent text-muted transition-colors duration-(--sk-duration-fast) data-disabled:cursor-not-allowed data-disabled:opacity-50 data-hovered:bg-hover data-hovered:text-fg data-pressed:cursor-grabbing data-pressed:bg-selected forced-colors:data-disabled:text-[GrayText]`, o, e),
		children: c.jsx(d, {
			"aria-hidden": !0,
			className: `size-4`
		})
	});
});
export { d as t };
