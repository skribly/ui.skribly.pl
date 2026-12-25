import { _ as e, d, g as n, y as r } from "./useOverflow.B66oVrUV.js";
import { t } from "./Checkbox.Dzyh568_.js";
var a = n(), o = `animate-spin motion-reduce:animate-none [.a11y-reduce-motion_&]:animate-none`;
function s({ kind: n, children: r, className: t }) {
	return n === `loading` ? a.jsxs(`output`, {
		className: e(`flex items-center justify-center gap-2 px-4 py-8 text-body text-muted`, t),
		children: [a.jsx(d, {
			name: `status.loading`,
			"aria-hidden": `true`,
			className: e(`size-4 shrink-0`, o)
		}), a.jsx(`span`, { children: r })]
	}) : n === `error` ? a.jsxs(`div`, {
		role: `alert`,
		className: e(`flex items-center justify-center gap-2 px-4 py-8 text-body font-medium text-danger`, t),
		children: [a.jsx(d, {
			name: `status.error`,
			"aria-hidden": `true`,
			className: `size-4 shrink-0`
		}), a.jsx(`span`, {
			className: `min-w-0 [overflow-wrap:anywhere]`,
			children: r
		})]
	}) : a.jsxs(`div`, {
		className: e(`flex flex-col items-center justify-center gap-2 px-4 py-8 text-center text-body text-muted`, t),
		children: [a.jsx(d, {
			name: `nav.inbox`,
			"aria-hidden": `true`,
			className: `size-5 shrink-0`
		}), a.jsx(`div`, {
			className: `min-w-0 [overflow-wrap:anywhere]`,
			children: r
		})]
	});
}
function c({ emptyState: e, isLoading: d, loadingLabel: n, error: r }) {
	return r != null && r !== !1 ? {
		kind: `error`,
		content: r
	} : d ? {
		kind: `loading`,
		content: n
	} : e == null ? null : {
		kind: `empty`,
		content: e
	};
}
function l({ isSelected: n, isIndeterminate: r, isDisabled: t }) {
	return a.jsx(`span`, {
		"aria-hidden": `true`,
		className: e(`grid size-4 place-items-center rounded-sm border transition-colors`, n || r ? `border-accent bg-accent text-accent-fg` : `border-border-strong bg-input`, t && `opacity-50`),
		children: r ? a.jsx(d, {
			name: `action.remove`,
			className: `size-3`,
			strokeWidth: 3
		}) : n ? a.jsx(d, {
			name: `action.check`,
			className: `size-3`,
			strokeWidth: 3
		}) : null
	});
}
function u({ label: e }) {
	return a.jsx(t, {
		slot: `selection`,
		...e === void 0 ? {} : { "aria-label": e },
		className: `inline-grid size-6 shrink-0 cursor-default place-items-center rounded-sm outline-hidden data-disabled:cursor-not-allowed data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-hovered:[&>span]:border-accent`,
		children: l
	});
}
function i({ label: e }) {
	return a.jsx(r, {
		slot: `drag`,
		...e === void 0 ? {} : { "aria-label": e },
		className: `inline-grid size-6 shrink-0 cursor-grab place-items-center rounded-sm text-muted outline-hidden data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-hovered:bg-hover data-hovered:text-fg data-pressed:cursor-grabbing`,
		children: a.jsx(d, {
			name: `action.drag`,
			"aria-hidden": `true`,
			className: `size-4`
		})
	});
}
var f = `outline-hidden data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus`, p = `data-selected:bg-selected data-selected:shadow-[inset_3px_0_0_var(--sk-accent)] forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:text-[HighlightText]`;
export { c as a, f as i, i as n, p as o, u as r, o as s, s as t };
