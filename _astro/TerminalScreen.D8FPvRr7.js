import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as t, g as e, r as i } from "./useOverflow.B66oVrUV.js";
var a = r(n(), 1), o = e(), s = RegExp(`\x1B\\[[0-?]*[ -/]*[@-~]|\x1B\\][^\x07\x1B]*(?:\x07|\x1B\\\\)|\x1B[@-Z\\\\-_]`, `g`);
function c({ text: r, label: n, title: e, rows: c = 16, showCursor: l = !1, className: u, ...d }) {
	let f = a.useMemo(() => {
		let n = (Array.isArray(r) ? r.join(`
`) : r).replaceAll(s, ``).replaceAll(`\r`, ``).split(`
`);
		for (; n.length > 1 && n.at(-1) === ``;) n.pop();
		return n.slice(-c);
	}, [r, c]), p = a.useMemo(() => ({ height: `calc(${c * 1.4}em + 1.5rem)` }), [c]);
	return o.jsxs(`div`, {
		...d,
		className: t(`min-w-0 overflow-hidden rounded-lg border border-border bg-nav text-nav-fg`, u),
		children: [e === void 0 ? null : o.jsxs(`div`, {
			className: `flex min-h-control-sm items-center gap-2 border-b border-nav-hover px-3 py-1 text-caption text-nav-muted`,
			children: [o.jsxs(`span`, {
				"aria-hidden": !0,
				className: `flex shrink-0 gap-1`,
				children: [
					o.jsx(`span`, { className: `size-2 rounded-full border border-nav-muted` }),
					o.jsx(`span`, { className: `size-2 rounded-full border border-nav-muted` }),
					o.jsx(`span`, { className: `size-2 rounded-full border border-nav-muted` })
				]
			}), o.jsx(`span`, {
				className: `min-w-0 flex-1 truncate font-medium`,
				children: e
			})]
		}), o.jsxs(`pre`, {
			...i(n),
			translate: `no`,
			style: p,
			className: `m-0 overflow-auto p-3 font-mono text-caption leading-[1.4] whitespace-pre text-nav-fg`,
			children: [f.join(`
`), l ? o.jsx(`span`, {
				"aria-hidden": !0,
				className: `ms-px inline-block h-[1.1em] w-[0.6em] translate-y-[0.15em] bg-nav-fg motion-safe:animate-pulse forced-colors:bg-[color:CanvasText] forced-colors:forced-color-adjust-none`
			}) : null]
		})]
	});
}
export { c as t };
