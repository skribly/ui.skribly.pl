import { r, t } from "./lightbox.gallery.BiZ9_T9l.js";
import { d, f, i, n, p, r as c, s, t as l, u } from "./doc.BrzFd5Td.js";
import { g as a } from "./useOverflow.B66oVrUV.js";
var e = a(), o = [
	[
		`Zamknięcie`,
		`Przycisk zamknięcia, Escape, kliknięcie tła`,
		`Fokus wraca na obraz, który otworzono`
	],
	[
		`Powiększenie`,
		`Przyciski plus i minus, klawisze + i -, kółko myszy, szczypnięcie, dwukrotne kliknięcie lub dotknięcie`,
		`Zero albo przycisk zerowania wraca do całego obrazu`
	],
	[
		`Przesuwanie`,
		`Przeciąganie albo klawisze strzałek przy powiększeniu`,
		`Obraz nie opuści ekranu`
	],
	[
		`Poprzedni i następny`,
		`Przyciski ze strzałkami, klawisze strzałek w lewo i w prawo, machnięcie na telefonie`,
		`Home i End przechodzą do pierwszego i ostatniego obrazu`
	],
	[
		`Skok`,
		`Rząd miniatur na dole`,
		`Bieżąca miniatura ma aria-current`
	]
];
function m() {
	return e.jsxs(c, {
		lang: `pl`,
		children: [
			e.jsx(s, {
				eyebrow: `Wzorce`,
				title: `Obrazy i lightbox`,
				lead: `Obraz z treści każdej strony Skribly otwiera się duży w oknie. Czytelnik może przybliżyć zrzut ekranu, przejść po grupie takich obrazów i wrócić na stronę dokładnie tam, gdzie był. Ten sam wygląd daje jeden komponent Reacta i jeden mały skrypt.`
			}),
			e.jsx(u, {
				id: `choose`,
				title: `Co wybrać`,
				children: e.jsx(p, { children: e.jsxs(`ul`, { children: [e.jsxs(`li`, { children: [
					e.jsx(`strong`, { children: `Zwykła strona albo strona w Astro.` }),
					` Nic nie rób: skrypt zestawu witryn sam obejmuje każdy obraz z treści w `,
					e.jsx(`code`, { children: `main` }),
					`.`
				] }), e.jsxs(`li`, { children: [
					e.jsx(`strong`, { children: `Aplikacja w Reakcie.` }),
					` Użyj `,
					e.jsx(`code`, { children: `Lightbox` }),
					` i sam trzymaj stan otwarcia oraz numer obrazu.`
				] })] }) })
			}),
			e.jsxs(u, {
				id: `site-kit`,
				title: `Na stronie: nic do napisania`,
				children: [e.jsxs(p, { children: [
					e.jsxs(`p`, { children: [
						e.jsx(`code`, { children: `PageLayout` }),
						` dołącza skrypt. Zamienia on obraz w `,
						e.jsx(`code`, { children: `main` }),
						` w przycisk otwierający okno, z tekstem alternatywnym w nazwie.`
					] }),
					e.jsxs(`ul`, { children: [
						e.jsx(`li`, { children: `Figury o wspólnym rodzicu otwierają się jako grupa.` }),
						e.jsxs(`li`, { children: [e.jsx(`code`, { children: `data-sk-lightbox-group` }), ` na dowolnym elemencie grupuje obrazy w środku.`] }),
						e.jsxs(`li`, { children: [e.jsx(`code`, { children: `data-sk-full` }), ` na obrazie wskazuje większy plik niż pokazany.`] })
					] }),
					e.jsx(`p`, { children: `Skrypt pomija te obrazy, tak samo jak atrybut poniżej:` }),
					e.jsxs(`ul`, { children: [
						e.jsx(`li`, { children: `obrazy w linku lub przycisku, bo już coś robią;` }),
						e.jsx(`li`, { children: `obrazy ozdobne z pustym alt oraz nagłówek, stopkę i nawigację;` }),
						e.jsxs(`li`, { children: [
							`wszystko w `,
							e.jsx(`code`, { children: `data-sk-lightbox="off"` }),
							` lub z tym atrybutem.`
						] })
					] })
				] }), e.jsx(i, {
					label: `Znacznik`,
					language: `html`,
					code: `<figure>
  <img src="/shots/editor.webp" alt="Edytor z otwartym szkicem" />
  <figcaption>Edytor</figcaption>
</figure>

<img src="/logo-wall.webp" alt="Logotypy" data-sk-lightbox="off" />`,
					children: e.jsx(`p`, {
						className: `text-body text-muted`,
						children: `Pierwszy obraz otwiera się w lightboxie, drugi nie.`
					})
				})]
			}),
			e.jsxs(u, {
				id: `react`,
				title: `W Reakcie`,
				children: [e.jsx(i, {
					label: `Lightbox`,
					code: `<Lightbox images={images} index={index} onIndexChange={setIndex} isOpen={open} onOpenChange={setOpen} labels={labels} />`,
					children: e.jsx(t, { images: r })
				}), e.jsx(p, { children: e.jsx(`p`, { children: `Każdy tekst jest etykietą, także pozycja i nazwy miniatur, więc aplikacja zachowuje własne pliki językowe.` }) })]
			}),
			e.jsx(u, {
				id: `controls`,
				title: `Sterowanie`,
				children: e.jsxs(f, {
					label: `Sterowanie lightboxem`,
					children: [
						e.jsx(`caption`, {
							className: `sr-only`,
							children: `Co robi czytelnik, jak i co z tego wynika`
						}),
						e.jsx(`thead`, { children: e.jsxs(`tr`, { children: [
							e.jsx(`th`, {
								scope: `col`,
								children: `Czynność`
							}),
							e.jsx(`th`, {
								scope: `col`,
								children: `Jak`
							}),
							e.jsx(`th`, {
								scope: `col`,
								children: `Uwaga`
							})
						] }) }),
						e.jsx(`tbody`, { children: o.map(([r, t, d]) => e.jsxs(`tr`, { children: [
							e.jsx(`th`, {
								scope: `row`,
								className: `font-semibold whitespace-nowrap`,
								children: r
							}),
							e.jsx(`td`, { children: t }),
							e.jsx(`td`, { children: d })
						] }, r)) })
					]
				})
			}),
			e.jsx(u, {
				id: `writing`,
				title: `Pisanie tekstu alternatywnego`,
				children: e.jsx(d, {
					title: `Obraz jest tym, co widzi czytelnik`,
					children: e.jsx(n, {
						good: e.jsx(l, { code: `alt="Edytor z otwartym szkicem i spisem treści po lewej"` }),
						bad: e.jsx(l, { code: `alt="zrzut ekranu"` }),
						goodText: `Napisz, co pokazuje obraz. Okno powtarza to jako nazwę obrazu.`,
						badText: `Słowo nazywające typ pliku nic nie mówi, a podpis go nie zastąpi.`
					})
				})
			}),
			e.jsx(u, {
				id: `accessibility`,
				title: `Dostępność`,
				children: e.jsxs(p, { children: [e.jsxs(`ul`, { children: [
					e.jsx(`li`, { children: `Okno modalne z nazwą; fokus zaczyna na przycisku zamknięcia, zostaje w środku i wraca na obraz.` }),
					e.jsx(`li`, { children: `Każde sterowanie to przycisk z nazwą, a powiększanie i strzałki działają z klawiatury.` }),
					e.jsx(`li`, { children: `Pozycja jest odczytywana uprzejmie, gdy się zmienia.` }),
					e.jsx(`li`, { children: `Okno używa tokenów motywu, więc jest poprawne w trzech motywach i w wymuszonych kolorach.` }),
					e.jsx(`li`, { children: `Przy ograniczonym ruchu zanikają rozjaśnienie i animacja powiększenia.` })
				] }), e.jsx(`p`, { children: `Budowane z celem WCAG 2.2 AA.` })] })
			})
		]
	});
}
export { m as ImagesPatternPl };
