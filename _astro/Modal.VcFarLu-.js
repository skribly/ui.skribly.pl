import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { n as e, t, v } from "./Dialog.DW1XNDfu.js";
import { n as a, t as o } from "./Modal.DzBwAjhU.js";
import { t as s } from "./CloseButton.MXYoLJ5e.js";
import { _, g } from "./useOverflow.B66oVrUV.js";
import { n as u, r as d } from "./portal.-REG5w-J.js";
var f = r(n(), 1), p = g(), m = {
	sm: `sm:w-[min(28rem,100%)]`,
	md: `sm:w-[min(40rem,100%)]`,
	lg: `sm:w-[min(56rem,100%)]`
};
function h(r, n) {
	return typeof r == `function` ? r(n) : r;
}
function l({ title: r, description: n, children: g, footer: l, closeLabel: c, icon: i, size: y = `md`, role: b = `dialog`, headingLevel: x = 2, trigger: S, isOpen: C, defaultOpen: w, onOpenChange: T, isDismissable: E = !0, isKeyboardDismissDisabled: D = !1, container: O, className: k }) {
	let A = f.useId(), j = u(C, w, T), M = p.jsx(a, {
		...S === void 0 ? j : {},
		...d(O),
		isDismissable: E,
		isKeyboardDismissDisabled: D,
		className: `fixed inset-0 z-(--sk-z-modal) flex items-end justify-center bg-scrim data-entering:animate-fade data-exiting:animate-fade data-exiting:[animation-direction:reverse] motion-reduce:animate-none sm:items-start sm:p-4 sm:pt-[10vh]`,
		children: p.jsx(o, {
			className: _(`flex max-h-[92dvh] w-full min-w-0 flex-col overflow-hidden rounded-t-xl border border-border bg-surface text-fg shadow-lg outline-none data-entering:animate-rise motion-reduce:animate-none sm:max-h-[80dvh] sm:rounded-xl`, m[y], k),
			children: p.jsx(e, {
				role: b,
				...n ? { "aria-describedby": A } : {},
				className: `flex min-h-0 flex-1 flex-col outline-none`,
				children: ({ close: e }) => p.jsxs(p.Fragment, { children: [
					p.jsxs(`div`, {
						className: `flex items-start gap-3 px-4 pt-4 pb-3 sm:px-5`,
						children: [
							i ? p.jsx(`span`, {
								"aria-hidden": !0,
								className: `mt-0.5 flex shrink-0`,
								children: i
							}) : null,
							p.jsxs(`div`, {
								className: `min-w-0 flex-1`,
								children: [p.jsx(v, {
									slot: `title`,
									level: x,
									className: `text-title font-semibold [overflow-wrap:anywhere]`,
									children: r
								}), n ? p.jsx(`p`, {
									id: A,
									className: `mt-1 text-body text-muted [overflow-wrap:anywhere]`,
									children: n
								}) : null]
							}),
							c ? p.jsx(s, {
								label: c,
								onPress: e,
								container: O ?? null,
								className: `-mt-1 -mr-1 shrink-0`
							}) : null
						]
					}),
					g === void 0 ? null : p.jsx(`div`, {
						className: `flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pb-4 text-body [overflow-wrap:anywhere] sm:px-5`,
						children: h(g, e)
					}),
					l === void 0 ? null : p.jsx(`div`, {
						className: `flex flex-col-reverse gap-2 border-t border-border bg-sunken px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:flex-wrap sm:justify-end sm:px-5 sm:pb-3 [&>*]:w-full sm:[&>*]:w-auto`,
						children: h(l, e)
					})
				] })
			})
		})
	});
	return S === void 0 ? M : p.jsxs(t, {
		...j,
		children: [S, M]
	});
}
export { l as t };
