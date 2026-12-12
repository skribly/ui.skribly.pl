import { n as e, r as t } from "./rolldown-runtime.XKyaHtl9.js";
import { M as n, _ as r, d as i, g as a, y as o } from "./useOverflow.7j_41BBS.js";
import { n as s } from "./react-dom.B9zIfLd2.js";
import { a as c, i as l, t as u } from "./ListBox.B4StHPdN.js";
import { a as d } from "./doc.Z6XjBBHr.js";
import { t as f } from "./Button.Uy4gpDi2.js";
import { a as p, c as m, d as h, f as g, i as _, l as v, m as y, n as b, o as x, p as S, r as C, s as w, t as T, u as E } from "./CommandPalette.B2Ka7tgX.js";
import { t as D } from "./ComboBox.Coam8YkB.js";
import { r as O } from "./useTextField.CN1Fkbz1.js";
import { n as k, u as A } from "./Dialog.DONF57wZ.js";
import { t as j } from "./Highlight.Fb2TfoPd.js";
import { t as M } from "./Autocomplete.CNndoq1L.js";
import { n as N, t as P } from "./Modal.TEeejZDo.js";
import { t as ee } from "./SearchField.DM1KB8AO.js";
import { t as F } from "./ToggleButton.B29D5Lu8.js";
import { n as I, t as L } from "./Tooltip.Bk39bRZK.js";
import { s as R } from "./useLoadMoreSentinel.WZa2iP3F.js";
var z = t(s(), 1), B = a(), V = () => !0;
function H({ label: e, placeholder: t, value: a, onChange: o, onSubmit: s, children: c, shortcutKey: l, shortcutHint: d, isLoading: f = !1, loadingLabel: m, resultsLabel: h, emptyLabel: g, errorMessage: v, actions: y, container: b, className: x }) {
	let S = (0, z.useRef)(null), C = (0, z.useCallback)(() => {
		S.current?.focus(), S.current?.select();
	}, []), T = (0, z.useCallback)((e) => l ? _(l)(e) : !1, [l]);
	p(T, C, { enabled: l !== void 0 });
	let E = a.trim(), k = (0, z.useCallback)((e) => {
		e.key === `Enter` && s && E && (e.currentTarget.getAttribute(`aria-activedescendant`) || s(E));
	}, [s, E]), j = (0, z.useCallback)((e) => e.preventDefault(), []), M = (0, z.useCallback)(() => v ? (0, B.jsxs)(`p`, {
		className: `m-0 flex items-start gap-2 px-3 py-3 text-body text-fg`,
		children: [(0, B.jsx)(i, {
			name: `status.error`,
			"aria-hidden": `true`,
			className: `mt-0.5 size-4 shrink-0 text-danger`
		}), (0, B.jsx)(`span`, { children: v })]
	}) : f ? (0, B.jsx)(`p`, {
		className: `m-0 px-3 py-3 text-body text-muted`,
		children: m
	}) : (0, B.jsx)(`p`, {
		className: `m-0 px-3 py-3 text-body text-muted`,
		children: g
	}), [
		g,
		v,
		f,
		m
	]), N = v ?? (f ? m : h) ?? ``;
	return (0, B.jsxs)(`search`, {
		className: r(`relative block w-full max-w-md min-w-0`, x),
		children: [(0, B.jsx)(`form`, {
			onSubmit: j,
			children: (0, B.jsxs)(D, {
				inputValue: a,
				onInputChange: o,
				selectedKey: null,
				allowsCustomValue: !0,
				allowsEmptyCollection: E.length > 0,
				menuTrigger: `input`,
				defaultFilter: V,
				className: `group`,
				children: [
					(0, B.jsx)(n, {
						className: `sr-only`,
						children: e
					}),
					(0, B.jsxs)(`div`, {
						className: `flex h-control-md items-center gap-2 rounded-md border border-border-strong bg-input px-2 transition-colors focus-within:border-accent group-data-hovered:border-accent`,
						children: [
							(0, B.jsx)(i, {
								name: `action.search`,
								"aria-hidden": `true`,
								className: `size-4 shrink-0 text-muted`
							}),
							(0, B.jsx)(O, {
								ref: S,
								onKeyDown: k,
								...t === void 0 ? {} : { placeholder: t },
								...l ? { "aria-keyshortcuts": l } : {},
								className: `h-full min-w-0 flex-1 bg-transparent text-body text-fg outline-none placeholder:text-muted`
							}),
							f ? (0, B.jsx)(i, {
								name: `status.loading`,
								"aria-hidden": `true`,
								className: `size-4 shrink-0 animate-spin text-muted motion-reduce:animate-none`
							}) : null,
							d && !a ? (0, B.jsx)(`kbd`, {
								"aria-hidden": `true`,
								className: r(w, `group-focus-within:hidden`),
								children: d
							}) : null,
							y ? (0, B.jsx)(`div`, {
								className: `flex shrink-0 items-center gap-0.5`,
								children: y
							}) : null
						]
					}),
					(0, B.jsx)(A, {
						...b ? { UNSTABLE_portalContainer: b } : {},
						offset: 6,
						className: `w-(--trigger-width) max-w-[calc(100vw-2rem)] min-w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-lg border border-border bg-surface text-fg shadow-lg data-entering:animate-fade`,
						children: (0, B.jsx)(u, {
							renderEmptyState: M,
							className: `max-h-[min(28rem,60vh)] overflow-y-auto overscroll-contain p-1 outline-none`,
							children: v ? null : c
						})
					})
				]
			})
		}), (0, B.jsx)(`output`, {
			className: `sr-only`,
			children: N
		})]
	});
}
function U({ textValue: e, icon: t, title: n, description: i, meta: a, shortcut: o, layout: s = `stacked`, className: c, ...u }) {
	return (0, B.jsxs)(l, {
		...u,
		textValue: e,
		className: r(E, c),
		children: [
			t ? (0, B.jsx)(`span`, {
				"aria-hidden": `true`,
				className: v,
				children: t
			}) : null,
			(0, B.jsxs)(`span`, {
				className: r(`flex min-w-0 flex-1`, s === `stacked` ? `flex-col` : `items-baseline gap-2`),
				children: [(0, B.jsx)(`span`, {
					className: `min-w-0 truncate`,
					children: n
				}), i ? (0, B.jsxs)(B.Fragment, { children: [` `, (0, B.jsx)(`span`, {
					className: `min-w-0 truncate text-caption text-muted`,
					children: i
				})] }) : null]
			}),
			a ? (0, B.jsxs)(B.Fragment, { children: [` `, (0, B.jsx)(`span`, {
				className: `shrink-0 text-caption text-muted`,
				children: a
			})] }) : null,
			o ? (0, B.jsx)(`kbd`, {
				className: r(w, `max-sm:hidden`),
				children: o
			}) : null
		]
	});
}
var W = C(`p`), G = (0, B.jsx)(i, { name: `time.history` }), K = (0, B.jsx)(i, { name: `file.generic` }), q = [];
function J({ path: e, positions: t, isRecent: n, recentLabel: r, position: i }) {
	let a = e.lastIndexOf(`/`), o = a >= 0 ? e.slice(0, a) : ``, s = (0, z.useMemo)(() => (0, B.jsx)(j, {
		text: e.slice(a + 1),
		positions: t,
		offset: a + 1,
		className: `font-medium`
	}), [
		e,
		t,
		a
	]), c = (0, z.useMemo)(() => o || n && r ? (0, B.jsxs)(B.Fragment, { children: [o ? (0, B.jsx)(j, {
		text: o,
		positions: t,
		className: `font-mono`
	}) : null, n && r ? (0, B.jsx)(`span`, {
		className: `sr-only`,
		children: `, ${r}`
	}) : null] }) : void 0, [
		o,
		n,
		t,
		r
	]), l = (0, z.useMemo)(() => i ? (0, B.jsx)(`span`, {
		className: `hidden group-data-focused:inline`,
		children: i
	}) : void 0, [i]);
	return (0, B.jsx)(U, {
		id: e,
		textValue: e,
		layout: `inline`,
		icon: n ? G : K,
		title: s,
		description: c,
		meta: l
	});
}
function Y({ onOpenChange: e, paths: t, recent: n = q, onOpen: r, label: a, searchLabel: s, listLabel: c, placeholder: l, closeLabel: d, emptyLabel: f, isLoading: p = !1, loadingLabel: m, recentLabel: h, lineLabel: g, resultsLabel: _, limit: v = 60 }) {
	let [b, x] = (0, z.useState)(``), C = (0, z.useRef)(null);
	(0, z.useEffect)(() => C.current?.focus(), []);
	let { query: w, line: T, column: E } = S(b), D = (0, z.useMemo)(() => y(t, w, n, v), [
		t,
		w,
		n,
		v
	]), A = (0, z.useMemo)(() => new Set(n), [n]), j = (0, z.useCallback)(() => e(!1), [e]), N = (0, z.useCallback)((t) => {
		e(!1), r(String(t), {
			...T === void 0 ? {} : { line: T },
			...E === void 0 ? {} : { column: E }
		});
	}, [
		E,
		T,
		r,
		e
	]), P = (0, z.useCallback)(() => (0, B.jsx)(`p`, {
		className: `m-0 px-3 py-6 text-center text-body text-muted`,
		children: p ? m : f
	}), [
		f,
		p,
		m
	]), F = T !== void 0 && g ? g(T, E) : void 0;
	return (0, B.jsxs)(k, {
		"aria-label": a,
		className: `flex min-h-0 flex-1 flex-col outline-none`,
		children: [(0, B.jsxs)(M, {
			inputValue: b,
			onInputChange: x,
			children: [(0, B.jsxs)(ee, {
				"aria-label": s,
				className: `flex shrink-0 items-center gap-2 border-b border-border px-3`,
				children: [
					(0, B.jsx)(i, {
						name: `action.search`,
						"aria-hidden": `true`,
						className: `size-4 shrink-0 text-muted`
					}),
					(0, B.jsx)(O, {
						ref: C,
						...l === void 0 ? {} : { placeholder: l },
						spellCheck: !1,
						autoComplete: `off`,
						className: `h-12 min-w-0 flex-1 bg-transparent font-mono text-body text-fg outline-none placeholder:font-sans placeholder:text-muted [&::-webkit-search-cancel-button]:hidden`
					}),
					(0, B.jsx)(o, {
						"aria-label": d,
						onPress: j,
						className: `inline-grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-muted data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-sunken`,
						children: (0, B.jsx)(i, {
							name: `action.close`,
							"aria-hidden": `true`,
							className: `size-4`
						})
					})
				]
			}), (0, B.jsx)(u, {
				"aria-label": c,
				onAction: N,
				renderEmptyState: P,
				className: `min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 outline-none`,
				children: D.map((e) => (0, B.jsx)(J, {
					path: e.path,
					positions: e.positions,
					isRecent: !w && A.has(e.path),
					recentLabel: h,
					position: F
				}, e.path))
			})]
		}), (0, B.jsx)(`output`, {
			className: `sr-only`,
			children: _ && w ? _(D.length) : ``
		})]
	});
}
function te({ isOpen: e, onOpenChange: t, shortcut: n = !1, container: i, className: a, ...o }) {
	let s = (0, z.useCallback)(() => t(!e), [e, t]);
	return p(W, s, {
		enabled: n,
		inFields: !0
	}), (0, B.jsx)(N, {
		isOpen: e,
		onOpenChange: t,
		isDismissable: !0,
		...i ? { UNSTABLE_portalContainer: i } : {},
		className: m,
		children: (0, B.jsx)(P, {
			className: r(h, a),
			children: (0, B.jsx)(Y, {
				...o,
				onOpenChange: t
			})
		})
	});
}
function X({ label: e, children: t, shortcut: n, container: i, className: a, ...o }) {
	let s = n?.replaceAll(` `, `+`), c = (0, z.useCallback)(({ children: e, ...t }) => (0, B.jsx)(`button`, {
		...t,
		...s ? { "aria-keyshortcuts": s } : {},
		children: e
	}), [s]);
	return (0, B.jsxs)(I, {
		delay: 600,
		closeDelay: 100,
		children: [(0, B.jsx)(F, {
			...o,
			"aria-label": e,
			render: c,
			className: r(`inline-grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm border border-transparent text-muted transition-colors [&_svg]:size-4`, `data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-sunken data-disabled:cursor-not-allowed data-disabled:opacity-50`, `data-selected:border-accent data-selected:bg-accent-soft data-selected:text-accent-text forced-colors:data-selected:border-[Highlight] forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:text-[HighlightText] forced-colors:data-selected:forced-color-adjust-none`, a),
			children: t
		}), (0, B.jsxs)(L, {
			...i ? { UNSTABLE_portalContainer: i } : {},
			offset: 6,
			className: `flex max-w-64 items-center gap-2 rounded-md border border-border bg-surface px-2 py-1 text-caption text-fg shadow-md data-entering:animate-fade`,
			children: [e, n ? (0, B.jsx)(`kbd`, {
				className: w,
				children: n
			}) : null]
		})]
	});
}
function Z({ id: e, title: t, count: n, countLabel: i, children: a, className: o }) {
	return (0, B.jsxs)(c, {
		...e === void 0 ? {} : { id: e },
		className: r(`not-first:mt-1 not-first:border-t not-first:border-border`, o),
		children: [(0, B.jsxs)(R, {
			className: x,
			children: [(0, B.jsx)(`span`, {
				className: `min-w-0 truncate`,
				children: t
			}), n === void 0 ? null : (0, B.jsx)(`span`, {
				className: `ml-auto font-normal tracking-normal normal-case tabular-nums`,
				children: i === void 0 ? n : (0, B.jsxs)(B.Fragment, { children: [(0, B.jsx)(`span`, {
					"aria-hidden": `true`,
					children: n
				}), (0, B.jsx)(`span`, {
					className: `sr-only`,
					children: i
				})] })
			})]
		}), a]
	});
}
var ne = e({ default: () => pe }), re = [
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
	let [e, t] = (0, z.useState)(``), [n, r] = (0, z.useState)(``), [a, o] = (0, z.useState)(null), s = e.trim().toLowerCase(), c = s ? re.filter((e) => `${e.id} ${e.title}`.toLowerCase().includes(s)) : [], l = s ? ie.filter((e) => e.title.toLowerCase().includes(s)) : [], u = c.length + l.length;
	return (0, B.jsxs)(`div`, {
		ref: o,
		className: `flex flex-col gap-3`,
		children: [(0, B.jsxs)(H, {
			label: `Search issues and pages`,
			placeholder: `Search…`,
			value: e,
			onChange: t,
			onSubmit: r,
			shortcutKey: `/`,
			shortcutHint: `/`,
			emptyLabel: `No results for “${e.trim()}”. Press Enter to search everywhere.`,
			resultsLabel: s ? `${u} results` : ``,
			...a ? { container: a } : {},
			children: [c.length ? (0, B.jsx)(Z, {
				id: `issues`,
				title: `Issues`,
				count: c.length,
				countLabel: `${c.length} issues`,
				children: c.map((t) => (0, B.jsx)(U, {
					id: t.id,
					textValue: t.title,
					icon: (0, B.jsx)(i, { name: `status.checked` }),
					title: (0, B.jsx)(j, {
						text: t.title,
						query: e
					}),
					description: t.project,
					meta: t.id,
					onAction: () => r(t.id)
				}, t.id))
			}) : null, l.length ? (0, B.jsx)(Z, {
				id: `pages`,
				title: `Pages`,
				count: l.length,
				countLabel: `${l.length} pages`,
				children: l.map((t) => (0, B.jsx)(U, {
					id: t.id,
					textValue: t.title,
					icon: (0, B.jsx)(i, { name: `file.document` }),
					title: (0, B.jsx)(j, {
						text: t.title,
						query: e
					}),
					description: t.path,
					onAction: () => r(t.title)
				}, t.id))
			}) : null]
		}), (0, B.jsx)(`p`, {
			className: `m-0 text-caption text-muted`,
			children: n ? `Opened: ${n}` : `Try “board”, “sk-3” or “pri”.`
		})]
	});
}
function se() {
	let [e, t] = (0, z.useState)(null), [n, r] = (0, z.useState)(``), [a, o] = (0, z.useState)(!1), [s, c] = (0, z.useState)(!1), [l, u] = (0, z.useState)(!0), d = e ? { container: e } : {};
	return (0, B.jsxs)(`div`, {
		ref: t,
		className: `flex flex-col gap-2`,
		children: [(0, B.jsx)(H, {
			label: `Search in files`,
			placeholder: `Search in files…`,
			value: n,
			onChange: r,
			emptyLabel: `No matches in this folder.`,
			...d,
			actions: (0, B.jsxs)(B.Fragment, { children: [
				(0, B.jsx)(X, {
					label: `Match case`,
					shortcut: `Alt C`,
					isSelected: a,
					onChange: o,
					...d,
					children: (0, B.jsx)(i, {
						name: `search.match-case`,
						"aria-hidden": `true`
					})
				}),
				(0, B.jsx)(X, {
					label: `Match whole word`,
					shortcut: `Alt W`,
					isSelected: s,
					onChange: c,
					...d,
					children: (0, B.jsx)(i, {
						name: `search.whole-word`,
						"aria-hidden": `true`
					})
				}),
				(0, B.jsx)(X, {
					label: `Use regular expression`,
					shortcut: `Alt R`,
					isSelected: l,
					onChange: u,
					...d,
					children: (0, B.jsx)(i, {
						name: `search.regex`,
						"aria-hidden": `true`
					})
				}),
				(0, B.jsx)(X, {
					label: `Search hidden files`,
					isDisabled: !0,
					children: (0, B.jsx)(i, {
						name: `file.document`,
						"aria-hidden": `true`
					})
				})
			] })
		}), (0, B.jsx)(`p`, {
			className: `m-0 text-caption text-muted`,
			children: `Match case ${a ? `on` : `off`}, whole word ${s ? `on` : `off`}, regular expression ${l ? `on` : `off`}.`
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
	let e = Q[(0, z.useContext)(d) === `pl` ? `pl` : `en`], [t, n] = (0, z.useState)(!1), [r, a] = (0, z.useState)(``), [o, s] = (0, z.useState)(null), c = [
		{
			id: `board`,
			group: e.views,
			label: e.board,
			icon: (0, B.jsx)(i, { name: `nav.board` }),
			shortcut: `⌘ 1`,
			onAction: () => a(e.board)
		},
		{
			id: `list`,
			group: e.views,
			label: e.list,
			icon: (0, B.jsx)(i, { name: `layout.columns-3` }),
			shortcut: `⌘ 2`,
			onAction: () => a(e.list)
		},
		{
			id: `settings`,
			group: e.views,
			label: e.settings,
			icon: (0, B.jsx)(i, { name: `nav.settings` }),
			hint: e.settingsHint,
			onAction: () => a(e.settings)
		},
		{
			id: `project`,
			group: e.actions,
			label: e.project,
			icon: (0, B.jsx)(i, { name: `folder.add` }),
			onAction: () => a(e.project)
		},
		{
			id: `theme`,
			group: e.actions,
			label: e.theme,
			icon: (0, B.jsx)(i, { name: `theme.dark` }),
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
	return (0, B.jsxs)(`div`, {
		ref: s,
		className: `flex flex-wrap items-center gap-3`,
		children: [
			(0, B.jsx)(f, {
				variant: `outline`,
				onPress: () => n(!0),
				children: e.open
			}),
			(0, B.jsx)(`span`, {
				className: `text-caption text-muted`,
				children: r ? `${e.ran}: ${r}` : e.hint
			}),
			(0, B.jsx)(T, {
				isOpen: t,
				onOpenChange: n,
				commands: c,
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
	let e = Q[(0, z.useContext)(d) === `pl` ? `pl` : `en`], [t, n] = (0, z.useState)(!1), [r, i] = (0, z.useState)(null);
	return (0, B.jsxs)(`div`, {
		ref: i,
		className: `flex flex-wrap items-center gap-3`,
		children: [(0, B.jsx)(f, {
			variant: `outline`,
			onPress: () => n(!0),
			children: e.overlay
		}), (0, B.jsx)(b, {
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
	let [e, t] = (0, z.useState)(!1), [n, r] = (0, z.useState)(``), [i, a] = (0, z.useState)(null);
	return (0, B.jsxs)(`div`, {
		ref: a,
		className: `flex flex-wrap items-center gap-3`,
		children: [
			(0, B.jsx)(f, {
				variant: `outline`,
				onPress: () => t(!0),
				children: `Go to file`
			}),
			(0, B.jsx)(`span`, {
				className: `text-caption text-muted`,
				children: n ? `Opened: ${n}` : `Type “gls:40” to open a file at a line.`
			}),
			(0, B.jsx)(te, {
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
	return (0, B.jsxs)(u, {
		"aria-label": `Search results for “form”`,
		className: `flex max-w-xl flex-col rounded-lg border border-border bg-surface p-1`,
		children: [(0, B.jsxs)(Z, {
			id: `issues`,
			title: `Issues`,
			count: 14,
			countLabel: `14 issues`,
			children: [(0, B.jsx)(U, {
				id: `SK-12`,
				href: `#SK-12`,
				textValue: `Contact form loses the draft after a long pause`,
				icon: (0, B.jsx)(i, { name: `status.checked` }),
				title: (0, B.jsx)(j, {
					text: `Contact form loses the draft after a long pause`,
					query: `form`
				}),
				description: `Website · updated 2 hours ago`,
				meta: `SK-12`
			}), (0, B.jsx)(U, {
				id: `SK-90`,
				href: `#SK-90`,
				textValue: `Form labels are not read in Safari`,
				icon: (0, B.jsx)(i, { name: `status.checked` }),
				title: (0, B.jsx)(j, {
					text: `Form labels are not read in Safari`,
					query: `form`
				}),
				description: `Accessibility · updated yesterday`,
				meta: `SK-90`
			})]
		}), (0, B.jsxs)(Z, {
			id: `pages`,
			title: `Pages`,
			count: 1,
			countLabel: `1 page`,
			children: [(0, B.jsx)(U, {
				id: `contact`,
				href: `#contact`,
				textValue: `Contact`,
				icon: (0, B.jsx)(i, { name: `file.document` }),
				title: `Contact`,
				description: (0, B.jsx)(j, {
					text: `The form at the bottom of the contact page`,
					query: `form`
				}),
				layout: `stacked`
			}), (0, B.jsx)(U, {
				id: `archived`,
				textValue: `Old form (archived)`,
				icon: (0, B.jsx)(i, { name: `file.document` }),
				title: `Old form (archived)`,
				description: `Archived pages cannot be opened`,
				isDisabled: !0
			})]
		})]
	});
}
function fe() {
	let e = g(`src/search/GlobalSearch.tsx`, `glsr`, !0);
	return (0, B.jsxs)(`div`, {
		className: `flex flex-col gap-2 text-body`,
		children: [
			(0, B.jsx)(j, {
				text: `Café opening hours and the CAFE menu`,
				query: `cafe`
			}),
			(0, B.jsx)(j, {
				text: `src/search/GlobalSearch.tsx`,
				positions: e?.positions ?? [],
				className: `font-mono text-caption`
			}),
			(0, B.jsx)(j, {
				text: `A very long result title that wraps onto a second line on a narrow screen and still marks the word screen`,
				query: `screen`
			})
		]
	});
}
var pe = {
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
			render: () => (0, B.jsx)(oe, {})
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
			render: () => (0, B.jsx)(se, {})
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
			render: () => (0, B.jsx)(ce, {})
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
			render: () => (0, B.jsx)(le, {})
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
			render: () => (0, B.jsx)(ue, {})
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
			render: () => (0, B.jsx)(de, {})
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
			render: () => (0, B.jsx)(fe, {})
		}
	]
};
export { ne as t };
