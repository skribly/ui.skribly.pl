import { n as e, r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { a, b, y } from "./doc.BrzFd5Td.js";
import { t } from "./Button.BowyvRdH.js";
import { n as s, r as c, t as l } from "./OutputBox.CIqen3Ul.js";
import { t as u } from "./Group.Bu8pTxgc.js";
import { $, _, d, g, i, n as m } from "./useOverflow.B66oVrUV.js";
import { t as f } from "./IconButton.BjJkKtVw.js";
import { t as v } from "./LinkButton.C4vVk47F.js";
import { t as ee } from "./ToggleButton.D_-IBl54.js";
import { t as te } from "./Spinner.Cij0fbA4.js";
import { t as ne } from "./safeUrl.OLiFaaCH.js";
import { t as o } from "./Segmented.iRyBeQZG.js";
import { t as h } from "./TerminalScreen.D8FPvRr7.js";
var x = r(n(), 1), S = g(), C = {
	phone: {
		width: 390,
		height: 844
	},
	tablet: {
		width: 768,
		height: 1024
	},
	desktop: {
		width: 1280,
		height: 800
	}
}, w = {
	phone: `device.phone`,
	tablet: `device.tablet`,
	desktop: `device.desktop`,
	fit: `layout.panel`
}, T = [
	`phone`,
	`tablet`,
	`desktop`,
	`fit`
], re = [
	.5,
	.75,
	1
], E = [`http`, `https`], ie = () => () => void 0, D = () => window.location.origin, ae = () => null;
function O({ src: e, title: r, labels: n, device: a, defaultDevice: b = `fit`, onDeviceChange: y, zoom: t, defaultZoom: s = 1, onZoomChange: c, zoomLevels: l = re, sandbox: g = `allow-scripts allow-same-origin allow-forms`, frameRef: m, onLoad: h, toolbarEnd: O, className: k }) {
	let { locale: A } = $(), j = ne(e, E) || null, M = x.useSyncExternalStore(ie, D, ae), N = j && M ? function(e, r, n) {
		let a = e.split(/\s+/).filter(Boolean), b = (e) => a.some((r) => r.toLowerCase() === e);
		if (!b(`allow-scripts`) || !b(`allow-same-origin`)) return e;
		let y = null;
		try {
			y = new URL(r, `${n}/`).origin;
		} catch {
			y = null;
		}
		return y !== null && y !== n ? e : a.filter((e) => e.toLowerCase() !== `allow-same-origin`).join(` `);
	}(g, j, M) : null, [P, F] = x.useState(b), [I, L] = x.useState(s), [R, z] = x.useState(!1), [B, V] = x.useState(0), [H, U] = x.useState(null), W = a ?? P, G = t ?? I, K = W === `fit`, q = `${B}:${e}`, J = j !== null && H !== q, oe = x.useCallback((e) => {
		F(e), y?.(e);
	}, [y]), se = x.useCallback((e) => {
		let r = Number(e);
		L(r), c?.(r);
	}, [c]), Y = x.useCallback(() => V((e) => e + 1), []), ce = x.useMemo(() => ({
		role: `region`,
		"aria-label": r,
		tabIndex: 0
	}), [r]), le = x.useCallback(() => {
		U(q), h?.();
	}, [q, h]), X = x.useMemo(() => new Intl.NumberFormat(A, { style: `percent` }), [A]), ue = x.useMemo(() => T.map((e) => ({
		value: e,
		label: S.jsx(`span`, {
			className: `max-md:sr-only`,
			children: n[e]
		}),
		icon: S.jsx(d, {
			name: w[e],
			"aria-hidden": !0
		}),
		ariaLabel: n[e]
	})), [n]), de = x.useMemo(() => l.map((e) => ({
		value: String(e),
		label: X.format(e)
	})), [l, X]), Z = K ? null : C[W], Q = Z ? R ? Z.height : Z.width : null, p = Z ? R ? Z.width : Z.height : null, et = x.useMemo(() => Q && p ? {
		width: Q * G,
		height: p * G
	} : {
		width: `100%`,
		height: `100%`
	}, [
		Q,
		p,
		G
	]), tt = x.useMemo(() => ({
		width: Q ?? `${100 / G}%`,
		height: p ?? `${100 / G}%`,
		transform: `scale(${G})`
	}), [
		Q,
		p,
		G
	]);
	return S.jsxs(`div`, {
		className: _(`flex h-full min-h-80 w-full min-w-0 flex-col overflow-hidden`, k),
		children: [S.jsxs(u, {
			"aria-label": n.toolbar,
			className: `flex flex-wrap items-center gap-2 border-b border-border bg-surface px-2 py-1.5`,
			children: [
				S.jsx(o, {
					size: `sm`,
					label: n.device,
					options: ue,
					value: W,
					onChange: oe
				}),
				S.jsx(o, {
					size: `sm`,
					label: n.zoom,
					options: de,
					value: String(G),
					onChange: se
				}),
				S.jsx(ee, {
					size: `sm`,
					variant: `ghost`,
					isSelected: R,
					onChange: z,
					isDisabled: K,
					children: n.rotate
				}),
				S.jsx(`input`, {
					readOnly: !0,
					value: e,
					"aria-label": n.address,
					className: `h-control-sm min-w-32 flex-1 truncate rounded-md border border-border bg-sunken px-2 font-mono text-caption text-fg`
				}),
				S.jsx(f, {
					size: `sm`,
					label: n.reload,
					onPress: Y,
					isDisabled: !j,
					children: S.jsx(d, {
						name: `action.refresh`,
						"aria-hidden": !0
					})
				}),
				j ? S.jsx(v, {
					size: `sm`,
					variant: `ghost`,
					href: j,
					target: `_blank`,
					...n.newTab ? { newTabLabel: n.newTab } : {},
					children: n.openInNewTab
				}) : null,
				O
			]
		}), S.jsxs(`div`, {
			...ce,
			"aria-busy": J || void 0,
			className: _(`relative min-h-0 flex-1 overflow-auto bg-sunken`, !K && `p-4`),
			children: [j ? S.jsx(`div`, {
				style: et,
				className: _(`relative overflow-hidden`, !K && `mx-auto rounded-md border border-border shadow-sm`),
				children: N === null ? null : S.jsx(`iframe`, {
					ref: m,
					src: j,
					title: r,
					sandbox: N,
					onLoad: le,
					"data-device": W,
					style: tt,
					className: `absolute top-0 left-0 origin-top-left border-0 bg-bg`
				}, q)
			}) : S.jsx(`div`, {
				className: `p-4`,
				children: S.jsx(i, {
					tone: `warn`,
					title: n.refused,
					live: `polite`
				})
			}), J ? S.jsx(`div`, {
				className: `absolute inset-0 flex items-center justify-center bg-sunken/70`,
				children: S.jsx(te, {
					label: n.loading,
					showLabel: !0
				})
			}) : null]
		})]
	});
}
function k({ text: e, label: r, prompt: n, copyLabel: a, copiedLabel: y, copyFailedLabel: t, copyText: s, className: c, ...l }) {
	let u = x.useId();
	return S.jsxs(`div`, {
		...l,
		...r === void 0 ? {} : {
			role: `group`,
			"aria-labelledby": u
		},
		className: _(`flex min-w-0 flex-col gap-1`, c),
		children: [r === void 0 ? null : S.jsx(`span`, {
			id: u,
			className: `text-caption text-muted`,
			children: r
		}), S.jsxs(`div`, {
			className: `flex min-w-0 items-start gap-2 rounded-md border border-border bg-sunken py-0.5 ps-3 pe-0.5`,
			children: [S.jsxs(`code`, {
				translate: `no`,
				className: `min-w-0 flex-1 py-1.5 font-mono text-caption leading-5 whitespace-pre-wrap text-fg [overflow-wrap:anywhere]`,
				children: [n === void 0 ? null : S.jsx(`span`, {
					"aria-hidden": !0,
					className: `me-2 text-muted select-none`,
					children: n
				}), e]
			}), S.jsx(b, {
				text: e,
				copyLabel: a,
				copiedLabel: y,
				copyFailedLabel: t,
				...s === void 0 ? {} : { copyText: s },
				iconOnly: !0
			})]
		})]
	});
}
var A = e({ default: () => z }), j = `## Release notes

The agent now **resumes** a chat from its session, so it remembers earlier answers. See the [changelog](https://skribly.pl) for details.

- [x] Resume chats after a restart
- [ ] Attach images by pasting
- Work in a remote folder over \`ssh -t\`

> Raw HTML such as <script>alert(1)<\/script> is shown as text.

| Shortcut | Action |
| --- | --- |
| Enter | Send |
| Shift+Enter | New line |

\`\`\`bash
npm install @skribly/ui
\`\`\`
`, M = `import { Button } from '@skribly/ui/actions'

export function Save({ onSave }: { onSave: () => void }) {
  return <Button onPress={onSave}>Save</Button>
}`, N = `added 214 packages, and audited 215 packages in 4s

38 packages are looking for funding
  run \`npm fund\` for details

1 moderate severity vulnerability
To address it, run: npm audit fix`, P = [
	`\x1B[32m✔\x1B[0m Read src/content/Markdown.tsx`,
	`\x1B[32m✔\x1B[0m Edit src/content/Markdown.tsx (+12 −3)`,
	`\x1B[33m●\x1B[0m Running npm test …`,
	``,
	` ✓ src/content/Markdown.test.tsx (6 tests) 41ms`,
	` ✓ src/content/CodeBlock.test.tsx (4 tests) 38ms`,
	``,
	` Test Files  2 passed (2)`,
	`      Tests  10 passed (10)`,
	``,
	`> `
];
function F() {
	let [e, r] = x.useState(`**Bold**, _italic_ and a list:

- one
- two`), [n, a] = x.useState(!1), b = n && e.trim() === ``;
	return S.jsxs(`div`, {
		className: `flex flex-col gap-6`,
		children: [S.jsx(s, {
			label: `Description`,
			writeLabel: `Write`,
			previewLabel: `Preview`,
			emptyPreview: `Nothing to preview yet.`,
			description: `Markdown is supported: **bold**, lists, links and code.`,
			value: e,
			onChange: r,
			onBlur: () => a(!0),
			isRequired: !0,
			isInvalid: b,
			errorMessage: `Enter a description before you save.`
		}), S.jsx(s, {
			label: `Notes (disabled)`,
			writeLabel: `Write`,
			previewLabel: `Preview`,
			emptyPreview: `Nothing to preview yet.`,
			defaultValue: `Locked while the task runs.`,
			rows: 3,
			isDisabled: !0
		})]
	});
}
function I() {
	let [e, r] = x.useState(!1);
	return S.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [
			S.jsx(l, {
				label: `Install output`,
				title: `npm install`,
				text: N,
				status: {
					tone: `warn`,
					label: `Finished with a warning`
				}
			}),
			S.jsx(l, {
				label: `Build output`,
				title: `npm run build`,
				text: e ? `vite v8.3.6 building for production…
transforming (214) src/index.ts` : `Build failed: Cannot find module "./Missing.js".`,
				isRunning: e,
				runningLabel: `Running`,
				status: {
					tone: `danger`,
					label: `Failed`
				}
			}),
			S.jsx(l, {
				label: `Test output`,
				text: ``,
				emptyText: `No output yet.`,
				maxLines: 3
			}),
			S.jsx(t, {
				variant: `outline`,
				size: `sm`,
				className: `self-start`,
				onPress: () => r((e) => !e),
				children: e ? `Show the result` : `Show it running`
			})
		]
	});
}
var L = {
	en: {
		title: `Preview of the page`,
		src: `/preview/opening-hours.html`,
		labels: {
			toolbar: `Preview tools`,
			device: `Device`,
			phone: `Phone`,
			tablet: `Tablet`,
			desktop: `Desktop`,
			fit: `Fit`,
			zoom: `Zoom`,
			rotate: `Rotate`,
			reload: `Reload the preview`,
			openInNewTab: `Open`,
			newTab: `opens in a new tab`,
			address: `Address of the preview`,
			loading: `Loading the preview`,
			refused: `This address cannot be shown in the preview. Use an http or https address.`
		}
	},
	pl: {
		title: `Podgląd strony`,
		src: `/preview/godziny-otwarcia.html`,
		labels: {
			toolbar: `Narzędzia podglądu`,
			device: `Urządzenie`,
			phone: `Telefon`,
			tablet: `Tablet`,
			desktop: `Komputer`,
			fit: `Dopasuj`,
			zoom: `Powiększenie`,
			rotate: `Obróć`,
			reload: `Odśwież podgląd`,
			openInNewTab: `Otwórz`,
			newTab: `otwiera się w nowej karcie`,
			address: `Adres podglądu`,
			loading: `Wczytywanie podglądu`,
			refused: `Tego adresu nie da się pokazać w podglądzie. Użyj adresu http albo https.`
		}
	}
};
function R() {
	let e = L[x.useContext(a) === `pl` ? `pl` : `en`];
	return S.jsx(`div`, {
		className: `h-[32rem] overflow-hidden rounded-lg border border-border`,
		children: S.jsx(O, {
			src: e.src,
			title: e.title,
			labels: e.labels,
			defaultDevice: `phone`,
			defaultZoom: .75
		})
	});
}
var z = {
	title: `Content`,
	status: `stable`,
	description: `Text people read: rendered Markdown, a write-and-preview field, code with a copy button, single commands, program output, a still terminal screen and the live preview of a page. Code and output scroll inside their own box, so the page never scrolls sideways.`,
	pl: {
		title: `Treść`,
		description: `Tekst, który ludzie czytają: renderowany Markdown, pole do pisania z podglądem, kod z przyciskiem kopiowania, pojedyncze polecenia, wyjście programu, nieruchomy ekran terminala i podgląd strony na żywo. Kod i wyjście przewijają się we własnym polu, więc strona nigdy nie przewija się na boki.`
	},
	demos: [
		{
			name: `Markdown`,
			components: [`Markdown`],
			description: `Renders Markdown from a user, a tracker or an agent as safe HTML. It runs on the server too, with no DOM, so pick it for any stored Markdown text.`,
			usage: `<Markdown text={issue.description} headingOffset={2} tableLabel="Table" />`,
			accessibility: `Raw HTML is shown as text and only http, https, mailto, tel and relative links are kept. headingOffset keeps the heading outline under the page heading. Task items are read-only checkboxes named by their text. Tables and code blocks scroll in their own box, which takes keyboard focus.`,
			pl: {
				description: `Renderuje Markdown od użytkownika, z trackera albo od agenta jako bezpieczny HTML. Działa też na serwerze, bez DOM, więc wybierz go dla każdego zapisanego tekstu w Markdownie.`,
				accessibility: `Surowy HTML jest pokazywany jako tekst, a zachowywane są tylko linki http, https, mailto, tel i względne. headingOffset utrzymuje strukturę nagłówków pod nagłówkiem strony. Zadania są polami wyboru tylko do odczytu, nazwanymi swoim tekstem. Tabele i bloki kodu przewijają się we własnym polu, które przyjmuje fokus z klawiatury.`
			},
			render: () => S.jsx(c, {
				text: j,
				headingOffset: 2,
				tableLabel: `Shortcuts`
			})
		},
		{
			name: `Prose`,
			components: [`Prose`],
			description: `Gives plain HTML the reading styles of Skribly. Pick it for long text written in JSX or HTML from your own source; use Markdown for Markdown.`,
			usage: `<Prose size="lg">
  <h2>Getting started</h2>
  <p>Install the app and add a project.</p>
</Prose>`,
			accessibility: `Styles only, so the HTML inside keeps its own meaning. Links are underlined, not told by colour alone. Long words and addresses wrap, so the text reflows at 400% zoom.`,
			pl: {
				description: `Nadaje zwykłemu HTML style czytania Skribly. Wybierz go dla długiego tekstu napisanego w JSX lub HTML z własnego źródła; dla Markdowna użyj Markdown.`,
				accessibility: `Tylko style, więc HTML w środku zachowuje własne znaczenie. Linki są podkreślone, a nie wyróżnione samym kolorem. Długie słowa i adresy się zawijają, więc tekst układa się przy powiększeniu 400%.`
			},
			render: () => S.jsxs(m, { children: [
				S.jsx(`h3`, { children: `Getting started` }),
				S.jsxs(`p`, { children: [
					`Install the app, add a project folder and pick an agent. Press `,
					S.jsx(`kbd`, { children: `Ctrl` }),
					` + `,
					S.jsx(`kbd`, { children: `K` }),
					` to open the command menu, or read the `,
					S.jsx(`a`, {
						href: `#content`,
						children: `guide`
					}),
					`.`
				] }),
				S.jsxs(`ol`, { children: [S.jsx(`li`, { children: `Add a project.` }), S.jsxs(`li`, { children: [
					`Start a chat with `,
					S.jsx(`code`, { children: `/new` }),
					`.`
				] })] }),
				S.jsx(`p`, { children: `A very long address wraps instead of stretching the page: https://skribly.pl/docs/agents/configuration/remote-folders-over-ssh` })
			] })
		},
		{
			name: `MarkdownField`,
			components: [`MarkdownField`],
			description: `A text area for Markdown with a preview tab, for descriptions and comments. Pick it when the text will be shown rendered; use a plain TextField for short values.`,
			usage: `<MarkdownField
  label="Description"
  writeLabel="Write"
  previewLabel="Preview"
  emptyPreview="Nothing to preview yet."
  value={text}
  onChange={setText}
  isInvalid={!text}
  errorMessage="Enter a description."
/>`,
			accessibility: `The label names the text area and the tab list. Arrow keys move between Write and Preview, and the text stays when you switch. The description and the error are linked with aria-describedby, and aria-invalid is set. The open tab is marked by shape, not only colour, and stays visible in forced colours.`,
			pl: {
				description: `Pole tekstowe dla Markdowna z kartą podglądu, do opisów i komentarzy. Wybierz je, gdy tekst będzie pokazywany po wyrenderowaniu; dla krótkich wartości użyj zwykłego TextField.`,
				accessibility: `Etykieta nazywa pole tekstowe i listę kart. Klawisze strzałek przechodzą między kartami Write i Preview, a tekst zostaje po przełączeniu. Opis i błąd są powiązane przez aria-describedby, a ustawione jest aria-invalid. Otwarta karta jest oznaczona kształtem, nie tylko kolorem, i pozostaje widoczna w trybie wymuszonych kolorów.`
			},
			render: () => S.jsx(F, {})
		},
		{
			name: `CodeBlock`,
			components: [`CodeBlock`],
			description: `Shows a block of code with an optional file name, language tag, line numbers and copy button. Pick Snippet for a single command.`,
			usage: `<CodeBlock
  code={source}
  label="Example: Save button"
  title="Save.tsx"
  language="tsx"
  copyLabel="Copy"
  copiedLabel="Copied"
  copyFailedLabel="Could not copy"
/>`,
			accessibility: `The code area is a named group in the tab order, so keyboard users can scroll it. Line numbers are hidden from screen readers and from selection. The copy result shows as an icon and a word, and a polite status region reads it out. It stays while the pointer or focus is on the button.`,
			pl: {
				description: `Pokazuje blok kodu z opcjonalną nazwą pliku, znacznikiem języka, numerami linii i przyciskiem kopiowania. Dla pojedynczego polecenia wybierz Snippet.`,
				accessibility: `Obszar kodu jest nazwaną grupą w kolejności klawisza Tab, więc użytkownicy klawiatury mogą go przewijać. Numery linii są ukryte przed czytnikami ekranu i przed zaznaczaniem. Wynik kopiowania jest pokazany jako ikona i słowo, a region statusu typu polite odczytuje go na głos. Zostaje widoczny, dopóki wskaźnik lub fokus jest na przycisku.`
			},
			render: () => S.jsxs(`div`, {
				className: `flex flex-col gap-3`,
				children: [S.jsx(y, {
					code: M,
					label: `Example: Save button`,
					title: `src/Save.tsx`,
					language: `tsx`,
					copyLabel: `Copy`,
					copiedLabel: `Copied`,
					copyFailedLabel: `Could not copy`,
					showLineNumbers: !0
				}), S.jsx(y, {
					code: `const message = "A long line that wraps instead of scrolling, because wrap is set on this block, which suits prose-like logs."`,
					label: `Example: wrapped line`,
					wrap: !0
				})]
			})
		},
		{
			name: `Snippet`,
			components: [`Snippet`],
			description: `One command or key with a copy button, such as an install line. The text wraps, so it fits a phone screen.`,
			usage: `<Snippet
  label="Run in the project folder"
  prompt="$"
  text="npx skills add skribly/agent-skills"
  copyLabel="Copy command"
  copiedLabel="Copied"
  copyFailedLabel="Could not copy"
/>`,
			accessibility: `The caption names the group. The prompt sign is hidden from screen readers and left out of the copy. The icon button has its own name, and the result is read out by a polite status region.`,
			pl: {
				description: `Jedno polecenie albo klawisz z przyciskiem kopiowania, na przykład linia instalacji. Tekst się zawija, więc mieści się na ekranie telefonu.`,
				accessibility: `Podpis nazywa grupę. Znak zachęty jest ukryty przed czytnikami ekranu i pomijany przy kopiowaniu. Przycisk z ikoną ma własną nazwę, a wynik odczytuje region statusu typu polite.`
			},
			render: () => S.jsxs(`div`, {
				className: `flex flex-col gap-3`,
				children: [S.jsx(k, {
					label: `Run in the project folder`,
					prompt: `$`,
					text: `npx skills add skribly/agent-skills`,
					copyLabel: `Copy command`,
					copiedLabel: `Copied`,
					copyFailedLabel: `Could not copy`
				}), S.jsx(k, {
					text: `claude mcp add chrome-devtools -- npx chrome-devtools-mcp@latest --browserUrl http://127.0.0.1:9222`,
					copyLabel: `Copy command`,
					copiedLabel: `Copied`,
					copyFailedLabel: `Could not copy`
				})]
			})
		},
		{
			name: `OutputBox`,
			components: [`OutputBox`],
			description: `Program output such as an install or build log, with an optional outcome. Pick it for text a tool printed; pick CodeBlock for source code.`,
			usage: `<OutputBox
  label="Install output"
  title="npm install"
  text={output}
  isRunning={running}
  runningLabel="Running"
  status={{ tone: 'ok', label: 'Done' }}
/>`,
			accessibility: `The outcome has a colour, an icon and a word. The header is a polite status region, so the change from running to done is read once, not every line. The output keeps the newest line in view unless you scrolled up, and the box is in the tab order for keyboard scrolling.`,
			pl: {
				description: `Wyjście programu, takie jak log instalacji lub budowania, z opcjonalnym wynikiem. Wybierz go dla tekstu, który wypisało narzędzie; dla kodu źródłowego wybierz CodeBlock.`,
				accessibility: `Wynik ma kolor, ikonę i słowo. Nagłówek jest regionem statusu typu polite, więc zmiana z „w toku” na „gotowe” jest odczytana raz, a nie przy każdej linii. Wyjście trzyma najnowszą linię w widoku, chyba że przewiniesz w górę, a pole jest w kolejności klawisza Tab, aby dało się je przewijać z klawiatury.`
			},
			render: () => S.jsx(I, {})
		},
		{
			name: `PreviewFrame`,
			components: [`PreviewFrame`],
			description: `The live preview of a page beside its editor: a phone, tablet or desktop width drawn at its real size and scaled, zoom, rotate, the address, reload and open in a new tab. usePreviewBridge sends the draft to the page and hears which block was clicked. For the preview of a development server use BrowserBar and DeviceFrame. The address must be http, https or a relative path: javascript:, data: and other schemes show the refused message instead of the frame and the open link. A page on the origin of the editor, like this demo, loses allow-same-origin when the sandbox also allows scripts, so it cannot reach the editor or lift its sandbox; serve the preview from its own origin when it needs the bridge.`,
			usage: `const bridge = usePreviewBridge<Draft, Selected>({
  allowedOrigins: ['https://site.example'],
  isMessage: isSelected,
  onMessage: (message) => select(message.block)
})
useEffect(() => bridge.post({ type: 'preview:draft', document }), [bridge, document])

<PreviewFrame src={previewUrl} title={t('preview.title')} labels={labels}
  frameRef={bridge.frameRef} toolbarEnd={<LocaleSwitch />} />`,
			accessibility: `The tools are a named group: the device and zoom choices are radio groups whose options have names even when only icons show, rotate is a toggle button, the address is a read-only field that can be selected and copied, and open says it opens a new tab. The frame has a title, and the box around it is a region named by that title in the tab order, so the keyboard can scroll a device wider or taller than the box. While the page loads the box is busy and shows a named spinner. The bridge posts only to the frame origin when it is allowed and accepts only typed messages from the frame window and an allowed origin, never from an opaque one, and runs nothing it receives.`,
			pl: {
				description: `Podgląd strony na żywo obok jej edytora: szerokość telefonu, tabletu albo komputera rysowana w prawdziwym rozmiarze i skalowana, powiększenie, obrót, adres, odświeżenie i otwarcie w nowej karcie. usePreviewBridge wysyła szkic do strony i słyszy, który blok kliknięto. Do podglądu serwera deweloperskiego służą BrowserBar i DeviceFrame. Adres musi być http, https albo ścieżką względną: javascript:, data: i inne schematy pokazują komunikat o odmowie zamiast ramki i linku do otwarcia. Strona z tego samego źródła co edytor, jak w tym przykładzie, traci allow-same-origin, gdy piaskownica pozwala też na skrypty, więc nie sięgnie do edytora ani nie zdejmie swojej piaskownicy; gdy podgląd potrzebuje mostu, podaj go z osobnego źródła.`,
				accessibility: `Narzędzia są nazwaną grupą: wybór urządzenia i powiększenia to grupy opcji, których opcje mają nazwy także wtedy, gdy widać tylko ikony, obrót jest przyciskiem przełącznikiem, adres jest polem tylko do odczytu, które można zaznaczyć i skopiować, a otwarcie mówi, że otwiera nową kartę. Ramka ma tytuł, a pole wokół niej jest regionem nazwanym tym tytułem w kolejności klawisza Tab, aby klawiatura mogła przewinąć urządzenie szersze albo wyższe niż pole. Gdy strona się wczytuje, pole jest zajęte i pokazuje nazwany wskaźnik. Most wysyła wiadomości tylko do źródła ramki, gdy jest dozwolone, przyjmuje tylko typowane wiadomości z okna ramki i z dozwolonego źródła, nigdy z nieprzezroczystego, i nie uruchamia niczego, co dostaje.`
			},
			render: () => S.jsx(R, {})
		},
		{
			name: `TerminalScreen`,
			components: [`TerminalScreen`],
			description: `A still picture of a terminal, such as the last lines of an agent session on an overview card. Pick it to preview; a live terminal needs xterm in the app.`,
			usage: `<TerminalScreen label="Claude Code session" title="claude · skriblyUI" text={lines} rows={12} showCursor />`,
			accessibility: `The screen is a named group in the tab order and scrolls sideways inside its box. ANSI colour codes are removed, so screen readers get plain text. The cursor is decorative, hidden from screen readers, and only blinks without reduced motion.`,
			pl: {
				description: `Nieruchomy obraz terminala, na przykład ostatnie linie sesji agenta na karcie przeglądu. Wybierz go do podglądu; terminal na żywo wymaga xterm w aplikacji.`,
				accessibility: `Ekran jest nazwaną grupą w kolejności klawisza Tab i przewija się na boki we własnym polu. Kody kolorów ANSI są usuwane, więc czytniki ekranu dostają zwykły tekst. Kursor jest dekoracyjny, ukryty przed czytnikami ekranu i miga tylko wtedy, gdy ruch nie jest ograniczony.`
			},
			render: () => S.jsx(h, {
				label: `Claude Code session`,
				title: `claude · skriblyUI`,
				text: P,
				rows: 12,
				showCursor: !0
			})
		}
	]
};
export { A as t };
