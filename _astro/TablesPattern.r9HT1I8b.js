import { f, i, n, p as o, r, s, t, u } from "./doc.BrzFd5Td.js";
import { TablesCardsDemo as c, TablesPriorityDemo as l, TablesScrollDemo as a, TablesStickyDemo as d } from "./TablesPattern.DsuzZ_1w.js";
import { g } from "./useOverflow.B66oVrUV.js";
var p = g(), m = [
	[
		`Przewijanie w polu (domyślne)`,
		`Zostawia tabelę taką, jaka jest, i przewija ją w bok we własnym polu, z cieniami na krawędziach i podpowiedzią.`,
		`Czytelnik porównuje komórki między kolumnami albo tabela ma wiele kolumn o tej samej wadze.`,
		`Tabela ma dwie lub trzy krótkie kolumny: nic nie musi się przewijać.`
	],
	[
		`Karty`,
		`Na telefonie każdy wiersz staje się opisaną kartą; każda komórka pokazuje nazwę swojej kolumny.`,
		`Wiersze czyta się pojedynczo i mają niewiele kolumn, jak lista osób lub zamówień.`,
		`Czytelnik porównuje wartości w dół kolumny albo wiersze mają wiele komórek.`
	],
	[
		`Priorytet kolumn`,
		`Kolumny oznaczone jako low chowają się na telefonie za przyciskiem Kolumny, który pokazuje, ile jest widocznych.`,
		`Kilka kolumn niesie sens, a reszta to dodatkowe szczegóły.`,
		`Każda kolumna jest potrzebna, aby zrozumieć wiersz, albo ukryte kolumny są jedynymi, które się różnią.`
	],
	[
		`DataTable`,
		`Siatka dla dużych lub interaktywnych danych: sortowanie, zaznaczanie, zmiana szerokości, stronicowanie i wirtualizowane ciało.`,
		`Czytelnik działa na wierszach albo wierszy jest więcej, niż mieści się na stronie.`,
		`Tabela jest tylko do odczytu i krótka. Użyj Table.`
	]
], h = [
	[`Tab`, `Przechodzi do pola przewijania, tylko gdy tabela się przelewa, a potem do następnego elementu.`],
	[`Strzałki w polu`, `Przewijają pole z fokusem małymi krokami.`],
	[`Strzałki w DataTable`, `Przechodzą między komórkami. Działa to tylko w trybie siatki; zwykła tabela nie ma fokusu na komórkach.`],
	[`Home, End, Ctrl+Home`, `W DataTable: początek lub koniec wiersza oraz pierwsza komórka siatki.`],
	[`Enter na sortowalnym nagłówku`, `Sortuje kolumnę; kolejne naciśnięcie odwraca kolejność.`],
	[`Shift i kliknięcie nagłówka`, `Dodaje kolumnę do sortowania wielokolumnowego.`],
	[`Przycisk Kolumny i pola wyboru`, `Zwykłe Tab i spacja; przycisk zgłasza, czy jego lista jest otwarta.`]
];
function e() {
	return p.jsxs(r, {
		lang: `pl`,
		children: [
			p.jsx(s, {
				eyebrow: `Wzorce`,
				title: `Tabele`,
				lead: `Tabela pozostaje tabelą w każdej szerokości. Wybierz dla każdej tabeli jeden z trzech układów na telefonie, trzymaj w widoku pierwszą kolumnę, która nazywa wiersz, i używaj DataTable tylko wtedy, gdy dane lub akcje potrzebują siatki.`
			}),
			p.jsxs(u, {
				id: `which`,
				title: `Który układ na telefonie`,
				children: [p.jsx(o, { children: p.jsx(`p`, { children: `Najpierw upraszczaj: mniej kolumn albo dwie tabele są lepsze niż jakikolwiek układ. Gdy danych nie da się zmniejszyć, wybierz układ według tego, jak tabelę się czyta.` }) }), p.jsxs(f, {
					label: `Porównanie układów na telefonie`,
					children: [
						p.jsx(`caption`, {
							className: `sr-only`,
							children: `Każdy układ, co robi, kiedy go używać i kiedy nie`
						}),
						p.jsx(`thead`, { children: p.jsxs(`tr`, { children: [
							p.jsx(`th`, {
								scope: `col`,
								children: `Układ`
							}),
							p.jsx(`th`, {
								scope: `col`,
								children: `Co robi`
							}),
							p.jsx(`th`, {
								scope: `col`,
								children: `Użyj, gdy`
							}),
							p.jsx(`th`, {
								scope: `col`,
								children: `Nie używaj, gdy`
							})
						] }) }),
						p.jsx(`tbody`, { children: m.map(([f, i, n, o]) => p.jsxs(`tr`, { children: [
							p.jsx(`th`, {
								scope: `row`,
								children: f
							}),
							p.jsx(`td`, { children: i }),
							p.jsx(`td`, { children: n }),
							p.jsx(`td`, { children: o })
						] }, f)) })
					]
				})]
			}),
			p.jsx(u, {
				id: `do-dont`,
				title: `Rób i nie rób`,
				children: p.jsxs(`div`, {
					className: `flex flex-col gap-6`,
					children: [
						p.jsx(n, {
							good: p.jsx(t, { code: `<th scope="row">Ada Lovelace</th>` }),
							bad: p.jsx(t, { code: `<td>Ada Lovelace</td>` }),
							goodText: `Zrób z pierwszej kolumny, która nazywa wiersz, nagłówek wiersza. Zostaje w widoku podczas przewijania i jest czytana z każdą komórką.`,
							badText: `Zwykła komórka nie daje użytkownikom czytnika ekranu nazwy wiersza i znika z widoku przy przewijaniu.`
						}),
						p.jsx(n, {
							good: p.jsx(t, { code: `<th data-sk-priority="low">Region</th>` }),
							bad: p.jsx(t, { code: `<th data-sk-priority="low">Name</th>` }),
							goodText: `Ukrywaj tylko szczegóły, bez których wiersz da się zrozumieć.`,
							badText: `Nigdy nie ukrywaj jedynej kolumny, która nadaje wierszowi sens.`
						}),
						p.jsx(n, {
							good: p.jsx(t, { code: `<table role="table">
  <tr role="row">` }),
							bad: p.jsx(t, { code: `table, tr, td { display: block }` }),
							goodText: `Jeśli zmieniasz display na tabeli, przywróć każdą rolę: table, rowgroup, row, columnheader, rowheader, cell.`,
							badText: `Sama zmiana display sprawia, że niektóre przeglądarki tracą semantykę tabeli.`
						}),
						p.jsx(n, {
							good: p.jsx(t, { code: `<span>Overdue</span> <svg aria-hidden="true">…</svg>` }),
							bad: p.jsx(t, { code: `<td class="text-danger">3</td>` }),
							goodText: `Powiedz to słowami, z ikoną lub tekstem obok koloru.`,
							badText: `Nigdy nie używaj samego koloru dla stanu, kierunku sortowania ani zaznaczonego wiersza.`
						})
					]
				})
			}),
			p.jsxs(u, {
				id: `demos`,
				title: `Układy na żywo`,
				children: [p.jsx(o, { children: p.jsx(`p`, { children: `Zwęż okno do szerokości telefonu, aby zobaczyć, jak układy się zmieniają.` }) }), p.jsxs(`div`, {
					className: `flex flex-col gap-6`,
					children: [
						p.jsx(i, {
							label: `Przewijanie w polu`,
							code: `<Table caption="Members" columns={columns} rows={members} rowKey={(m) => m.id} scrollHint="Swipe to see more" />`,
							children: p.jsx(a, {})
						}),
						p.jsx(i, {
							label: `Karty`,
							code: `<Table caption="Members" layout="cards" columns={columns} rows={members} rowKey={(m) => m.id} />`,
							children: p.jsx(c, {})
						}),
						p.jsx(i, {
							label: `Priorytet kolumn`,
							code: `const columns = [
  { id: 'name', header: 'Name', isRowHeader: true, cell: (m) => m.name },
  { id: 'email', header: 'E-mail', priority: 'low', truncate: (m) => m.email, cell: (m) => m.email }
]

<Table
  caption="Members"
  layout="priority"
  phoneLabels={{ columns: 'Kolumny', count: (shown, total) => shown + ' z ' + total }}
  columns={columns}
  rows={members}
  rowKey={(m) => m.id}
/>`,
							children: p.jsx(l, {})
						}),
						p.jsx(i, {
							label: `Przyklejony nagłówek, zebra i zwarte wiersze`,
							code: `<Table caption="Members" stickyHeader maxHeight="9rem" zebra density="compact" columns={columns} rows={members} rowKey={(m) => m.id} />`,
							children: p.jsx(d, {})
						})
					]
				})]
			}),
			p.jsx(u, {
				id: `anatomy`,
				title: `Anatomia`,
				children: p.jsx(o, { children: p.jsxs(`ul`, { children: [
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Podpis.` }), ` Nazywa tabelę i nazywa pole przewijania, gdy się przelewa.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Nagłówek.` }), ` Nagłówki kolumn; sortowalny zawiera przycisk i ma aria-sort.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Nagłówek wiersza.` }), ` Pierwsza komórka wiersza, th, która nazywa wiersz.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Przyklejona kolumna.` }), ` Nagłówek wiersza zostaje przy początkowej krawędzi, z cienką linią, gdy treść przewija się pod nim.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Cienie krawędzi.` }), ` Miękki cień po stronie, w której jest więcej treści.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Podpowiedź.` }), ` Krótka linia nad tabelą do pierwszego przewinięcia.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Pasek przewijania.` }), ` Natywny, z kolorami z scrollbar-color; nigdy go nie zastępujemy.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Kontrolka Kolumny.` }), ` Przycisk i lista pól wyboru priorytetu kolumn, z licznikiem.`] }),
					p.jsxs(`li`, { children: [p.jsx(`strong`, { children: `Stany.` }), ` Wczytywanie ze szkieletem, pusty z następnym krokiem i błąd z ponowieniem.`] })
				] }) })
			}),
			p.jsx(u, {
				id: `keyboard`,
				title: `Klawiatura`,
				children: p.jsxs(f, {
					label: `Mapa klawiszy tabel`,
					children: [
						p.jsx(`caption`, {
							className: `sr-only`,
							children: `Każdy klawisz i co robi`
						}),
						p.jsx(`thead`, { children: p.jsxs(`tr`, { children: [p.jsx(`th`, {
							scope: `col`,
							children: `Klawisz`
						}), p.jsx(`th`, {
							scope: `col`,
							children: `Co robi`
						})] }) }),
						p.jsx(`tbody`, { children: h.map(([f, i]) => p.jsxs(`tr`, { children: [p.jsx(`th`, {
							scope: `row`,
							children: f
						}), p.jsx(`td`, { children: i })] }, f)) })
					]
				})
			}),
			p.jsx(u, {
				id: `accessibility`,
				title: `Uwagi o dostępności`,
				children: p.jsxs(o, { children: [p.jsx(`p`, { children: `Zbudowane z celem WCAG 2.2 AA.` }), p.jsxs(`ul`, { children: [
					p.jsx(`li`, { children: `Pole przewijania jest regionem z nazwą tylko wtedy, gdy się przelewa, więc nie ma martwego punktu Tab. Nazywa je podpis.` }),
					p.jsx(`li`, { children: `Sortowalne nagłówki mają aria-sort i przycisk; stan pokazuje ikona, a nie kolor.` }),
					p.jsx(`li`, { children: `Karty przywracają role tabeli, więc czytnik ekranu nadal odczytuje tabelę z wierszami, nagłówkami wierszy i komórkami.` }),
					p.jsx(`li`, { children: `Cele mają co najmniej 44 px dla głównych akcji, jak przycisk Kolumny i przyciski sortowania.` }),
					p.jsx(`li`, { children: `Tryb wymuszonych kolorów zastępuje cienie i cienką linię kolorami systemu i obramowaniami. Ograniczony ruch zatrzymuje zanikanie cieni.` }),
					p.jsx(`li`, { children: `Druk usuwa pole przewijania, cienie i kontrolki i pokazuje każdą kolumnę.` }),
					p.jsx(`li`, { children: `Przyklejone kolumny, cienie i cienka linia używają właściwości logicznych, więc układ odbija się w tekście od prawej do lewej.` }),
					p.jsx(`li`, { children: `Skracanie jest tylko wizualne. Pełny tekst jest w atrybucie title, ale nigdy nie umieszczaj najważniejszej informacji w skróconej komórce.` }),
					p.jsx(`li`, { children: `Wirtualizowany DataTable zgłasza aria-rowcount i aria-colcount, więc technologie asystujące słyszą pełny rozmiar danych, a nie tylko narysowane wiersze.` })
				] })] })
			}),
			p.jsx(u, {
				id: `performance`,
				title: `Wydajność`,
				children: p.jsx(o, { children: p.jsxs(`ul`, { children: [
					p.jsx(`li`, { children: `Wirtualizuj dopiero po zmierzonej potrzebie. Kilkaset wierszy renderuje się dobrze bez tego.` }),
					p.jsxs(`li`, { children: [
						`Z `,
						p.jsx(`code`, { children: `virtualized` }),
						` DataTable z 2 000 wierszy przewija się płynnie: istnieją tylko widoczne wiersze.`
					] }),
					p.jsx(`li`, { children: `Wiersze mają stałą wysokość, więc przewijanie nie powoduje przesunięć układu, a zakres przewijania jest dokładny.` }),
					p.jsx(`li`, { children: `Cienie krawędzi działają na osi czasu przewijania, poza głównym wątkiem tam, gdzie przeglądarka to obsługuje, a gdzie nie, wraca do małego skryptu.` })
				] }) })
			}),
			p.jsxs(u, {
				id: `plain-css`,
				title: `Czysty CSS i zestaw witryn`,
				children: [p.jsx(o, { children: p.jsxs(`p`, { children: [
					`Skrypt zestawu witryn obejmuje każdą tabelę strony: buduje pole, cienie i podpowiedź oraz stosuje układ nazwany w `,
					p.jsx(`code`, { children: `data-sk-table` }),
					`. Dodaj `,
					p.jsx(`code`, { children: `data-sk-table="off"` }),
					`, aby zostawić tabelę w spokoju.`
				] }) }), p.jsxs(`div`, {
					className: `flex flex-col gap-6`,
					children: [
						p.jsx(t, {
							language: `html`,
							title: `Priorytet kolumn`,
							code: `<table data-sk-table="priority">
  <caption>Members</caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
      <th scope="col" data-sk-priority="low">E-mail</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Ada Lovelace</th>
      <td>Owner</td>
      <td>ada.lovelace@analytical.example</td>
    </tr>
  </tbody>
</table>`
						}),
						p.jsx(t, {
							language: `html`,
							title: `Karty, tak jak zapisuje je skrypt`,
							code: `<table data-sk-table="cards" role="table">
  <tbody role="rowgroup">
    <tr role="row">
      <th scope="row" role="rowheader" data-label="Name">Ada Lovelace</th>
      <td role="cell" data-label="Role">Owner</td>
    </tr>
  </tbody>
</table>`
						}),
						p.jsx(t, {
							language: `html`,
							title: `Atrybuty do włączenia`,
							code: `<table
  data-sk-zebra
  data-sk-density="compact"
  data-sk-table-sticky-head
  style="--sk-table-height: 12rem"
>
  <th data-numeric>Seats</th>
  <td><span class="sk-table__truncate">A long value</span></td>
</table>`
						})
					]
				})]
			}),
			p.jsx(u, {
				id: `sources`,
				title: `Źródła`,
				children: p.jsx(o, { children: p.jsxs(`ul`, { children: [
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html`,
						children: `Roselli, Under-Engineered Responsive Tables`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://inclusive-components.design/data-tables/`,
						children: `Pickering, Inclusive Components: Data Tables`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://www.w3.org/WAI/ARIA/apg/patterns/table/`,
						children: `W3C WAI-ARIA APG: Table pattern`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://www.w3.org/WAI/ARIA/apg/patterns/grid/`,
						children: `W3C WAI-ARIA APG: Grid pattern`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://www.w3.org/WAI/tutorials/tables/`,
						children: `W3C WAI: Tables tutorial`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://www.w3.org/WAI/WCAG22/Understanding/reflow.html`,
						children: `WCAG 2.2: Understanding Reflow`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://design-system.service.gov.uk/components/table/`,
						children: `GOV.UK Design System: Table`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://react-aria.adobe.com/Table`,
						children: `React Aria: Table`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://react-aria.adobe.com/Virtualizer`,
						children: `React Aria: Virtualizer`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/scroll`,
						children: `MDN: scroll()`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors`,
						children: `MDN: forced-colors`
					}) }),
					p.jsx(`li`, { children: p.jsx(`a`, {
						href: `https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values`,
						children: `MDN: logical properties`
					}) })
				] }) })
			})
		]
	});
}
export { e as TablesPatternPl };
