import { r, t } from "./lightbox.gallery.BiZ9_T9l.js";
import { d, f, i, n, p, r as c, s, t as l, u } from "./doc.BrzFd5Td.js";
import { g as a } from "./useOverflow.B66oVrUV.js";
var e = a(), o = [
	[
		`Close`,
		`Close button, Escape, a click on the backdrop`,
		`Focus returns to the image that was opened`
	],
	[
		`Zoom`,
		`Plus and minus buttons, + and - keys, the wheel, a pinch, a double click or double tap`,
		`Zero or the reset button returns to the whole picture`
	],
	[
		`Pan`,
		`Drag, or the arrow keys, while zoomed in`,
		`The picture cannot leave the screen`
	],
	[
		`Previous and next`,
		`Arrow buttons, the left and right arrow keys, a swipe on a phone`,
		`Home and End go to the first and last picture`
	],
	[
		`Jump`,
		`The thumbnail row at the bottom`,
		`The current thumbnail is marked with aria-current`
	]
];
function m() {
	return e.jsxs(c, { children: [
		e.jsx(s, {
			eyebrow: `Patterns`,
			title: `Images and the lightbox`,
			lead: `A content image on any Skribly page opens large in a dialog. A reader can zoom into a screenshot, move through a group of them and get back to the page exactly where they were. The same look comes from one React component and one small script.`
		}),
		e.jsx(u, {
			id: `choose`,
			title: `Which one to use`,
			children: e.jsx(p, { children: e.jsxs(`ul`, { children: [e.jsxs(`li`, { children: [
				e.jsx(`strong`, { children: `A plain page or an Astro site.` }),
				` Do nothing: the site kit script enhances every content image in `,
				e.jsx(`code`, { children: `main` }),
				` by itself.`
			] }), e.jsxs(`li`, { children: [
				e.jsx(`strong`, { children: `A React app.` }),
				` Use `,
				e.jsx(`code`, { children: `Lightbox` }),
				` and keep the open state and the index yourself.`
			] })] }) })
		}),
		e.jsxs(u, {
			id: `site-kit`,
			title: `In a site: nothing to write`,
			children: [e.jsxs(p, { children: [
				e.jsxs(`p`, { children: [
					e.jsx(`code`, { children: `PageLayout` }),
					` includes the script. It turns an image in `,
					e.jsx(`code`, { children: `main` }),
					` into a button that opens the dialog, with the alt text in its name.`
				] }),
				e.jsxs(`ul`, { children: [
					e.jsx(`li`, { children: `Figures that share one parent open as a group.` }),
					e.jsxs(`li`, { children: [e.jsx(`code`, { children: `data-sk-lightbox-group` }), ` on any element groups the images inside it.`] }),
					e.jsxs(`li`, { children: [e.jsx(`code`, { children: `data-sk-full` }), ` on an image names a larger file than the one shown.`] })
				] }),
				e.jsx(`p`, { children: `The script leaves these alone, and so does the attribute below:` }),
				e.jsxs(`ul`, { children: [
					e.jsx(`li`, { children: `images inside a link or a button, since they already do something;` }),
					e.jsx(`li`, { children: `decorative images with an empty alt, and the header, footer and navigation;` }),
					e.jsxs(`li`, { children: [
						`anything inside, or marked with, `,
						e.jsx(`code`, { children: `data-sk-lightbox="off"` }),
						`.`
					] })
				] })
			] }), e.jsx(i, {
				label: `Markup`,
				language: `html`,
				code: `<figure>
  <img src="/shots/editor.webp" alt="The editor with a draft open" />
  <figcaption>The editor</figcaption>
</figure>

<img src="/logo-wall.webp" alt="Logos" data-sk-lightbox="off" />`,
				children: e.jsx(`p`, {
					className: `text-body text-muted`,
					children: `The first image opens in the lightbox; the second one does not.`
				})
			})]
		}),
		e.jsxs(u, {
			id: `react`,
			title: `In React`,
			children: [e.jsx(i, {
				label: `Lightbox`,
				code: `<Lightbox images={images} index={index} onIndexChange={setIndex} isOpen={open} onOpenChange={setOpen} labels={labels} />`,
				children: e.jsx(t, { images: r })
			}), e.jsx(p, { children: e.jsx(`p`, { children: `Every word is a label, including the position and the names of the thumbnails, so the app keeps its own language files.` }) })]
		}),
		e.jsx(u, {
			id: `controls`,
			title: `Controls`,
			children: e.jsxs(f, {
				label: `Lightbox controls`,
				children: [
					e.jsx(`caption`, {
						className: `sr-only`,
						children: `What a reader does, how, and what follows`
					}),
					e.jsx(`thead`, { children: e.jsxs(`tr`, { children: [
						e.jsx(`th`, {
							scope: `col`,
							children: `Action`
						}),
						e.jsx(`th`, {
							scope: `col`,
							children: `How`
						}),
						e.jsx(`th`, {
							scope: `col`,
							children: `Note`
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
			title: `Writing the alt text`,
			children: e.jsx(d, {
				title: `The picture is what the reader sees`,
				children: e.jsx(n, {
					good: e.jsx(l, { code: `alt="The editor with a draft open and the outline on the left"` }),
					bad: e.jsx(l, { code: `alt="screenshot"` }),
					goodText: `Say what the picture shows. The dialog repeats it as its name for the picture.`,
					badText: `A word that names the file type tells nothing, and a caption cannot replace it.`
				})
			})
		}),
		e.jsx(u, {
			id: `accessibility`,
			title: `Accessibility`,
			children: e.jsxs(p, { children: [e.jsxs(`ul`, { children: [
				e.jsx(`li`, { children: `A modal dialog with a name; focus starts on Close, stays inside and returns to the image.` }),
				e.jsx(`li`, { children: `Every control is a button with a name, and the zoom and arrows work from the keyboard.` }),
				e.jsx(`li`, { children: `The position is announced politely when it changes.` }),
				e.jsx(`li`, { children: `The dialog uses the theme tokens, so it is right in the three themes and in forced colours.` }),
				e.jsx(`li`, { children: `With reduced motion, the fade and the zoom animation drop out.` })
			] }), e.jsx(`p`, { children: `Built to WCAG 2.2 AA as a target.` })] })
		})
	] });
}
export { m as ImagesPattern, o as controls };
