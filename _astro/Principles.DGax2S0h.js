import { d, g as a } from "./useOverflow.B66oVrUV.js";
import { t } from "./Button.BowyvRdH.js";
import { t as c } from "./Badge.DcIR66lV.js";
import { i, n, p as o, r, s, t as l, u } from "./doc.BrzFd5Td.js";
var e = a();
function f() {
	return e.jsxs(r, {
		lang: `pl`,
		children: [
			e.jsx(s, {
				eyebrow: `Zasady`,
				title: `Sześć zasad, których trzyma się każdy komponent`,
				lead: `Dzięki tym zasadom ekran zbudowany ze Skribly UI wygląda spokojnie, czyta się tak samo w każdym motywie i działa z klawiatury. Każda z nich jest sprawdzana w przeglądzie, a kilka także w testach.`
			}),
			e.jsxs(u, {
				id: `one-accent`,
				title: `1. Jeden akcent`,
				children: [e.jsx(o, { children: e.jsx(`p`, { children: `Bursztyn jest jedynym akcentem. Oznacza główną akcję widoku, bieżący element i obwódkę fokusa, i nic więcej. Kolory statusu służą do statusu: zielony mówi „zrobione”, czerwony „nie udało się”. Gdy wszystko jest kolorowe, nic się nie wyróżnia.` }) }), e.jsx(n, {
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
					goodText: `Daj widokowi jeden główny przycisk i pozwól pozostałym ustąpić.`,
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
					badText: `Każdy przycisk jako główny albo kolor niebezpieczeństwa dla akcji, która niczego nie niszczy.`
				})]
			}),
			e.jsxs(u, {
				id: `colour-never-alone`,
				title: `2. Kolor nigdy sam`,
				children: [e.jsx(o, { children: e.jsx(`p`, { children: `Około jeden mężczyzna na dwunastu nie odróżnia czerwonego od zielonego, a tryb wysokiego kontrastu systemu Windows zastępuje każdy kolor. Dlatego każdy stan łączy kolor ze słowem, znakiem albo kształtem. Plakietki niosą słowo, alerty niosą słowo tonu dla czytników ekranu i ikonę o własnym kształcie, a bieżąca strona ma pasek, a nie tylko podbarwienie.` }) }), e.jsx(n, {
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
					goodText: `Powiedz stan słowami i dodaj znak, gdy pozwala na to miejsce.`,
					bad: e.jsxs(`div`, {
						className: `flex flex-wrap items-center gap-4`,
						children: [
							e.jsx(`span`, {
								className: `sr-only`,
								children: `Trzy kolorowe kropki bez słów`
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
					badText: `Zostaw kropce koloru samo niesienie znaczenia.`
				})]
			}),
			e.jsx(u, {
				id: `accessible-by-default`,
				title: `3. Dostępność domyślnie`,
				children: e.jsxs(o, { children: [e.jsx(`p`, { children: `Dostępny sposób jest jedynym, jaki daje komponent. Zachowanie pochodzi z React Aria, więc obsługa klawiatury, zarządzanie fokusem i semantyka dla czytników ekranu podążają za wzorcami ARIA. Obwódka fokusa jest zwykłym CSS w domyślnych stylach strony, więc kontrolka, która zapomni o własnej, nadal ją pokazuje. Cele mają co najmniej 24 na 24 piksele, komunikaty, które przychodzą później, są odczytywane, a ruch się zatrzymuje, gdy czytelnik prosi o mniej.` }), e.jsxs(`p`, { children: [
					`Celem jest WCAG 2.2 AA. Strona `,
					e.jsx(`a`, {
						href: `/pl/accessibility/`,
						children: `Dostępność`
					}),
					` wymienia, co biblioteka robi dla każdego kryterium i za co nadal odpowiada aplikacja.`
				] })] })
			}),
			e.jsxs(u, {
				id: `no-built-in-text`,
				title: `4. Brak wbudowanego tekstu`,
				children: [e.jsx(o, { children: e.jsx(`p`, { children: `Aplikacje mają własne pliki językowe, więc żaden komponent nie zawiera własnego słowa. Każda widoczna etykieta i każda nazwa dostępna, aż po przycisk zamknięcia toastu, jest propem. Brakująca etykieta to błąd typów, a nie po cichu angielska wartość domyślna.` }) }), e.jsx(l, {
					language: `tsx`,
					title: `Etykiety pochodzą z aplikacji`,
					code: `<ToastViewport
  toneLabels={{ ok: t('tone.ok'), info: t('tone.info'), warn: t('tone.warn'), danger: t('tone.danger') }}
  closeLabel={t('toast.close')}
  regionLabel={t('toast.region')}
/>`
				})]
			}),
			e.jsxs(u, {
				id: `with-and-without-react`,
				title: `5. Działa z Reactem i bez niego`,
				children: [e.jsx(o, { children: e.jsx(`p`, { children: `Strona marketingowa w Astro i aplikacja w Reakcie powinny wyglądać jak jeden produkt. Klasy czystego CSS odpowiadają komponentom React, więc strona bez JavaScriptu dostaje ten sam przycisk, pole, kartę i komunikat.` }) }), e.jsxs(`div`, {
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
						label: `Czysty CSS`,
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
				title: `6. Tokeny w pierwszej kolejności`,
				children: [e.jsx(o, { children: e.jsxs(`p`, { children: [
					`Komponenty używają semantycznych narzędzi, takich jak `,
					e.jsx(`code`, { children: `bg-surface` }),
					` i `,
					e.jsx(`code`, { children: `text-muted` }),
					`, nigdy koloru szesnastkowego, klasy `,
					e.jsx(`code`, { children: `gray-*` }),
					` ani wariantu `,
					e.jsx(`code`, { children: `dark:` }),
					`. Tokeny decydują, jak wygląda powierzchnia w każdym motywie, więc komponent jest poprawny w każdym motywie, nie wiedząc, który jest włączony.`
				] }) }), e.jsxs(`div`, {
					className: `grid gap-4 md:grid-cols-2`,
					children: [e.jsx(l, {
						language: `tsx`,
						title: `Rób tak`,
						code: `<div className="border-border bg-surface text-fg" />`
					}), e.jsx(l, {
						language: `tsx`,
						title: `Nie rób tak`,
						code: `<div className="bg-white text-gray-900 dark:bg-gray-900" />`
					})]
				})]
			})
		]
	});
}
export { f as PrinciplesPl };
