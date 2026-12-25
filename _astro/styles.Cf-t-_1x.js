import { M as e, _, d, f, g } from "./useOverflow.B66oVrUV.js";
import { t } from "./Text.h36NFjvb.js";
import { n } from "./useFormReset.6gptUsZy.js";
var s = g(), c = {
	ok: f(`status.ok`),
	info: f(`status.info`),
	warn: f(`status.warning`),
	danger: f(`status.error`)
}, l = {
	ok: `text-ok`,
	info: `text-info`,
	warn: `text-warn`,
	danger: `text-danger`
};
function u({ isRequired: e, requiredLabel: _, optionalLabel: d }) {
	return e ? _ ? s.jsx(`span`, {
		"aria-hidden": `true`,
		className: `ml-1.5 font-normal text-muted`,
		children: _
	}) : s.jsx(`span`, {
		"aria-hidden": `true`,
		className: `ml-0.5 text-danger`,
		children: `*`
	}) : d ? s.jsxs(s.Fragment, { children: [` `, s.jsx(`span`, {
		className: `ml-1 font-normal text-muted`,
		children: d
	})] }) : null;
}
function o({ children: d, elementType: f, className: g, ...t }) {
	return s.jsxs(e, {
		...f ? { elementType: f } : {},
		className: _(`w-fit text-caption font-medium text-fg`, g),
		children: [s.jsx(`span`, { children: d }), s.jsx(u, { ...t })]
	});
}
function r({ status: e }) {
	let d = c[e.tone];
	return s.jsxs(`span`, {
		className: _(`flex items-start gap-1.5 font-medium`, l[e.tone]),
		children: [s.jsx(d, {
			"aria-hidden": `true`,
			className: `mt-px size-3.5 shrink-0`
		}), s.jsx(`span`, {
			className: `min-w-0 break-words`,
			children: e.message
		})]
	});
}
function p({ description: e, status: d, aside: f, asideIsOver: g = !1, className: n }) {
	return !e && !d && !f ? null : s.jsxs(t, {
		slot: `description`,
		elementType: `div`,
		className: _(`flex min-w-0 flex-col gap-1 text-caption break-words text-muted`, n),
		children: [e || f ? s.jsxs(`span`, {
			className: `flex items-start justify-between gap-3`,
			children: [
				s.jsx(`span`, {
					className: `min-w-0`,
					children: e
				}),
				` `,
				f ? s.jsx(`span`, {
					className: _(`shrink-0 tabular-nums`, g && `font-medium text-danger`),
					children: f
				}) : null
			]
		}) : null, d ? s.jsx(`output`, {
			className: `block`,
			children: s.jsx(r, { status: d })
		}) : null]
	});
}
function m({ children: e, className: f }) {
	return s.jsx(n, {
		className: _(`flex items-start gap-1.5 text-caption font-medium break-words text-danger`, f),
		children: (_) => s.jsxs(s.Fragment, { children: [s.jsx(d, {
			name: `status.error`,
			"aria-hidden": `true`,
			className: `mt-px size-3.5 shrink-0`
		}), s.jsx(`span`, {
			className: `min-w-0`,
			children: typeof e == `function` ? e(_) : e ?? _.validationErrors.join(` `)
		})] })
	});
}
var h = `flex min-w-0 flex-col gap-1.5`, i = `h-control-md w-full min-w-0 rounded-md border border-border-strong bg-input px-2.5 text-base text-fg transition-colors placeholder:text-muted sm:text-body data-hovered:border-muted data-invalid:border-danger aria-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted read-only:bg-sunken`, a = `flex h-control-md w-full min-w-0 items-center rounded-md border border-border-strong bg-input text-fg transition-colors hover:border-muted has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-offset-(--sk-focus-offset) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid has-[[aria-invalid=true]]:border-danger data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted`, v = `h-full min-w-0 flex-1 bg-transparent px-2.5 text-base text-fg outline-none placeholder:text-muted sm:text-body disabled:cursor-not-allowed`, y = `group-data-focus-visible:outline-(length:--sk-focus-width) group-data-focus-visible:outline-offset-(--sk-focus-offset) group-data-focus-visible:outline-focus group-data-focus-visible:outline-solid`, b = `outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-(--sk-focus-offset) data-focus-visible:outline-focus data-focus-visible:outline-solid`, x = `max-w-[calc(100vw-1.5rem)] overflow-auto rounded-lg border border-border bg-surface text-fg shadow-lg outline-none data-entering:animate-fade`, S = `group flex min-h-control-md cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-body text-fg outline-none select-none data-hovered:bg-hover data-focused:bg-hover data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus data-focus-visible:outline-solid data-selected:font-medium data-disabled:cursor-not-allowed data-disabled:text-muted`, C = `inline-grid size-6 shrink-0 cursor-default place-items-center rounded-sm text-muted transition-colors outline-none data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-disabled:cursor-not-allowed data-disabled:opacity-50`;
export { v as a, C as c, p as d, o as f, y as i, i as l, r as m, b as n, S as o, u as p, a as r, x as s, h as t, m as u };
