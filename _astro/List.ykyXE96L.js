import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { i } from "./CollectionBuilder.mMqKSd6C.js";
import { n as e, t } from "./GridList.WnqZ7Zdt.js";
import { _, d, g } from "./useOverflow.B66oVrUV.js";
import { a, s, t as u } from "./internal.BtWNXSQ-.js";
var o = r(n(), 1), f = g(), p = [], m = (r, n) => _(`min-w-0 text-body text-fg outline-hidden`, n ? `block overflow-auto overscroll-contain` : `flex flex-col gap-0.5`, r && `rounded-lg border border-border bg-surface`, r && !n && `p-1`, `data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus`, `data-drop-target:outline-solid data-drop-target:outline-2 data-drop-target:outline-accent`);
function h(r) {
	return f.jsx(l, { ...r });
}
function l({ virtual: r = !1, bordered: n = !0, emptyState: g, isLoading: h, loadingLabel: l, error: c, onLoadMore: v, isLoadingMore: y = !1, loadingMoreLabel: b, className: x, items: S, children: C, dependencies: w, ...T }) {
	let E = o.useMemo(() => a({
		emptyState: g,
		isLoading: h,
		loadingLabel: l,
		error: c
	}), [
		g,
		h,
		l,
		c
	]), D = !E || E.kind === `empty`, O = o.useCallback(() => E ? f.jsx(u, {
		kind: E.kind,
		children: E.content
	}) : null, [E]);
	return f.jsxs(e, {
		...T,
		renderEmptyState: O,
		className: _(m(n, r), x),
		children: [S === void 0 ? D ? C : null : f.jsx(i, {
			items: D ? S : p,
			...w === void 0 ? {} : { dependencies: w },
			children: C
		}), v && D ? f.jsx(t, {
			onLoadMore: v,
			isLoading: y,
			children: f.jsxs(`output`, {
				className: `flex items-center justify-center gap-2 py-3 text-caption text-muted`,
				children: [f.jsx(d, {
					name: `status.loading`,
					"aria-hidden": `true`,
					className: _(`size-4`, s)
				}), f.jsx(`span`, { children: b })]
			})
		}) : null]
	});
}
export { l as n, h as t };
