import { t } from "./TextField.DSMwerz7.js";
import { f, i, n, p, r, s, t as o, u } from "./doc.BrzFd5Td.js";
import { InviteForm as l } from "./FormsPattern.CtaNAxKI.js";
import { g as c } from "./useOverflow.B66oVrUV.js";
var d = c(), e = [
	[`Przed pisaniem`, `Podaj zasady w opisie, na przykład „Do 40 znaków”, aby nikt nie uczył się ich z błędu.`],
	[`Podczas pisania`, `Zachowaj ciszę. Błąd przy polu, które czytelnik jeszcze wypełnia, jest szumem.`],
	[`Po opuszczeniu zmienionego pola`, `Sprawdź to pole i pokaż jego błąd przy nim. Pól nietkniętych nie ruszaj.`],
	[`Przy wysłaniu`, `Sprawdź wszystko. Pokaż każdy błąd pod jego polem i FormErrorSummary na górze, które przejmuje fokus i linkuje do każdego pola.`],
	[`Podczas poprawiania`, `Aktualizuj każdy błąd przy polu w trakcie pisania. Podsumowanie zostaje takie, jakie było, do następnego wysłania, więc fokus nigdy nie skacze.`],
	[`Po sukcesie`, `Powiedz, co się stało, obok przycisku przez FormActions, w toaście albo jako komunikat flash na następnej stronie.`]
], a = [
	[
		`Imię i nazwisko`,
		`text`,
		`name`
	],
	[
		`E-mail`,
		`email`,
		`email`
	],
	[
		`Telefon`,
		`tel`,
		`tel`
	],
	[
		`Obecne hasło`,
		`password`,
		`current-password`
	],
	[
		`Nowe hasło`,
		`password`,
		`new-password`
	],
	[
		`Kod jednorazowy`,
		`text, inputMode="numeric"`,
		`one-time-code`
	],
	[
		`Organizacja`,
		`text`,
		`organization`
	],
	[
		`Kod pocztowy`,
		`text`,
		`postal-code`
	]
];
function m() {
	return d.jsxs(r, {
		lang: `pl`,
		children: [
			d.jsx(s, {
				eyebrow: `Wzorce`,
				title: `Formularze i walidacja`,
				lead: `Dobry formularz prosi o niewiele, mówi o swoich zasadach z góry, milczy, gdy czytelnik pisze, a gdy coś jest nie tak, mówi dokładnie gdzie i jak to poprawić.`
			}),
			d.jsxs(u, {
				id: `flow`,
				title: `Przebieg walidacji`,
				children: [
					d.jsx(`ol`, {
						className: `relative space-y-4 border-s-2 border-border ps-6`,
						children: e.map(([t, f], i) => d.jsxs(`li`, {
							className: `relative`,
							children: [
								d.jsx(`span`, {
									"aria-hidden": !0,
									className: `absolute -start-[2.3rem] top-0 grid size-7 place-items-center rounded-full border-2 border-border bg-bg text-caption font-semibold text-accent-text`,
									children: i + 1
								}),
								d.jsx(`p`, {
									className: `font-semibold text-fg`,
									children: t
								}),
								d.jsx(`p`, {
									className: `mt-0.5 max-w-[65ch] text-body text-muted`,
									children: f
								})
							]
						}, t))
					}),
					d.jsx(i, {
						label: `Wypróbuj: wyślij pusty formularz, a potem popraw pola`,
						children: d.jsx(l, {})
					}),
					d.jsx(o, {
						language: `tsx`,
						title: `Części`,
						code: `<form noValidate onSubmit={submit}>
  {summary.length > 0 && <FormErrorSummary title={t('form.problems', { count: summary.length })} errors={summary} />}
  <TextField id="email" label={t('email')} type="email" autoComplete="email" isRequired
    onBlur={check('email')} isInvalid={!!errors.email} errorMessage={errors.email} />
  <FormActions status={status}>
    <Button type="submit" isPending={sending} pendingLabel={t('sending')}>{t('send')}</Button>
  </FormActions>
</form>`
					})
				]
			}),
			d.jsxs(u, {
				id: `labels`,
				title: `Etykiety, podpowiedzi i oznaczenia`,
				children: [d.jsx(p, { children: d.jsxs(`ul`, { children: [
					d.jsx(`li`, { children: `Każde pole ma widoczną etykietę nad sobą. Tekst zastępczy jest przykładem, nigdy etykietą: znika podczas pisania.` }),
					d.jsxs(`li`, { children: [
						`Oznacz mniejszą grupę. Gdy większość pól jest wymagana, oznaczaj opcjonalne przez `,
						d.jsx(`code`, { children: `optionalLabel` }),
						`; w przeciwnym razie oznaczaj wymagane. `,
						d.jsx(`code`, { children: `requiredLabel` }),
						` zastępuje gwiazdkę słowem.`
					] }),
					d.jsxs(`li`, { children: [
						`Zasady umieszczaj w `,
						d.jsx(`code`, { children: `description` }),
						`. Jest powiązany z polem, więc czytnik ekranu odczytuje go po etykiecie.`
					] }),
					d.jsxs(`li`, { children: [
						`Użyj `,
						d.jsx(`code`, { children: `status` }),
						` dla dobrych wiadomości i podpowiedzi, które pojawiają się podczas pisania, takich jak „Nazwa jest wolna”, w tonie ok, info lub warn.`
					] })
				] }) }), d.jsx(n, {
					good: d.jsx(t, {
						label: `Project name`,
						description: `Up to 80 characters. You can change it later.`
					}),
					goodText: `Podaj zasadę, zanim można ją złamać.`,
					bad: d.jsx(`input`, {
						className: `sk-input w-full`,
						"aria-label": `Project name`,
						placeholder: `Project name (max 80)`
					}),
					badText: `Ukryj etykietę i zasadę w tekście zastępczym, który znika po pierwszym klawiszu.`
				})]
			}),
			d.jsxs(u, {
				id: `input-purpose`,
				title: `Typy i autocomplete`,
				children: [d.jsx(p, { children: d.jsx(`p`, { children: `Właściwy typ daje właściwą klawiaturę na telefonach, a autocomplete pozwala przeglądarkom i menedżerom haseł wypełnić pole, czego WCAG wymaga dla danych osobowych.` }) }), d.jsxs(f, {
					label: `Typy pól i wartości autocomplete`,
					children: [
						d.jsx(`caption`, {
							className: `sr-only`,
							children: `Typowe pola z ich typem i wartością autocomplete`
						}),
						d.jsx(`thead`, { children: d.jsxs(`tr`, { children: [
							d.jsx(`th`, {
								scope: `col`,
								children: `Pole`
							}),
							d.jsx(`th`, {
								scope: `col`,
								children: `type`
							}),
							d.jsx(`th`, {
								scope: `col`,
								children: `autoComplete`
							})
						] }) }),
						d.jsx(`tbody`, { children: a.map(([t, f, i]) => d.jsxs(`tr`, { children: [
							d.jsx(`th`, {
								scope: `row`,
								className: `font-medium`,
								children: t
							}),
							d.jsx(`td`, { children: d.jsx(`code`, { children: f }) }),
							d.jsx(`td`, { children: d.jsx(`code`, { children: i }) })
						] }, t)) })
					]
				})]
			}),
			d.jsx(u, {
				id: `layout`,
				title: `Układ od 320 px`,
				children: d.jsx(p, { children: d.jsxs(`ul`, { children: [
					d.jsx(`li`, { children: `Jedna kolumna, co najwyżej około 32 rem szerokości. Oko porusza się w dół, a nie zygzakiem.` }),
					d.jsxs(`li`, { children: [
						`Dwa pola dzielą rząd tylko wtedy, gdy należą do siebie i są krótkie, na przykład kod pocztowy i miasto, i tylko od breakpointu `,
						d.jsx(`code`, { children: `sm` }),
						` w górę.`
					] }),
					d.jsxs(`li`, { children: [
						`Grupuj powiązane pola w `,
						d.jsx(`code`, { children: `fieldset` }),
						` z `,
						d.jsx(`code`, { children: `legend` }),
						` albo użyj CheckboxGroup i RadioGroup, które robią to za ciebie.`
					] }),
					d.jsx(`li`, { children: `FormActions stawia główny przycisk na końcu na szerokich ekranach, a na wąskich układa przyciski w stos na pełną szerokość, z głównym na górze.` }),
					d.jsxs(`li`, { children: [
						`Długi formularz trzyma swoje przyciski w widoku przez `,
						d.jsx(`code`, { children: `sticky` }),
						`.`
					] })
				] }) })
			}),
			d.jsx(u, {
				id: `density`,
				title: `Gęstość w formularzach`,
				children: d.jsx(p, { children: d.jsx(`p`, { children: `Formularze w sieci zachowują standardową gęstość: kontrolki 36 px i miejsce między polami. Zwarta gęstość jest dla narzędzi desktopowych, gdzie wiele ustawień mieści się na jednym ekranie. Obie utrzymują cele powyżej 24 px, a tekst pól zostaje na 16 px na telefonach, aby iOS nie powiększał widoku.` }) })
			})
		]
	});
}
export { m as FormsPatternPl };
