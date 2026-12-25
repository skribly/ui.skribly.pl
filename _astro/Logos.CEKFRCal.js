import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { d, g as n } from "./useOverflow.B66oVrUV.js";
import { n as f } from "./react-dom.D67QX-DD.js";
import { t } from "./Logo.DNT5XlyU.js";
import { t as a } from "./Pattern.ZPUZ0vnc.js";
import { i } from "./marks.feXJd38t.js";
import { n as o, t as c } from "./brand.C1dgBJWg.js";
import { _, n as h, p, r, s, t as m, u } from "./doc.BrzFd5Td.js";
var g = e(f(), 1), l = [
	`mark`,
	`horizontal`,
	`stacked`
], v = [
	`light`,
	`dark`,
	`mono`
], y = 41.5, b = {
	mark: 61.5,
	horizontal: 61.5,
	stacked: 91.23
}, x = (e, d, n) => `/brand/files/${e}-${d}-${n}.svg`, S = (e) => `/brand/downloads/${e === `all` ? `skribly-logos` : `skribly-${e}`}.zip`, C = (e, d) => ({
	mark: e.layoutMark,
	horizontal: e.layoutHorizontal,
	stacked: e.layoutStacked
})[d], w = (e, d) => ({
	light: e.schemeLight,
	dark: e.schemeDark,
	mono: e.schemeMono
})[d], T = n(), E = (e, d) => `${b[e] / y * d / 16}rem`, D = `inline-flex min-h-10 items-center gap-2 rounded-md border border-border-strong bg-surface px-3 text-body font-medium text-fg no-underline hover:bg-hover`;
function O() {
	return T.jsxs(`svg`, {
		viewBox: `-4 -4 72 75.5`,
		className: `h-56 w-auto max-w-full text-fg`,
		"aria-hidden": `true`,
		children: [
			T.jsx(`rect`, {
				x: `3`,
				y: `3`,
				width: `58`,
				height: `61.5`,
				fill: `var(--sk-accent-soft)`
			}),
			T.jsx(`rect`, {
				x: `13`,
				y: `13`,
				width: `38`,
				height: `41.5`,
				fill: `var(--sk-bg)`
			}),
			T.jsx(`rect`, {
				x: `3`,
				y: `3`,
				width: `58`,
				height: `61.5`,
				fill: `none`,
				stroke: `currentColor`,
				strokeWidth: `0.5`,
				strokeDasharray: `1.5 1.5`
			}),
			T.jsx(`rect`, {
				x: `13`,
				y: `13`,
				width: `20`,
				height: `20`,
				rx: `2.5`,
				fill: `var(--sk-accent)`
			}),
			T.jsx(`rect`, {
				x: `37`,
				y: `13`,
				width: `14`,
				height: `20`,
				rx: `2`,
				fill: `currentColor`
			}),
			T.jsx(`rect`, {
				x: `13`,
				y: `37`,
				width: `38`,
				height: `7.5`,
				rx: `2`,
				fill: `currentColor`
			}),
			T.jsx(`rect`, {
				x: `13`,
				y: `48`,
				width: `19`,
				height: `6`,
				rx: `2`,
				fill: `currentColor`
			}),
			T.jsx(`circle`, {
				cx: `38.5`,
				cy: `51`,
				r: `3`,
				fill: `var(--sk-accent)`
			}),
			T.jsx(`circle`, {
				cx: `47.5`,
				cy: `51`,
				r: `3`,
				fill: `var(--sk-accent)`,
				opacity: `0.55`
			})
		]
	});
}
function k({ lang: e = `en` }) {
	let n = c(e), [f, y] = g.useState(`skribly`), b = g.useId(), k = o[f];
	return T.jsxs(r, {
		lang: e,
		children: [
			T.jsx(s, {
				eyebrow: n.overviewEyebrow,
				title: n.logosTitle,
				lead: n.logosLead
			}),
			T.jsxs(u, {
				id: `downloads`,
				title: n.downloadsTitle,
				children: [
					T.jsx(p, { children: T.jsx(`p`, { children: n.downloadsText }) }),
					T.jsxs(`a`, {
						href: S(`all`),
						download: !0,
						className: D,
						children: [T.jsx(d, {
							name: `action.download`,
							"aria-hidden": !0,
							className: `size-4`
						}), n.downloadAll]
					}),
					T.jsx(`ul`, {
						className: `m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-2 p-0`,
						children: i.map((e) => T.jsxs(`li`, {
							className: `flex flex-col gap-3 rounded-lg border border-border bg-surface p-3`,
							children: [T.jsx(`span`, {
								"data-theme": `light`,
								className: `flex rounded-md bg-bg p-2`,
								children: T.jsx(`img`, {
									src: x(e, `horizontal`, `light`),
									alt: ``,
									className: `h-10 w-auto`
								})
							}), T.jsx(`a`, {
								href: S(e),
								download: !0,
								className: `text-body text-accent-text underline`,
								children: _(n.downloadOne, { name: o[e] })
							})]
						}, e))
					})
				]
			}),
			T.jsxs(u, {
				id: `layouts`,
				title: n.layoutsTitle,
				children: [
					T.jsx(p, { children: T.jsx(`p`, { children: n.layoutsText }) }),
					T.jsxs(`div`, {
						className: `flex flex-col gap-1`,
						children: [T.jsx(`label`, {
							htmlFor: b,
							className: `text-body font-medium text-fg`,
							children: n.columnProduct
						}), T.jsx(`select`, {
							id: b,
							className: `sk-select max-w-xs`,
							value: f,
							onChange: (e) => y(e.target.value),
							children: i.map((e) => T.jsx(`option`, {
								value: e,
								children: o[e]
							}, e))
						})]
					}),
					T.jsx(`div`, {
						className: `grid gap-3 md:grid-cols-3`,
						children: l.flatMap((e) => v.map((d) => T.jsxs(`figure`, {
							className: `m-0 flex min-w-0 flex-col overflow-hidden rounded-lg border border-border`,
							children: [T.jsx(`div`, {
								"data-theme": d === `dark` ? `dark` : `light`,
								className: `grid min-h-36 place-items-center bg-bg p-4`,
								children: T.jsx(`img`, {
									src: x(f, e, d),
									alt: _(n.fileAlt, {
										name: k,
										layout: C(n, e),
										scheme: w(n, d)
									}),
									className: `h-20 w-auto max-w-full object-contain`
								})
							}), T.jsxs(`figcaption`, {
								className: `flex items-center justify-between gap-2 border-t border-border bg-surface px-3 py-2 text-caption text-muted`,
								children: [T.jsx(`span`, { children: `${C(n, e)}, ${w(n, d)}` }), T.jsx(`a`, {
									href: x(f, e, d),
									download: !0,
									className: `text-accent-text underline`,
									children: n.openSvg
								})]
							})]
						}, `${e}-${d}`)))
					})
				]
			}),
			T.jsxs(u, {
				id: `clear-space`,
				title: n.clearSpaceTitle,
				children: [T.jsx(p, { children: T.jsx(`p`, { children: n.clearSpaceText }) }), T.jsxs(`figure`, {
					className: `m-0 flex flex-col gap-3 rounded-xl border border-border bg-bg p-6`,
					children: [T.jsx(O, {}), T.jsx(`figcaption`, {
						className: `text-caption text-muted`,
						children: n.clearSpaceAlt
					})]
				})]
			}),
			T.jsxs(u, {
				id: `minimum`,
				title: n.minimumTitle,
				children: [T.jsx(p, { children: T.jsx(`p`, { children: n.minimumText }) }), T.jsxs(`ul`, {
					"data-theme": `light`,
					className: `m-0 grid list-none gap-4 rounded-xl bg-bg p-6 text-fg`,
					children: [
						T.jsxs(`li`, {
							className: `flex flex-wrap items-center gap-4`,
							children: [T.jsx(`img`, {
								src: x(`skribly`, `mark`, `light`),
								alt: ``,
								style: { height: E(`mark`, 24) }
							}), T.jsx(`span`, {
								className: `text-body text-fg`,
								children: n.minimumMark
							})]
						}),
						T.jsxs(`li`, {
							className: `flex flex-wrap items-center gap-4`,
							children: [T.jsx(`img`, {
								src: x(`skribly`, `horizontal`, `light`),
								alt: ``,
								style: { height: E(`horizontal`, 24) }
							}), T.jsx(`span`, {
								className: `text-body text-fg`,
								children: n.minimumHorizontal
							})]
						}),
						T.jsxs(`li`, {
							className: `flex flex-wrap items-center gap-4`,
							children: [T.jsx(`img`, {
								src: x(`skribly`, `stacked`, `light`),
								alt: ``,
								style: { height: E(`stacked`, 32) }
							}), T.jsx(`span`, {
								className: `text-body text-fg`,
								children: n.minimumStacked
							})]
						})
					]
				})]
			}),
			T.jsxs(u, {
				id: `rules`,
				title: n.rulesTitle,
				children: [
					T.jsx(h, {
						good: T.jsx(`span`, {
							"data-theme": `light`,
							className: `flex rounded-md bg-bg`,
							children: T.jsx(`img`, {
								src: x(`hub`, `horizontal`, `light`),
								alt: ``,
								className: `h-14 w-auto`
							})
						}),
						bad: T.jsx(`span`, {
							"data-theme": `light`,
							className: `flex overflow-hidden rounded-md bg-bg`,
							children: T.jsx(`img`, {
								src: x(`hub`, `horizontal`, `light`),
								alt: ``,
								className: `h-14 w-auto origin-left scale-x-[1.7] scale-y-[0.8]`
							})
						}),
						goodText: n.ruleFilesDo,
						badText: n.ruleStretchDont
					}),
					T.jsx(h, {
						good: T.jsx(t, {
							kind: `hub`,
							size: 56
						}),
						bad: T.jsx(`span`, {
							style: { "--sk-tool-hub": `var(--sk-tool-trust)` },
							children: T.jsx(t, {
								kind: `hub`,
								size: 56
							})
						}),
						goodText: n.ruleColourDo,
						badText: n.ruleColourDont
					}),
					T.jsx(h, {
						good: T.jsx(a, {
							pattern: `grid`,
							product: `hub`,
							className: `grid min-h-24 place-items-center rounded-lg`,
							children: T.jsx(t, {
								kind: `hub`,
								size: 56
							})
						}),
						bad: T.jsx(`div`, {
							className: `grid min-h-24 place-items-center rounded-lg bg-[repeating-linear-gradient(45deg,var(--sk-tool-hub)_0_6px,var(--sk-tool-tracker)_6px_12px,var(--sk-tool-docs)_12px_18px)]`,
							children: T.jsx(`span`, {
								className: `drop-shadow-lg`,
								children: T.jsx(t, {
									kind: `hub`,
									size: 56
								})
							})
						}),
						goodText: n.rulePlainDo,
						badText: n.rulePhotoDont
					})
				]
			}),
			T.jsxs(u, {
				id: `icons`,
				title: n.iconsTitle,
				children: [
					T.jsx(p, { children: T.jsx(`p`, { children: n.iconsText }) }),
					T.jsx(m, {
						language: `html`,
						label: _(n.iconsLinks, { name: o.docs }),
						code: `<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/manifest.webmanifest" />`
					}),
					T.jsx(m, {
						language: `js`,
						label: _(n.iconsImports, { name: o.docs }),
						code: `import favicon from '@skribly/ui/site/favicons/docs/favicon.svg?url&no-inline'
import appleIcon from '@skribly/ui/site/favicons/docs/apple-touch-icon.png?url&no-inline'`
					})
				]
			})
		]
	});
}
export { k as BrandLogos };
