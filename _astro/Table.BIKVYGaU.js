import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { _, f as r, g, t as s, y } from "./useOverflow.B66oVrUV.js";
import { a, t as c } from "./internal.BtWNXSQ-.js";
var l = e(t(), 1), u = g();
function d({ option: e, checked: t, onToggle: _ }) {
	let r = l.useCallback(() => _(e.id), [_, e.id]);
	return u.jsxs(`label`, { children: [u.jsx(`input`, {
		type: `checkbox`,
		checked: t,
		onChange: r
	}), e.header] });
}
function f({ options: e, total: t, shown: _, onToggle: r, labels: g }) {
	let [s, y] = l.useState(!1), a = l.useId(), c = l.useCallback(() => y((e) => !e), []);
	if (e.length === 0) return null;
	let f = t - e.filter((e) => !_.has(e.id)).length;
	return u.jsxs(`div`, {
		className: `sk-table-scroll__tools`,
		children: [u.jsxs(`button`, {
			type: `button`,
			className: `sk-button sk-button--outline sk-button--sm`,
			"aria-expanded": s,
			"aria-controls": a,
			onClick: c,
			children: [
				g.columns,
				u.jsx(`span`, {
					"aria-hidden": `true`,
					children: ` · `
				}),
				g.count(f, t)
			]
		}), u.jsxs(`fieldset`, {
			id: a,
			hidden: !s,
			className: `sk-table-scroll__panel`,
			children: [u.jsx(`legend`, { children: g.columns }), e.map((e) => u.jsx(d, {
				option: e,
				checked: _.has(e.id),
				onToggle: r
			}, e.id))]
		})]
	});
}
var p = r(`arrow.up`), m = r(`arrow.down`), h = r(`sort.none`);
function i({ children: e, direction: t, sortable: r = !0, onSort: g, align: s = `start`, className: a }) {
	let c = r || t ? u.jsx(t === `ascending` ? p : t === `descending` ? m : h, {
		"aria-hidden": `true`,
		className: _(`size-3.5 shrink-0`, t ? `text-fg` : `text-muted opacity-70`)
	}) : null, l = _(`inline-flex min-w-0 items-center gap-1`, s === `end` && `flex-row-reverse text-end`, a);
	return g ? u.jsxs(y, {
		onPress: g,
		className: _(l, `-mx-1 min-h-6 cursor-default rounded-sm px-1 outline-hidden data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`),
		children: [u.jsx(`span`, {
			className: `min-w-0 [overflow-wrap:anywhere]`,
			children: e
		}), c]
	}) : u.jsxs(`span`, {
		className: l,
		children: [u.jsx(`span`, {
			className: `min-w-0 [overflow-wrap:anywhere]`,
			children: e
		}), c]
	});
}
function n({ caption: e, captionHidden: t = !1, columns: r, rows: g, rowKey: y, layout: d = `scroll`, density: p = `comfortable`, zebra: m = !1, stickyHeader: h = !1, maxHeight: n, phoneLabels: v, sort: o, onSortChange: b, emptyState: x, isLoading: S, loadingLabel: C, error: w, className: T, scrollHint: E, tableClassName: D }) {
	let O = l.useId(), { attachBox: k, frameProps: A, boxProps: j, hintProps: M } = s(), N = d === `cards` || d === `stack`, P = d === `priority` && v !== void 0, F = N ? `cards` : P ? `priority` : void 0, [I, L] = l.useState(() => new Set()), R = l.useMemo(() => r.filter((e) => e.priority === `low`), [r]), z = l.useCallback((e) => L((t) => {
		let _ = new Set(t);
		return _.delete(e) || _.add(e), _;
	}), []), B = a({
		emptyState: g.length === 0 ? x : void 0,
		isLoading: S,
		loadingLabel: C,
		error: w
	}), V = N ? {
		table: `table`,
		group: `rowgroup`,
		row: `row`,
		column: `columnheader`,
		rowHeader: `rowheader`,
		cell: `cell`
	} : void 0, H = (e) => P && e.priority === `low` ? {
		"data-sk-priority": `low`,
		...I.has(e.id) ? { "data-sk-shown": `` } : {}
	} : {}, U = l.useMemo(() => n ? { "--sk-table-height": n } : void 0, [n]), W = l.useCallback((e) => {
		b && b({
			column: e,
			direction: o?.column === e && o.direction === `ascending` ? `descending` : `ascending`
		});
	}, [b, o]);
	return u.jsxs(`div`, {
		className: _(`min-w-0`, T),
		children: [
			!N && E && M ? u.jsx(`p`, {
				...M,
				children: E
			}) : null,
			P && v ? u.jsx(f, {
				options: R,
				total: r.length,
				shown: I,
				onToggle: z,
				labels: v
			}) : null,
			u.jsx(`div`, {
				className: `sk-table-scroll`,
				...A,
				children: u.jsx(`div`, {
					ref: k,
					...j({ labelledBy: O }),
					style: U,
					className: `sk-table-scroll__box`,
					children: u.jsxs(`table`, {
						role: V?.table,
						"aria-busy": S ? !0 : void 0,
						"data-sk-styled": ``,
						"data-sk-density": p,
						...F ? { "data-sk-phone": F } : {},
						...m ? { "data-sk-zebra": `` } : {},
						...h ? { "data-sk-table-sticky-head": `` } : {},
						...!N && r[0]?.isRowHeader ? { "data-sk-table-sticky": `` } : {},
						className: _(`w-full text-start`, D),
						children: [
							u.jsx(`caption`, {
								id: O,
								className: _(t ? `sr-only` : `border-b border-border px-4 py-3 text-start text-title font-semibold`),
								children: e
							}),
							u.jsx(`thead`, {
								role: V?.group,
								children: u.jsx(`tr`, {
									role: V?.row,
									children: r.map((e) => {
										let t = o?.column === e.id ? o.direction : void 0, r = e.kind ?? `text`;
										return u.jsx(`th`, {
											role: V?.column,
											scope: `col`,
											"aria-sort": e.allowsSorting ? t ?? `none` : void 0,
											...r === `numeric` ? { "data-numeric": `` } : {},
											...r === `actions` ? { "data-actions": `` } : {},
											...H(e),
											className: _(e.hideHeader && `sr-only`),
											children: e.allowsSorting ? u.jsx(i, {
												direction: t,
												align: r === `numeric` ? `end` : `start`,
												...b ? { onSort: () => W(e.id) } : {},
												children: e.header
											}) : e.header
										}, e.id);
									})
								})
							}),
							u.jsx(`tbody`, {
								role: V?.group,
								children: B ? u.jsx(`tr`, {
									role: V?.row,
									children: u.jsx(`td`, {
										role: V?.cell,
										colSpan: r.length,
										children: u.jsx(c, {
											kind: B.kind,
											children: B.content
										})
									})
								}) : g.map((e) => u.jsx(`tr`, {
									role: V?.row,
									children: r.map((t) => {
										let _ = t.isRowHeader ? `th` : `td`, r = t.kind ?? `text`, g = t.cell(e);
										return u.jsx(_, {
											role: t.isRowHeader ? V?.rowHeader : V?.cell,
											...t.isRowHeader ? { scope: `row` } : {},
											...N && !t.isRowHeader && r !== `actions` && !t.hideHeader ? { "data-label": t.header } : {},
											...r === `numeric` ? { "data-numeric": `` } : {},
											...r === `actions` ? { "data-actions": `` } : {},
											...H(t),
											children: t.truncate ? u.jsx(`span`, {
												className: `sk-table__truncate`,
												title: t.truncate(e),
												children: g
											}) : g
										}, t.id);
									})
								}, y(e)))
							})
						]
					})
				})
			})
		]
	});
}
export { i as n, f as r, n as t };
