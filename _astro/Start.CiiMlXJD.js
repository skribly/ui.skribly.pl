import { t } from "./Button.BowyvRdH.js";
import { g as e, i } from "./useOverflow.B66oVrUV.js";
import { t as l } from "./Badge.DcIR66lV.js";
import { t as n } from "./fonts.B-FXkai-.js";
import { d, i as f, o, p, r, s, t as a, u } from "./doc.BrzFd5Td.js";
var c = e();
function m() {
	return c.jsxs(r, {
		lang: `pl`,
		children: [
			c.jsx(s, {
				eyebrow: `Pierwsze kroki`,
				title: `Zainstaluj i używaj Skribly UI`,
				lead: `Biblioteka jest prywatnym pakietem instalowanym z gita przez SSH. Aplikacje z Reactem używają komponentów; każda inna strona używa czystego CSS. Oba czytają te same tokeny.`
			}),
			c.jsxs(u, {
				id: `requirements`,
				title: `Wymagania`,
				children: [c.jsx(`ul`, {
					className: `grid gap-3 sm:grid-cols-3`,
					children: [
						[`Node 26`, `Pakiet i jego build wymagają Node 26 lub nowszego.`],
						[`Dostęp przez SSH`, `Konto GitHub z prawem odczytu do skribly/ui i klucz SSH dodany do tego konta.`],
						[`React 19 i Tailwind 4`, `Tylko dla warstwy React. Czysty CSS nie potrzebuje żadnego z nich.`]
					].map(([t, e]) => c.jsxs(`li`, {
						className: `rounded-xl border border-border bg-surface p-4`,
						children: [c.jsx(`p`, {
							className: `font-semibold text-fg`,
							children: t
						}), c.jsx(`p`, {
							className: `mt-1 text-body text-muted`,
							children: e
						})]
					}, t))
				}), c.jsx(a, {
					code: `. ~/.nvm/nvm.sh && nvm use 26
ssh -T git@github.com`,
					language: `bash`,
					title: `Sprawdź Node i swój klucz SSH`
				})]
			}),
			c.jsxs(u, {
				id: `install`,
				title: `Instalacja z gita przez SSH`,
				children: [
					c.jsx(p, { children: c.jsxs(`p`, { children: [
						`Dodaj zależność z adresem `,
						c.jsx(`code`, { children: `git+ssh` }),
						`. Zakres `,
						c.jsx(`code`, { children: `semver` }),
						` wybiera najnowszy pasujący tag.`,
						c.jsx(`code`, { children: `<ui-repository>` }),
						` to adres SSH repozytorium (host i ścieżka), który dostajesz razem z dostępem.`
					] }) }),
					c.jsx(a, {
						title: `package.json`,
						language: `json`,
						code: `{
  "dependencies": {
    "@skribly/ui": "git+ssh://<ui-repository>#semver:^0.1.0"
  }
}`
					}),
					c.jsx(a, {
						language: `bash`,
						title: `Instalacja`,
						code: `npm install`
					}),
					c.jsxs(i, {
						tone: `info`,
						toneLabel: `Informacja`,
						title: `Pakiet buduje się sam podczas instalacji`,
						children: [
							`Katalog `,
							c.jsx(`code`, { children: `dist` }),
							` nie jest w repozytorium. Skrypt `,
							c.jsx(`code`, { children: `prepare` }),
							` go buduje, a npm 11 wypisuje ostrzeżenie o skryptach instalacji, choć build nadal się wykonuje. Do pracy lokalnej obok tego repozytorium `,
							c.jsx(`code`, { children: `file:../skriblyUI` }),
							` jest dowiązaniem, które nie uruchamia buildu, więc najpierw wykonaj `,
							c.jsx(`code`, { children: `npm install` }),
							` w bibliotece.`
						]
					})
				]
			}),
			c.jsxs(u, {
				id: `react`,
				title: `Użycie w Reakcie`,
				children: [
					c.jsxs(d, {
						title: `1. Zaimportuj style`,
						children: [c.jsx(p, { children: c.jsxs(`p`, { children: [
							c.jsx(`code`, { children: `styles.css` }),
							` zawiera tokeny, mapowanie Tailwinda, domyślne style strony, klasy czystego CSS oraz `,
							c.jsx(`code`, { children: `@source` }),
							`, który pokazuje Tailwindowi zbudowane komponenty.`
						] }) }), c.jsx(a, {
							title: `app.css`,
							language: `css`,
							code: `@import "tailwindcss";
@import "@skribly/ui/styles.css";`
						})]
					}),
					c.jsxs(d, {
						title: `2. Ustaw motyw przed pierwszym wyrenderowaniem`,
						children: [c.jsx(p, { children: c.jsxs(`p`, { children: [
							c.jsx(`code`, { children: `ThemeScript` }),
							` idzie pierwszy w `,
							c.jsx(`code`, { children: `head` }),
							`, więc zapisany motyw nocny nigdy nie błyśnie jasnym tłem. `,
							c.jsx(`code`, { children: `ThemeProvider` }),
							` zapamiętuje wybór i podąża za systemem, dopóki czytelnik nie wybierze motywu.`
						] }) }), c.jsx(a, {
							title: `layout.tsx`,
							language: `tsx`,
							code: `import { ThemeProvider, ThemeScript } from '@skribly/ui/theme'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}`
						})]
					}),
					c.jsxs(d, {
						title: `3. Użyj komponentu`,
						children: [c.jsx(p, { children: c.jsx(`p`, { children: `Importuj z korzenia pakietu albo z jednej grupy, aby załadować tylko tę grupę. Każde widoczne słowo i każda nazwa dostępna jest propem.` }) }), c.jsx(f, {
							label: `Przycisk i plakietka`,
							code: `import { Button } from '@skribly/ui/actions'
import { Badge } from '@skribly/ui/feedback'

<Button onPress={save}>{t('save')}</Button>
<Badge tone="ok">{t('status.done')}</Badge>`,
							children: c.jsxs(`div`, {
								className: `flex flex-wrap items-center gap-3`,
								children: [c.jsx(t, { children: `Save` }), c.jsx(l, {
									tone: `ok`,
									children: `Done`
								})]
							})
						})]
					})
				]
			}),
			c.jsxs(u, {
				id: `plain-css`,
				title: `Użycie z czystym CSS`,
				children: [
					c.jsx(p, { children: c.jsxs(`p`, { children: [
						`Strony bez Reacta i bez Tailwinda, takie jak strona Astro albo pojedynczy plik HTML, importują `,
						c.jsx(`code`, { children: `plain.css` }),
						`. Wszystko leży w warstwach kaskady, więc własny CSS strony ma pierwszeństwo bez walki o specyficzność.`
					] }) }),
					c.jsx(a, {
						title: `site.css`,
						language: `css`,
						code: `@import "@skribly/ui/plain.css";`
					}),
					c.jsx(f, {
						label: `Zwykły HTML`,
						language: `html`,
						code: `<button class="sk-button">Save</button>
<button class="sk-button sk-button--outline">Cancel</button>
<span class="sk-badge sk-badge--ok">Done</span>`,
						children: c.jsxs(`div`, {
							className: `flex flex-wrap items-center gap-3`,
							children: [
								c.jsx(`button`, {
									type: `button`,
									className: `sk-button`,
									children: `Save`
								}),
								c.jsx(`button`, {
									type: `button`,
									className: `sk-button sk-button--outline`,
									children: `Cancel`
								}),
								c.jsx(`span`, {
									className: `sk-badge sk-badge--ok`,
									children: `Done`
								})
							]
						})
					}),
					c.jsx(p, { children: c.jsxs(`p`, { children: [
						`Każda klasa jest na stronie `,
						c.jsx(`a`, {
							href: `/pl/plain-css/`,
							children: `Czysty CSS`
						}),
						`.`
					] }) })
				]
			}),
			c.jsxs(u, {
				id: `fonts`,
				title: `Fonty`,
				children: [
					c.jsx(p, { children: c.jsx(`p`, { children: `Biblioteka nazywa swoje fonty w tokenach i żadnego nie ładuje, więc każda aplikacja sama decyduje, skąd one pochodzą. Inter jest krojem interfejsu, JetBrains Mono krojem kodu, a Bricolage Grotesque krojem nagłówków. Każdy stos wraca do fontów systemowych.` }) }),
					c.jsx(a, {
						title: `index.html`,
						language: `html`,
						code: `<link rel="preconnect" href="https://fonts.bunny.net" />
<link rel="stylesheet" href="${n}" />`
					}),
					c.jsxs(`div`, {
						className: `grid gap-3 sm:grid-cols-3`,
						children: [
							c.jsxs(`div`, {
								className: `rounded-xl border border-border bg-surface p-4`,
								children: [c.jsx(`p`, {
									className: `font-sans text-[1.75rem] font-semibold`,
									children: `Aa`
								}), c.jsx(`p`, {
									className: `text-caption text-muted`,
									children: `Inter · --sk-font-sans`
								})]
							}),
							c.jsxs(`div`, {
								className: `rounded-xl border border-border bg-surface p-4`,
								children: [c.jsx(`p`, {
									className: `font-mono text-[1.75rem]`,
									children: `Aa`
								}), c.jsx(`p`, {
									className: `text-caption text-muted`,
									children: `JetBrains Mono · --sk-font-mono`
								})]
							}),
							c.jsxs(`div`, {
								className: `rounded-xl border border-border bg-surface p-4`,
								children: [c.jsx(`p`, {
									className: `font-display text-[1.75rem] font-extrabold`,
									children: `Aa`
								}), c.jsx(`p`, {
									className: `text-caption text-muted`,
									children: `Bricolage Grotesque · --sk-font-display`
								})]
							})
						]
					})
				]
			}),
			c.jsx(u, {
				id: `next`,
				title: `Następne kroki`,
				children: c.jsxs(`ul`, {
					className: `grid gap-4 md:grid-cols-2`,
					children: [c.jsx(`li`, {
						className: `flex`,
						children: c.jsx(o, {
							to: `/pl/principles/`,
							title: `Przeczytaj zasady`,
							children: `Sześć zasad, które utrzymują spójność każdego komponentu.`
						})
					}), c.jsx(`li`, {
						className: `flex`,
						children: c.jsx(o, {
							to: `/pl/components/`,
							title: `Przeglądaj komponenty`,
							children: `Przykłady na żywo, kod do skopiowania i notatki o dostępności.`
						})
					})]
				})
			})
		]
	});
}
export { m as StartPl };
