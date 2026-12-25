import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { M as a, _, d as i, g as n, y as o } from "./useOverflow.B66oVrUV.js";
import { n as r } from "./react-dom.D67QX-DD.js";
import { a as y, i as v, t as E } from "./ListBox.DpyfXM7Z.js";
import { a as h } from "./doc.BrzFd5Td.js";
import { t as g } from "./Button.BowyvRdH.js";
import { a as S, c, d, f, i as w, l, m, n as b, o as x, p, r as C, s, t as T, u } from "./CommandPalette.DEmbfSv_.js";
import { t as D } from "./ComboBox.D1lpsMl4.js";
import { r as O } from "./useTextField.Cx9944x6.js";
import { n as k, u as A } from "./Dialog.DW1XNDfu.js";
import { t as j } from "./Highlight.CSEBjRmC.js";
import { t as M } from "./Autocomplete.CTpFc7fG.js";
import { n as N, t as P } from "./Modal.DzBwAjhU.js";
import { t as ee } from "./SearchField.Djg_Kmz1.js";
import { t as F } from "./ToggleButton.D_Ym4VsN.js";
import { n as I, t as L } from "./Tooltip.oVS-aLvo.js";
import { s as R } from "./useLoadMoreSentinel.BjxyiktT.js";
var z = t(r(), 1), B = n(), V = () => !0;
function H({ label: e, placeholder: t, value: n, onChange: r, onSubmit: o, children: y, shortcutKey: v, shortcutHint: h, isLoading: g = !1, loadingLabel: c, resultsLabel: d, emptyLabel: f, errorMessage: l, actions: m, container: b, className: x }) {
	let p = z.useRef(null), C = z.useCallback(() => {
		p.current?.focus(), p.current?.select();
	}, []), T = z.useCallback((e) => v ? w(v)(e) : !1, [v]);
	S(T, C, { enabled: v !== void 0 });
	let u = n.trim(), k = z.useCallback((e) => {
		e.key === `Enter` && o && u && (e.currentTarget.getAttribute(`aria-activedescendant`) || o(u));
	}, [o, u]), j = z.useCallback((e) => e.preventDefault(), []), M = z.useCallback(() => l ? B.jsxs(`p`, {
		className: `m-0 flex items-start gap-2 px-3 py-3 text-body text-fg`,
		children: [B.jsx(i, {
			name: `status.error`,
			"aria-hidden": `true`,
			className: `mt-0.5 size-4 shrink-0 text-danger`
		}), B.jsx(`span`, { children: l })]
	}) : g ? B.jsx(`p`, {
		className: `m-0 px-3 py-3 text-body text-muted`,
		children: c
	}) : B.jsx(`p`, {
		className: `m-0 px-3 py-3 text-body text-muted`,
		children: f
	}), [
		f,
		l,
		g,
		c
	]), N = l ?? (g ? c : d) ?? ``;
	return B.jsxs(`search`, {
		className: _(`relative block w-full max-w-md min-w-0`, x),
		children: [B.jsx(`form`, {
			onSubmit: j,
			children: B.jsxs(D, {
				inputValue: n,
				onInputChange: r,
				selectedKey: null,
				allowsCustomValue: !0,
				allowsEmptyCollection: u.length > 0,
				menuTrigger: `input`,
				defaultFilter: V,
				className: `group`,
				children: [
					B.jsx(a, {
						className: `sr-only`,
						children: e
					}),
					B.jsxs(`div`, {
						className: `flex h-control-md items-center gap-2 rounded-md border border-border-strong bg-input px-2 transition-colors focus-within:border-accent group-data-hovered:border-accent`,
						children: [
							B.jsx(i, {
								name: `action.search`,
								"aria-hidden": `true`,
								className: `size-4 shrink-0 text-muted`
							}),
							B.jsx(O, {
								ref: p,
								onKeyDown: k,
								...t === void 0 ? {} : { placeholder: t },
								...v ? { "aria-keyshortcuts": v } : {},
								className: `h-full min-w-0 flex-1 bg-transparent text-body text-fg outline-none placeholder:text-muted`
							}),
							g ? B.jsx(i, {
								name: `status.loading`,
								"aria-hidden": `true`,
								className: `size-4 shrink-0 animate-spin text-muted motion-reduce:animate-none`
							}) : null,
							h && !n ? B.jsx(`kbd`, {
								"aria-hidden": `true`,
								className: _(s, `group-focus-within:hidden`),
								children: h
							}) : null,
							m ? B.jsx(`div`, {
								className: `flex shrink-0 items-center gap-0.5`,
								children: m
							}) : null
						]
					}),
					B.jsx(A, {
						...b ? { UNSTABLE_portalContainer: b } : {},
						offset: 6,
						className: `w-(--trigger-width) max-w-[calc(100vw-2rem)] min-w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-lg border border-border bg-surface text-fg shadow-lg data-entering:animate-fade`,
						children: B.jsx(E, {
							renderEmptyState: M,
							className: `max-h-[min(28rem,60vh)] overflow-y-auto overscroll-contain p-1 outline-none`,
							children: l ? null : y
						})
					})
				]
			})
		}), B.jsx(`output`, {
			className: `sr-only`,
			children: N
		})]
	});
}
function U({ textValue: e, icon: t, title: n, description: r, meta: i, shortcut: a, layout: o = `stacked`, className: y, ...E }) {
	return B.jsxs(v, {
		...E,
		textValue: e,
		className: _(u, y),
		children: [
			t ? B.jsx(`span`, {
				"aria-hidden": `true`,
				className: l,
				children: t
			}) : null,
			B.jsxs(`span`, {
				className: _(`flex min-w-0 flex-1`, o === `stacked` ? `flex-col` : `items-baseline gap-2`),
				children: [B.jsx(`span`, {
					className: `min-w-0 truncate`,
					children: n
				}), r ? B.jsxs(B.Fragment, { children: [` `, B.jsx(`span`, {
					className: `min-w-0 truncate text-caption text-muted`,
					children: r
				})] }) : null]
			}),
			i ? B.jsxs(B.Fragment, { children: [` `, B.jsx(`span`, {
				className: `shrink-0 text-caption text-muted`,
				children: i
			})] }) : null,
			a ? B.jsx(`kbd`, {
				className: _(s, `max-sm:hidden`),
				children: a
			}) : null
		]
	});
}
var W = C(`p`), G = B.jsx(i, { name: `time.history` }), K = B.jsx(i, { name: `file.generic` }), q = [];
function J({ path: e, positions: t, isRecent: n, recentLabel: r, position: i }) {
	let a = e.lastIndexOf(`/`), o = a >= 0 ? e.slice(0, a) : ``, _ = z.useMemo(() => B.jsx(j, {
		text: e.slice(a + 1),
		positions: t,
		offset: a + 1,
		className: `font-medium`
	}), [
		e,
		t,
		a
	]), y = z.useMemo(() => o || n && r ? B.jsxs(B.Fragment, { children: [o ? B.jsx(j, {
		text: o,
		positions: t,
		className: `font-mono`
	}) : null, n && r ? B.jsx(`span`, {
		className: `sr-only`,
		children: `, ${r}`
	}) : null] }) : void 0, [
		o,
		n,
		t,
		r
	]), v = z.useMemo(() => i ? B.jsx(`span`, {
		className: `hidden group-data-focused:inline`,
		children: i
	}) : void 0, [i]);
	return B.jsx(U, {
		id: e,
		textValue: e,
		layout: `inline`,
		icon: n ? G : K,
		title: _,
		description: y,
		meta: v
	});
}
function Y({ onOpenChange: e, paths: t, recent: n = q, onOpen: r, label: a, searchLabel: _, listLabel: y, placeholder: v, closeLabel: h, emptyLabel: g, isLoading: S = !1, loadingLabel: c, recentLabel: d, lineLabel: f, resultsLabel: w, limit: l = 60 }) {
	let [b, x] = z.useState(``), C = z.useRef(null);
	z.useEffect(() => C.current?.focus(), []);
	let { query: s, line: T, column: u } = p(b), D = z.useMemo(() => m(t, s, n, l), [
		t,
		s,
		n,
		l
	]), A = z.useMemo(() => new Set(n), [n]), j = z.useCallback(() => e(!1), [e]), N = z.useCallback((t) => {
		e(!1), r(String(t), {
			...T === void 0 ? {} : { line: T },
			...u === void 0 ? {} : { column: u }
		});
	}, [
		u,
		T,
		r,
		e
	]), P = z.useCallback(() => B.jsx(`p`, {
		className: `m-0 px-3 py-6 text-center text-body text-muted`,
		children: S ? c : g
	}), [
		g,
		S,
		c
	]), F = T !== void 0 && f ? f(T, u) : void 0;
	return B.jsxs(k, {
		"aria-label": a,
		className: `flex min-h-0 flex-1 flex-col outline-none`,
		children: [B.jsxs(M, {
			inputValue: b,
			onInputChange: x,
			children: [B.jsxs(ee, {
				"aria-label": _,
				className: `flex shrink-0 items-center gap-2 border-b border-border px-3`,
				children: [
					B.jsx(i, {
						name: `action.search`,
						"aria-hidden": `true`,
						className: `size-4 shrink-0 text-muted`
					}),
					B.jsx(O, {
						ref: C,
						...v === void 0 ? {} : { placeholder: v },
						spellCheck: !1,
						autoComplete: `off`,
						className: `h-12 min-w-0 flex-1 bg-transparent font-mono text-body text-fg outline-none placeholder:font-sans placeholder:text-muted [&::-webkit-search-cancel-button]:hidden`
					}),
					B.jsx(o, {
						"aria-label": h,
						onPress: j,
						className: `inline-grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-muted data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-sunken`,
						children: B.jsx(i, {
							name: `action.close`,
							"aria-hidden": `true`,
							className: `size-4`
						})
					})
				]
			}), B.jsx(E, {
				"aria-label": y,
				onAction: N,
				renderEmptyState: P,
				className: `min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 outline-none`,
				children: D.map((e) => B.jsx(J, {
					path: e.path,
					positions: e.positions,
					isRecent: !s && A.has(e.path),
					recentLabel: d,
					position: F
				}, e.path))
			})]
		}), B.jsx(`output`, {
			className: `sr-only`,
			children: w && s ? w(D.length) : ``
		})]
	});
}
function te({ isOpen: e, onOpenChange: t, shortcut: n = !1, container: r, className: i, ...a }) {
	let o = z.useCallback(() => t(!e), [e, t]);
	return S(W, o, {
		enabled: n,
		inFields: !0
	}), B.jsx(N, {
		isOpen: e,
		onOpenChange: t,
		isDismissable: !0,
		...r ? { UNSTABLE_portalContainer: r } : {},
		className: c,
		children: B.jsx(P, {
			className: _(d, i),
			children: B.jsx(Y, {
				...a,
				onOpenChange: t
			})
		})
	});
}
function X({ label: e, children: t, shortcut: n, container: r, className: i, ...a }) {
	let o = n?.replaceAll(` `, `+`), y = z.useCallback(({ children: e, ...t }) => B.jsx(`button`, {
		...t,
		...o ? { "aria-keyshortcuts": o } : {},
		children: e
	}), [o]);
	return B.jsxs(I, {
		delay: 600,
		closeDelay: 100,
		children: [B.jsx(F, {
			...a,
			"aria-label": e,
			render: y,
			className: _(`inline-grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm border border-transparent text-muted transition-colors [&_svg]:size-4`, `data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-sunken data-disabled:cursor-not-allowed data-disabled:opacity-50`, `data-selected:border-accent data-selected:bg-accent-soft data-selected:text-accent-text forced-colors:data-selected:border-[Highlight] forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:text-[HighlightText] forced-colors:data-selected:forced-color-adjust-none`, i),
			children: t
		}), B.jsxs(L, {
			...r ? { UNSTABLE_portalContainer: r } : {},
			offset: 6,
			className: `flex max-w-64 items-center gap-2 rounded-md border border-border bg-surface px-2 py-1 text-caption text-fg shadow-md data-entering:animate-fade`,
			children: [e, n ? B.jsx(`kbd`, {
				className: s,
				children: n
			}) : null]
		})]
	});
}
function Z({ id: e, title: t, count: n, countLabel: r, children: i, className: a }) {
	return B.jsxs(y, {
		...e === void 0 ? {} : { id: e },
		className: _(`not-first:mt-1 not-first:border-t not-first:border-border`, a),
		children: [B.jsxs(R, {
			className: x,
			children: [B.jsx(`span`, {
				className: `min-w-0 truncate`,
				children: t
			}), n === void 0 ? null : B.jsx(`span`, {
				className: `ml-auto font-normal tracking-normal normal-case tabular-nums`,
				children: r === void 0 ? n : B.jsxs(B.Fragment, { children: [B.jsx(`span`, {
					"aria-hidden": `true`,
					children: n
				}), B.jsx(`span`, {
					className: `sr-only`,
					children: r
				})] })
			})]
		}), i]
	});
}
var ne = e({ default: () => tt }), re = [
	{
		id: `SK-12`,
		title: `Contact form loses the draft after a long pause`,
		project: `Website`
	},
	{
		id: `SK-31`,
		title: `Dark theme: focus ring too faint on cards`,
		project: `Design`
	},
	{
		id: `SK-44`,
		title: `Export the board as CSV`,
		project: `Tracker`
	},
	{
		id: `SK-58`,
		title: `Search results skip archived projects`,
		project: `Tracker`
	}
], ie = [
	{
		id: `changelog`,
		title: `Changelog`,
		path: `Website / Pages`
	},
	{
		id: `privacy`,
		title: `Privacy policy`,
		path: `Website / Legal`
	},
	{
		id: `contact`,
		title: `Contact`,
		path: `Website / Pages`
	}
], ae = [
	`src/App.tsx`,
	`src/main.tsx`,
	`src/search/GlobalSearch.tsx`,
	`src/search/CommandPalette.tsx`,
	`src/navigation/Tabs.tsx`,
	`src/navigation/Breadcrumbs.tsx`,
	`src/lib/cx.ts`,
	`tokens/color.tokens.json`,
	`README.md`,
	`package.json`
];
function oe() {
	let [e, t] = z.useState(``), [n, r] = z.useState(``), [a, o] = z.useState(null), _ = e.trim().toLowerCase(), y = _ ? re.filter((e) => `${e.id} ${e.title}`.toLowerCase().includes(_)) : [], v = _ ? ie.filter((e) => e.title.toLowerCase().includes(_)) : [], E = y.length + v.length;
	return B.jsxs(`div`, {
		ref: o,
		className: `flex flex-col gap-3`,
		children: [B.jsxs(H, {
			label: `Search issues and pages`,
			placeholder: `Search…`,
			value: e,
			onChange: t,
			onSubmit: r,
			shortcutKey: `/`,
			shortcutHint: `/`,
			emptyLabel: `No results for “${e.trim()}”. Press Enter to search everywhere.`,
			resultsLabel: _ ? `${E} results` : ``,
			...a ? { container: a } : {},
			children: [y.length ? B.jsx(Z, {
				id: `issues`,
				title: `Issues`,
				count: y.length,
				countLabel: `${y.length} issues`,
				children: y.map((t) => B.jsx(U, {
					id: t.id,
					textValue: t.title,
					icon: B.jsx(i, { name: `status.checked` }),
					title: B.jsx(j, {
						text: t.title,
						query: e
					}),
					description: t.project,
					meta: t.id,
					onAction: () => r(t.id)
				}, t.id))
			}) : null, v.length ? B.jsx(Z, {
				id: `pages`,
				title: `Pages`,
				count: v.length,
				countLabel: `${v.length} pages`,
				children: v.map((t) => B.jsx(U, {
					id: t.id,
					textValue: t.title,
					icon: B.jsx(i, { name: `file.document` }),
					title: B.jsx(j, {
						text: t.title,
						query: e
					}),
					description: t.path,
					onAction: () => r(t.title)
				}, t.id))
			}) : null]
		}), B.jsx(`p`, {
			className: `m-0 text-caption text-muted`,
			children: n ? `Opened: ${n}` : `Try “board”, “sk-3” or “pri”.`
		})]
	});
}
function se() {
	let [e, t] = z.useState(null), [n, r] = z.useState(``), [a, o] = z.useState(!1), [_, y] = z.useState(!1), [v, E] = z.useState(!0), h = e ? { container: e } : {};
	return B.jsxs(`div`, {
		ref: t,
		className: `flex flex-col gap-2`,
		children: [B.jsx(H, {
			label: `Search in files`,
			placeholder: `Search in files…`,
			value: n,
			onChange: r,
			emptyLabel: `No matches in this folder.`,
			...h,
			actions: B.jsxs(B.Fragment, { children: [
				B.jsx(X, {
					label: `Match case`,
					shortcut: `Alt C`,
					isSelected: a,
					onChange: o,
					...h,
					children: B.jsx(i, {
						name: `search.match-case`,
						"aria-hidden": `true`
					})
				}),
				B.jsx(X, {
					label: `Match whole word`,
					shortcut: `Alt W`,
					isSelected: _,
					onChange: y,
					...h,
					children: B.jsx(i, {
						name: `search.whole-word`,
						"aria-hidden": `true`
					})
				}),
				B.jsx(X, {
					label: `Use regular expression`,
					shortcut: `Alt R`,
					isSelected: v,
					onChange: E,
					...h,
					children: B.jsx(i, {
						name: `search.regex`,
						"aria-hidden": `true`
					})
				}),
				B.jsx(X, {
					label: `Search hidden files`,
					isDisabled: !0,
					children: B.jsx(i, {
						name: `file.document`,
						"aria-hidden": `true`
					})
				})
			] })
		}), B.jsx(`p`, {
			className: `m-0 text-caption text-muted`,
			children: `Match case ${a ? `on` : `off`}, whole word ${_ ? `on` : `off`}, regular expression ${v ? `on` : `off`}.`
		})]
	});
}
var Q = {
	en: {
		open: `Open the command palette`,
		hint: `Or press Ctrl K or ⌘ K, or ? for the shortcuts.`,
		ran: `Ran`,
		recent: `Recent`,
		views: `Views`,
		actions: `Actions`,
		board: `Board`,
		list: `Issue list`,
		settings: `Settings`,
		settingsHint: `Account, team and keys`,
		project: `New project…`,
		theme: `Switch to the dark theme`,
		keywords: [`night`, `appearance`],
		imports: `Import from a file`,
		importsHint: `An admin turns it on in the settings`,
		label: `Command palette`,
		search: `Search commands`,
		listLabel: `Commands`,
		placeholder: `Search views and actions`,
		close: `Close`,
		empty: (e) => `Nothing matches “${e}”.`,
		results: (e) => e === 1 ? `1 command` : `${e} commands`,
		footer: `↑ ↓ to move · Enter to run · Esc to close · ? for shortcuts`,
		overlay: `Keyboard shortcuts`,
		overlayClose: `Close the shortcuts`,
		general: `General`,
		open_palette: `Open the command palette`,
		show: `Show the shortcuts`,
		go: `Go to`,
		toBoard: `Go to the board`,
		toList: `Go to the issue list`
	},
	pl: {
		open: `Otwórz paletę poleceń`,
		hint: `Albo naciśnij Ctrl K lub ⌘ K, albo ? po skróty.`,
		ran: `Uruchomiono`,
		recent: `Ostatnio użyte`,
		views: `Widoki`,
		actions: `Akcje`,
		board: `Tablica`,
		list: `Lista zgłoszeń`,
		settings: `Ustawienia`,
		settingsHint: `Konto, zespół i klucze`,
		project: `Nowy projekt…`,
		theme: `Przełącz na ciemny motyw`,
		keywords: [`noc`, `wygląd`],
		imports: `Importuj z pliku`,
		importsHint: `Włącza go administrator w ustawieniach`,
		label: `Paleta poleceń`,
		search: `Szukaj poleceń`,
		listLabel: `Polecenia`,
		placeholder: `Szukaj widoków i akcji`,
		close: `Zamknij`,
		empty: (e) => `Nic nie pasuje do „${e}”.`,
		results: (e) => `Poleceń: ${e}`,
		footer: `↑ ↓ przesuwa · Enter uruchamia · Esc zamyka · ? pokazuje skróty`,
		overlay: `Skróty klawiszowe`,
		overlayClose: `Zamknij skróty`,
		general: `Ogólne`,
		open_palette: `Otwórz paletę poleceń`,
		show: `Pokaż skróty`,
		go: `Przejdź do`,
		toBoard: `Przejdź do tablicy`,
		toList: `Przejdź do listy zgłoszeń`
	}
};
function $(e) {
	return [{
		id: `general`,
		label: e.general,
		shortcuts: [{
			id: `palette`,
			label: e.open_palette,
			keys: [`Ctrl`, `K`]
		}, {
			id: `help`,
			label: e.show,
			keys: [`?`]
		}]
	}, {
		id: `go`,
		label: e.go,
		shortcuts: [{
			id: `board`,
			label: e.toBoard,
			keys: [`⌘`, `1`]
		}, {
			id: `list`,
			label: e.toList,
			keys: [`⌘`, `2`]
		}]
	}];
}
function ce() {
	let e = Q[z.useContext(h) === `pl` ? `pl` : `en`], [t, n] = z.useState(!1), [r, a] = z.useState(``), [o, _] = z.useState(null), y = [
		{
			id: `board`,
			group: e.views,
			label: e.board,
			icon: B.jsx(i, { name: `nav.board` }),
			shortcut: `⌘ 1`,
			onAction: () => a(e.board)
		},
		{
			id: `list`,
			group: e.views,
			label: e.list,
			icon: B.jsx(i, { name: `layout.columns-3` }),
			shortcut: `⌘ 2`,
			onAction: () => a(e.list)
		},
		{
			id: `settings`,
			group: e.views,
			label: e.settings,
			icon: B.jsx(i, { name: `nav.settings` }),
			hint: e.settingsHint,
			onAction: () => a(e.settings)
		},
		{
			id: `project`,
			group: e.actions,
			label: e.project,
			icon: B.jsx(i, { name: `folder.add` }),
			onAction: () => a(e.project)
		},
		{
			id: `theme`,
			group: e.actions,
			label: e.theme,
			icon: B.jsx(i, { name: `theme.dark` }),
			keywords: e.keywords,
			onAction: () => a(e.theme)
		},
		{
			id: `import`,
			group: e.actions,
			label: e.imports,
			hint: e.importsHint,
			isDisabled: !0,
			onAction: () => a(e.imports)
		}
	];
	return B.jsxs(`div`, {
		ref: _,
		className: `flex flex-wrap items-center gap-3`,
		children: [
			B.jsx(g, {
				variant: `outline`,
				onPress: () => n(!0),
				children: e.open
			}),
			B.jsx(`span`, {
				className: `text-caption text-muted`,
				children: r ? `${e.ran}: ${r}` : e.hint
			}),
			B.jsx(T, {
				isOpen: t,
				onOpenChange: n,
				commands: y,
				shortcut: !0,
				label: e.label,
				searchLabel: e.search,
				listLabel: e.listLabel,
				placeholder: e.placeholder,
				closeLabel: e.close,
				emptyLabel: e.empty,
				resultsLabel: e.results,
				footer: e.footer,
				recentLabel: e.recent,
				defaultRecent: [`settings`],
				recentKey: `skribly-ui-gallery-recent-commands`,
				shortcutOverlay: {
					label: e.overlay,
					closeLabel: e.overlayClose,
					groups: $(e)
				},
				...o ? { container: o } : {}
			})
		]
	});
}
function le() {
	let e = Q[z.useContext(h) === `pl` ? `pl` : `en`], [t, n] = z.useState(!1), [r, i] = z.useState(null);
	return B.jsxs(`div`, {
		ref: i,
		className: `flex flex-wrap items-center gap-3`,
		children: [B.jsx(g, {
			variant: `outline`,
			onPress: () => n(!0),
			children: e.overlay
		}), B.jsx(b, {
			isOpen: t,
			onOpenChange: n,
			groups: $(e),
			label: e.overlay,
			closeLabel: e.overlayClose,
			shortcut: !0,
			...r ? { container: r } : {}
		})]
	});
}
function ue() {
	let [e, t] = z.useState(!1), [n, r] = z.useState(``), [i, a] = z.useState(null);
	return B.jsxs(`div`, {
		ref: a,
		className: `flex flex-wrap items-center gap-3`,
		children: [
			B.jsx(g, {
				variant: `outline`,
				onPress: () => t(!0),
				children: `Go to file`
			}),
			B.jsx(`span`, {
				className: `text-caption text-muted`,
				children: n ? `Opened: ${n}` : `Type “gls:40” to open a file at a line.`
			}),
			B.jsx(te, {
				isOpen: e,
				onOpenChange: t,
				paths: ae,
				recent: [`README.md`, `src/App.tsx`],
				onOpen: (e, t) => r(t.line ? `${e} at line ${t.line}` : e),
				label: `Go to file`,
				searchLabel: `File name`,
				listLabel: `Files`,
				placeholder: `File name, then :line`,
				closeLabel: `Close`,
				emptyLabel: `No file matches.`,
				recentLabel: `recently opened`,
				lineLabel: (e, t) => t ? `line ${e}, column ${t}` : `line ${e}`,
				resultsLabel: (e) => e === 1 ? `1 file` : `${e} files`,
				...i ? { container: i } : {}
			})
		]
	});
}
function de() {
	return B.jsxs(E, {
		"aria-label": `Search results for “form”`,
		className: `flex max-w-xl flex-col rounded-lg border border-border bg-surface p-1`,
		children: [B.jsxs(Z, {
			id: `issues`,
			title: `Issues`,
			count: 14,
			countLabel: `14 issues`,
			children: [B.jsx(U, {
				id: `SK-12`,
				href: `#SK-12`,
				textValue: `Contact form loses the draft after a long pause`,
				icon: B.jsx(i, { name: `status.checked` }),
				title: B.jsx(j, {
					text: `Contact form loses the draft after a long pause`,
					query: `form`
				}),
				description: `Website · updated 2 hours ago`,
				meta: `SK-12`
			}), B.jsx(U, {
				id: `SK-90`,
				href: `#SK-90`,
				textValue: `Form labels are not read in Safari`,
				icon: B.jsx(i, { name: `status.checked` }),
				title: B.jsx(j, {
					text: `Form labels are not read in Safari`,
					query: `form`
				}),
				description: `Accessibility · updated yesterday`,
				meta: `SK-90`
			})]
		}), B.jsxs(Z, {
			id: `pages`,
			title: `Pages`,
			count: 1,
			countLabel: `1 page`,
			children: [B.jsx(U, {
				id: `contact`,
				href: `#contact`,
				textValue: `Contact`,
				icon: B.jsx(i, { name: `file.document` }),
				title: `Contact`,
				description: B.jsx(j, {
					text: `The form at the bottom of the contact page`,
					query: `form`
				}),
				layout: `stacked`
			}), B.jsx(U, {
				id: `archived`,
				textValue: `Old form (archived)`,
				icon: B.jsx(i, { name: `file.document` }),
				title: `Old form (archived)`,
				description: `Archived pages cannot be opened`,
				isDisabled: !0
			})]
		})]
	});
}
function et() {
	let e = f(`src/search/GlobalSearch.tsx`, `glsr`, !0);
	return B.jsxs(`div`, {
		className: `flex flex-col gap-2 text-body`,
		children: [
			B.jsx(j, {
				text: `Café opening hours and the CAFE menu`,
				query: `cafe`
			}),
			B.jsx(j, {
				text: `src/search/GlobalSearch.tsx`,
				positions: e?.positions ?? [],
				className: `font-mono text-caption`
			}),
			B.jsx(j, {
				text: `A very long result title that wraps onto a second line on a narrow screen and still marks the word screen`,
				query: `screen`
			})
		]
	});
}
var tt = {
	title: `Search`,
	status: `stable`,
	description: `Finding things: the top-bar search with grouped results and the / key, the command palette, quick open for files, result rows and groups, search options and match highlighting. Built to WCAG 2.2 AA as a target, from 320px wide up.`,
	pl: {
		title: `Wyszukiwanie`,
		description: `Znajdowanie rzeczy: wyszukiwarka w górnym pasku z pogrupowanymi wynikami i klawiszem /, paleta poleceń, szybkie otwieranie plików, wiersze i grupy wyników, opcje wyszukiwania oraz wyróżnianie trafień. Budowane z celem WCAG 2.2 AA, od szerokości 320 px.`
	},
	demos: [
		{
			name: `GlobalSearch`,
			components: [
				`GlobalSearch`,
				`SearchResultGroup`,
				`SearchResultItem`,
				`Highlight`
			],
			description: `The search box of a top bar. The app filters on its side, often on a server, and passes grouped results; Enter with nothing highlighted submits the query for a full results page.`,
			usage: `<GlobalSearch label="Search" value={q} onChange={setQ} onSubmit={openResults}
  shortcutKey="/" shortcutHint="/" emptyLabel="No results" resultsLabel={\`\${count} results\`}>
  <SearchResultGroup id="issues" title="Issues">
    <SearchResultItem id="SK-12" textValue="Draft lost" title="Draft lost" href="/issues/SK-12" />
  </SearchResultGroup>
</GlobalSearch>`,
			accessibility: `A combobox inside a search landmark with a hidden label. / focuses it from anywhere unless another field has focus, and aria-keyshortcuts tells screen readers. Up and Down move through results while focus stays in the field; Enter opens the highlighted result; Escape closes the list and then clears it. Groups are labelled by their titles. Result counts, loading and errors are read from a polite live region, and an error shows an icon with its text. The list keeps the field width and never runs off a narrow screen.`,
			pl: {
				description: `Pole wyszukiwania w górnym pasku. Aplikacja filtruje po swojej stronie, często na serwerze, i przekazuje pogrupowane wyniki; Enter bez podświetlonej pozycji wysyła zapytanie na pełną stronę wyników.`,
				accessibility: `Combobox wewnątrz landmarku wyszukiwania z ukrytą etykietą. Klawisz / ustawia na nim fokus z dowolnego miejsca, chyba że fokus ma inne pole, a aria-keyshortcuts informuje czytniki ekranu. Strzałka w górę i w dół przechodzi po wynikach, a fokus zostaje w polu; Enter otwiera podświetlony wynik; Escape zamyka listę, a potem ją czyści. Grupy mają etykiety z tytułów. Liczba wyników, ładowanie i błędy są odczytywane z regionu na żywo typu polite, a błąd ma ikonę razem z tekstem. Lista ma szerokość pola i nigdy nie wychodzi poza wąski ekran.`
			},
			render: () => B.jsx(oe, {})
		},
		{
			name: `SearchOptionToggle`,
			components: [`SearchOptionToggle`],
			description: `On or off options inside a search field: match case, whole word, regular expression. Pass them to GlobalSearch through actions.`,
			usage: `<SearchOptionToggle label="Match case" shortcut="Alt C" isSelected={matchCase} onChange={setMatchCase}>
  <Icon name="search.match-case" aria-hidden="true" />
</SearchOptionToggle>`,
			accessibility: `Each is a 24px toggle button named by label, with aria-pressed and aria-keyshortcuts. Its name also appears as a tooltip on hover and keyboard focus, and Escape hides the tooltip. An active option gains an accent border and fill, and Highlight colours under forced colours.`,
			pl: {
				description: `Opcje włączane i wyłączane wewnątrz pola wyszukiwania: uwzględnianie wielkości liter, całe słowo, wyrażenie regularne. Przekaż je do GlobalSearch przez actions.`,
				accessibility: `Każda jest przyciskiem przełączanym o rozmiarze celu 24 px, nazwanym przez label, z aria-pressed i aria-keyshortcuts. Jej nazwa pojawia się też jako dymek podpowiedzi po najechaniu i przy fokusie z klawiatury, a Escape ukrywa dymek. Aktywna opcja dostaje ramkę i wypełnienie w kolorze akcentu, a Highlight koloruje się w trybie wymuszonych kolorów.`
			},
			render: () => B.jsx(se, {})
		},
		{
			name: `CommandPalette`,
			components: [`CommandPalette`],
			description: `One search for every view and action of an app, opened with Cmd K or Ctrl K. Pick it for apps with many places to go; use GlobalSearch for content.`,
			usage: `<CommandPalette isOpen={open} onOpenChange={setOpen} shortcut commands={commands}
  label="Command palette" searchLabel="Search commands" listLabel="Commands" closeLabel="Close"
  emptyLabel={(q) => \`Nothing matches “\${q}”.\`}
  recentLabel="Recent" recentKey="my-app-recent" />`,
			accessibility: `A modal dialog: focus starts in the search field, stays inside while open and returns to the trigger on close. Typing filters by label, hint and keywords in a fuzzy way, with the matched letters marked. Up and Down move, Enter runs, Escape clears the field and then closes. Commands are menu items named by their label and then their hint, with the shortcut as key caps; disabled ones are announced as such. On narrow screens it becomes a full-screen sheet with a close button.`,
			pl: {
				description: `Jedno wyszukiwanie dla każdego widoku i każdej akcji aplikacji, otwierane skrótem Cmd K lub Ctrl K. Wybierz ją dla aplikacji z wieloma miejscami do odwiedzenia; do treści użyj GlobalSearch.`,
				accessibility: `Okno dialogowe modalne: fokus zaczyna się w polu wyszukiwania, zostaje wewnątrz, dopóki okno jest otwarte, i wraca na element otwierający po zamknięciu. Wpisywanie filtruje przybliżenie po etykiecie, podpowiedzi i słowach kluczowych, a dopasowane litery są zaznaczone. Strzałka w górę i w dół przesuwa, Enter uruchamia, Escape czyści pole, a potem zamyka okno. Polecenia są pozycjami menu nazwanymi najpierw etykietą, potem podpowiedzią, ze skrótem jako klawiszami; wyłączone są ogłaszane jako takie. Na wąskich ekranach okno staje się arkuszem na pełny ekran z przyciskiem zamknięcia.`
			},
			render: () => B.jsx(ce, {})
		},
		{
			name: `ShortcutOverlay`,
			components: [`ShortcutOverlay`],
			description: `A dialog that lists the keyboard shortcuts of an app in groups, opened with the ? key. CommandPalette can offer it through shortcutOverlay.`,
			usage: `<ShortcutOverlay isOpen={open} onOpenChange={setOpen} shortcut
  label="Keyboard shortcuts" closeLabel="Close" groups={[
    { id: 'general', label: 'General', shortcuts: [{ id: 'palette', label: 'Open the palette', keys: ['Ctrl', 'K'] }] }
  ]} />`,
			accessibility: `A modal dialog named by its heading: focus stays inside while open and returns to the trigger on close, and Escape closes it. The ? key opens it only when focus is not in a text field or an editable area. Each group is a labelled region with a list of terms, and every key is a kbd element, so a screen reader reads the action first and then its keys. On narrow screens it becomes a full-screen sheet.`,
			pl: {
				description: `Okno dialogowe z listą skrótów klawiszowych aplikacji w grupach, otwierane klawiszem ?. CommandPalette może je zaoferować przez shortcutOverlay.`,
				accessibility: `Okno dialogowe modalne nazwane nagłówkiem: fokus zostaje wewnątrz, dopóki okno jest otwarte, i wraca na element otwierający po zamknięciu, a Escape je zamyka. Klawisz ? otwiera je tylko wtedy, gdy fokus nie jest w polu tekstowym ani w edytowalnym obszarze. Każda grupa jest oznaczonym regionem z listą pojęć, a każdy klawisz jest elementem kbd, więc czytnik ekranu czyta najpierw akcję, a potem jej klawisze. Na wąskich ekranach okno staje się arkuszem na pełny ekran.`
			},
			render: () => B.jsx(le, {})
		},
		{
			name: `QuickOpen`,
			components: [`QuickOpen`],
			description: `Go to a file by a few letters of its name, ranked like a code editor. ":120" after the name opens the file at that line.`,
			usage: `<QuickOpen isOpen={open} onOpenChange={setOpen} shortcut paths={paths} recent={recent}
  onOpen={(path, { line }) => openFile(path, line)}
  label="Go to file" searchLabel="File name" listLabel="Files" closeLabel="Close" emptyLabel="No file matches." />`,
			accessibility: `A modal dialog with a search field and a list of files. Each file is named by its file name, then its folder, plus "recently opened" where it applies. Matched letters are marked by weight and underline as well as colour. Up and Down move, Enter opens, Escape closes. The number of matches is read from a polite live region.`,
			pl: {
				description: `Przejście do pliku po kilku literach jego nazwy, z rankingiem jak w edytorze kodu. „:120” po nazwie otwiera plik w tej linii.`,
				accessibility: `Okno dialogowe modalne z polem wyszukiwania i listą plików. Każdy plik jest nazwany swoją nazwą, potem folderem, a tam, gdzie to pasuje, także „ostatnio otwarty”. Dopasowane litery są zaznaczone grubością i podkreśleniem, a nie tylko kolorem. Strzałka w górę i w dół przesuwa, Enter otwiera, Escape zamyka. Liczba dopasowań jest odczytywana z regionu na żywo typu polite.`
			},
			render: () => B.jsx(ue, {})
		},
		{
			name: `SearchResultGroup and SearchResultItem`,
			components: [`SearchResultGroup`, `SearchResultItem`],
			description: `The rows and sections of any results list, inside GlobalSearch or a ListBox of their own, such as a full results page. An item with href is a link.`,
			usage: `<ListBox aria-label="Results">
  <SearchResultGroup id="issues" title="Issues" count={14} countLabel="14 issues">
    <SearchResultItem id="SK-12" href="/issues/SK-12" textValue="Draft lost" title="Draft lost" description="Website" meta="SK-12" />
  </SearchResultGroup>
</ListBox>`,
			accessibility: `Each group is labelled by its title; each item is named by all of its visible text, title first, so speech input can say what it sees. Rows stay well above the 24px target size, also in compact density. Focused and hovered rows change background, and under forced colours the focused row gets a Highlight outline. Long titles truncate on one line while keeping their full name.`,
			pl: {
				description: `Wiersze i sekcje dowolnej listy wyników, wewnątrz GlobalSearch albo we własnym ListBox, na przykład na pełnej stronie wyników. Pozycja z href jest linkiem.`,
				accessibility: `Każda grupa ma etykietę z tytułu; każda pozycja jest nazwana całym swoim widocznym tekstem, tytułem na początku, aby sterowanie głosem mogło powiedzieć to, co widzi. Wiersze są wyraźnie wyższe niż rozmiar celu 24 px, także w zwartej gęstości. Wiersz z fokusem lub najechany zmienia tło, a w trybie wymuszonych kolorów wiersz z fokusem dostaje obwódkę Highlight. Długie tytuły są obcinane do jednej linii, ale zachowują pełną nazwę.`
			},
			render: () => B.jsx(de, {})
		},
		{
			name: `Highlight`,
			components: [`Highlight`],
			description: `Marks the part of a text that matched a search, by query or by the positions of a fuzzy match.`,
			usage: `<Highlight text={title} query={query} />
<Highlight text={path} positions={match.positions} />`,
			accessibility: `Matches are mark elements with a heavier weight and an underline, so they never rely on colour, and both stay under forced colours. Accents and case are ignored, so "cafe" marks "Café".`,
			pl: {
				description: `Zaznacza część tekstu, która pasuje do wyszukiwania, według zapytania albo pozycji przybliżonego dopasowania.`,
				accessibility: `Trafienia są elementami mark z większą grubością i podkreśleniem, więc nigdy nie polegają na kolorze, a oba zostają w trybie wymuszonych kolorów. Akcenty i wielkość liter są ignorowane, więc „cafe” zaznacza „Café”.`
			},
			render: () => B.jsx(et, {})
		}
	]
};
export { ne as t };
