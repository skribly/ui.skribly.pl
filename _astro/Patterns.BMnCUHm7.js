import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Pattern.ZPUZ0vnc.js";
import { i } from "./marks.feXJd38t.js";
import { n as c, t as a } from "./brand.C1dgBJWg.js";
import { i as o, p, r, s, t as d, u } from "./doc.BrzFd5Td.js";
import { g } from "./useOverflow.B66oVrUV.js";
var l = [
	`grid`,
	`dots`,
	`mosaic`,
	`ruled`,
	`hero`,
	`empty`
], m = e(n(), 1), h = g(), f = (e) => ({
	grid: [e.patternGrid, e.patternGridText],
	dots: [e.patternDots, e.patternDotsText],
	mosaic: [e.patternMosaic, e.patternMosaicText],
	ruled: [e.patternRuled, e.patternRuledText],
	hero: [e.patternHero, e.patternHeroText],
	empty: [e.patternEmpty, e.patternEmptyText]
});
function _({ lang: e = `en` }) {
	let n = a(e), [g, _] = m.useState(`skribly`), v = m.useId(), y = f(n);
	return h.jsxs(r, {
		lang: e,
		children: [
			h.jsx(s, {
				eyebrow: n.overviewEyebrow,
				title: n.patternsTitle,
				lead: n.patternsLead
			}),
			h.jsx(u, {
				id: `rules`,
				title: n.patternsRulesTitle,
				children: h.jsx(p, { children: h.jsx(`p`, { children: n.patternsRules }) })
			}),
			h.jsxs(u, {
				id: `patterns`,
				title: n.patternsTitle,
				children: [h.jsxs(`div`, {
					className: `flex flex-col gap-1`,
					children: [h.jsx(`label`, {
						htmlFor: v,
						className: `text-body font-medium text-fg`,
						children: n.patternProduct
					}), h.jsx(`select`, {
						id: v,
						className: `sk-select max-w-xs`,
						value: g,
						onChange: (e) => _(e.target.value),
						children: i.map((e) => h.jsx(`option`, {
							value: e,
							children: c[e]
						}, e))
					})]
				}), l.map((e) => {
					let [i, c] = y[e];
					return h.jsxs(`div`, {
						className: `space-y-3`,
						children: [
							h.jsxs(`h3`, {
								id: `pattern-${e}`,
								className: `scroll-mt-24 text-[1.125rem] font-semibold text-fg`,
								children: [`${i} `, h.jsx(`code`, {
									className: `text-caption text-muted`,
									children: `.sk-pattern--${e}`
								})]
							}),
							h.jsx(p, { children: h.jsx(`p`, { children: c }) }),
							h.jsx(o, {
								label: i,
								code: function(e, n) {
									return e === `empty` ? `<div class="sk-pattern sk-pattern--empty sk-product--${n}" aria-hidden="true"></div>` : `<section class="sk-pattern sk-pattern--${e} sk-product--${n}">
  <h2>…</h2>
  <p>…</p>
</section>`;
								}(e, g),
								language: `html`,
								children: e === `empty` ? h.jsxs(`div`, {
									className: `flex flex-col items-center gap-2 p-6`,
									children: [h.jsx(t, {
										pattern: `empty`,
										product: g
									}), h.jsx(`p`, {
										className: `text-body text-muted`,
										children: n.patternLiveMuted
									})]
								}) : h.jsxs(t, {
									pattern: e,
									product: g,
									className: `min-h-44 rounded-lg border border-border p-6`,
									children: [h.jsx(`p`, {
										className: `text-body font-semibold text-fg`,
										children: n.patternLiveText
									}), h.jsx(`p`, {
										className: `text-body text-muted`,
										children: n.patternLiveMuted
									})]
								})
							})
						]
					}, e);
				})]
			}),
			h.jsxs(u, {
				id: `use`,
				title: n.patternUseTitle,
				children: [
					h.jsx(d, {
						language: `tsx`,
						title: n.patternCodeReact,
						code: `import { Pattern } from '@skribly/ui/brand'

<Pattern pattern="ruled" product="${g}" as="section" className="p-6">
  <h2>…</h2>
</Pattern>
<Pattern pattern="empty" product="${g}" />`
					}),
					h.jsx(d, {
						language: `astro`,
						title: n.patternCodeAstro,
						code: `---
import Pattern from '@skribly/ui/astro/Pattern.astro'
---

<Pattern pattern="hero" product="${g}" as="header">
  <h1>…</h1>
</Pattern>`
					}),
					h.jsx(d, {
						language: `css`,
						title: n.patternCodeHtml,
						code: `@import '@skribly/ui/patterns.css';

.notes {
  --sk-pattern-margin: 4rem;
}`
					})
				]
			})
		]
	});
}
export { _ as BrandPatterns };
