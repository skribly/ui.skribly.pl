import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { r as o } from "./Tree.D_ZEIpGc.js";
import { _, g } from "./useOverflow.B66oVrUV.js";
import { a, t } from "./internal.BtWNXSQ-.js";
var s = r(n(), 1), c = g(), l = [];
function u({ bordered: r = !0, emptyState: n, isLoading: g, loadingLabel: u, error: d, className: f, items: p, children: m, ...h }) {
	let i = s.useMemo(() => a({
		emptyState: n,
		isLoading: g,
		loadingLabel: u,
		error: d
	}), [
		n,
		g,
		u,
		d
	]), e = !i || i.kind === `empty`, v = s.useCallback(() => i ? c.jsx(t, {
		kind: i.kind,
		children: i.content
	}) : null, [i]);
	return c.jsx(o, {
		...h,
		...p === void 0 ? {} : { items: e ? p : l },
		renderEmptyState: v,
		className: _(`flex min-w-0 flex-col gap-px overflow-auto text-body text-fg outline-hidden`, r && `rounded-lg border border-border bg-surface p-1`, `data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus`, `data-drop-target:outline-solid data-drop-target:outline-2 data-drop-target:outline-accent`, f),
		children: e ? m : null
	});
}
export { u as t };
