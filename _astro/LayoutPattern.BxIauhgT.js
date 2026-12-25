import { d, f, p as n, r, s, t, u } from "./doc.BrzFd5Td.js";
import { ReflowDemo as i, SwipeRowPatternDemo as c } from "./LayoutPattern.DI4a4iHg.js";
import { g as l } from "./useOverflow.B66oVrUV.js";
var o = l(), e = [
	[
		`base`,
		`0 do 639 px`,
		`Telefony. Projektuj najpierw tutaj: jedna kolumna, przyciski na pełną szerokość tam, gdzie pomagają.`
	],
	[
		`sm`,
		`640 px (40 rem)`,
		`Duże telefony i małe tablety. Krótkie pola mogą dzielić rząd.`
	],
	[
		`md`,
		`768 px (48 rem)`,
		`Tablety. Panele boczne aplikacji przestają być arkuszami.`
	],
	[
		`lg`,
		`1024 px (64 rem)`,
		`Laptopy. Stałe panele boczne i strony dwukolumnowe.`
	],
	[
		`xl`,
		`1280 px (80 rem)`,
		`Komputery stacjonarne. Trzecia kolumna, taka jak spis treści strony.`
	],
	[
		`2xl`,
		`1536 px (96 rem)`,
		`Szerokie ekrany. Utrzymuj linie tekstu poniżej około 75 znaków.`
	]
];
function a() {
	return o.jsxs(r, {
		lang: `pl`,
		children: [
			o.jsx(s, {
				eyebrow: `Wzorce`,
				title: `Układ i gęstość`,
				lead: `Każdy ekran Skribly działa od 320 px w górę, czyli także w oknie 1280 px przy powiększeniu 400%. Zaczynaj od wąskiego, pozwól treści się zawijać, zanim zacznie się przewijać, i pozwól komponentom odpowiadać na pole, w którym są.`
			}),
			o.jsx(u, {
				id: `from-320`,
				title: `Zacznij od 320 px`,
				children: o.jsx(n, { children: o.jsxs(`ul`, { children: [
					o.jsx(`li`, { children: `Najpierw zaprojektuj układ 320 px. Szersze układy dodają kolumny; nigdy nie usuwają treści.` }),
					o.jsx(`li`, { children: `Nic nie przewija się na boki poza tabelami danych, kodem i osiami czasu, a te przewijają się we własnym polu z fokusem.` }),
					o.jsxs(`li`, { children: [
						`Długie słowa, linki i nazwy plików się łamią, zamiast poszerzać stronę. Użyj `,
						o.jsx(`code`, { children: `min-w-0` }),
						` na dzieciach flex i grid, które zawierają tekst.`
					] }),
					o.jsx(`li`, { children: `Utrzymuj boczny margines 16 px na telefonach. Cele dotyku mają co najmniej 24 px, a 44 px dla głównych akcji strony.` }),
					o.jsx(`li`, { children: `W stałych paskach respektuj bezpieczne obszary telefonów z wycięciami.` })
				] }) })
			}),
			o.jsxs(u, {
				id: `container-queries`,
				title: `Odpowiadaj na pole, a nie na okno`,
				children: [
					o.jsx(n, { children: o.jsxs(`p`, { children: [
						`Komponent nie wie, czy leży na szerokiej stronie, czy w wąskim panelu bocznym, więc komponenty używają zapytań kontenerowych: `,
						o.jsx(`code`, { children: `@container` }),
						` na polu, a w środku `,
						o.jsx(`code`, { children: `@md:` }),
						` i podobne. Przeciągnij suwak, aby zobaczyć, jak układ się zmienia.`
					] }) }),
					o.jsx(i, {}),
					o.jsx(t, {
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
			o.jsxs(u, {
				id: `breakpoints`,
				title: `Breakpointy`,
				children: [o.jsx(n, { children: o.jsx(`p`, { children: `Układy stron używają domyślnych breakpointów Tailwinda, bez zmian, więc kod aplikacji i biblioteka są zgodne.` }) }), o.jsxs(f, {
					label: `Breakpointy`,
					children: [
						o.jsx(`caption`, {
							className: `sr-only`,
							children: `Breakpointy, ich szerokość i to, co się przy nich zmienia`
						}),
						o.jsx(`thead`, { children: o.jsxs(`tr`, { children: [
							o.jsx(`th`, {
								scope: `col`,
								children: `Prefiks`
							}),
							o.jsx(`th`, {
								scope: `col`,
								children: `Od`
							}),
							o.jsx(`th`, {
								scope: `col`,
								children: `Użyj do`
							})
						] }) }),
						o.jsx(`tbody`, { children: e.map(([d, f, n]) => o.jsxs(`tr`, { children: [
							o.jsx(`th`, {
								scope: `row`,
								children: o.jsx(`code`, { children: d })
							}),
							o.jsx(`td`, {
								className: `whitespace-nowrap`,
								children: f
							}),
							o.jsx(`td`, { children: n })
						] }, d)) })
					]
				})]
			}),
			o.jsx(u, {
				id: `layouts`,
				title: `Typowe układy`,
				children: o.jsxs(`div`, {
					className: `grid gap-6 2xl:grid-cols-2`,
					children: [
						o.jsxs(d, {
							title: `Stos`,
							children: [o.jsx(n, { children: o.jsx(`p`, { children: `Układ domyślny. Odstęp między elementami pochodzi z gap, nigdy z marginesów elementów.` }) }), o.jsx(t, {
								language: `tsx`,
								code: `<div className="flex flex-col gap-4">…</div>`
							})]
						}),
						o.jsxs(d, {
							title: `Skupisko`,
							children: [o.jsx(n, { children: o.jsx(`p`, { children: `Przyciski, plakietki i filtry w rzędzie, który się zawija, zamiast się przepełniać.` }) }), o.jsx(t, {
								language: `tsx`,
								code: `<div className="flex flex-wrap items-center gap-2">…</div>`
							})]
						}),
						o.jsxs(d, {
							title: `Siatka kart`,
							children: [o.jsx(n, { children: o.jsx(`p`, { children: `Tyle kolumn, ile się mieści, każda co najmniej 16 rem, a na telefonach jedna kolumna.` }) }), o.jsx(t, {
								language: `tsx`,
								code: `<ul className="grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] gap-4">…</ul>`
							})]
						}),
						o.jsxs(d, {
							title: `Panel boczny i treść`,
							children: [o.jsx(n, { children: o.jsx(`p`, { children: `Dla aplikacji robi to AppLayout i zamienia panel boczny w arkusz na wąskich ekranach. Dla stron użyj siatki, która układa się w stos poniżej lg.` }) }), o.jsx(t, {
								language: `tsx`,
								code: `<div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">…</div>`
							})]
						})
					]
				})
			}),
			o.jsxs(u, {
				id: `swipe-rows`,
				title: `Rzędy do przesuwania na telefonach`,
				children: [
					o.jsxs(n, { children: [
						o.jsx(`p`, { children: `Zbiór kart, który na telefonie ułożyłby się w długą kolumnę, staje się jednym rzędem do przesuwania. Poniżej md (48 rem) karty stoją obok siebie, każda ma około 85% szerokości, więc następna wystaje, i zatrzymują się na początku podczas przewijania. Od md ten sam kod to zwykła siatka o 2, 3 lub 4 kolumnach, bez żadnych dodatków.` }),
						o.jsx(`p`, { children: `Pod rzędem na telefonach są przyciski poprzedni i następny, po 44 px, które wyłączają się na krańcach, licznik pozycji, na przykład 2 / 6, oraz podpowiedź znikająca po pierwszym przewinięciu. Rząd jest nazwanym regionem, który można sfokusować: strzałki w lewo i w prawo przesuwają o jedną kartę, Home i End prowadzą na końce, a na stronach pisanych od prawej do lewej strzałki zamieniają się miejscami. Przyciski przewijają płynnie, chyba że system lub panel dostępności prosi o mniej ruchu.` }),
						o.jsxs(`p`, { children: [
							`W React użyj `,
							o.jsx(`code`, { children: `SwipeRow` }),
							`; każda etykieta jest propsem. Strony w zwykłym HTML dostają to samo zachowanie automatycznie na siatkach kart zestawu: `,
							o.jsx(`code`, { children: `.sk-features` }),
							`, `,
							o.jsx(`code`, { children: `.sk-grid` }),
							` z kartami zestawu i `,
							o.jsx(`code`, { children: `.card-grid` }),
							` Starlighta, oraz na każdej siatce oznaczonej `,
							o.jsx(`code`, { children: `data-sk-swipe` }),
							`. Siatkę można wyłączyć przez `,
							o.jsx(`code`, { children: `data-sk-swipe="off"` }),
							`.`
						] })
					] }),
					o.jsx(c, {}),
					o.jsx(t, {
						language: `html`,
						code: `<ul class="sk-grid" data-sk-swipe="off">…</ul>`
					})
				]
			}),
			o.jsx(u, {
				id: `spacing`,
				title: `Odstępy`,
				children: o.jsx(n, { children: o.jsxs(`p`, { children: [
					`Odstępy podążają za krokami co 4 px: `,
					o.jsx(`code`, { children: `gap-1` }),
					` to 4 px, a `,
					o.jsx(`code`, { children: `gap-4` }),
					` to 16 px, tak samo jak tokeny `,
					o.jsx(`code`, { children: `--sk-space-*` }),
					`. Używaj małych kroków wewnątrz komponentu, 16 do 24 px między komponentami i 48 px lub więcej między sekcjami strony. Rzeczy powiązane stoją bliżej niż niepowiązane.`
				] }) })
			}),
			o.jsxs(u, {
				id: `density`,
				title: `Gęstość`,
				children: [o.jsx(n, { children: o.jsxs(`p`, { children: [o.jsx(`code`, { children: `data-density="compact"` }), ` na elemencie głównym zmniejsza kontrolki dla narzędzi desktopowych, gdzie na jednym ekranie jest dużo rzeczy. Używaj go dla całej aplikacji, a nie dla jednego panelu, aby kontrolki miały jeden rozmiar na ekranie. Wypróbuj przełącznik gęstości na górze tej strony: każda kontrolka na tej stronie za nim podąża.`] }) }), o.jsx(t, {
					language: `html`,
					code: `<html data-theme="dark" data-density="compact">`
				})]
			})
		]
	});
}
export { a as LayoutPatternPl };
