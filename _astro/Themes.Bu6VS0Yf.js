import { d as e, g as t, i } from "./useOverflow.B66oVrUV.js";
import { t as c } from "./Button.BowyvRdH.js";
import { t as n } from "./Badge.DcIR66lV.js";
import { t as a } from "./TextField.DSMwerz7.js";
import { t as o } from "./values.DSZoRLWK.js";
import { d, f, i as l, p, r, s, t as m, u } from "./doc.BrzFd5Td.js";
import { t as h } from "./types.C8lc03ah.js";
function g(e) {
	let [t = 0, i = 0, c = 0] = [
		1,
		3,
		5
	].map((t) => function(e) {
		let t = e / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}(Number.parseInt(e.slice(t, t + 2), 16)));
	return .2126 * t + .7152 * i + .0722 * c;
}
function _(e) {
	return e >= 7 ? `AAA` : e >= 4.5 ? `AA` : e >= 3 ? `AA large` : `Below AA`;
}
var v = t(), y = [
	[
		`fg`,
		`bg`,
		`Text on the page`
	],
	[
		`muted`,
		`bg`,
		`Secondary text on the page`
	],
	[
		`muted`,
		`surface`,
		`Secondary text on a card`
	],
	[
		`accent-text`,
		`bg`,
		`Accent text on the page`
	],
	[
		`accent-fg`,
		`accent`,
		`Text on a primary button`
	],
	[
		`ok`,
		`ok-soft`,
		`Success text on its tint`
	],
	[
		`info`,
		`info-soft`,
		`Information text on its tint`
	],
	[
		`warn`,
		`warn-soft`,
		`Warning text on its tint`
	],
	[
		`danger`,
		`danger-soft`,
		`Error text on its tint`
	],
	[
		`nav-fg`,
		`nav`,
		`Text in the dark sidebar`
	],
	[
		`border-strong`,
		`surface`,
		`Control border on a card`
	],
	[
		`focus`,
		`bg`,
		`Focus ring on the page`
	]
], b = {
	"fg-bg": `Tekst na stronie`,
	"muted-bg": `Tekst drugorzędny na stronie`,
	"muted-surface": `Tekst drugorzędny na karcie`,
	"accent-text-bg": `Tekst w kolorze akcentu na stronie`,
	"accent-fg-accent": `Tekst na głównym przycisku`,
	"ok-ok-soft": `Tekst sukcesu na swoim podbarwieniu`,
	"info-info-soft": `Tekst informacji na swoim podbarwieniu`,
	"warn-warn-soft": `Tekst ostrzeżenia na swoim podbarwieniu`,
	"danger-danger-soft": `Tekst błędu na swoim podbarwieniu`,
	"nav-fg-nav": `Tekst w ciemnym panelu bocznym`,
	"border-strong-surface": `Ramka kontrolki na karcie`,
	"focus-bg": `Obwódka fokusa na stronie`
}, x = {
	AAA: `AAA`,
	AA: `AA`,
	"AA large": `AA dla dużego tekstu`,
	"Below AA": `Poniżej AA`
};
function S({ fore: e, back: t, line: i }) {
	return i ? v.jsx(`span`, {
		"aria-hidden": !0,
		className: `grid h-8 w-11 shrink-0 place-items-center rounded-md border border-border forced-color-adjust-none`,
		style: { background: t },
		children: v.jsx(`span`, {
			className: `block h-4 w-6 rounded-sm border-2`,
			style: { borderColor: e }
		})
	}) : v.jsx(`span`, {
		"aria-hidden": !0,
		className: `grid h-8 w-11 shrink-0 place-items-center rounded-md border border-border font-semibold forced-color-adjust-none`,
		style: {
			color: e,
			background: t
		},
		children: `Aa`
	});
}
function C() {
	return v.jsxs(`div`, {
		className: `space-y-4`,
		children: [
			v.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-2`,
				children: [
					v.jsx(n, {
						tone: `ok`,
						icon: v.jsx(e, { name: `action.check` }),
						children: `Synced`
					}),
					v.jsx(n, {
						tone: `danger`,
						icon: v.jsx(e, { name: `status.error` }),
						children: `2 errors`
					}),
					v.jsx(n, {
						tone: `accent`,
						children: `New`
					})
				]
			}),
			v.jsx(a, {
				label: `Project name`,
				defaultValue: `Quarterly report`
			}),
			v.jsx(i, {
				tone: `warn`,
				toneLabel: `Warning`,
				title: `Two people are editing this page`
			}),
			v.jsxs(`div`, {
				className: `flex flex-wrap gap-2`,
				children: [v.jsx(c, { children: `Save` }), v.jsx(c, {
					variant: `outline`,
					children: `Cancel`
				})]
			})
		]
	});
}
var w = {
	"--sk-control-sm": o.foundation[`control-sm`],
	"--sk-control-md": o.foundation[`control-md`]
};
function T() {
	return v.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [v.jsx(a, {
			label: `Search`,
			defaultValue: `tokens`
		}), v.jsxs(`div`, {
			className: `flex flex-wrap gap-2`,
			children: [v.jsx(c, {
				size: `sm`,
				variant: `outline`,
				children: `Filter`
			}), v.jsx(c, { children: `Apply` })]
		})]
	});
}
function E({ lang: e = `en` }) {
	let t = e === `pl`;
	return v.jsxs(r, {
		lang: e,
		children: [
			v.jsx(s, {
				eyebrow: t ? `Podstawy` : `Foundations`,
				title: t ? `Motywy i gęstość` : `Themes and density`,
				lead: t ? `Motyw dzienny, nocny i wysokiego kontrastu to trzy zestawy wartości dla tych samych nazw tokenów. Komponent nigdy nie pyta, który motyw jest włączony; czyta tokeny i jest poprawny we wszystkich trzech.` : `Light, dark and high contrast are three sets of values for the same token names. A component never asks which theme is on; it reads the tokens and is right in all three.`
			}),
			v.jsxs(u, {
				id: `three-themes`,
				title: t ? `Trzy motywy` : `Three themes`,
				children: [v.jsx(`div`, {
					className: `grid gap-3 lg:grid-cols-3`,
					children: h.map((e) => v.jsxs(`section`, {
						"data-theme": e.id,
						"aria-label": t ? `Motyw: ${e.pl}` : `${e.label} theme`,
						className: `min-w-0 overflow-hidden rounded-xl border border-border`,
						children: [v.jsx(`p`, {
							className: `border-b border-border bg-sunken px-4 py-2 text-label font-semibold text-muted uppercase`,
							children: t ? e.pl : e.label
						}), v.jsx(`div`, {
							className: `p-5`,
							children: v.jsx(C, {})
						})]
					}, e.id))
				}), v.jsx(p, { children: t ? v.jsxs(`p`, { children: [
					v.jsx(`strong`, { children: `Dzień` }),
					` to ciepły papier z bursztynowym akcentem. `,
					v.jsx(`strong`, { children: `Noc` }),
					` zachowuje ciepło z jaśniejszym bursztynem. `,
					v.jsx(`strong`, { children: `Wysoki kontrast` }),
					` to czerń z białymi liniami i żółtym akcentem, dla słabego wzroku i jasnego słońca; tekst osiąga 7:1, a ramki kontrolek 4,5:1.`
				] }) : v.jsxs(`p`, { children: [
					v.jsx(`strong`, { children: `Light` }),
					` is warm paper with an amber accent. `,
					v.jsx(`strong`, { children: `Dark` }),
					` keeps the warmth with a lighter amber. `,
					v.jsx(`strong`, { children: `High contrast` }),
					` is black with white lines and a yellow accent, for low vision and bright sunlight; text reaches 7:1 and control borders 4.5:1.`
				] }) })]
			}),
			v.jsxs(u, {
				id: `choosing`,
				title: t ? `Jak wybierany jest motyw` : `How the theme is chosen`,
				children: [
					v.jsx(p, { children: t ? v.jsxs(`p`, { children: [
						`Ustaw `,
						v.jsx(`code`, { children: `data-theme` }),
						` na `,
						v.jsx(`code`, { children: `light` }),
						`, `,
						v.jsx(`code`, { children: `dark` }),
						` albo `,
						v.jsx(`code`, { children: `contrast` }),
						` na elemencie głównym. Bez atrybutu decyduje system operacyjny: `,
						v.jsx(`code`, { children: `prefers-contrast: more` }),
						` daje wysoki kontrast, a potem `,
						v.jsx(`code`, { children: `prefers-color-scheme: dark` }),
						` daje motyw nocny. Atrybut działa też na dowolnym elemencie, co nadaje motyw tylko tej części strony, tak jak robią to podglądy na tej stronie.`
					] }) : v.jsxs(`p`, { children: [
						`Set `,
						v.jsx(`code`, { children: `data-theme` }),
						` to `,
						v.jsx(`code`, { children: `light` }),
						`, `,
						v.jsx(`code`, { children: `dark` }),
						` or `,
						v.jsx(`code`, { children: `contrast` }),
						` on the root element. With no attribute, the operating system decides: `,
						v.jsx(`code`, { children: `prefers-contrast: more` }),
						` gives high contrast, then `,
						v.jsx(`code`, { children: `prefers-color-scheme: dark` }),
						` gives dark. The attribute also works on any element, which themes only that part of the page, as the previews on this site do.`
					] }) }),
					v.jsx(m, {
						language: `html`,
						title: t ? `Motyw dla całej strony albo jednego panelu` : `Theme a whole page or one panel`,
						code: `<html data-theme="dark">
  …
  <aside data-theme="contrast">Only this panel is high contrast</aside>
</html>`
					}),
					v.jsxs(d, {
						title: t ? `W Reakcie` : `In React`,
						children: [v.jsx(p, { children: t ? v.jsxs(`p`, { children: [
							v.jsx(`code`, { children: `ThemeProvider` }),
							` zapamiętuje wybór czytelnika w pamięci lokalnej i ustawia atrybut. `,
							v.jsx(`code`, { children: `ThemeScript` }),
							` stosuje zapisany wybór przed pierwszym wyrenderowaniem. `,
							v.jsx(`code`, { children: `ThemeToggle` }),
							` to kontrolka, jako grupa segmentowa albo menu.`
						] }) : v.jsxs(`p`, { children: [
							v.jsx(`code`, { children: `ThemeProvider` }),
							` keeps the reader’s choice in local storage and sets the attribute. `,
							v.jsx(`code`, { children: `ThemeScript` }),
							` applies a stored choice before the first paint. `,
							v.jsx(`code`, { children: `ThemeToggle` }),
							` is the control, as a segmented group or a menu.`
						] }) }), v.jsx(m, {
							language: `tsx`,
							code: `<ThemeProvider>
  <ThemeToggle
    label={t('theme')}
    variant="menu"
    options={{ light: t('light'), dark: t('dark'), contrast: t('contrast'), system: t('system') }}
  />
</ThemeProvider>`
						})]
					}),
					v.jsx(d, {
						title: t ? `Z Tailwindem` : `With Tailwind`,
						children: v.jsx(p, { children: t ? v.jsxs(`p`, { children: [
							`Komponenty nigdy nie potrzebują `,
							v.jsx(`code`, { children: `dark:` }),
							`. Kod aplikacji, który go potrzebuje, dostaje wariant podążający za atrybutem, zarówno dla motywu nocnego, jak i wysokiego kontrastu, więc aplikacja, która go używa, ustawia atrybut jawnie.`
						] }) : v.jsxs(`p`, { children: [
							`Components never need `,
							v.jsx(`code`, { children: `dark:` }),
							`. App code that does gets a variant that follows the attribute, for dark and high contrast alike, so an app that uses it sets the attribute explicitly.`
						] }) })
					})
				]
			}),
			v.jsxs(u, {
				id: `contrast`,
				title: t ? `Kontrast w każdym motywie` : `Contrast in every theme`,
				children: [v.jsx(p, { children: v.jsx(`p`, { children: t ? `Obliczone z wartości tokenów. Testy sprawdzają te pary i więcej: 4,5:1 dla tekstu i 3:1 dla ramek kontrolek i fokusa w motywie dziennym i nocnym, 7:1 i 4,5:1 w wysokim kontraście.` : `Computed from the token values. The tests check these pairs and more: 4.5:1 for text and 3:1 for control borders and focus in light and dark, 7:1 and 4.5:1 in high contrast.` }) }), v.jsxs(f, {
					label: t ? `Współczynniki kontrastu par tokenów` : `Contrast ratios of token pairs`,
					children: [
						v.jsx(`caption`, {
							className: `sr-only`,
							children: t ? `Współczynnik kontrastu każdej pary w każdym motywie` : `Contrast ratio of each pair in every theme`
						}),
						v.jsx(`thead`, { children: v.jsxs(`tr`, { children: [v.jsx(`th`, {
							scope: `col`,
							children: t ? `Para` : `Pair`
						}), h.map((e) => v.jsx(`th`, {
							scope: `col`,
							children: t ? e.pl : e.label
						}, e.id))] }) }),
						v.jsx(`tbody`, { children: y.map(([e, i, c]) => v.jsxs(`tr`, { children: [v.jsxs(`th`, {
							scope: `row`,
							className: `font-normal`,
							children: [v.jsx(`span`, {
								className: `block font-medium text-fg`,
								children: t ? b[`${e}-${i}`] ?? c : c
							}), v.jsx(`span`, {
								className: `block font-mono text-caption text-muted`,
								children: t ? `${e} na ${i}` : `${e} on ${i}`
							})]
						}), h.map((c) => {
							let n = o[c.id], a = function(e, t) {
								if (!/^#[0-9a-f]{6}$/i.test(e) || !/^#[0-9a-f]{6}$/i.test(t)) return null;
								let [i = 0, c = 0] = [g(e), g(t)].toSorted((e, t) => t - e);
								return (i + .05) / (c + .05);
							}(n[e], n[i]);
							return v.jsx(`td`, {
								"data-theme": c.id,
								children: v.jsxs(`span`, {
									className: `flex items-center gap-3`,
									children: [v.jsx(S, {
										fore: n[e],
										back: n[i],
										line: e === `border-strong` || e === `focus`
									}), v.jsxs(`span`, {
										className: `text-caption`,
										children: [v.jsx(`span`, {
											className: `block font-mono font-semibold text-fg`,
											children: a === null ? t ? `brak` : `n/a` : `${a.toFixed(2)}:1`
										}), v.jsx(`span`, {
											className: `block text-muted`,
											children: a === null ? `` : e === `border-strong` || e === `focus` ? a >= 3 ? t ? `AA, elementy nietekstowe` : `AA, non-text` : t ? `Poniżej 3:1` : `Below 3:1` : t ? x[_(a)] : _(a)
										})]
									})]
								})
							}, c.id);
						})] }, `${e}-${i}`)) })
					]
				})]
			}),
			v.jsxs(u, {
				id: `density`,
				title: t ? `Gęstość` : `Density`,
				children: [v.jsx(p, { children: t ? v.jsxs(`p`, { children: [v.jsx(`code`, { children: `data-density="compact"` }), ` daje mniejsze kontrolki aplikacji desktopowych. Zmienia tylko wysokości kontrolek, więc tekst pozostaje czytelny, a zwarte rozmiary nadal spełniają rozmiar celu 24 px. Przełącznik gęstości na górze tej strony ustawia to dla całej strony.`] }) : v.jsxs(`p`, { children: [v.jsx(`code`, { children: `data-density="compact"` }), ` gives the smaller controls of the desktop apps. It changes the control heights only, so text stays readable, and the compact sizes still clear the 24px target size. The density switch at the top of this site sets it on the whole page.`] }) }), v.jsxs(`div`, {
					className: `grid gap-4 md:grid-cols-2`,
					children: [v.jsx(l, {
						label: t ? `Standardowa, domyślna` : `Comfortable, the default`,
						children: v.jsx(`div`, {
							style: w,
							children: v.jsx(T, {})
						})
					}), v.jsx(l, {
						label: t ? `Zwarta` : `Compact`,
						children: v.jsx(`div`, {
							"data-density": `compact`,
							children: v.jsx(T, {})
						})
					})]
				})]
			}),
			v.jsx(u, {
				id: `reader-settings`,
				title: t ? `Ustawienia czytelnika` : `Reader settings`,
				children: v.jsx(p, { children: t ? v.jsxs(`p`, { children: [
					`Dwie klasy na elemencie głównym niosą ustawienia czytelnika aplikacji. `,
					v.jsx(`code`, { children: `a11y-reduce-motion` }),
					` zatrzymuje ruch tak jak ustawienie systemowe, a `,
					v.jsx(`code`, { children: `a11y-strong-focus` }),
					` rysuje obwódkę fokusa o grubości 3 px. Zarządzają nimi `,
					v.jsx(`code`, { children: `AccessibilityProvider` }),
					` i `,
					v.jsx(`code`, { children: `AccessibilitySettings` }),
					` z grupy theme, razem z rozmiarem tekstu i podkreślonymi linkami.`
				] }) : v.jsxs(`p`, { children: [
					`Two classes on the root carry the reader settings of the apps. `,
					v.jsx(`code`, { children: `a11y-reduce-motion` }),
					` stops motion like the system setting does, and `,
					v.jsx(`code`, { children: `a11y-strong-focus` }),
					` draws a 3px focus ring. `,
					v.jsx(`code`, { children: `AccessibilityProvider` }),
					` and `,
					v.jsx(`code`, { children: `AccessibilitySettings` }),
					` in the theme group manage them, with text size and underlined links.`
				] }) })
			})
		]
	});
}
export { E as Themes };
