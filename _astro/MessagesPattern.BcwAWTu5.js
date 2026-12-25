import { d, g, i } from "./useOverflow.B66oVrUV.js";
import { t } from "./Button.BowyvRdH.js";
import { a, n, t as o } from "./ToastViewport.CqE_l3_f.js";
import { d as e, f, i as l, n as h, p, r, s, t as m, u } from "./doc.BrzFd5Td.js";
import { FieldErrorsDemo as c, FlashDemo as _, LiveAlertDemo as v, ToastButtons as y, toneLabels as b } from "./MessagesPattern.DRMNERXS.js";
var x = g(), S = [
	[
		`Błąd przy polu`,
		`Pod polem, którego dotyczy`,
		`Dopóki wartość nie zostanie poprawiona`,
		`Razem z polem, przez aria-describedby`,
		`Jedno pole, które wymaga zmiany`
	],
	[
		`FormErrorSummary`,
		`Na górze formularza`,
		`Do następnego wysłania`,
		`Typu assertive i przejmuje fokus`,
		`Wysłanie, które nie powiodło się na jednym lub kilku polach`
	],
	[
		`Alert`,
		`W treści, obok tego, czego dotyczy`,
		`Do zamknięcia albo dopóki trwa stan`,
		`Statyczny albo typu polite lub assertive z live`,
		`Wynik lub stan jednej części strony`
	],
	[
		`Banner`,
		`Na pełną szerokość u góry strony albo panelu`,
		`Dopóki trwa stan`,
		`Nazwany region; live, gdy pojawia się później`,
		`Stan całej aplikacji, taki jak tryb offline albo tylko do odczytu`
	],
	[
		`Toast`,
		`Na brzegu ekranu`,
		`Sukces i informacja co najmniej 5 s; ostrzeżenia i błędy do zamknięcia`,
		`Typu polite, a dla błędów assertive`,
		`Wynik właśnie wykonanej akcji, gdy nie widać go gdzie indziej`
	],
	[
		`FlashMessages`,
		`Na górze następnej strony`,
		`Do zamknięcia`,
		`Wpisywany do regionu na żywo po załadowaniu strony`,
		`Wynik z serwera po przekierowaniu, taki jak „Zapisano”`
	],
	[
		`Status w FormActions`,
		`Obok przycisków wysyłania`,
		`Do następnego wysłania`,
		`Typu polite, a dla błędów assertive`,
		`Wynik zapisu krótkiego formularza`
	]
], C = [
	{
		tone: `ok`,
		name: `Sukces`,
		icon: x.jsx(d, { name: `status.ok` }),
		means: `Udało się, a wynik jest taki, o jaki prosił czytelnik.`,
		read: `Polite`,
		stays: `Toast może zniknąć po 5 s lub później`,
		example: `Invitation sent to ada@example.com`
	},
	{
		tone: `info`,
		name: `Informacja`,
		icon: x.jsx(d, { name: `status.info` }),
		means: `Neutralny fakt, który pomaga, bez niczego do naprawienia.`,
		read: `Polite`,
		stays: `Toast może zniknąć po 5 s lub później`,
		example: `Imports run at night`
	},
	{
		tone: `warn`,
		name: `Ostrzeżenie`,
		icon: x.jsx(d, { name: `status.warning` }),
		means: `Coś może pójść nie tak albo wkrótce wymaga decyzji. Nic jeszcze nie jest zablokowane.`,
		read: `Polite`,
		stays: `Do zamknięcia`,
		example: `Your draft is kept for 7 more days`
	},
	{
		tone: `danger`,
		name: `Błąd`,
		icon: x.jsx(d, { name: `status.error` }),
		means: `Nie udało się albo coś jest zablokowane. Powiedz, co się stało i jak to naprawić.`,
		read: `Assertive`,
		stays: `Do zamknięcia albo naprawienia`,
		example: `Could not publish. The server did not answer.`
	}
];
function w() {
	return x.jsxs(r, {
		lang: `pl`,
		children: [
			x.jsx(s, {
				eyebrow: `Wzorce`,
				title: `Komunikaty: sukces, informacja, ostrzeżenie i błąd`,
				lead: `Każdy komunikat w Skribly ma jeden z czterech tonów i żyje w jednym z kilku miejsc. Wybierz miejsce według tego, jak długo komunikat ma znaczenie i jak blisko jest tego, czego dotyczy, a potem napisz go tak, aby mówił, co się stało i co zrobić dalej.`
			}),
			x.jsxs(u, {
				id: `tones`,
				title: `Cztery tony`,
				children: [x.jsx(`ul`, {
					className: `grid gap-4 md:grid-cols-2`,
					children: C.map((d) => x.jsxs(`li`, {
						className: `flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface p-5`,
						children: [
							x.jsxs(`p`, {
								className: `flex items-center gap-2 text-title font-semibold text-fg`,
								children: [x.jsx(`span`, {
									"aria-hidden": !0,
									className: `inline-flex [&>svg]:size-5`,
									children: d.icon
								}), d.name]
							}),
							x.jsx(`p`, {
								className: `text-body text-muted`,
								children: d.means
							}),
							x.jsx(i, {
								tone: d.tone,
								toneLabel: d.name,
								title: d.example
							}),
							x.jsxs(`dl`, {
								className: `grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-caption`,
								children: [
									x.jsx(`dt`, {
										className: `text-muted`,
										children: `Odczytywany`
									}),
									x.jsx(`dd`, {
										className: `text-fg`,
										children: d.read
									}),
									x.jsx(`dt`, {
										className: `text-muted`,
										children: `Zostaje`
									}),
									x.jsx(`dd`, {
										className: `text-fg`,
										children: d.stays
									})
								]
							})
						]
					}, d.tone))
				}), x.jsx(p, { children: x.jsxs(`p`, { children: [
					`Każdy ton ma kolor, ikonę o własnym kształcie i słowo. Słowo, takie jak „Błąd”, jest propem `,
					x.jsx(`code`, { children: `toneLabel` }),
					`, odczytywanym przed komunikatem, aby znaczenie nigdy nie opierało się na kolorze. Przekazuj go za każdym razem.`
				] }) })]
			}),
			x.jsxs(u, {
				id: `choose`,
				title: `Wybierz odpowiedni komponent`,
				children: [x.jsxs(f, {
					label: `Którego komponentu komunikatu użyć`,
					children: [
						x.jsx(`caption`, {
							className: `sr-only`,
							children: `Komponenty komunikatów: gdzie się pokazują, jak długo zostają, jak są odczytywane i do czego służą`
						}),
						x.jsx(`thead`, { children: x.jsxs(`tr`, { children: [
							x.jsx(`th`, {
								scope: `col`,
								children: `Komponent`
							}),
							x.jsx(`th`, {
								scope: `col`,
								children: `Gdzie`
							}),
							x.jsx(`th`, {
								scope: `col`,
								children: `Jak długo`
							}),
							x.jsx(`th`, {
								scope: `col`,
								children: `Jak jest odczytywany`
							}),
							x.jsx(`th`, {
								scope: `col`,
								children: `Użyj go do`
							})
						] }) }),
						x.jsx(`tbody`, { children: S.map(([d, g, i, t, a]) => x.jsxs(`tr`, { children: [
							x.jsx(`th`, {
								scope: `row`,
								className: `font-semibold whitespace-nowrap`,
								children: d
							}),
							x.jsx(`td`, { children: g }),
							x.jsx(`td`, { children: i }),
							x.jsx(`td`, { children: t }),
							x.jsx(`td`, { children: a })
						] }, d)) })
					]
				}), x.jsx(p, { children: x.jsx(`p`, { children: `Prosta zasada: im bliżej przyczyny jest komunikat, tym lepiej. Błąd przy polu wygrywa z podsumowaniem, podsumowanie z banerem, a toast jest dla wyników, których czytelnik inaczej by nie zobaczył.` }) })]
			}),
			x.jsxs(u, {
				id: `examples`,
				title: `Przykłady na żywo`,
				children: [
					x.jsxs(e, {
						title: `Alert z wynikiem na żywo`,
						children: [x.jsx(p, { children: x.jsx(`p`, { children: `Region na żywo jest na stronie, zanim pojawi się wynik, więc wynik jest odczytywany, gdy się pojawi.` }) }), x.jsx(l, {
							label: `Alert`,
							code: `<div aria-live="polite">
  {result && <Alert tone="ok" toneLabel={t('tone.ok')} title={t('tracker.connected')} />}
</div>`,
							children: x.jsx(v, {})
						})]
					}),
					x.jsx(e, {
						title: `Banner dla stanu całej aplikacji`,
						children: x.jsx(l, {
							label: `Banner`,
							code: `<Banner tone="danger" toneLabel={t('tone.error')} title={t('offline.title')} live="assertive">
  {t('offline.text')}
</Banner>`,
							children: x.jsxs(`div`, {
								className: `overflow-hidden rounded-lg border border-border`,
								children: [
									x.jsx(a, {
										tone: `danger`,
										toneLabel: `Error`,
										title: `You are offline`,
										children: `Changes are kept on this device and sent when the connection returns.`
									}),
									x.jsx(a, {
										tone: `warn`,
										toneLabel: `Warning`,
										title: `Read-only mode`,
										actions: x.jsx(t, {
											size: `sm`,
											variant: `outline`,
											children: `Renew plan`
										}),
										children: `The plan has ended, so changes are not saved until it is renewed.`
									}),
									x.jsx(`p`, {
										className: `bg-surface p-4 text-caption text-muted`,
										children: `Page content`
									})
								]
							})
						})
					}),
					x.jsx(e, {
						title: `Toasty dla wyniku akcji`,
						children: x.jsx(l, {
							label: `Toast`,
							code: `const toast = useToast()
toast.success(t('saved'))
toast.error(t('publish.failed'), { description: t('publish.retry') })`,
							children: x.jsxs(n, { children: [x.jsx(y, {}), x.jsx(o, {
								toneLabels: b,
								closeLabel: `Close notification`,
								regionLabel: `Notifications`
							})] })
						})
					}),
					x.jsx(e, {
						title: `Komunikaty flash po przekierowaniu`,
						children: x.jsx(l, {
							label: `FlashMessages`,
							code: `<FlashMessages messages={messagesFromServer} toneLabels={toneLabels} onDismiss={remove} dismissLabel={t('close')} />`,
							children: x.jsx(_, {})
						})
					}),
					x.jsxs(e, {
						title: `Błędy przy polach i podsumowanie błędów`,
						children: [x.jsx(p, { children: x.jsx(`p`, { children: `Wyślij pusty formularz. Podsumowanie przejmuje fokus i linkuje do każdego pola; każde pole pokazuje własny błąd. Popraw je i wyślij ponownie, aby zobaczyć komunikat o sukcesie.` }) }), x.jsx(l, {
							label: `Komunikaty formularza`,
							code: `<FormErrorSummary title={t('form.problems', { count })} errors={errors} />
<TextField id="name" label={t('name')} isInvalid={!!nameError} errorMessage={nameError} />`,
							children: x.jsx(c, {})
						})]
					})
				]
			}),
			x.jsxs(u, {
				id: `writing`,
				title: `Wskazówki do pisania`,
				children: [
					x.jsx(p, { children: x.jsxs(`ul`, { children: [
						x.jsxs(`li`, { children: [x.jsx(`strong`, { children: `Powiedz, co się stało, a potem, co zrobić.` }), ` „Nie udało się zapisać. Sprawdź połączenie i spróbuj ponownie.”`] }),
						x.jsxs(`li`, { children: [x.jsx(`strong`, { children: `Bądź konkretny.` }), ` Nazwij rzecz i wartość: „Podaj datę po 1 marca”, a nie „Niepoprawna data”.`] }),
						x.jsxs(`li`, { children: [x.jsx(`strong`, { children: `Używaj prostych słów i nikogo nie obwiniaj.` }), ` „Ten adres e-mail jest już używany”, a nie „Wpisałeś niepoprawny e-mail”. Żadnych kodów, chyba że potrzebuje ich pomoc techniczna, i wtedy po słowach.`] }),
						x.jsxs(`li`, { children: [x.jsx(`strong`, { children: `Tytuł niech będzie krótki.` }), ` Do około ośmiu słów. Szczegóły daj w opisie.`] }),
						x.jsxs(`li`, { children: [x.jsx(`strong`, { children: `Powtórz czasownik z przycisku.` }), ` Po „Opublikuj” napisz „Opublikowano”, aby czytelnik połączył jedno z drugim.`] }),
						x.jsxs(`li`, { children: [x.jsx(`strong`, { children: `Zachowaj spokój.` }), ` Bez „Ups”, bez wykrzykników, bez żartów w błędach i co najwyżej jedno przeprosiny, gdy winę ponosi Skribly.`] }),
						x.jsxs(`li`, { children: [x.jsx(`strong`, { children: `Ostrzeżenia mówią o konsekwencji i drodze wyjścia.` }), ` „Twój plan kończy się za 3 dni. Odnów go, aby dalej edytować.”`] })
					] }) }),
					x.jsx(h, {
						good: x.jsx(i, {
							tone: `danger`,
							toneLabel: `Błąd`,
							title: `Nie udało się opublikować strony`,
							children: `Serwer nie odpowiedział. Twoje zmiany są zapisane; spróbuj ponownie za minutę.`
						}),
						goodText: `Powiedz, co się nie udało, że praca jest bezpieczna i co zrobić.`,
						bad: x.jsx(i, {
							tone: `danger`,
							toneLabel: `Błąd`,
							title: `Ups! Coś poszło nie tak`,
							children: `Błąd 503.`
						}),
						badText: `Ukryj przyczynę za kodem albo zostaw czytelnika bez następnego kroku.`
					}),
					x.jsx(h, {
						good: x.jsx(i, {
							tone: `ok`,
							toneLabel: `Sukces`,
							title: `Zaproszenie wysłane do ada@example.com`
						}),
						goodText: `Potwierdź dokładnie to, co się stało.`,
						bad: x.jsx(i, {
							tone: `ok`,
							toneLabel: `Sukces`,
							title: `Sukces!`
						}),
						badText: `Powtórz słowo tonu jako komunikat.`
					})
				]
			}),
			x.jsxs(u, {
				id: `timing-and-focus`,
				title: `Czas i fokus`,
				children: [x.jsx(p, { children: x.jsxs(`ul`, { children: [
					x.jsx(`li`, { children: `Błędy i ostrzeżenia nigdy nie zamykają się same. Toasty sukcesu i informacji zostają co najmniej 5 sekund i wstrzymują się, gdy wskaźnik lub fokus jest na nich.` }),
					x.jsx(`li`, { children: `Przenoś fokus tylko dla błędu blokującego po wysłaniu, tak jak robi to FormErrorSummary. Wszystko inne jest ogłaszane i zostawia fokus tam, gdzie jest.` }),
					x.jsx(`li`, { children: `Ogłaszaj każdy komunikat raz. Najpierw wyrenderuj region na żywo pusty, potem go wypełnij; region, który pojawia się razem z tekstem, często nie jest odczytywany.` }),
					x.jsx(`li`, { children: `Umieść akcję toastu także gdzie indziej. Toast może zniknąć, zanim użytkownik klawiatury do niego dotrze, więc Undo potrzebuje drugiej ścieżki, takiej jak menu pozycji.` })
				] }) }), x.jsx(m, {
					language: `tsx`,
					title: `Ogłaszanie własnego komunikatu`,
					code: `import { announce } from '@skribly/ui/theme'

announce(t('results', { count }))          // polite
announce(t('upload.failed'), 'assertive')  // errors only`
				})]
			})
		]
	});
}
export { w as MessagesPatternPl };
