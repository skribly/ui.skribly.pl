import { d, g } from "./useOverflow.B66oVrUV.js";
import { d as a, f as c, i, n, p, r, s, t, u } from "./doc.BrzFd5Td.js";
import { SidebarPatternDemo as e } from "./SidebarPattern.glx5BLqp.js";
var f = g(), o = [
	[`Zwarty (domyślny)`, `Widać tylko pasek 72 px, a treść ma pełną szerokość. Wybierz sekcję, aby otworzyć jej panel.`],
	[`Unoszący się panel`, `Sekcja otwiera swój panel 240 px z boku paska, nad treścią. Otwiera się po kliknięciu, klawiszu Enter, Spacja albo strzałce w prawo, a po najechaniu myszą na 150 ms pokazuje podgląd. Zamyka się po kliknięciu obok, klawiszu Esc albo wyborze strony.`],
	[`Zadokowany`, `Przycisk przypięcia w nagłówku panelu przypina panel obok treści i zostaje on na miejscu. Okrągły przycisk na krawędzi panelu bocznego albo klawisz [ zwija go z powrotem do paska i przypina ponownie; treść przesuwa się razem z nim przez 180 ms. Wybór i ostatnia sekcja są zapamiętywane pod kluczem storageKey. Rozwinięcia boczne nadal się unoszą.`],
	[`Drugi poziom`, `Strona z podstronami jest wierszem ze strzałką-szewronem. Otwiera rozwinięcie 240 px jeszcze dalej w bok od panelu, z górną krawędzią na wysokości wiersza. Rozwinięcie zaczyna się linkiem do strony nadrzędnej.`],
	[`Trzeci poziom`, `Wiersz rozwinięcia też może mieć podstrony, a one otwierają w ten sam sposób jeszcze jedno rozwinięcie w bok. Czwarty poziom nie jest obsługiwany.`],
	[`Szuflada na telefonie`, `Poniżej 48 rem pasek zamienia się w jedną modalną szufladę za przyciskiem menu. Każdy poziom jest ekranem wsuwającym się z boku, z wierszem powrotu nazwanym przez labels.backTo, na przykład „Wróć do: Wdrożenia”. Nic nie rozwija się w miejscu.`]
], m = [
	[
		`Start`,
		`nav.home`,
		`Strona startowa aplikacji: podsumowanie, to, co wymaga uwagi, skróty. Zwykły link, bez panelu.`
	],
	[
		`Treści`,
		`file.document`,
		`To, co aplikacja przechowuje, a użytkownik pisze lub edytuje: projekty, zgłoszenia, tablice, dokumenty, notatki.`
	],
	[
		`Wdrożenia`,
		`ops.deploy`,
		`Dostarczanie pracy: potoki, uruchomienia, wydania, środowiska. Pomiń w aplikacjach bez takich funkcji.`
	],
	[
		`Marketing`,
		`ai.sparkles`,
		`Docieranie do ludzi: newsletter, ogłoszenia, wygląd w wyszukiwarce, wpisy społecznościowe.`
	],
	[
		`Statystyki`,
		`nav.analytics`,
		`Czytanie, jak idzie: przegląd, ruch, raporty, dzienniki.`
	],
	[
		`Ustawienia`,
		`nav.settings`,
		`Konfiguracja aplikacji lub witryny: ogólne, integracje, członkowie i role, rozliczenia, zaawansowane.`
	]
], h = [
	`home`,
	`content`,
	`delivery`,
	`marketing`,
	`insights`,
	`settings`
], l = [
	[
		`Agent (aplikacja desktopowa)`,
		`Start`,
		`Umiejętności, sesje`,
		`Brak`,
		`Brak`,
		`Historia uruchomień, użycie`,
		`Modele, foldery, konto`
	],
	[
		`Tracker`,
		`Start`,
		`Projekty, zgłoszenia, tablice`,
		`Brak`,
		`Brak`,
		`Wykres spalania, tempo, raporty`,
		`Przestrzeń, członkowie, etykiety`
	],
	[
		`Hub`,
		`Start`,
		`Aplikacje, projekty`,
		`Brak`,
		`Brak`,
		`Aktywność aplikacji`,
		`Konto, zespół, tokeny`
	],
	[
		`Id`,
		`Start`,
		`Brak`,
		`Brak`,
		`Brak`,
		`Aktywność logowania`,
		`Profil, logowanie, urządzenia`
	]
], _ = [
	[
		`Pasek`,
		`Strzałka w górę, w dół, Home, End`,
		`Przechodzą między przyciskami paska. Fokus nie zawija się.`
	],
	[
		`Pasek`,
		`Enter, Spacja albo strzałka w prawo`,
		`Otwierają panel sekcji i przenoszą fokus na otwartą stronę albo pierwszy link.`
	],
	[
		`Panel lub rozwinięcie`,
		`Strzałka w prawo, Enter albo Spacja na wierszu ze strzałką-szewronem`,
		`Otwierają jego boczny poziom i przenoszą fokus na pierwszy link tego poziomu.`
	],
	[
		`Panel lub rozwinięcie`,
		`Strzałka w lewo albo Esc`,
		`Zamykają ten poziom i oddają fokus wierszowi albo przyciskowi paska, który go otworzył. Esc na pasku zamyka unoszący się panel.`
	],
	[
		`Panel lub rozwinięcie`,
		`Strzałka w górę, w dół, Home, End`,
		`Przechodzą między linkami w obrębie jednego poziomu oraz z pola filtra do pierwszego linku.`
	],
	[
		`Panel`,
		`Pisanie w polu filtra`,
		`Zawęża linki według etykiety i słów kluczowych; akcenty są pomijane. Brak wyników jest odczytywany.`
	],
	[
		`Strona`,
		`[`,
		`Zwija przypięty panel do paska albo przypina go ponownie. Działa poza polami tekstowymi; to samo robi przycisk na krawędzi panelu bocznego, a jego dymek podpowiedzi podaje klawisz. Wybór jest zapamiętywany.`
	],
	[
		`Strona`,
		`Tab`,
		`Kolejność: linki pomijania (do nawigacji i do treści), przyciski paska, otwarty poziom, treść. Każdy przycisk paska jest przystankiem klawisza Tab; strzałki są szybszą drogą między nimi, a link pomijania przeskakuje pasek.`
	]
], v = [
	`Sekcje są przypisane do sześciu grup, w standardowej kolejności, a grupy zbędne dla aplikacji są pominięte.`,
	`Każda ikona to nazwa z rejestru, przez Icon, w trzech tonach.`,
	`Etykiety, prop labels, aria-label i countLabel są propami w języku angielskim i polskim, bez żadnych tekstów wbudowanych w powłokę aplikacji.`,
	`Liczniki mają countLabel czytany słowami.`,
	`storageKey jest ustawiony dla każdej aplikacji, żeby aplikacje w jednej domenie nie dzieliły wyboru.`,
	`Agent przekazuje desktop i wysokość paska tytułu zgodną z ustawieniem okna.`,
	`Głębsze strony otwierają się z boku jako podstrony swojego wiersza: żadna lista nie rozwija się w dół, żadna grupa się nie zwija i nie ma czwartego poziomu.`,
	`Każdy wiersz nadrzędny ma własną stronę, a labels.backTo jest ustawione, żeby szuflada na telefonie nazywała, dokąd wraca każdy wiersz powrotu.`,
	`Aplikacja używa AppShell z sections i navigate albo otacza własny układ AppRouter i oznacza otwartą stronę przez activeHref.`,
	`Panel w Laravelu stosuje się do .docs/how-to/adopt-the-sidebar.md.`
];
function y() {
	return f.jsxs(r, {
		lang: `pl`,
		children: [
			f.jsx(s, {
				eyebrow: `Wzorce`,
				title: `Panel boczny`,
				lead: `Jeden panel boczny dla każdej aplikacji Skribly: aplikacji desktopowej Agent, Trackera, Hubu i Id. Wąski pasek sekcji, panel ich stron i rozwinięcia otwierane z boku, nigdy w dół, budowany z celem WCAG 2.2 AA.`
			}),
			f.jsxs(u, {
				id: `anatomy`,
				title: `Budowa`,
				children: [
					f.jsxs(p, { children: [f.jsxs(`p`, { children: [f.jsx(`code`, { children: `SidebarRail` }), ` ma cztery części. Pasek ma 72 px szerokości, z ikoną i krótką etykietą przy każdej sekcji. Panel boczny ma 240 px szerokości i wymienia strony otwartej sekcji pod zwykłymi nagłówkami. Strona z podstronami jest wierszem ze strzałką-szewronem, a jej podstrony otwierają się w rozwinięciu, również 240 px szerokim, jeszcze dalej w bok i na wysokości wiersza; trzeci poziom otwiera się tak samo. Nic nigdy nie rozwija się w dół. Przełącznik witryny lub przestrzeni roboczej leży nad paskiem; motyw i menu użytkownika są na dole.`] }), f.jsx(`p`, { children: `Przykład poniżej jest zadokowany i stoi na Wdrożenia, Wydania, Listy zmian, więc droga do otwartej strony jest podświetlona na każdym poziomie. Najedź na Wydania albo naciśnij na nich Enter, aby zobaczyć rozwinięcie.` })] }),
					f.jsx(i, {
						label: `Zadokowany: pasek, panel i rozwinięcie Wydań`,
						children: f.jsx(e, {
							docked: !0,
							storageKey: `sk-pattern-sidebar`
						})
					}),
					f.jsx(t, {
						language: `tsx`,
						code: `<SidebarRail
  sections={[
    {
      id: 'delivery',
      label: 'Wdrożenia',
      icon: <Icon name="content.product" />,
      groups: [
        {
          label: 'Budowanie',
          links: [
            {
              href: '/releases',
              label: 'Wydania',
              children: [
                { href: '/releases/changelogs', label: 'Listy zmian' },
                { href: '/releases/environments', label: 'Środowiska' }
              ]
            }
          ]
        }
      ]
    }
  ]}
  current={pathname}
  labels={labels}
  storageKey="content"
  top={<SiteSwitcher />}
  bottom={
    <>
      <ThemeMenu />
      <UserMenu />
    </>
  }
/>`
					})
				]
			}),
			f.jsxs(u, {
				id: `cascade`,
				title: `Kaskada w bok`,
				children: [f.jsx(p, { children: f.jsxs(`ul`, { children: [
					f.jsxs(`li`, { children: [
						`Pasek otwiera panel w odległości `,
						f.jsx(`code`, { children: `72` }),
						` px od krawędzi początku, rozwinięcie otwiera się przy `,
						f.jsx(`code`, { children: `312` }),
						` px, a trzeci poziom przy `,
						f.jsx(`code`, { children: `552` }),
						` px. Każdy zachodzi o 1 px na poprzednią ramkę.`
					] }),
					f.jsx(`li`, { children: `Górna krawędź rozwinięcia leży na wysokości wiersza, który je otworzył, i przesuwa się w górę tylko tyle, by zostać wewnątrz panelu bocznego. Wyższe rozwinięcie przewija się w środku.` }),
					f.jsx(`li`, { children: `Otwarcie poziomu nigdy nie przesuwa żadnego wiersza poziomu, który zawiera jego rodzica.` }),
					f.jsx(`li`, { children: `Zamiar najechania: mysz otwiera poziom sekcji lub wiersza po 150 ms najechania, więc wskaźnik przesuwający się po wierszach nie otwiera poziomów na chwilę.` }),
					f.jsx(`li`, { children: `Bezpieczny trójkąt: gdy głębszy poziom jest otwarty, przesuwanie wskaźnika po przekątnej w jego stronę nie przełącza na wiersze, które mija po drodze. Przełączenie czeka około 300 ms i jest anulowane, gdy wskaźnik wejdzie na poziom.` }),
					f.jsx(`li`, { children: `Unoszący się panel i wszystkie rozwinięcia zamykają się po kliknięciu obok, klawiszu Esc, gdy wskaźnik opuści cały panel boczny, i po wyborze strony.` })
				] }) }), f.jsx(i, {
					label: `Domyślnie zwarty: najedź na Wdrożenia, potem na Wydania`,
					children: f.jsx(e, {})
				})]
			}),
			f.jsxs(u, {
				id: `phone`,
				title: `Na telefonie`,
				children: [f.jsx(p, { children: f.jsxs(`p`, { children: [
					`Poniżej 48 rem nie ma rozwinięć. Przycisk menu otwiera jedną modalną szufladę, której poziomy są ekranami: najpierw sekcje, potem sekcja, potem podstrony wiersza. Nowy ekran wsuwa się z boku, a każdy ekran poza pierwszym zaczyna się wierszem powrotu, który mówi, dokąd wraca, na przykład „Wróć do: Wdrożenia”, ustawionym przez `,
					f.jsx(`code`, { children: `labels.backTo` }),
					`. Szuflada otwiera się na ekranie otwartej strony.`
				] }) }), f.jsx(i, {
					label: `Ramka 24 rem: otwórz menu`,
					children: f.jsx(e, {
						phone: !0,
						height: `36rem`
					})
				})]
			}),
			f.jsx(u, {
				id: `states`,
				title: `Stany`,
				children: f.jsxs(c, {
					label: `Stany panelu bocznego`,
					children: [
						f.jsx(`caption`, {
							className: `sr-only`,
							children: `Sześć stanów panelu bocznego`
						}),
						f.jsx(`thead`, { children: f.jsxs(`tr`, { children: [f.jsx(`th`, {
							scope: `col`,
							children: `Stan`
						}), f.jsx(`th`, {
							scope: `col`,
							children: `Zachowanie`
						})] }) }),
						f.jsx(`tbody`, { children: o.map(([d, g]) => f.jsxs(`tr`, { children: [f.jsx(`th`, {
							scope: `row`,
							children: d
						}), f.jsx(`td`, { children: g })] }, d)) })
					]
				})
			}),
			f.jsxs(u, {
				id: `groups`,
				title: `Sześć standardowych grup`,
				children: [
					f.jsx(p, { children: f.jsx(`p`, { children: `Każda aplikacja używa tych grup, w tej kolejności, więc kto zna jedną aplikację Skribly, znajdzie te same miejsca w następnej. Aplikacja pomija grupy, do których nie ma funkcji; nigdy ich nie przemianowuje ani nie przestawia.` }) }),
					f.jsxs(c, {
						label: `Standardowe grupy`,
						children: [
							f.jsx(`caption`, {
								className: `sr-only`,
								children: `Sześć grup, ich ikona z rejestru i to, co do nich należy`
							}),
							f.jsx(`thead`, { children: f.jsxs(`tr`, { children: [
								f.jsx(`th`, {
									scope: `col`,
									children: `Grupa`
								}),
								f.jsx(`th`, {
									scope: `col`,
									children: `Ikona`
								}),
								f.jsx(`th`, {
									scope: `col`,
									children: `Co do niej należy`
								})
							] }) }),
							f.jsx(`tbody`, { children: m.map(([g, a, c]) => f.jsxs(`tr`, { children: [
								f.jsx(`th`, {
									scope: `row`,
									children: g
								}),
								f.jsxs(`td`, {
									className: `whitespace-nowrap`,
									children: [f.jsx(d, {
										name: a,
										tone: `brand`,
										className: `me-2 inline-block align-middle`
									}), f.jsx(`code`, { children: a })]
								}),
								f.jsx(`td`, { children: c })
							] }, g)) })
						]
					}),
					f.jsxs(a, {
						title: `Jak aplikacja przypisuje swoje sekcje`,
						children: [f.jsx(p, { children: f.jsx(`p`, { children: `Aplikacja zachowuje własne słowa dla stron i funkcji i umieszcza je pod najbliższą grupą. Gdy grupa nie pasuje, na pasku po prostu nie ma takiego przycisku.` }) }), f.jsxs(c, {
							label: `Przypisanie aplikacji do grup`,
							children: [
								f.jsx(`caption`, {
									className: `sr-only`,
									children: `Które strony każdej aplikacji trafiają pod którą grupę`
								}),
								f.jsx(`thead`, { children: f.jsxs(`tr`, { children: [
									f.jsx(`th`, {
										scope: `col`,
										children: `Aplikacja`
									}),
									f.jsx(`th`, {
										scope: `col`,
										children: `Start`
									}),
									f.jsx(`th`, {
										scope: `col`,
										children: `Treści`
									}),
									f.jsx(`th`, {
										scope: `col`,
										children: `Wdrożenia`
									}),
									f.jsx(`th`, {
										scope: `col`,
										children: `Marketing`
									}),
									f.jsx(`th`, {
										scope: `col`,
										children: `Statystyki`
									}),
									f.jsx(`th`, {
										scope: `col`,
										children: `Ustawienia`
									})
								] }) }),
								f.jsx(`tbody`, { children: l.map(([d, ...g]) => f.jsxs(`tr`, { children: [f.jsx(`th`, {
									scope: `row`,
									children: d
								}), g.map((d, g) => f.jsx(`td`, { children: d }, h[g]))] }, d)) })
							]
						})]
					})
				]
			}),
			f.jsxs(u, {
				id: `icons`,
				title: `Ikony`,
				children: [f.jsx(p, { children: f.jsxs(`ul`, { children: [
					f.jsxs(`li`, { children: [
						`Ikony pochodzą wyłącznie z rejestru: `,
						f.jsx(`code`, { children: `<Icon name="nav.home" />` }),
						`. Zobacz `,
						f.jsx(`code`, { children: `.docs/how-to/use-icons.md` }),
						`.`
					] }),
					f.jsxs(`li`, { children: [
						`Trzy tony, ustawiane przez sam pasek, więc przekazujesz zwykłe `,
						f.jsx(`code`, { children: `Icon` }),
						`: ikony paska są `,
						f.jsx(`code`, { children: `brand` }),
						`, ikona bieżącej sekcji jest `,
						f.jsx(`code`, { children: `duo` }),
						`, ikony linków panelu są `,
						f.jsx(`code`, { children: `mono` }),
						`, a ikona bieżącego linku jest `,
						f.jsx(`code`, { children: `brand` }),
						`.`
					] }),
					f.jsx(`li`, { children: `Bieżący element ma też wypełnioną pigułkę i grubszą etykietę, więc nigdy nie zależy od samego koloru.` })
				] }) }), f.jsx(t, {
					language: `tsx`,
					code: `{ id: 'delivery', label: 'Wdrożenia', icon: <Icon name="ops.deploy" /> }
{ href: '/issues', label: 'Zgłoszenia', icon: <Icon name="nav.inbox" /> }`
				})]
			}),
			f.jsxs(u, {
				id: `counts`,
				title: `Liczniki i plakietki`,
				children: [f.jsx(p, { children: f.jsxs(`p`, { children: [
					`Sekcje i linki przyjmują `,
					f.jsx(`code`, { children: `count` }),
					` i `,
					f.jsx(`code`, { children: `countLabel` }),
					`. Czytnik ekranu odczytuje etykietę słowami, na przykład „Zgłoszenia, 4 nowe”, nigdy samą liczbę. Liczba jest pokazana jako plakietka i nigdy nie jest jedynym sygnałem: znaczenie niosą słowa, nie kolor.`
				] }) }), f.jsx(t, {
					language: `tsx`,
					code: `{ href: '/issues', label: 'Zgłoszenia', count: 4, countLabel: '4 nowe' }`
				})]
			}),
			f.jsxs(u, {
				id: `keyboard`,
				title: `Klawiatura i czytnik ekranu`,
				children: [f.jsxs(c, {
					label: `Mapa klawiszy`,
					children: [
						f.jsx(`caption`, {
							className: `sr-only`,
							children: `Mapa klawiszy panelu bocznego`
						}),
						f.jsx(`thead`, { children: f.jsxs(`tr`, { children: [
							f.jsx(`th`, {
								scope: `col`,
								children: `Gdzie`
							}),
							f.jsx(`th`, {
								scope: `col`,
								children: `Klawisze`
							}),
							f.jsx(`th`, {
								scope: `col`,
								children: `Co się dzieje`
							})
						] }) }),
						f.jsx(`tbody`, { children: _.map(([d, g, a]) => f.jsxs(`tr`, { children: [
							f.jsx(`th`, {
								scope: `row`,
								children: d
							}),
							f.jsx(`td`, { children: g }),
							f.jsx(`td`, { children: a })
						] }, g)) })
					]
				}), f.jsx(p, { children: f.jsxs(`ul`, { children: [
					f.jsxs(`li`, { children: [
						`Pasek jest nazwaną nawigacją z przyciskami. Każdy przycisk sekcji ma `,
						f.jsx(`code`, { children: `aria-expanded` }),
						` i `,
						f.jsx(`code`, { children: `aria-controls` }),
						` wskazujące jego panel.`
					] }),
					f.jsxs(`li`, { children: [
						`Wiersz z podstronami jest przyciskiem z `,
						f.jsx(`code`, { children: `aria-expanded` }),
						`, `,
						f.jsx(`code`, { children: `aria-controls` }),
						` i `,
						f.jsx(`code`, { children: `aria-haspopup` }),
						`; jego szewron jest dekoracyjny. Rozwinięcie jest nawigacją nazwaną swoim tytułem.`
					] }),
					f.jsxs(`li`, { children: [
						`Tylko otwarta strona ma `,
						f.jsx(`code`, { children: `aria-current="page"` }),
						`; wiersze na drodze do niej przyjmują ton akcentu i niczego nie dodają.`
					] }),
					f.jsxs(`li`, { children: [
						`Panel jest nawigacją nazwaną swoim tytułem. Otwarta strona ma `,
						f.jsx(`code`, { children: `aria-current="page"` }),
						`.`
					] }),
					f.jsxs(`li`, { children: [
						`Przy `,
						f.jsx(`code`, { children: `hideLabels` }),
						` słowa pod ikonami są ukryte, a każdy przycisk pokazuje swoją etykietę w dymku podpowiedzi.`
					] }),
					f.jsx(`li`, { children: `Każdy cel ma co najmniej 44 px.` })
				] }) })]
			}),
			f.jsx(u, {
				id: `motion`,
				title: `Ruch`,
				children: f.jsx(p, { children: f.jsxs(`p`, { children: [
					`Unoszący się panel i każde rozwinięcie przesuwają się o 8 px i pojawiają przez 180 ms  (`,
					f.jsx(`code`, { children: `--sk-duration-hover` }),
					`), a ekran na telefonie wsuwa się w tym samym czasie. Przy ograniczonym ruchu pojawiają się i znikają bez przesuwania.`
				] }) })
			}),
			f.jsxs(u, {
				id: `desktop`,
				title: `W aplikacji desktopowej`,
				children: [
					f.jsx(p, { children: f.jsxs(`p`, { children: [
						`W oknie Electrona z ukrytym paskiem tytułu `,
						f.jsx(`code`, { children: `desktop="mac"` }),
						`, `,
						f.jsx(`code`, { children: `"windows"` }),
						` albo `,
						f.jsx(`code`, { children: `"linux"` }),
						` zostawia przeciągalny pas nad paskiem i panelem: 52 px na macOS, na przyciski okna, i 32 px gdzie indziej. `,
						f.jsx(`code`, { children: `titleBarHeight` }),
						` ustawia inną wysokość. Szare kropki w przykładzie oznaczają przyciski okna macOS.`
					] }) }),
					f.jsx(i, {
						label: `desktop="mac" z hideLabels`,
						children: f.jsx(e, {
							desktop: `mac`,
							hideLabels: !0
						})
					}),
					f.jsx(t, {
						language: `tsx`,
						code: `<SidebarRail desktop="mac" hideLabels sections={sections} current={pathname} labels={labels} />
// main process: new BrowserWindow({ titleBarStyle: 'hiddenInset' })`
					})
				]
			}),
			f.jsxs(u, {
				id: `app-shell`,
				title: `W aplikacji: AppShell`,
				children: [f.jsx(p, { children: f.jsxs(`p`, { children: [
					`Aplikacja dostaje ten panel boczny z samego `,
					f.jsx(`code`, { children: `AppShell` }),
					`: przekaż `,
					f.jsx(`code`, { children: `sections` }),
					` i `,
					f.jsx(`code`, { children: `labels.rail` }),
					`, a złoży `,
					f.jsx(`code`, { children: `SidebarRail` }),
					` obok górnego paska z przyciskiem menu na telefony, przełącznikiem aplikacji, wyszukiwaniem, Create, powiadomieniami, ustawieniami i kontem. `,
					f.jsx(`code`, { children: `navigate` }),
					` podłącza router aplikacji, więc linki przechodzą bez przeładowania strony, a otwartą stronę oznacza `,
					f.jsx(`code`, { children: `activeHref` }),
					`, więc strona pod linkiem, na przykład zgłoszenie pod Moimi zgłoszeniami, oznacza ten link. Bez AppShell otocz układ `,
					f.jsx(`code`, { children: `AppRouter` }),
					`; żadna aplikacja nie importuje `,
					f.jsx(`code`, { children: `react-aria-components` }),
					`.`
				] }) }), f.jsx(t, {
					language: `tsx`,
					code: `<AppShell
  labels={{ …barLabels, menu: 'Open navigation', rail: railLabels }}
  sections={sections}
  current={pathname} // a page under a link marks that link
  navigate={router.push} // client navigation for every link
  apps={apps}
  currentAppId="hub" // the rail is remembered under sk-rail-hub
  commands={commands}
  account={account}
>
  <MainContent>…</MainContent>
</AppShell>

// composed by hand: plug the router once around the layout
<AppRouter navigate={router.push}>
  <AppLayout sidebar={<SidebarRail current={activeHref(pathname, sectionHrefs(sections))} … />} topbar={<Topbar menuLabel="Open navigation" />}>…</AppLayout>
</AppRouter>`
				})]
			}),
			f.jsxs(u, {
				id: `do-dont`,
				title: `Rób i nie rób`,
				children: [
					f.jsx(n, {
						good: f.jsx(`p`, {
							className: `text-body`,
							children: `Wydania`
						}),
						goodText: `Utrzymuj etykiety do jednego słowa, żeby mieściły się pod ikoną w 72 px.`,
						bad: f.jsx(`p`, {
							className: `text-body`,
							children: `Wydania i środowiska`
						}),
						badText: `Używaj długiej etykiety, która się zawija albo jest ucięta.`
					}),
					f.jsx(n, {
						good: f.jsx(`p`, {
							className: `text-body`,
							children: `Wdrożenia, Wydania, a Listy zmian w rozwinięciu z boku`
						}),
						goodText: `Otwieraj głębsze strony w bok, w rozwinięciu na wysokości wiersza.`,
						bad: f.jsx(`p`, {
							className: `text-body`,
							children: `Wydania z Listami zmian wypisanymi pod spodem`
						}),
						badText: `Rozwijaj listę w dół pod jej rodzicem.`
					}),
					f.jsx(n, {
						good: f.jsx(`p`, {
							className: `text-body`,
							children: `Zwykłe nagłówki: Budowanie, Przestrzeń`
						}),
						goodText: `Grupuj linki pod zwykłymi nagłówkami, które są zawsze widoczne.`,
						bad: f.jsx(`p`, {
							className: `text-body`,
							children: `Nagłówek Przestrzeń, który się zwija`
						}),
						badText: `Zwijaj grupy.`
					}),
					f.jsx(n, {
						good: f.jsx(`p`, {
							className: `text-body`,
							children: `Wdrożenia, Wydania, Listy zmian, a resztę w kartach`
						}),
						goodText: `Zatrzymaj się na trzech poziomach, a głębsze strony przenieś do kart w nagłówku strony.`,
						bad: f.jsx(`p`, {
							className: `text-body`,
							children: `Wdrożenia, Wydania, Listy zmian, Wpisy, Autorzy`
						}),
						badText: `Zagnieżdżaj czwarty poziom.`
					}),
					f.jsx(n, {
						good: f.jsx(`p`, {
							className: `text-body`,
							children: `Wypełniona pigułka, grubsza etykieta i aria-current`
						}),
						goodText: `Oznaczaj bieżący element kształtem, grubością i aria-current.`,
						bad: f.jsx(`p`, {
							className: `text-body`,
							children: `Tylko inny kolor`
						}),
						badText: `Oznaczaj bieżący element samym kolorem.`
					}),
					f.jsx(n, {
						good: f.jsx(`p`, {
							className: `text-body`,
							children: `Przełącznik, motyw i menu użytkownika`
						}),
						goodText: `Zostaw pasek na nawigację, plus przełącznik, motyw i menu użytkownika.`,
						bad: f.jsx(`p`, {
							className: `text-body`,
							children: `Przycisk „Nowe wydanie” na pasku`
						}),
						badText: `Umieszczaj na pasku akcje, które nie są nawigacją.`
					})
				]
			}),
			f.jsx(u, {
				id: `adoption`,
				title: `Lista wdrożenia`,
				children: f.jsx(p, { children: f.jsx(`ul`, {
					className: `list-none ps-0`,
					children: v.map((d) => f.jsxs(`li`, {
						className: `flex gap-2`,
						children: [f.jsx(`span`, {
							"aria-hidden": !0,
							children: `☐`
						}), f.jsx(`span`, { children: d })]
					}, d))
				}) })
			})
		]
	});
}
export { y as SidebarPatternPl };
