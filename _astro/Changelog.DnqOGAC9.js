import { t } from "./Badge.DcIR66lV.js";
import { r, s, u as e } from "./doc.BrzFd5Td.js";
import { g as i } from "./useOverflow.B66oVrUV.js";
var a = i(), o = [{
	version: `0.1.0`,
	date: `11 November 2026`,
	status: `Released`,
	summary: `The first version: tokens, plain CSS and the component groups every Skribly tool needs.`,
	changes: [
		{
			kind: `Added`,
			text: `Design tokens in light, dark and high contrast, built from W3C token files into CSS variables and a typed object, with contrast tests for every text and control pair.`
		},
		{
			kind: `Added`,
			text: `Plain CSS classes for pages with no React: button, link, field, card, badge and alert.`
		},
		{
			kind: `Added`,
			text: `Brand: logo, wordmark, app lockup, avatars, agent chip, host and tracker badges, favicon letter.`
		},
		{
			kind: `Added`,
			text: `Actions: buttons, icon, link, toggle and copy buttons, button groups, keys, drag handles, nudge buttons and gated actions.`
		},
		{
			kind: `Added`,
			text: `Feedback: alerts, banners, flash messages and toasts with polite and assertive announcements, badges, severity, status dots, spinners, skeletons, empty states, meters and progress bars.`
		},
		{
			kind: `Added`,
			text: `Forms: fields, choices, pickers, settings rows, an error summary and form actions with a status line.`
		},
		{
			kind: `Added`,
			text: `Navigation, overlays, data, content, conversation, search, shell, surfaces, onboarding, pages, media and theme groups.`
		},
		{
			kind: `Added`,
			text: `Theme and reader settings: ThemeProvider, ThemeScript, ThemeToggle, AccessibilityProvider, SkipLink and live announcements.`
		},
		{
			kind: `Changed`,
			text: `ThemeToggle shows its words always, never, or by its own width.`
		},
		{
			kind: `Changed`,
			text: `Collections memoize their state, so large tables and lists re-render less.`
		},
		{
			kind: `Docs`,
			text: `This site: every demo in three themes, usage, accessibility notes, tokens, patterns for messages, forms and layout, and an accessibility guide.`
		}
	]
}], n = {
	Added: `ok`,
	Changed: `info`,
	Fixed: `warn`,
	Docs: `neutral`
};
function c() {
	return a.jsxs(r, { children: [a.jsx(s, {
		eyebrow: `Overview`,
		title: `Changelog`,
		lead: `What changed in each version. Versions follow semantic versioning, and apps pin a range with #semver in the git address.`
	}), o.map((r) => a.jsxs(e, {
		id: `v${r.version.replaceAll(`.`, `-`)}`,
		title: `Version ${r.version}`,
		children: [
			a.jsxs(`p`, {
				className: `flex flex-wrap items-center gap-2 text-caption text-muted`,
				children: [a.jsx(`span`, { children: r.date }), a.jsx(t, {
					size: `sm`,
					tone: `accent`,
					children: r.status
				})]
			}),
			a.jsx(`p`, {
				className: `max-w-[65ch] text-[0.9375rem] text-fg`,
				children: r.summary
			}),
			a.jsx(`ul`, {
				className: `divide-y divide-border rounded-xl border border-border bg-surface`,
				children: r.changes.map((r) => a.jsxs(`li`, {
					className: `flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:gap-4`,
					children: [a.jsx(t, {
						tone: n[r.kind],
						className: `w-fit shrink-0 sm:w-20 sm:justify-center`,
						children: r.kind
					}), a.jsx(`span`, {
						className: `min-w-0 text-body text-fg`,
						children: r.text
					})]
				}, r.text))
			})
		]
	}, r.version))] });
}
export { c as Changelog };
