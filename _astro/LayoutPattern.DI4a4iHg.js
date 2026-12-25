import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Button.BowyvRdH.js";
import { t as h } from "./Badge.DcIR66lV.js";
import { t as i } from "./Range.CKNayju2.js";
import { a, t as o } from "./Card.wSIIxX7n.js";
import { t as l } from "./SwipeRow.CSzR8xvc.js";
import { a as c, d, f, p, r, s, t as m, u } from "./doc.BrzFd5Td.js";
import { g } from "./useOverflow.B66oVrUV.js";
var _ = e(n(), 1), v = g(), y = [
	[
		`base`,
		`0 to 639px`,
		`Phones. Design here first: one column, full-width buttons where they help.`
	],
	[
		`sm`,
		`640px (40rem)`,
		`Large phones and small tablets. Short fields may share a row.`
	],
	[
		`md`,
		`768px (48rem)`,
		`Tablets. App sidebars stop being sheets.`
	],
	[
		`lg`,
		`1024px (64rem)`,
		`Laptops. Persistent sidebars and two-column pages.`
	],
	[
		`xl`,
		`1280px (80rem)`,
		`Desktops. A third column, such as an outline of the page.`
	],
	[
		`2xl`,
		`1536px (96rem)`,
		`Wide screens. Keep text lines under about 75 characters.`
	]
], b = {
	en: {
		label: `Release notes`,
		previous: `Previous note`,
		next: `Next note`,
		hint: `Swipe for more`,
		titles: [
			`Faster search`,
			`New themes`,
			`Keyboard tips`,
			`Offline mode`,
			`Export to CSV`,
			`Team roles`
		]
	},
	pl: {
		label: `Notatki o wydaniach`,
		previous: `Poprzednia notatka`,
		next: `Następna notatka`,
		hint: `Przesuń, aby zobaczyć więcej`,
		titles: [
			`Szybsze wyszukiwanie`,
			`Nowe motywy`,
			`Skróty klawiszowe`,
			`Tryb offline`,
			`Eksport do CSV`,
			`Role w zespole`
		]
	}
};
function x() {
	let e = b[_.useContext(c) === `pl` ? `pl` : `en`];
	return v.jsx(l, {
		label: e.label,
		previousLabel: e.previous,
		nextLabel: e.next,
		hint: e.hint,
		positionLabel: (e, n) => `${e} / ${n}`,
		children: e.titles.map((e) => v.jsx(o, {
			padding: `md`,
			className: `h-full`,
			children: v.jsx(a, {
				level: 3,
				children: e
			})
		}, e))
	});
}
function S() {
	let [e, n] = _.useState(720);
	return v.jsxs(`div`, {
		className: `space-y-4`,
		children: [
			v.jsx(i, {
				label: `Preview width in pixels`,
				value: e,
				onChange: (e) => n(e),
				minValue: 320,
				maxValue: 1100,
				step: 10,
				showBounds: !0,
				className: `max-w-md`
			}),
			v.jsx(`div`, {
				className: `overflow-hidden rounded-xl border border-dashed border-border-strong bg-sunken p-2`,
				children: v.jsx(`div`, {
					className: `@container mx-auto max-w-full rounded-lg border border-border bg-bg p-4 transition-[width] motion-reduce:transition-none`,
					style: { width: e },
					children: v.jsxs(`div`, {
						className: `grid gap-4 @2xl:grid-cols-[12rem_minmax(0,1fr)]`,
						children: [v.jsxs(`nav`, {
							"aria-label": `Example sidebar`,
							className: `rounded-md border border-border bg-side p-3 text-caption`,
							children: [v.jsx(`p`, {
								className: `mb-2 font-semibold text-fg`,
								children: `Projects`
							}), v.jsxs(`ul`, {
								className: `flex flex-wrap gap-x-3 gap-y-1 text-muted @2xl:flex-col`,
								children: [
									v.jsx(`li`, { children: `Reports` }),
									v.jsx(`li`, { children: `Roadmap` }),
									v.jsx(`li`, { children: `Archive` })
								]
							})]
						}), v.jsxs(`div`, {
							className: `min-w-0 space-y-3`,
							children: [v.jsxs(`div`, {
								className: `flex flex-wrap items-center justify-between gap-2`,
								children: [v.jsx(`p`, {
									className: `text-title font-semibold`,
									children: `Reports`
								}), v.jsx(t, {
									size: `sm`,
									children: `New report`
								})]
							}), v.jsx(`ul`, {
								className: `grid gap-3 @md:grid-cols-2 @4xl:grid-cols-3`,
								children: [
									`Quarterly report`,
									`Release notes`,
									`Team survey`
								].map((e, n) => v.jsxs(`li`, {
									className: `rounded-md border border-border bg-surface p-3`,
									children: [
										v.jsx(`p`, {
											className: `font-medium break-words`,
											children: e
										}),
										v.jsx(`p`, {
											className: `mt-1 text-caption text-muted`,
											children: `Updated ${n + 2} days ago`
										}),
										v.jsx(h, {
											size: `sm`,
											tone: n === 0 ? `ok` : `neutral`,
											className: `mt-2`,
											children: n === 0 ? `Published` : `Draft`
										})
									]
								}, e))
							})]
						})]
					})
				})
			}),
			v.jsx(`p`, {
				className: `text-caption text-muted`,
				"aria-live": `polite`,
				children: e - 34 < 448 ? `One column: the sidebar sits on top as a row of links.` : e - 34 < 672 ? `The cards share two columns; the sidebar is still on top.` : e - 34 < 896 ? `The sidebar moves to the side.` : `Three columns of cards beside the sidebar.`
			})
		]
	});
}
function C() {
	return v.jsxs(r, { children: [
		v.jsx(s, {
			eyebrow: `Patterns`,
			title: `Layout and density`,
			lead: `Every Skribly screen works from 320px up, which is also a 1280px window at 400% zoom. Start narrow, let content wrap before it scrolls, and let components answer to the box they are in.`
		}),
		v.jsx(u, {
			id: `from-320`,
			title: `Start at 320px`,
			children: v.jsx(p, { children: v.jsxs(`ul`, { children: [
				v.jsx(`li`, { children: `Design the 320px layout first. Wider layouts add columns; they never remove content.` }),
				v.jsx(`li`, { children: `Nothing scrolls sideways except data tables, code and timelines, and those scroll inside their own focusable box.` }),
				v.jsxs(`li`, { children: [
					`Long words, links and file names break instead of pushing the page wider. Use `,
					v.jsx(`code`, { children: `min-w-0` }),
					` on flex and grid children that hold text.`
				] }),
				v.jsx(`li`, { children: `Keep the side gutter at 16px on phones. Touch targets stay at least 24px, and 44px for the main actions of a page.` }),
				v.jsx(`li`, { children: `Respect the safe areas of phones with notches in fixed bars.` })
			] }) })
		}),
		v.jsxs(u, {
			id: `container-queries`,
			title: `Answer to the box, not the window`,
			children: [
				v.jsx(p, { children: v.jsxs(`p`, { children: [
					`A component does not know whether it sits in a wide page or a narrow sidebar, so components use container queries: `,
					v.jsx(`code`, { children: `@container` }),
					` on the box, then `,
					v.jsx(`code`, { children: `@md:` }),
					` and friends inside. Drag the slider to watch a layout reflow.`
				] }) }),
				v.jsx(S, {}),
				v.jsx(m, {
					language: `tsx`,
					code: `<div className="@container">
  <div className="grid gap-4 @2xl:grid-cols-[12rem_minmax(0,1fr)]">
    <nav>…</nav>
    <ul className="grid gap-3 @md:grid-cols-2 @4xl:grid-cols-3">…</ul>
  </div>
</div>`
				})
			]
		}),
		v.jsxs(u, {
			id: `breakpoints`,
			title: `Breakpoints`,
			children: [v.jsx(p, { children: v.jsx(`p`, { children: `Page layouts use Tailwind’s default breakpoints, unchanged, so app code and the library agree.` }) }), v.jsxs(f, {
				label: `Breakpoints`,
				children: [
					v.jsx(`caption`, {
						className: `sr-only`,
						children: `Breakpoints, their width and what changes there`
					}),
					v.jsx(`thead`, { children: v.jsxs(`tr`, { children: [
						v.jsx(`th`, {
							scope: `col`,
							children: `Prefix`
						}),
						v.jsx(`th`, {
							scope: `col`,
							children: `From`
						}),
						v.jsx(`th`, {
							scope: `col`,
							children: `Use it for`
						})
					] }) }),
					v.jsx(`tbody`, { children: y.map(([e, n, t]) => v.jsxs(`tr`, { children: [
						v.jsx(`th`, {
							scope: `row`,
							children: v.jsx(`code`, { children: e })
						}),
						v.jsx(`td`, {
							className: `whitespace-nowrap`,
							children: n
						}),
						v.jsx(`td`, { children: t })
					] }, e)) })
				]
			})]
		}),
		v.jsx(u, {
			id: `layouts`,
			title: `Common layouts`,
			children: v.jsxs(`div`, {
				className: `grid gap-6 2xl:grid-cols-2`,
				children: [
					v.jsxs(d, {
						title: `Stack`,
						children: [v.jsx(p, { children: v.jsx(`p`, { children: `The default. Space between items comes from the gap, never from margins on the items.` }) }), v.jsx(m, {
							language: `tsx`,
							code: `<div className="flex flex-col gap-4">…</div>`
						})]
					}),
					v.jsxs(d, {
						title: `Cluster`,
						children: [v.jsx(p, { children: v.jsx(`p`, { children: `Buttons, badges and filters in a row that wraps instead of overflowing.` }) }), v.jsx(m, {
							language: `tsx`,
							code: `<div className="flex flex-wrap items-center gap-2">…</div>`
						})]
					}),
					v.jsxs(d, {
						title: `Card grid`,
						children: [v.jsx(p, { children: v.jsx(`p`, { children: `As many columns as fit, each at least 16rem, one column on phones.` }) }), v.jsx(m, {
							language: `tsx`,
							code: `<ul className="grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] gap-4">…</ul>`
						})]
					}),
					v.jsxs(d, {
						title: `Sidebar and content`,
						children: [v.jsx(p, { children: v.jsx(`p`, { children: `For apps, AppLayout does this and turns the sidebar into a sheet on narrow screens. For pages, a grid that stacks below lg.` }) }), v.jsx(m, {
							language: `tsx`,
							code: `<div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">…</div>`
						})]
					})
				]
			})
		}),
		v.jsxs(u, {
			id: `swipe-rows`,
			title: `Swipe rows on phones`,
			children: [
				v.jsxs(p, { children: [
					v.jsx(`p`, { children: `A collection of cards that would stack into a long column on a phone becomes one row you swipe. Below md (48rem) the cards sit side by side, each about 85% wide so the next one peeks, and snap to the start as you scroll. From md up the same markup is a normal grid of 2, 3 or 4 columns with nothing added.` }),
					v.jsx(`p`, { children: `Under the row on phones are a previous and a next button, 44px each, that disable at each end, a position counter such as 2 / 6 and a hint that goes away after the first scroll. The row is a labelled region you can focus: Arrow Left and Right move one card, Home and End go to the ends, and in right-to-left pages the arrows swap. Buttons scroll smoothly unless the system or the accessibility panel asks for less motion.` }),
					v.jsxs(`p`, { children: [
						`In React use `,
						v.jsx(`code`, { children: `SwipeRow` }),
						`; every label is a prop. Plain HTML sites get the same behaviour automatically on the kit’s card grids: `,
						v.jsx(`code`, { children: `.sk-features` }),
						`, a `,
						v.jsx(`code`, { children: `.sk-grid` }),
						` of kit cards and Starlight’s `,
						v.jsx(`code`, { children: `.card-grid` }),
						`, and on any grid marked `,
						v.jsx(`code`, { children: `data-sk-swipe` }),
						`. Opt a grid out with `,
						v.jsx(`code`, { children: `data-sk-swipe="off"` }),
						`.`
					] })
				] }),
				v.jsx(x, {}),
				v.jsx(m, {
					language: `html`,
					code: `<ul class="sk-grid" data-sk-swipe="off">…</ul>`
				})
			]
		}),
		v.jsx(u, {
			id: `spacing`,
			title: `Spacing`,
			children: v.jsx(p, { children: v.jsxs(`p`, { children: [
				`Space follows 4px steps: `,
				v.jsx(`code`, { children: `gap-1` }),
				` is 4px and `,
				v.jsx(`code`, { children: `gap-4` }),
				` is 16px, the same as the `,
				v.jsx(`code`, { children: `--sk-space-*` }),
				` tokens. Use small steps inside a component, 16 to 24px between components and 48px or more between sections of a page. Related things sit closer than unrelated ones.`
			] }) })
		}),
		v.jsxs(u, {
			id: `density`,
			title: `Density`,
			children: [v.jsx(p, { children: v.jsxs(`p`, { children: [v.jsx(`code`, { children: `data-density="compact"` }), ` on the root shrinks the controls for the desktop tools, where a lot sits on one screen. Use it for a whole app, not for one panel, so controls keep one size per screen. Try the density switch at the top of this site: every control on this page follows it.`] }) }), v.jsx(m, {
				language: `html`,
				code: `<html data-theme="dark" data-density="compact">`
			})]
		})
	] });
}
export { C as LayoutPattern, S as ReflowDemo, x as SwipeRowPatternDemo };
