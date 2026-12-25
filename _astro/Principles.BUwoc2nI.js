import { d, g as a } from "./useOverflow.B66oVrUV.js";
import { t } from "./Button.BowyvRdH.js";
import { t as c } from "./Badge.DcIR66lV.js";
import { i, n, p as o, r, s, t as l, u } from "./doc.BrzFd5Td.js";
var e = a();
function f() {
	return e.jsxs(r, { children: [
		e.jsx(s, {
			eyebrow: `Principles`,
			title: `Six rules every component keeps`,
			lead: `These rules are why a screen built from Skribly UI looks calm, reads the same in every theme and works from the keyboard. Each one is checked in review, and several are checked by the tests.`
		}),
		e.jsxs(u, {
			id: `one-accent`,
			title: `1. One accent`,
			children: [e.jsx(o, { children: e.jsx(`p`, { children: `Amber is the only accent. It marks the main action of a view, the current item and the focus ring, and nothing else. Status colours are for status: green says done, red says failed. When everything is coloured, nothing stands out.` }) }), e.jsx(n, {
				good: e.jsxs(`div`, {
					className: `flex flex-wrap gap-2`,
					children: [
						e.jsx(t, { children: `Publish` }),
						e.jsx(t, {
							variant: `outline`,
							children: `Preview`
						}),
						e.jsx(t, {
							variant: `ghost`,
							children: `Cancel`
						})
					]
				}),
				goodText: `Give a view one primary button and let the others step back.`,
				bad: e.jsxs(`div`, {
					className: `flex flex-wrap gap-2`,
					children: [
						e.jsx(t, { children: `Publish` }),
						e.jsx(t, { children: `Preview` }),
						e.jsx(t, {
							variant: `danger`,
							children: `Cancel`
						})
					]
				}),
				badText: `Make every button primary, or use the danger colour for an action that destroys nothing.`
			})]
		}),
		e.jsxs(u, {
			id: `colour-never-alone`,
			title: `2. Colour never alone`,
			children: [e.jsx(o, { children: e.jsx(`p`, { children: `About one man in twelve does not see red and green apart, and Windows high contrast replaces every colour. So every state pairs its colour with a word, a glyph or a shape. Badges carry a word, alerts carry a tone word for screen readers and an icon of their own shape, and the current page has a bar as well as a tint.` }) }), e.jsx(n, {
				good: e.jsxs(`div`, {
					className: `flex flex-wrap gap-2`,
					children: [
						e.jsx(c, {
							tone: `ok`,
							icon: e.jsx(d, { name: `action.check` }),
							children: `Passed`
						}),
						e.jsx(c, {
							tone: `warn`,
							icon: e.jsx(d, { name: `time.clock` }),
							children: `Waiting`
						}),
						e.jsx(c, {
							tone: `danger`,
							icon: e.jsx(d, { name: `status.error` }),
							children: `Failed`
						})
					]
				}),
				goodText: `Say the state in words, and add a glyph when the space allows.`,
				bad: e.jsxs(`div`, {
					className: `flex flex-wrap items-center gap-4`,
					children: [
						e.jsx(`span`, {
							className: `sr-only`,
							children: `Three coloured dots with no words`
						}),
						e.jsx(`span`, {
							"aria-hidden": !0,
							className: `size-3 rounded-full bg-ok forced-color-adjust-none`
						}),
						e.jsx(`span`, {
							"aria-hidden": !0,
							className: `size-3 rounded-full bg-warn forced-color-adjust-none`
						}),
						e.jsx(`span`, {
							"aria-hidden": !0,
							className: `size-3 rounded-full bg-danger forced-color-adjust-none`
						})
					]
				}),
				badText: `Let a dot of colour carry the meaning on its own.`
			})]
		}),
		e.jsx(u, {
			id: `accessible-by-default`,
			title: `3. Accessible by default`,
			children: e.jsxs(o, { children: [e.jsx(`p`, { children: `The accessible way is the only way a component offers. Behaviour comes from React Aria, so keyboard support, focus management and screen reader semantics follow the ARIA patterns. The focus ring is plain CSS in the page defaults, so a control that forgets its own still shows one. Targets are at least 24 by 24 pixels, messages that arrive later are read out, and motion stops when the reader asks for less.` }), e.jsxs(`p`, { children: [
				`The target is WCAG 2.2 AA. The `,
				e.jsx(`a`, {
					href: `/accessibility/`,
					children: `accessibility`
				}),
				` page lists what the library does for each criterion and what the app still owns.`
			] })] })
		}),
		e.jsxs(u, {
			id: `no-built-in-text`,
			title: `4. No built-in text`,
			children: [e.jsx(o, { children: e.jsx(`p`, { children: `The apps keep their own language files, so no component holds a word of its own. Every visible label and every accessible name, down to the close button of a toast, is a prop. A missing label is a type error, not a silent English default.` }) }), e.jsx(l, {
				language: `tsx`,
				title: `Labels come from the app`,
				code: `<ToastViewport
  toneLabels={{ ok: t('tone.ok'), info: t('tone.info'), warn: t('tone.warn'), danger: t('tone.danger') }}
  closeLabel={t('toast.close')}
  regionLabel={t('toast.region')}
/>`
			})]
		}),
		e.jsxs(u, {
			id: `with-and-without-react`,
			title: `5. Works with and without React`,
			children: [e.jsx(o, { children: e.jsx(`p`, { children: `A marketing page in Astro and an app in React should look like one product. The plain CSS classes match the React components, so a page with no JavaScript gets the same button, field, card and message.` }) }), e.jsxs(`div`, {
				className: `grid gap-4 md:grid-cols-2`,
				children: [e.jsx(i, {
					label: `React`,
					code: `<Button variant="outline">Cancel</Button>`,
					children: e.jsxs(`div`, {
						className: `flex flex-wrap gap-2`,
						children: [e.jsx(t, { children: `Save` }), e.jsx(t, {
							variant: `outline`,
							children: `Cancel`
						})]
					})
				}), e.jsx(i, {
					label: `Plain CSS`,
					language: `html`,
					code: `<button class="sk-button sk-button--outline">Cancel</button>`,
					children: e.jsxs(`div`, {
						className: `flex flex-wrap gap-2`,
						children: [e.jsx(`button`, {
							type: `button`,
							className: `sk-button`,
							children: `Save`
						}), e.jsx(`button`, {
							type: `button`,
							className: `sk-button sk-button--outline`,
							children: `Cancel`
						})]
					})
				})]
			})]
		}),
		e.jsxs(u, {
			id: `tokens-first`,
			title: `6. Tokens first`,
			children: [e.jsx(o, { children: e.jsxs(`p`, { children: [
				`Components use semantic utilities such as `,
				e.jsx(`code`, { children: `bg-surface` }),
				` and `,
				e.jsx(`code`, { children: `text-muted` }),
				`, never a hex colour, a `,
				e.jsx(`code`, { children: `gray-*` }),
				` class or the `,
				e.jsx(`code`, { children: `dark:` }),
				` variant. The tokens decide what a surface looks like in each theme, so a component is right in every theme without knowing which one is on.`
			] }) }), e.jsxs(`div`, {
				className: `grid gap-4 md:grid-cols-2`,
				children: [e.jsx(l, {
					language: `tsx`,
					title: `Do`,
					code: `<div className="border-border bg-surface text-fg" />`
				}), e.jsx(l, {
					language: `tsx`,
					title: `Don’t`,
					code: `<div className="bg-white text-gray-900 dark:bg-gray-900" />`
				})]
			})]
		})
	] });
}
export { f as Principles };
