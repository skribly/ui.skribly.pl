import { _, g } from "./useOverflow.B66oVrUV.js";
import { a, c, o, u } from "./Dialog.DW1XNDfu.js";
import { t } from "./Keyboard.CuX_SWYz.js";
import { n, r, t as l } from "./portal.-REG5w-J.js";
var s = g();
function d({ trigger: g, children: o, emptyLabel: t, placement: d = `bottom end`, isOpen: f, defaultOpen: p, onOpenChange: m, container: h, className: i, ...e }) {
	let v = t === void 0 ? {} : { renderEmptyState: () => s.jsx(`p`, {
		className: `px-2.5 py-2 text-caption text-muted`,
		children: t
	}) };
	return s.jsxs(a, {
		...n(f, p, m),
		children: [g, s.jsx(u, {
			...r(h),
			placement: d,
			offset: 6,
			containerPadding: 12,
			className: _(l, `z-(--sk-z-modal) min-w-48 max-w-[min(20rem,calc(100vw-1.5rem))] overflow-y-auto`, i),
			children: s.jsx(c, {
				...e,
				...v,
				className: `flex flex-col p-1 outline-none`,
				children: o
			})
		})]
	});
}
var f = `group/item flex min-h-control-sm cursor-default items-center gap-2 rounded-md px-2.5 py-1.5 text-body outline-none select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText]`, p = {
	default: `text-fg data-focused:bg-hover data-pressed:bg-selected`,
	danger: `text-danger data-focused:bg-danger-soft data-pressed:bg-danger-soft`
};
function m({ children: _, description: g, icon: a, shortcut: c }) {
	return s.jsxs(s.Fragment, { children: [
		a ? s.jsx(`span`, {
			"aria-hidden": !0,
			className: `flex size-4 shrink-0 items-center justify-center text-muted group-data-[focused]/item:text-current`,
			children: a
		}) : null,
		s.jsxs(`span`, {
			className: `flex min-w-0 flex-1 flex-col`,
			children: [s.jsx(`span`, {
				className: `[overflow-wrap:anywhere]`,
				children: _
			}), g ? s.jsxs(s.Fragment, { children: [` `, s.jsx(`span`, {
				className: `text-caption text-muted [overflow-wrap:anywhere]`,
				children: g
			})] }) : null]
		}),
		c ? s.jsx(t, {
			className: `ml-3 shrink-0 font-sans text-caption text-muted`,
			children: c
		}) : null
	] });
}
function h({ children: g, description: a, icon: c, shortcut: u, tone: t = `default`, className: n, textValue: r, ...l }) {
	return s.jsx(o, {
		...l,
		...r === void 0 ? typeof g == `string` ? { textValue: g } : {} : { textValue: r },
		className: _(f, p[t], n),
		children: s.jsx(m, {
			...a === void 0 ? {} : { description: a },
			...c === void 0 ? {} : { icon: c },
			...u === void 0 ? {} : { shortcut: u },
			children: g
		})
	});
}
export { d as a, p as i, m as n, f as r, h as t };
