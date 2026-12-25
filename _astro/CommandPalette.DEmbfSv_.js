import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { _, d as a, g as t, y as i } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t as l } from "./Autocomplete.CTpFc7fG.js";
import { c, n as u, o, s, v } from "./Dialog.DW1XNDfu.js";
import { s as f } from "./useLoadMoreSentinel.BjxyiktT.js";
import { r as p } from "./useTextField.Cx9944x6.js";
import { t as m } from "./Keyboard.CuX_SWYz.js";
import { n as h, t as g } from "./Modal.DzBwAjhU.js";
import { t as A } from "./SearchField.Djg_Kmz1.js";
import { t as d } from "./Highlight.CSEBjRmC.js";
import { i as y, n as b } from "./storage.DycSY7Q5.js";
var x = e(n(), 1), S = -.005, C = -.005, w = -.01, T = 1, E = .9, D = .8, O = .7, k = .6;
function r(e) {
	let t = /^(.*?)(?::(\d+))?(?::(\d+))?\s*$/.exec(e.trim());
	return t ? {
		query: (t[1] ?? ``).trim(),
		...t[2] ? { line: Number(t[2]) } : {},
		...t[3] ? { column: Number(t[3]) } : {}
	} : { query: e.trim() };
}
function j(e, t) {
	let n = 0;
	for (let r = 0; r < e.length && n < t.length; r++) e[r] === t[n] && n++;
	return n === t.length;
}
var M = (e, t, n) => e[t]?.[n] ?? -1 / 0;
function N(e, t, n = !1) {
	let r = t.length, i = e.length;
	if (!r) return {
		score: 0,
		positions: []
	};
	let a = e.toLowerCase(), l = t.toLowerCase();
	if (r > i || !j(a, l)) return null;
	if (r === i) return {
		score: 1e3,
		positions: n ? [...Array.from({ length: r }).keys()] : []
	};
	if (i > 1024) return {
		score: -1,
		positions: []
	};
	let c = function(e) {
		let t = new Float64Array(e.length), n = `/`;
		for (let r = 0; r < e.length; r++) {
			let i = e[r] ?? ``;
			n === `/` || n === `\\` ? t[r] = E : n === `-` || n === `_` || n === ` ` ? t[r] = D : n === `.` ? t[r] = k : n >= `a` && n <= `z` && i >= `A` && i <= `Z` && (t[r] = O), n = i;
		}
		return t;
	}(e), u = [], o = [];
	for (let e = 0; e < r; e++) {
		let t = new Float64Array(i), n = new Float64Array(i), s = -1 / 0, v = e === r - 1 ? C : w;
		for (let r = 0; r < i; r++) if (l[e] === a[r]) {
			let i = -1 / 0;
			e === 0 ? i = r * S + (c[r] ?? 0) : r > 0 && (i = Math.max(M(u, e - 1, r - 1) + (c[r] ?? 0), M(o, e - 1, r - 1) + T)), t[r] = i, s = Math.max(i, s + v), n[r] = s;
		} else t[r] = -1 / 0, s += v, n[r] = s;
		o.push(t), u.push(n);
	}
	let s = M(u, r - 1, i - 1);
	if (!n) return {
		score: s,
		positions: []
	};
	let v = Array.from({ length: r }, () => 0), f = !1;
	for (let e = r - 1, t = i - 1; e >= 0; e--) for (; t >= 0; t--) {
		let n = M(o, e, t);
		if (n !== -1 / 0 && (f || n === M(u, e, t))) {
			f = e > 0 && t > 0 && M(u, e, t) === M(o, e - 1, t - 1) + T, v[e] = t, t--;
			break;
		}
	}
	return {
		score: s,
		positions: v
	};
}
function P(e, t, n = [], r = 50) {
	let i = t.replaceAll(/\s+/g, ``), a = new Map(n.map((e, t) => [e, t])), l = (e) => {
		let t = a.get(e);
		return t === void 0 ? 0 : 3 * (1 - t / Math.max(n.length, 1)) + .5;
	};
	if (!i) {
		let t = new Set(e), i = new Set(), a = [];
		for (let l of [...n.filter((e) => t.has(e)), ...e]) {
			if (a.length >= r) break;
			i.has(l) || (i.add(l), a.push({
				path: l,
				score: 0,
				positions: []
			}));
		}
		return a;
	}
	let c = i.toLowerCase(), u = [];
	for (let t of e) {
		let e = t.toLowerCase();
		if (!j(e, c)) continue;
		let n = t.lastIndexOf(`/`), r = t.slice(n + 1), a = e.slice(n + 1), o, s = j(a, c) ? N(r, i) : null;
		if (s) o = s.score + 2, a.startsWith(c) && (o += 2), (a === c || a.split(`.`)[0] === c) && (o += 3);
		else {
			let e = N(t, i);
			if (!e) continue;
			o = e.score;
		}
		u.push({
			path: t,
			score: o + l(t) - t.length * .002
		});
	}
	return u.sort((e, t) => t.score - e.score || e.path.length - t.path.length || e.path.localeCompare(t.path)), u.slice(0, r).map(({ path: e, score: t }) => {
		let n = e.lastIndexOf(`/`), r = N(e.slice(n + 1), i, !0);
		return {
			path: e,
			score: t,
			positions: r ? r.positions.map((e) => e + n + 1) : N(e, i, !0)?.positions ?? []
		};
	});
}
var F = `group flex min-h-control-md cursor-pointer items-center gap-3 rounded-md px-3 py-1.5 text-body text-fg outline-none data-hovered:bg-hover data-focused:bg-selected data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus data-disabled:cursor-not-allowed data-disabled:opacity-50 forced-colors:data-focused:outline-2 forced-colors:data-focused:-outline-offset-2 forced-colors:data-focused:outline-[Highlight] [&_svg]:size-4 [&_svg]:shrink-0`, I = `inline-flex shrink-0 text-muted group-data-focused:text-fg`, L = `flex items-center gap-2 px-3 pt-3 pb-1 text-label font-semibold text-muted uppercase`, R = `inline-flex h-5 shrink-0 items-center rounded-sm border border-border bg-sunken px-1.5 font-mono text-label text-muted`, z = `fixed inset-0 z-(--sk-z-modal) flex items-start justify-center bg-scrim data-entering:animate-fade sm:px-4 sm:pt-[12vh]`, B = `flex h-dvh w-full flex-col overflow-hidden bg-surface text-fg shadow-lg outline-none data-entering:animate-rise sm:h-auto sm:max-h-[min(36rem,76vh)] sm:max-w-[40rem] sm:rounded-xl sm:border sm:border-border forced-colors:border`, V = new Set(), H = new Map();
function U(e) {
	return V.add(e), () => {
		V.delete(e);
	};
}
var W = () => null;
function ee({ recent: e, defaultRecent: t, onRecentChange: n, recentKey: r, limit: i }) {
	let [a, l] = x.useState(t ?? []), c = r ?? null, u = x.useCallback(() => c === null ? null : b(c) ?? H.get(c) ?? null, [c]), o = x.useSyncExternalStore(U, u, W), s = x.useMemo(() => function(e) {
		if (e === null) return null;
		try {
			let t = JSON.parse(e);
			return Array.isArray(t) ? t.filter((e) => typeof e == `string`) : null;
		} catch {
			return null;
		}
	}(o), [o]), v = e ?? s ?? a;
	return [v, x.useCallback((t) => {
		let r = [t, ...v.filter((e) => e !== t)].slice(0, Math.max(0, i));
		if (n?.(r), e !== void 0 || (l(r), c === null)) return;
		let a = JSON.stringify(r);
		y(c, a) || H.set(c, a);
		for (let e of V) e();
	}, [
		v,
		i,
		n,
		e,
		c
	])];
}
var G = (e) => e instanceof HTMLElement && (e.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) || e.closest(`[contenteditable]:not([contenteditable="false"])`) !== null);
function K(e, t, { enabled: n, inFields: r = !1 }) {
	let i = x.useRef({
		matches: e,
		run: t
	});
	x.useLayoutEffect(() => {
		i.current = {
			matches: e,
			run: t
		};
	}), x.useEffect(() => {
		if (!n) return;
		let e = (e) => {
			e.defaultPrevented || e.isComposing || (r || !G(e.target) && !G(document.activeElement)) && i.current.matches(e) && (e.preventDefault(), i.current.run());
		};
		return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e);
	}, [n, r]);
}
var q = (e) => (t) => (t.metaKey || t.ctrlKey) && !t.altKey && !t.shiftKey && t.key.toLowerCase() === e, J = (e) => (t) => !t.metaKey && !t.ctrlKey && !t.altKey && t.key === e, Y = t(), te = J(`?`);
function ne({ group: e }) {
	let t = x.useId();
	return Y.jsxs(`section`, {
		"aria-labelledby": t,
		className: `not-first:mt-4`,
		children: [Y.jsx(`h3`, {
			id: t,
			className: `m-0 pb-1 text-label font-semibold text-muted uppercase`,
			children: e.label
		}), Y.jsx(`dl`, {
			className: `m-0 divide-y divide-border`,
			children: e.shortcuts.map((e) => Y.jsxs(`div`, {
				className: `flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2`,
				children: [Y.jsx(`dt`, {
					className: `min-w-0 text-body text-fg`,
					children: e.label
				}), Y.jsx(`dd`, {
					className: `m-0 flex shrink-0 gap-1`,
					children: e.keys.map((e) => Y.jsx(m, {
						className: R,
						children: e
					}, e))
				})]
			}, e.id))
		})]
	});
}
function X({ isOpen: e, onOpenChange: t, groups: n, label: r, closeLabel: l, shortcut: c = !1, footer: o, container: s, className: f }) {
	let p = x.useCallback(() => {
		e || t(!0);
	}, [e, t]), m = x.useCallback(() => t(!1), [t]);
	return K(te, p, { enabled: c }), Y.jsx(h, {
		isOpen: e,
		onOpenChange: t,
		isDismissable: !0,
		...s ? { UNSTABLE_portalContainer: s } : {},
		className: z,
		children: Y.jsx(g, {
			className: _(B, f),
			children: Y.jsxs(u, {
				"aria-label": r,
				className: `flex min-h-0 flex-1 flex-col outline-none`,
				children: [
					Y.jsxs(`div`, {
						className: `flex shrink-0 items-center gap-2 border-b border-border py-1 ps-4 pe-2`,
						children: [Y.jsx(v, {
							slot: `title`,
							className: `m-0 min-w-0 flex-1 text-title font-semibold text-fg`,
							children: r
						}), Y.jsx(i, {
							"aria-label": l,
							onPress: m,
							className: `inline-grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-muted data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-sunken`,
							children: Y.jsx(a, {
								name: `action.close`,
								"aria-hidden": `true`,
								className: `size-4`
							})
						})]
					}),
					Y.jsx(`div`, {
						className: `min-h-0 flex-1 overflow-y-auto overscroll-contain p-4`,
						children: n.map((e) => Y.jsx(ne, { group: e }, e.id))
					}),
					o ? Y.jsx(`div`, {
						className: `shrink-0 border-t border-border px-4 py-2 text-caption text-muted`,
						children: o
					}) : null
				]
			})
		})
	});
}
var Z = `recent:`, Q = (e) => [
	e.label,
	e.hint,
	...e.keywords ?? []
].filter(Boolean).join(` `), $ = (e, t) => {
	let n = t.replaceAll(/\s+/g, ``).toLowerCase();
	return !n || j(e.toLowerCase(), n);
}, re = q(`k`);
function ie({ onOpenChange: e, commands: t, label: n, searchLabel: r, listLabel: v, placeholder: h, emptyLabel: g, closeLabel: y, resultsLabel: b, footer: S, recentLabel: C, recentIds: w, onChoose: T }) {
	let [E, D] = x.useState(``), O = x.useRef(null);
	x.useEffect(() => O.current?.focus(), []);
	let k = x.useMemo(() => {
		let e = new Map();
		for (let n of t) {
			let t = n.group ?? ``;
			e.set(t, [...e.get(t) ?? [], n]);
		}
		return [...e.entries()];
	}, [t]), j = x.useMemo(() => new Map(t.map((e) => [e.id, e])), [t]), M = E.replaceAll(/\s+/g, ``), P = x.useMemo(() => C && !M ? w.flatMap((e) => {
		let t = j.get(e);
		return t ? [t] : [];
	}) : [], [
		C,
		M,
		w,
		j
	]), z = x.useMemo(() => [...t.filter((e) => e.isDisabled).map((e) => e.id), ...P.filter((e) => e.isDisabled).map((e) => Z + e.id)], [t, P]), B = x.useMemo(() => t.filter((e) => $(Q(e), E)).length, [t, E]), V = x.useCallback(() => e(!1), [e]), H = x.useCallback((t) => {
		let n = String(t), r = n.startsWith(Z) && !j.has(n) ? n.slice(7) : n, i = j.get(r);
		i && (T(r), e(!1), i.onAction());
	}, [
		j,
		T,
		e
	]), U = x.useCallback(() => Y.jsx(`p`, {
		className: `m-0 px-3 py-6 text-center text-body text-muted`,
		children: g(E)
	}), [g, E]), W = P.length > 0 ? [[Z, P], ...k] : k;
	return Y.jsxs(u, {
		"aria-label": n,
		className: `flex min-h-0 flex-1 flex-col outline-none`,
		children: [
			Y.jsxs(l, {
				inputValue: E,
				onInputChange: D,
				filter: $,
				children: [Y.jsxs(A, {
					"aria-label": r,
					className: `flex shrink-0 items-center gap-2 border-b border-border px-3`,
					children: [
						Y.jsx(a, {
							name: `action.search`,
							"aria-hidden": `true`,
							className: `size-4 shrink-0 text-muted`
						}),
						Y.jsx(p, {
							ref: O,
							...h === void 0 ? {} : { placeholder: h },
							className: `h-12 min-w-0 flex-1 bg-transparent text-title text-fg outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden`
						}),
						Y.jsx(i, {
							"aria-label": y,
							onPress: V,
							className: `inline-grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-muted data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-sunken`,
							children: Y.jsx(a, {
								name: `action.close`,
								"aria-hidden": `true`,
								className: `size-4`
							})
						})
					]
				}), Y.jsx(c, {
					"aria-label": v,
					onAction: H,
					disabledKeys: z,
					renderEmptyState: U,
					className: `min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 outline-none`,
					children: W.map(([e, t]) => {
						let n = e === Z && t === P, r = n ? C : e;
						return Y.jsxs(s, {
							id: n ? Z : e || `default`,
							className: `not-first:mt-1`,
							children: [r ? Y.jsx(f, {
								className: L,
								children: r
							}) : null, t.map((e) => {
								let t = n ? Z + e.id : e.id, r = M ? N(e.label, M, !0) : null;
								return Y.jsxs(o, {
									id: t,
									textValue: Q(e),
									className: F,
									children: [
										e.icon ? Y.jsx(`span`, {
											"aria-hidden": `true`,
											className: I,
											children: e.icon
										}) : null,
										Y.jsxs(`span`, {
											className: `flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2`,
											children: [Y.jsx(`span`, {
												className: `min-w-0 break-words`,
												children: r ? Y.jsx(d, {
													text: e.label,
													positions: r.positions
												}) : e.label
											}), e.hint ? Y.jsxs(Y.Fragment, { children: [` `, Y.jsx(`span`, {
												className: `min-w-0 truncate text-caption text-muted`,
												children: e.hint
											})] }) : null]
										}),
										e.shortcut ? Y.jsx(m, {
											className: _(R, `max-sm:hidden`),
											children: e.shortcut
										}) : null
									]
								}, t);
							})]
						}, n ? Z : e || `default`);
					})
				})]
			}),
			S ? Y.jsx(`div`, {
				className: `hidden shrink-0 border-t border-border px-3 py-2 text-caption text-muted sm:block`,
				children: S
			}) : null,
			Y.jsx(`output`, {
				className: `sr-only`,
				children: b && E ? b(B) : ``
			})
		]
	});
}
function ae({ isOpen: e, onOpenChange: t, shortcut: n = !1, container: r, className: i, recent: a, defaultRecent: l, onRecentChange: c, recentLimit: u = 5, recentKey: o, shortcutOverlay: s, ...v }) {
	K(re, x.useCallback(() => t(!e), [e, t]), {
		enabled: n,
		inFields: !0
	});
	let [f, p] = ee({
		recent: a,
		defaultRecent: l,
		onRecentChange: c,
		recentKey: o,
		limit: u
	}), [m, A] = x.useState(!1);
	return Y.jsxs(Y.Fragment, { children: [Y.jsx(h, {
		isOpen: e,
		onOpenChange: t,
		isDismissable: !0,
		...r ? { UNSTABLE_portalContainer: r } : {},
		className: z,
		children: Y.jsx(g, {
			className: _(B, i),
			children: Y.jsx(ie, {
				...v,
				onOpenChange: t,
				recentIds: f,
				onChoose: p
			})
		})
	}), s ? Y.jsx(X, {
		...s,
		isOpen: m,
		onOpenChange: A,
		shortcut: !0,
		...r ? { container: r } : {}
	}) : null] });
}
export { K as a, z as c, B as d, N as f, J as i, I as l, P as m, X as n, L as o, r as p, q as r, R as s, ae as t, F as u };
