import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { _ as i, d as a, f as n, g as r, y as o } from "./useOverflow.B66oVrUV.js";
import { n as s } from "./react-dom.D67QX-DD.js";
import { t as c } from "./IconButton.BjJkKtVw.js";
import { t as l } from "./ToggleButton.D_-IBl54.js";
import { t as u } from "./TrackerBadge.BhJWp3Y0.js";
import { t as d } from "./Badge.DcIR66lV.js";
import { t as f } from "./Spinner.Cij0fbA4.js";
import { c as p } from "./ListBox.DpyfXM7Z.js";
import { n as m, r as h } from "./GridList.WnqZ7Zdt.js";
import { y } from "./useDrop.rI9qI3Ty.js";
import { t as _ } from "./useDragAndDrop.CZDSDwnC.js";
import { t as v } from "./DragHandle.B5b36Ot-.js";
import { t as g } from "./Avatar.DkjqXV2d.js";
import { a as b, t as x } from "./MenuItem.BBC23uUC.js";
import { t as S } from "./MenuLabel.XSJ6KLG3.js";
import { t as C } from "./Link.C_AS1Bun.js";
import { t as w } from "./Table.BIKVYGaU.js";
var T = t(s(), 1), E = T.createContext(null);
function D() {
	let e = T.useContext(E);
	if (!e) throw Error(`BoardColumn and BoardCard render inside a Board.`);
	return e;
}
var O = T.createContext(null), k = `outline-offset-(--sk-focus-offset) data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus`, A = `has-[[data-stretched][data-focus-visible]]:outline-solid has-[[data-stretched][data-focus-visible]]:outline-(length:--sk-focus-width) has-[[data-stretched][data-focus-visible]]:outline-offset-(--sk-focus-offset) has-[[data-stretched][data-focus-visible]]:outline-focus`, j = `inline-flex max-w-full min-w-0 items-center gap-1 align-middle text-caption font-medium whitespace-nowrap`, M = r(), N = `font-mono text-caption font-medium tracking-tight whitespace-nowrap text-muted`;
function P({ children: e, href: t, linkProps: n, isClosed: r = !1, className: a, ...o }) {
	let s = r && `line-through decoration-1`;
	return t === void 0 ? M.jsx(`span`, {
		...o,
		translate: `no`,
		className: i(N, s, a),
		children: e
	}) : M.jsx(C, {
		...n,
		...o,
		href: t,
		translate: `no`,
		className: i(N, `inline-flex min-h-6 items-center rounded-sm underline-offset-2 transition-colors duration-(--sk-duration-fast) data-hovered:text-fg data-hovered:underline data-pressed:text-fg`, k, s, a),
		children: e
	});
}
var ee = {
	bug: n(`issue.bug`),
	feature: n(`ai.sparkles`),
	task: n(`status.checked`),
	improvement: n(`trend.rising`),
	epic: n(`issue.epic`)
}, te = {
	bug: `text-danger`,
	feature: `text-ok`,
	task: `text-info`,
	improvement: `text-accent-text`,
	epic: `text-tool-skills`
};
function F({ kind: e, label: t, compact: n = !1, icon: r, title: a, className: o, ...s }) {
	let c = ee[e];
	return M.jsxs(`span`, {
		...s,
		"data-kind": e,
		title: a ?? (n ? t : void 0),
		className: i(j, `text-fg`, o),
		children: [M.jsx(`span`, {
			"aria-hidden": !0,
			className: i(`inline-flex shrink-0 [&>svg]:size-4`, te[e]),
			children: r ?? M.jsx(c, { focusable: `false` })
		}), M.jsx(`span`, {
			className: n ? `sr-only` : `min-w-0 truncate`,
			children: t
		})]
	});
}
function I({ children: e, color: t, onRemove: n, removeLabel: r, isDisabled: s = !1, title: c, className: l, ...u }) {
	let d = T.useMemo(() => t ? { backgroundColor: t } : void 0, [t]), f = n !== void 0 && r !== void 0;
	return M.jsxs(`span`, {
		...u,
		title: c ?? e,
		className: i(`inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-sm border border-border bg-sunken align-middle text-caption font-medium whitespace-nowrap text-fg`, f ? `min-h-6 ps-1.5 pe-0.5` : `min-h-5 px-1.5 py-0.5`, s && `opacity-60`, l),
		children: [
			M.jsx(`span`, {
				"aria-hidden": !0,
				style: d,
				className: i(`size-2 shrink-0 rounded-full border border-transparent`, !t && `bg-muted`)
			}),
			M.jsx(`span`, {
				className: `min-w-0 truncate`,
				children: e
			}),
			f ? M.jsx(o, {
				"aria-label": r,
				onPress: n,
				isDisabled: s,
				className: i(`inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-transparent text-muted transition-colors duration-(--sk-duration-fast) data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed forced-colors:data-disabled:text-[GrayText]`, k),
				children: M.jsx(a, {
					name: `action.close`,
					"aria-hidden": !0,
					focusable: `false`,
					className: `size-3.5`
				})
			}) : null
		]
	});
}
var ne = i(`inline-flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-sm border border-dashed border-border-strong px-1.5 text-caption font-medium text-muted transition-colors duration-(--sk-duration-fast) data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`, k);
function L({ labels: e, label: t, emptyLabel: n, onRemove: r, removeLabel: a, max: s, moreLabel: c, lessLabel: l, className: u }) {
	let [d, f] = T.useState(!1), p = T.useId(), m = T.useCallback(() => f((e) => !e), []);
	if (e.length === 0) return n ? M.jsx(`p`, {
		className: i(`text-caption text-muted`, u),
		children: n
	}) : null;
	let h = s !== void 0 && e.length > s, y = h && !d ? e.slice(0, Math.max(0, s)) : e, _ = e.length - y.length;
	return M.jsxs(`div`, {
		className: i(`flex min-w-0 flex-wrap items-center gap-1`, u),
		children: [M.jsx(`ul`, {
			id: p,
			"aria-label": t,
			className: `flex min-w-0 max-w-full flex-wrap items-center gap-1`,
			children: y.map((e) => M.jsx(`li`, {
				className: `flex min-w-0 max-w-full`,
				children: M.jsx(I, {
					...e.color === void 0 ? {} : { color: e.color },
					...r && a ? {
						onRemove: () => r(e),
						removeLabel: a(e)
					} : {},
					children: e.name
				})
			}, e.id))
		}), h && c !== void 0 && l !== void 0 ? M.jsx(o, {
			"aria-controls": p,
			"aria-expanded": d,
			...d ? {} : { "aria-label": c(_) },
			onPress: m,
			className: ne,
			children: d ? l : `+${_}`
		}) : null]
	});
}
var re = n(`time.overdue`), ie = n(`time.due`);
function ae({ person: e, unassignedLabel: t, className: n }) {
	return M.jsxs(`span`, {
		className: i(`inline-flex min-w-0 items-center gap-2 text-body`, n),
		children: [e ? M.jsx(g, {
			name: e.name,
			size: `xs`,
			decorative: !0,
			...e.avatarSrc === void 0 ? {} : { src: e.avatarSrc }
		}) : M.jsx(g, {
			size: `xs`,
			decorative: !0
		}), M.jsx(`span`, {
			className: i(`min-w-0 truncate`, e ? `text-fg` : `text-muted`),
			children: e ? e.name : t
		})]
	});
}
function R({ due: e, dueLabel: t, overdueLabel: n, className: r }) {
	let a = !!e.overdue, o = a ? re : ie;
	return M.jsxs(`span`, {
		"data-overdue": a || void 0,
		...a && n ? { title: n } : {},
		className: i(`inline-flex items-center gap-1 text-caption whitespace-nowrap`, a ? `font-semibold text-danger` : `text-muted`, r),
		children: [
			M.jsx(o, {
				"aria-hidden": !0,
				focusable: `false`,
				className: `size-3.5 shrink-0`
			}),
			t ? M.jsx(`span`, {
				className: `sr-only`,
				children: `${t} `
			}) : null,
			M.jsx(`time`, {
				dateTime: e.dateTime,
				children: e.text
			}),
			a && n ? M.jsx(`span`, {
				className: `sr-only`,
				children: ` ${n}`
			}) : null
		]
	});
}
var oe = {
	urgent: n(`chevron.double-up`),
	high: n(`chevron.up`),
	medium: n(`priority.medium`),
	low: n(`chevron.down`),
	lowest: n(`chevron.double-down`)
}, se = {
	urgent: `text-danger`,
	high: `text-warn`,
	medium: `text-muted`,
	low: `text-muted`,
	lowest: `text-muted`
};
function z({ level: e, label: t, fieldLabel: n, compact: r = !1, title: a, className: o, ...s }) {
	let c = oe[e];
	return M.jsxs(`span`, {
		...s,
		"data-level": e,
		title: a ?? (r ? t : void 0),
		className: i(j, se[e], o),
		children: [
			M.jsx(c, {
				"aria-hidden": !0,
				focusable: `false`,
				className: `size-4 shrink-0`,
				strokeWidth: 2.25
			}),
			n ? M.jsx(`span`, {
				className: `sr-only`,
				children: `${n} `
			}) : null,
			M.jsx(`span`, {
				className: r ? `sr-only` : `min-w-0 truncate`,
				children: t
			})
		]
	});
}
var ce = {
	todo: n(`status.todo`),
	in_progress: n(`status.in-progress`),
	done: n(`status.ok`),
	canceled: n(`status.canceled`)
}, le = {
	todo: `neutral`,
	in_progress: `accent`,
	done: `ok`,
	canceled: `neutral`
}, ue = {
	todo: `text-muted`,
	in_progress: `text-accent-text`,
	done: `text-ok`,
	canceled: `text-muted`
};
function B({ category: e, className: t }) {
	let n = ce[e];
	return M.jsx(n, {
		"aria-hidden": !0,
		focusable: `false`,
		className: i(`size-3.5 shrink-0`, ue[e], t)
	});
}
var de = i(`group/card relative flex min-w-0 flex-col gap-2 rounded-md border border-border bg-surface p-3 text-body text-fg shadow-sm outline-hidden`, `transition-[border-color,box-shadow,opacity] duration-(--sk-duration-fast) motion-reduce:transition-none`, `data-hovered:border-border-strong data-hovered:shadow-md data-[href]:cursor-pointer`, `data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-2 data-focus-visible:outline-focus`, `data-dragging:opacity-50 data-dragging:border-dashed data-dragging:border-accent`), V = `up`, H = `down`, et = M.jsx(a, { name: `arrow.up` }), tt = M.jsx(a, { name: `arrow.down` });
function nt({ issue: e, board: t, column: n }) {
	let { labels: r, columns: i, container: o, move: s } = t, l = n.column.items.findIndex((t) => t.key === e.key), u = n.column.items, d = u[l - 1], f = u[l + 1], p = T.useMemo(() => [...d ? [] : [V], ...f ? [] : [H]], [d, f]), m = r.move(e), h = T.useMemo(() => M.jsx(c, {
		label: m,
		size: `sm`,
		variant: `ghost`,
		container: o ?? null,
		children: M.jsx(a, {
			name: `action.more`,
			"aria-hidden": !0,
			focusable: `false`
		})
	}), [m, o]), y = T.useCallback((t) => {
		let r = n.column.id;
		if (t === V && d) s({
			keys: [e.key],
			from: r,
			to: r,
			target: {
				key: d.key,
				position: `before`
			}
		});
		else if (t === H && f) s({
			keys: [e.key],
			from: r,
			to: r,
			target: {
				key: f.key,
				position: `after`
			}
		});
		else {
			let n = i[Number(String(t).slice(4))];
			if (!n || n.id === r) return;
			let a = n.items[0];
			s({
				keys: [e.key],
				from: r,
				to: n.id,
				...a ? { target: {
					key: a.key,
					position: `before`
				} } : {}
			});
		}
	}, [
		n.column.id,
		i,
		e.key,
		s,
		f,
		d
	]);
	return M.jsxs(b, {
		trigger: h,
		container: o ?? null,
		disabledKeys: p,
		onAction: y,
		children: [u.length > 1 ? M.jsxs(M.Fragment, { children: [M.jsx(x, {
			id: V,
			icon: et,
			children: r.moveUp
		}), M.jsx(x, {
			id: H,
			icon: tt,
			children: r.moveDown
		})] }) : null, M.jsx(S, {
			label: r.moveTo,
			children: i.flatMap((e, t) => t === n.index ? [] : [M.jsx(x, {
				id: `col-${t}`,
				...e.category ? { icon: M.jsx(B, { category: e.category }) } : {},
				children: e.title
			}, String(e.id))])
		})]
	});
}
function rt({ issue: e, onAction: t, footer: n, className: r }) {
	let a = D(), o = T.useContext(O), s = T.useRef(null), { labels: c, isReadOnly: l, focusKey: u, clearFocus: d } = a, f = `${e.key} ${e.title}`, p = e.due;
	return T.useEffect(() => {
		if (u !== e.key) return;
		let t = requestAnimationFrame(() => {
			let e = s.current;
			if (d(), !e) return;
			let t = document.activeElement;
			t && t !== document.body && e.contains(t) || e.focus();
		});
		return () => cancelAnimationFrame(t);
	}, [
		u,
		e.key,
		d
	]), M.jsxs(h, {
		ref: s,
		id: e.key,
		textValue: f,
		...e.href === void 0 ? {} : { href: e.href },
		...t === void 0 ? {} : { onAction: t },
		className: i(de, r),
		children: [
			M.jsxs(`div`, {
				className: `flex min-w-0 items-center gap-2`,
				children: [
					l ? null : M.jsx(v, {
						label: c.drag(e),
						className: `-ms-1`
					}),
					M.jsx(P, {
						isClosed: e.status?.category === `done`,
						className: `min-w-0 truncate`,
						children: e.key
					}),
					M.jsxs(`span`, {
						className: `ms-auto flex shrink-0 items-center gap-1`,
						children: [e.priority ? M.jsx(z, {
							level: e.priority.level,
							label: e.priority.label,
							compact: !0,
							...c.priority === void 0 ? {} : { fieldLabel: c.priority }
						}) : null, l || !o ? null : M.jsx(nt, {
							issue: e,
							board: a,
							column: o
						})]
					})
				]
			}),
			M.jsx(`span`, {
				className: `block leading-snug font-medium [overflow-wrap:anywhere]`,
				children: e.title
			}),
			e.labels && e.labels.length > 0 ? c.moreLabels && c.fewerLabels ? M.jsx(L, {
				labels: e.labels,
				label: c.labels,
				max: 3,
				moreLabel: c.moreLabels,
				lessLabel: c.fewerLabels
			}) : M.jsx(L, {
				labels: e.labels,
				label: c.labels
			}) : null,
			M.jsxs(`div`, {
				className: `flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1`,
				children: [e.type ? M.jsx(F, {
					kind: e.type.kind,
					label: e.type.label
				}) : M.jsx(`span`, {}), M.jsxs(`span`, {
					className: `ms-auto flex min-w-0 items-center gap-2`,
					children: [p ? M.jsx(R, {
						due: p,
						dueLabel: c.due,
						overdueLabel: c.overdue
					}) : null, e.assignee ? M.jsx(g, {
						name: e.assignee.name,
						size: `sm`,
						...e.assignee.avatarSrc === void 0 ? {} : { src: e.assignee.avatarSrc }
					}) : M.jsx(g, {
						unassignedLabel: c.unassigned,
						size: `sm`
					})]
				})]
			}),
			n ? M.jsx(`div`, {
				className: `min-w-0 border-t border-border pt-2 text-caption text-muted`,
				children: n
			}) : null
		]
	});
}
async function it(e, t) {
	return (await Promise.all(e.filter(y).map((e) => e.getText(t)))).flatMap((e) => {
		try {
			let t = JSON.parse(e);
			return t.key === void 0 || t.from === void 0 ? [] : [{
				key: t.key,
				from: t.from
			}];
		} catch {
			return [];
		}
	});
}
var at = [], ot = `mx-1 h-0.5 shrink-0 rounded-full outline-hidden data-drop-target:bg-accent forced-colors:data-drop-target:bg-[Highlight]`;
function U({ column: e, children: t, onAdd: n, addLabel: r, isLoading: s = !1, loadingLabel: c, className: l }) {
	let u = D(), d = T.useId(), f = T.useId(), { dragType: h, labels: y, isReadOnly: v, move: g, headingLevel: b } = u, x = u.columns.findIndex((t) => t.id === e.id), S = e.items.length, C = e.limit !== void 0 && S > e.limit, w = e.items.at(-1)?.key, E = T.useCallback(async (t, n) => {
		let r = await it(t, h), i = r[0];
		i && g({
			keys: r.map((e) => e.key),
			from: i.from,
			to: e.id,
			...n ? { target: n } : {}
		});
	}, [
		e.id,
		h,
		g
	]), { dragAndDropHooks: A } = _({
		isDisabled: v,
		getItems: (t) => [...t].map((t) => ({
			[h]: JSON.stringify({
				key: t,
				from: e.id
			}),
			"text/plain": String(t)
		})),
		getAllowedDropOperations: () => [`move`],
		acceptedDragTypes: [h],
		onReorder: (t) => {
			t.target.dropPosition !== `on` && g({
				keys: [...t.keys],
				from: e.id,
				to: e.id,
				target: {
					key: t.target.key,
					position: t.target.dropPosition
				}
			});
		},
		onInsert: async (e) => {
			e.target.dropPosition !== `on` && await E(e.items, {
				key: e.target.key,
				position: e.target.dropPosition
			});
		},
		onRootDrop: async (e) => {
			await E(e.items, w === void 0 ? void 0 : {
				key: w,
				position: `after`
			});
		},
		renderDropIndicator: (e) => M.jsx(p, {
			target: e,
			className: ot
		})
	}), j = T.useCallback(({ isDropTarget: e }) => s ? M.jsxs(`output`, {
		className: `flex items-center justify-center gap-2 px-3 py-6 text-caption text-muted`,
		children: [M.jsx(a, {
			name: `status.loading`,
			"aria-hidden": !0,
			focusable: `false`,
			className: `size-4 shrink-0 animate-spin motion-reduce:animate-none in-[.a11y-reduce-motion]:animate-none`
		}), M.jsx(`span`, { children: c })]
	}) : M.jsx(`div`, {
		className: i(`flex min-h-20 items-center justify-center rounded-md border border-dashed px-3 py-4 text-center text-caption text-muted transition-colors duration-(--sk-duration-fast) motion-reduce:transition-none`, e ? `border-accent bg-accent-soft text-accent-text` : `border-border-strong`),
		children: y.empty
	}), [
		s,
		y.empty,
		c
	]), N = T.useMemo(() => ({
		column: e,
		index: x
	}), [e, x]), P = s ? at : e.items;
	return M.jsxs(`section`, {
		"aria-labelledby": d,
		"aria-busy": s || void 0,
		"data-category": e.category,
		className: i(`flex w-full min-w-0 flex-col rounded-lg border border-border bg-sunken`, `@3xl/board:w-72 @3xl/board:shrink-0`, l),
		children: [
			M.jsxs(`div`, {
				className: `flex min-h-control-md items-center gap-2 px-3 pt-2.5 pb-2`,
				children: [T.createElement(`h${b}`, {
					id: d,
					className: `flex min-w-0 flex-1 items-center gap-1.5 text-body font-semibold text-fg`
				}, e.category ? M.jsx(B, { category: e.category }, `icon`) : null, M.jsx(`span`, {
					className: `min-w-0 [overflow-wrap:anywhere]`,
					children: e.title
				}, `title`)), M.jsxs(`span`, {
					"data-over-limit": C || void 0,
					className: i(`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-caption font-medium tabular-nums`, C ? `border-warn bg-warn-soft text-warn` : `border-transparent bg-surface text-muted`),
					children: [
						C ? M.jsx(a, {
							name: `status.warning`,
							"aria-hidden": !0,
							focusable: `false`,
							className: `size-3.5 shrink-0`
						}) : null,
						M.jsx(`span`, {
							"aria-hidden": !0,
							children: e.limit === void 0 ? S : `${S}/${e.limit}`
						}),
						M.jsx(`span`, {
							className: `sr-only`,
							children: y.count(S)
						}),
						C && y.overLimit && e.limit !== void 0 ? M.jsx(`span`, {
							className: `sr-only`,
							children: ` ${y.overLimit(e.limit)}`
						}) : null
					]
				})]
			}),
			M.jsx(O.Provider, {
				value: N,
				children: M.jsx(m, {
					"aria-labelledby": d,
					items: P,
					layout: `stack`,
					...v ? {} : { dragAndDropHooks: A },
					renderEmptyState: j,
					className: i(`flex min-h-20 flex-1 flex-col gap-2 px-2 pb-2 outline-hidden`, `data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus`, `data-drop-target:bg-accent-soft data-drop-target:outline-dashed data-drop-target:outline-2 data-drop-target:-outline-offset-2 data-drop-target:outline-accent`),
					children: (e) => t ? t(e) : M.jsx(rt, { issue: e })
				})
			}),
			n && r ? M.jsxs(o, {
				onPress: n,
				isDisabled: v,
				"aria-labelledby": `${f} ${d}`,
				className: i(`mx-2 mb-2 inline-flex min-h-control-sm cursor-pointer items-center gap-1.5 rounded-md border border-transparent px-2 text-caption font-medium text-muted transition-colors duration-(--sk-duration-fast) data-hovered:bg-surface data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50 forced-colors:data-disabled:text-[GrayText]`, k),
				children: [M.jsx(a, {
					name: `action.add`,
					"aria-hidden": !0,
					focusable: `false`,
					className: `size-4 shrink-0`
				}), M.jsx(`span`, {
					id: f,
					children: r
				})]
			}) : null
		]
	});
}
function W({ "aria-label": e, columns: t, onMove: n, labels: r, isReadOnly: o = !1, headingLevel: s = 2, children: c, isLoading: l = !1, loadingLabel: u, error: d, emptyState: p, container: m, className: h }) {
	let y = T.useId(), _ = T.useRef(null), v = function(e) {
		let [t, n] = T.useState(!1);
		return T.useEffect(() => {
			let t = e.current;
			if (!t || typeof ResizeObserver > `u`) return;
			let r = () => n(t.scrollWidth > t.clientWidth + 1), i = new ResizeObserver(r);
			i.observe(t);
			for (let e of t.children) i.observe(e);
			return r(), () => i.disconnect();
		}, [e]), t;
	}(_), [g, b] = T.useState(null), x = `application/x-skribly-board-${y.replace(/[^a-zA-Z0-9]/g, ``)}`, S = o || n === void 0, C = T.useCallback((e) => {
		S || e.keys.length === 0 || (b(e.keys[0] ?? null), n?.(e));
	}, [n, S]), w = T.useCallback(() => b(null), []), D = T.useMemo(() => ({
		dragType: x,
		columns: t,
		labels: r,
		isReadOnly: S,
		headingLevel: s,
		container: m,
		move: C,
		focusKey: g,
		clearFocus: w
	}), [
		x,
		t,
		r,
		S,
		s,
		m,
		C,
		g,
		w
	]), O;
	return O = d != null && d !== !1 ? M.jsxs(`div`, {
		role: `alert`,
		className: `flex items-center gap-2 rounded-lg border border-danger bg-danger-soft px-4 py-3 text-body font-medium text-danger`,
		children: [M.jsx(a, {
			name: `status.danger`,
			"aria-hidden": !0,
			focusable: `false`,
			className: `size-4 shrink-0`
		}), M.jsx(`div`, {
			className: `min-w-0 [overflow-wrap:anywhere]`,
			children: d
		})]
	}) : l ? M.jsx(`div`, {
		"aria-busy": `true`,
		className: `flex min-h-40 items-center justify-center rounded-lg border border-dashed border-border px-4 py-8`,
		children: M.jsx(f, {
			label: u ?? ``,
			showLabel: u !== void 0,
			decorative: u === void 0,
			size: `md`
		})
	}) : t.length === 0 ? p ? M.jsx(`div`, {
		className: `rounded-lg border border-dashed border-border-strong px-6 py-10 text-center text-body text-muted`,
		children: p
	}) : null : M.jsx(`div`, {
		ref: _,
		...v ? {
			tabIndex: 0,
			role: `group`,
			"aria-label": e
		} : {},
		className: i(`flex min-w-0 flex-col gap-3 rounded-lg outline-offset-(--sk-focus-offset) focus-visible:outline-solid focus-visible:outline-(length:--sk-focus-width) focus-visible:outline-focus`, `@3xl/board:flex-row @3xl/board:items-start @3xl/board:overflow-x-auto @3xl/board:overscroll-x-contain @3xl/board:pb-3`),
		children: t.map((e) => M.jsx(T.Fragment, { children: c ? c(e) : M.jsx(U, { column: e }) }, e.id))
	}), M.jsx(E.Provider, {
		value: D,
		children: M.jsx(`section`, {
			"aria-label": e,
			"aria-busy": l || void 0,
			className: i(`@container/board min-w-0`, h),
			children: O
		})
	});
}
var st = n(`status.danger`), ct = n(`status.ok`);
function lt({ message: e, visible: t = !1, className: n }) {
	let r = e?.tone === `danger`, a = r ? st : ct, o = (n) => e && (e.tone ?? `ok`) === n ? M.jsxs(`span`, {
		className: i(t ? `flex items-start gap-2` : `block`),
		children: [t ? M.jsx(a, {
			"aria-hidden": !0,
			focusable: `false`,
			className: i(`mt-0.5 size-4 shrink-0`, r ? `text-danger` : `text-ok`)
		}) : null, M.jsxs(`span`, {
			className: `min-w-0 [overflow-wrap:anywhere]`,
			children: [t && e.toneLabel ? M.jsx(`strong`, {
				className: i(`font-semibold`, r ? `text-danger` : `text-ok`),
				children: `${e.toneLabel} `
			}) : null, e.text]
		})]
	}, e.id) : null, s = t && e ? `rounded-md border px-3 py-2 text-body text-fg` : void 0;
	return M.jsxs(`div`, {
		className: n,
		children: [M.jsx(`output`, {
			"aria-live": `polite`,
			"aria-atomic": `true`,
			className: t && e && !r ? i(s, `border-ok bg-ok-soft`) : `sr-only`,
			children: o(`ok`)
		}), M.jsx(`div`, {
			role: `alert`,
			"aria-live": `assertive`,
			"aria-atomic": `true`,
			className: t && r ? i(s, `border-danger bg-danger-soft`) : `sr-only`,
			children: o(`danger`)
		})]
	});
}
function G({ category: e, children: t, size: n = `md`, title: r, ...i }) {
	let a = T.useMemo(() => M.jsx(B, {
		category: e,
		className: `text-current`
	}), [e]);
	return M.jsx(d, {
		...i,
		size: n,
		title: r ?? t,
		tone: le[e],
		icon: a,
		"data-category": e,
		children: t
	});
}
function ut({ issue: e, labelsLabel: t, unassignedLabel: n, priorityLabel: r, dueLabel: a, overdueLabel: o, elementType: s = `div`, actions: c, isCurrent: l = !1, className: u, ...d }) {
	let f = e.status?.category === `done` || e.status?.category === `canceled`;
	return M.jsx(s, {
		...d,
		...l ? { "aria-current": `true` } : {},
		className: i(`@container/row relative block min-w-0 rounded-md border border-transparent transition-colors duration-(--sk-duration-fast) motion-reduce:transition-none`, e.href && `hover:bg-hover`, l && `bg-selected shadow-[inset_3px_0_0_var(--sk-accent)] forced-colors:border-[Highlight]`, A, u),
		children: M.jsxs(`div`, {
			className: `grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1.5 px-3 py-2.5 @2xl/row:grid-cols-[6.5rem_minmax(0,1fr)_auto] @2xl/row:items-center`,
			children: [
				M.jsx(P, {
					isClosed: f,
					children: e.key
				}),
				M.jsxs(`div`, {
					className: `flex min-w-0 flex-col gap-1`,
					children: [e.href ? M.jsx(C, {
						href: e.href,
						"data-stretched": ``,
						className: `font-medium text-fg underline-offset-2 outline-hidden [overflow-wrap:anywhere] after:absolute after:inset-0 after:rounded-md after:content-[''] data-hovered:underline`,
						children: e.title
					}) : M.jsx(`span`, {
						className: `font-medium text-fg [overflow-wrap:anywhere]`,
						children: e.title
					}), e.labels && e.labels.length > 0 ? M.jsx(L, {
						labels: e.labels,
						label: t
					}) : null]
				}),
				M.jsxs(`div`, {
					className: `col-span-2 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1.5 @2xl/row:col-span-1 @2xl/row:flex-nowrap @2xl/row:justify-end`,
					children: [
						e.type ? M.jsx(F, {
							kind: e.type.kind,
							label: e.type.label
						}) : null,
						e.status ? M.jsx(G, {
							category: e.status.category,
							children: e.status.label
						}) : null,
						e.priority ? M.jsx(z, {
							level: e.priority.level,
							label: e.priority.label,
							...r === void 0 ? {} : { fieldLabel: r }
						}) : null,
						e.due ? M.jsx(R, {
							due: e.due,
							dueLabel: a,
							overdueLabel: o
						}) : null,
						M.jsx(ae, {
							person: e.assignee,
							unassignedLabel: n,
							className: `max-w-48`
						}),
						e.updated ? M.jsx(`time`, {
							dateTime: e.updated.dateTime,
							className: `text-caption whitespace-nowrap text-muted`,
							children: e.updated.text
						}) : null,
						c ? M.jsx(`span`, {
							className: `relative z-1 flex shrink-0 items-center gap-1`,
							children: c
						}) : null
					]
				})
			]
		})
	});
}
var dt = [
	`key`,
	`title`,
	`type`,
	`status`,
	`priority`,
	`assignee`,
	`updated`
], en = [], tn = (e) => e.key;
function nn(e, t, { labelsLabel: n, unassignedLabel: r, overdueLabel: i }) {
	switch (e) {
		case `key`: return M.jsx(P, {
			isClosed: t.status?.category === `done` || t.status?.category === `canceled`,
			children: t.key
		});
		case `title`: return M.jsxs(`span`, {
			className: `flex min-w-0 flex-col gap-1`,
			children: [t.href ? M.jsx(C, {
				href: t.href,
				className: rn,
				children: t.title
			}) : M.jsx(`span`, {
				className: `font-medium`,
				children: t.title
			}), t.labels && t.labels.length > 0 ? M.jsx(L, {
				labels: t.labels,
				label: n
			}) : null]
		});
		case `type`: return t.type ? M.jsx(F, {
			kind: t.type.kind,
			label: t.type.label
		}) : null;
		case `status`: return t.status ? M.jsx(G, {
			category: t.status.category,
			children: t.status.label
		}) : null;
		case `priority`: return t.priority ? M.jsx(z, {
			level: t.priority.level,
			label: t.priority.label
		}) : null;
		case `assignee`: return M.jsx(ae, {
			person: t.assignee,
			unassignedLabel: r
		});
		case `due`: return t.due ? M.jsx(R, {
			due: t.due,
			overdueLabel: i
		}) : null;
		case `updated`: return t.updated ? M.jsx(`time`, {
			dateTime: t.updated.dateTime,
			className: `text-caption whitespace-nowrap text-muted`,
			children: t.updated.text
		}) : null;
	}
}
var rn = `font-medium text-fg underline-offset-2 rounded-sm data-hovered:underline ${k}`;
function K({ caption: e, captionHidden: t = !1, issues: n, headers: r, columns: i = dt, labelsLabel: a, unassignedLabel: o, overdueLabel: s, layout: c = `stack`, sort: l, onSortChange: u, sortable: d = en, emptyState: f, isLoading: p, loadingLabel: m, error: h, className: y }) {
	let _ = T.useMemo(() => {
		let e = {
			labelsLabel: a,
			unassignedLabel: o,
			overdueLabel: s
		};
		return i.flatMap((t) => {
			let n = r[t];
			return n === void 0 ? [] : [{
				id: t,
				header: n,
				cell: (n) => nn(t, n, e),
				...t === `title` ? { isRowHeader: !0 } : {},
				...d.includes(t) ? { allowsSorting: !0 } : {}
			}];
		});
	}, [
		i,
		r,
		a,
		s,
		d,
		o
	]);
	return M.jsx(w, {
		caption: e,
		captionHidden: t,
		columns: _,
		rows: n,
		rowKey: tn,
		layout: c,
		sort: l,
		...u === void 0 ? {} : { onSortChange: u },
		emptyState: n.length === 0 ? f : void 0,
		isLoading: p,
		loadingLabel: m,
		error: h,
		...y === void 0 ? {} : { className: y },
		tableClassName: c === `scroll` ? `min-w-[52rem]` : `sm:min-w-[52rem]`
	});
}
var an = `rounded-sm text-start font-medium text-fg outline-hidden after:absolute after:inset-0 after:rounded-lg after:content-[''] data-disabled:cursor-not-allowed data-disabled:text-muted`;
function on({ taskKey: e, title: t, status: n, priority: r, leading: a, meta: s, href: c, onPress: l, isCurrent: u = !1, isDisabled: d = !1, isPending: p = !1, pendingLabel: m, actions: h, clampTitle: y = !0, elementType: _ = `div`, className: v }) {
	let g = d || p, b = u ? { "aria-current": `true` } : {}, x = M.jsx(`span`, {
		...y ? { title: t } : {},
		className: i(`block [overflow-wrap:anywhere]`, y && `line-clamp-2`),
		children: t
	}), S;
	return S = c === void 0 ? l === void 0 ? M.jsx(`span`, {
		className: `font-medium text-fg`,
		children: x
	}) : M.jsx(o, {
		...b,
		onPress: l,
		isDisabled: g,
		"data-stretched": ``,
		className: i(an, `cursor-pointer`),
		children: x
	}) : M.jsx(C, {
		...b,
		href: c,
		isDisabled: g,
		"data-stretched": ``,
		className: i(an, `data-hovered:underline underline-offset-2`),
		children: x
	}), M.jsxs(_, {
		"aria-busy": p || void 0,
		"data-current": u || void 0,
		className: i(`relative flex min-w-0 items-start gap-3 rounded-lg border border-border bg-surface p-3 text-body transition-[border-color,background-color,box-shadow] duration-(--sk-duration-fast) motion-reduce:transition-none`, !g && (c !== void 0 || l !== void 0) && `hover:border-border-strong hover:bg-hover`, u && `border-accent bg-selected shadow-[inset_3px_0_0_var(--sk-accent)] forced-colors:border-[Highlight]`, d && `border-dashed border-border-strong bg-sunken`, A, v),
		children: [
			a ? M.jsx(`span`, {
				className: `flex shrink-0 items-center`,
				children: a
			}) : null,
			M.jsxs(`div`, {
				className: `flex min-w-0 flex-1 flex-col gap-1`,
				children: [
					M.jsxs(`div`, {
						className: `flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1`,
						children: [
							M.jsx(P, { children: e }),
							n,
							r
						]
					}),
					S,
					s && s.length > 0 ? M.jsx(`p`, {
						className: `flex min-w-0 flex-wrap items-center gap-x-1.5 text-caption text-muted`,
						children: T.Children.map(s, (e, t) => M.jsxs(`span`, {
							className: `inline-flex min-w-0 items-center gap-x-1.5 [overflow-wrap:anywhere]`,
							children: [t > 0 ? M.jsx(`span`, {
								"aria-hidden": !0,
								children: `·`
							}) : null, e]
						}))
					}) : null
				]
			}),
			p || h ? M.jsxs(`div`, {
				className: `relative z-1 flex shrink-0 items-center gap-1`,
				children: [p ? M.jsx(f, {
					label: m ?? ``,
					showLabel: m !== void 0,
					decorative: m === void 0,
					size: `sm`
				}) : null, h]
			}) : null
		]
	});
}
var sn = e({ default: () => tr }), q = {
	frontend: {
		id: `frontend`,
		name: `frontend`,
		color: `var(--sk-info)`
	},
	backend: {
		id: `backend`,
		name: `backend`,
		color: `var(--sk-tool-skills)`
	},
	a11y: {
		id: `a11y`,
		name: `accessibility`,
		color: `var(--sk-ok)`
	},
	search: {
		id: `search`,
		name: `search`,
		color: `var(--sk-warn)`
	},
	docs: {
		id: `docs`,
		name: `docs`,
		color: `var(--sk-muted)`
	},
	perf: {
		id: `perf`,
		name: `performance`,
		color: `var(--sk-tool-agent)`
	}
}, J = [
	{
		key: `SK-101`,
		title: `Search suggestions skip words with accented letters`,
		href: `#SK-101`,
		type: {
			kind: `bug`,
			label: `Bug`
		},
		status: {
			category: `todo`,
			label: `To do`
		},
		priority: {
			level: `urgent`,
			label: `Urgent`
		},
		labels: [q.search, q.backend],
		assignee: { name: `Ada Lovelace` },
		updated: {
			dateTime: `2026-11-08T09:12:00Z`,
			text: `2 hours ago`
		},
		due: {
			dateTime: `2026-11-05`,
			text: `5 Nov`,
			overdue: !0
		}
	},
	{
		key: `SK-102`,
		title: `Keyboard shortcut sheet for the editor`,
		href: `#SK-102`,
		type: {
			kind: `feature`,
			label: `Feature`
		},
		status: {
			category: `in_progress`,
			label: `In progress`
		},
		priority: {
			level: `high`,
			label: `High`
		},
		labels: [q.frontend, q.a11y],
		assignee: { name: `Grace Hopper` },
		updated: {
			dateTime: `2026-11-07T16:40:00Z`,
			text: `yesterday`
		},
		due: {
			dateTime: `2026-11-20`,
			text: `20 Nov`
		}
	},
	{
		key: `SK-103`,
		title: `Move the export queue to a background worker so large projects no longer time out while the archive is being built`,
		href: `#SK-103`,
		type: {
			kind: `improvement`,
			label: `Improvement`
		},
		status: {
			category: `in_progress`,
			label: `In review`
		},
		priority: {
			level: `medium`,
			label: `Medium`
		},
		labels: [
			q.backend,
			q.perf,
			q.docs,
			q.search,
			q.frontend
		],
		updated: {
			dateTime: `2026-11-06T11:00:00Z`,
			text: `2 days ago`
		}
	},
	{
		key: `SK-104`,
		title: `Write the getting started guide`,
		href: `#SK-104`,
		type: {
			kind: `task`,
			label: `Task`
		},
		status: {
			category: `done`,
			label: `Done`
		},
		priority: {
			level: `low`,
			label: `Low`
		},
		labels: [q.docs],
		assignee: { name: `Alan Turing` },
		updated: {
			dateTime: `2026-11-01T08:00:00Z`,
			text: `last week`
		}
	},
	{
		key: `SK-105`,
		title: `Offline mode`,
		href: `#SK-105`,
		type: {
			kind: `epic`,
			label: `Epic`
		},
		status: {
			category: `todo`,
			label: `Backlog`
		},
		priority: {
			level: `lowest`,
			label: `Lowest`
		},
		assignee: { name: `Katherine Johnson` },
		updated: {
			dateTime: `2026-10-20T08:00:00Z`,
			text: `3 weeks ago`
		}
	},
	{
		key: `SK-106`,
		title: `Drop the legacy import format`,
		href: `#SK-106`,
		type: {
			kind: `task`,
			label: `Task`
		},
		status: {
			category: `canceled`,
			label: `Won’t do`
		},
		priority: {
			level: `low`,
			label: `Low`
		},
		updated: {
			dateTime: `2026-10-12T08:00:00Z`,
			text: `last month`
		}
	}
], Y = (e) => J.find((t) => t.key === e) ?? J[0], X = {
	move: (e) => `Move ${e.key}`,
	moveTo: `Move to`,
	moveUp: `Move up`,
	moveDown: `Move down`,
	drag: (e) => `Drag ${e.key}`,
	count: (e) => e === 1 ? `1 issue` : `${e} issues`,
	overLimit: (e) => `Over the limit of ${e}`,
	empty: `No issues. Drop a card here.`,
	labels: `Labels`,
	priority: `Priority`,
	unassigned: `Unassigned`,
	overdue: `Overdue`,
	due: `Due`,
	moreLabels: (e) => `Show ${e} more labels`,
	fewerLabels: `Show fewer`
}, Z = [
	{
		id: `todo`,
		title: `To do`,
		category: `todo`,
		items: [Y(`SK-101`), Y(`SK-105`)]
	},
	{
		id: `doing`,
		title: `In progress`,
		category: `in_progress`,
		limit: 1,
		items: [Y(`SK-102`), Y(`SK-103`)]
	},
	{
		id: `review`,
		title: `In review`,
		category: `in_progress`,
		items: []
	},
	{
		id: `done`,
		title: `Done`,
		category: `done`,
		items: [Y(`SK-104`)]
	}
];
function cn() {
	let [e, t] = T.useState(Z), [n, r] = T.useState(!1), [i, a] = T.useState(null), o = T.useRef(0), s = T.useCallback((i) => {
		o.current += 1;
		let s = e.find((e) => e.id === i.to), c = i.keys.join(`, `);
		n ? (r(!1), a({
			id: o.current,
			tone: `danger`,
			toneLabel: `Error:`,
			text: `Could not move ${c}. The card is back in its column.`
		})) : (t((e) => function(e, t) {
			let n = new Set(t.keys), r = [];
			for (let t of e) for (let e of t.items) n.has(e.key) && r.push(e);
			let i = t.keys.flatMap((e) => r.filter((t) => t.key === e));
			return e.map((e) => {
				let r = e.items.filter((e) => !n.has(e.key));
				if (e.id !== t.to) return r.length === e.items.length ? e : {
					...e,
					items: r
				};
				let a = 0;
				if (t.target) {
					let e = r.findIndex((e) => e.key === t.target?.key);
					a = e === -1 ? r.length : t.target.position === `after` ? e + 1 : e;
				}
				return {
					...e,
					items: [
						...r.slice(0, a),
						...i,
						...r.slice(a)
					]
				};
			});
		}(e, i)), a({
			id: o.current,
			tone: `ok`,
			toneLabel: `Saved:`,
			text: `${c} moved to ${s?.title ?? ``}.`
		}));
	}, [e, n]);
	return M.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [
			M.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-2`,
				children: [M.jsx(l, {
					size: `sm`,
					isSelected: n,
					onChange: r,
					children: `Fail the next save`
				}), M.jsx(`p`, {
					className: `text-caption text-muted`,
					children: `Drag a card, use its handle with Enter and the arrow keys, or open its menu.`
				})]
			}),
			M.jsx(lt, {
				message: i,
				visible: !0
			}),
			M.jsx(W, {
				"aria-label": `Sprint 14`,
				columns: e,
				onMove: s,
				labels: X,
				headingLevel: 3,
				children: (e) => M.jsx(U, {
					column: e,
					onAdd: () => void 0,
					addLabel: `Add issue`,
					children: (e) => M.jsx(rt, { issue: e })
				})
			})
		]
	});
}
function ln() {
	return M.jsxs(`div`, {
		className: `grid gap-4 lg:grid-cols-2`,
		children: [M.jsx(W, {
			"aria-label": `Read-only board`,
			columns: Z.slice(0, 2),
			labels: X,
			isReadOnly: !0,
			headingLevel: 3
		}), M.jsxs(`div`, {
			className: `flex flex-col gap-4`,
			children: [
				M.jsx(W, {
					"aria-label": `Board, loading`,
					columns: [],
					labels: X,
					isLoading: !0,
					loadingLabel: `Loading the board`
				}),
				M.jsx(W, {
					"aria-label": `Board, failed`,
					columns: [],
					labels: X,
					error: `Could not load the board. Check the connection and try again.`
				}),
				M.jsx(W, {
					"aria-label": `Board, no statuses`,
					columns: [],
					labels: X,
					emptyState: `This project has no statuses yet.`
				}),
				M.jsx(W, {
					"aria-label": `Board, one column loading`,
					columns: Z.slice(2, 3),
					labels: X,
					headingLevel: 3,
					children: (e) => M.jsx(U, {
						column: e,
						isLoading: !0,
						loadingLabel: `Loading issues`
					})
				})
			]
		})]
	});
}
var Q = {
	key: `Key`,
	title: `Title`,
	type: `Type`,
	status: `Status`,
	priority: `Priority`,
	assignee: `Assignee`,
	due: `Due`,
	updated: `Updated`
}, $ = {
	urgent: 0,
	high: 1,
	medium: 2,
	low: 3,
	lowest: 4
};
function un() {
	let [e, t] = T.useState({
		column: `priority`,
		direction: `ascending`
	}), n = T.useMemo(() => J.toSorted((t, n) => {
		let r = e.column === `priority` ? $[t.priority?.level ?? `lowest`] - $[n.priority?.level ?? `lowest`] : t.key.localeCompare(n.key);
		return e.direction === `ascending` ? r : -r;
	}), [e]);
	return M.jsxs(`div`, {
		className: `flex flex-col gap-6`,
		children: [
			M.jsx(K, {
				caption: `Open issues`,
				issues: n,
				headers: Q,
				labelsLabel: `Labels`,
				unassignedLabel: `Unassigned`,
				overdueLabel: `Overdue`,
				sort: e,
				onSortChange: t,
				sortable: [`key`, `priority`]
			}),
			M.jsx(K, {
				caption: `Due this week, scrolling in its own box`,
				layout: `scroll`,
				issues: J.slice(0, 3),
				headers: Q,
				columns: [
					`key`,
					`title`,
					`status`,
					`assignee`,
					`due`
				],
				labelsLabel: `Labels`,
				unassignedLabel: `Unassigned`,
				overdueLabel: `Overdue`
			}),
			M.jsxs(`div`, {
				className: `grid gap-4 md:grid-cols-3`,
				children: [
					M.jsx(K, {
						caption: `Empty`,
						issues: [],
						headers: Q,
						columns: [`key`, `title`],
						labelsLabel: `Labels`,
						unassignedLabel: `Unassigned`,
						emptyState: `No issues match these filters.`
					}),
					M.jsx(K, {
						caption: `Loading`,
						issues: [],
						headers: Q,
						columns: [`key`, `title`],
						labelsLabel: `Labels`,
						unassignedLabel: `Unassigned`,
						isLoading: !0,
						loadingLabel: `Loading issues`
					}),
					M.jsx(K, {
						caption: `Error`,
						issues: [],
						headers: Q,
						columns: [`key`, `title`],
						labelsLabel: `Labels`,
						unassignedLabel: `Unassigned`,
						error: `Could not load issues. Try again.`
					})
				]
			})
		]
	});
}
function dn() {
	let [e, t] = T.useState([
		q.frontend,
		q.a11y,
		q.perf
	]);
	return M.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [M.jsxs(`div`, {
			className: `flex flex-wrap gap-2`,
			children: [
				M.jsx(I, {
					color: q.frontend.color,
					children: `frontend`
				}),
				M.jsx(I, {
					color: q.backend.color,
					children: `backend`
				}),
				M.jsx(I, { children: `no colour` }),
				M.jsx(I, {
					color: q.docs.color,
					className: `max-w-40`,
					children: `documentation for the public interface`
				})
			]
		}), M.jsxs(`div`, {
			className: `flex flex-wrap gap-2`,
			children: [e.map((e) => M.jsx(I, {
				...e.color === void 0 ? {} : { color: e.color },
				onRemove: () => t((t) => t.filter((t) => t.id !== e.id)),
				removeLabel: `Remove ${e.name}`,
				children: e.name
			}, e.id)), M.jsx(I, {
				color: q.search.color,
				onRemove: () => void 0,
				removeLabel: `Remove search`,
				isDisabled: !0,
				children: `search`
			})]
		})]
	});
}
function er() {
	let [e, t] = T.useState(`SK-102`), [n, r] = T.useState(null), i = J.slice(0, 4);
	return M.jsxs(`ul`, {
		className: `flex max-w-xl flex-col gap-2`,
		children: [i.map((i) => M.jsx(`li`, { children: M.jsx(on, {
			taskKey: i.key,
			title: i.title,
			leading: M.jsx(u, {
				kind: `skribly`,
				label: `Skribly Tracker`,
				size: 24
			}),
			...i.status ? { status: M.jsx(G, {
				category: i.status.category,
				size: `sm`,
				children: i.status.label
			}) } : {},
			...i.priority ? { priority: M.jsx(z, {
				level: i.priority.level,
				label: i.priority.label
			}) } : {},
			meta: [
				`Skribly Tracker`,
				`Web app`,
				i.updated?.text ?? ``
			],
			onPress: () => t(i.key),
			isCurrent: e === i.key,
			isPending: n === i.key,
			pendingLabel: `Starting`,
			actions: M.jsx(c, {
				label: `Start ${i.key}`,
				size: `sm`,
				variant: `ghost`,
				isDisabled: n !== null,
				onPress: () => r(i.key),
				children: M.jsx(a, {
					name: `media.play`,
					"aria-hidden": !0
				})
			})
		}) }, i.key)), M.jsx(`li`, { children: M.jsx(on, {
			taskKey: `org/site#58`,
			title: `Read-only task from an archived repository`,
			leading: M.jsx(u, {
				kind: `github`,
				label: `GitHub`,
				size: 24
			}),
			status: M.jsx(d, {
				size: `sm`,
				children: `Closed`
			}),
			meta: [`GitHub`, `archived`],
			href: `#org-site-58`,
			isDisabled: !0
		}) })]
	});
}
var tr = {
	title: `Tracker`,
	status: `stable`,
	description: `Issues and the board of Skribly Tracker, and the tasks the Agent pulls from any tracker. Status, priority and type each pair a glyph shape with a word, so nothing rests on colour; lists reflow from 320px; the board moves cards by pointer, keyboard, screen reader and a one-tap menu, and says what happened through live regions. Built to WCAG 2.2 AA as a target.`,
	pl: {
		title: `Tracker`,
		description: `Zgłoszenia i tablica Skribly Tracker oraz zadania, które Agent pobiera z dowolnego trackera. Status, priorytet i typ łączą kształt znaku ze słowem, więc nic nie opiera się na kolorze; listy układają się od 320 px; tablica przenosi karty wskaźnikiem, klawiaturą, czytnikiem ekranu i menu jednego dotknięcia oraz mówi, co się stało, przez regiony na żywo. Budowane z celem WCAG 2.2 AA.`
	},
	demos: [
		{
			name: `IssueKey`,
			components: [`IssueKey`],
			description: `The project key and number of an issue in the monospace face. Pick it wherever an issue is named, and pass href when the key should open the issue.`,
			usage: `<IssueKey href="/issues/SK-101">SK-101</IssueKey>`,
			accessibility: `Plain text, or a React Aria link with a visible focus ring and a 24px tall target. translate="no" keeps page translators away from it. isClosed strikes it through, so say closed in words nearby as well, for example with a status badge.`,
			pl: {
				description: `Klucz projektu i numer zgłoszenia czcionką o stałej szerokości. Wybierz go wszędzie, gdzie zgłoszenie jest nazwane, i przekaż href, gdy klucz ma otwierać zgłoszenie.`,
				accessibility: `Zwykły tekst albo link React Aria z widoczną obwódką fokusa i celem o wysokości 24 px. translate="no" odsuwa od niego tłumaczy stron. isClosed go przekreśla, więc napisz też słowami obok, że zgłoszenie jest zamknięte, na przykład plakietką statusu.`
			},
			render: () => M.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-4`,
				children: [
					M.jsx(P, { children: `SK-101` }),
					M.jsx(P, {
						href: `#SK-102`,
						children: `SK-102`
					}),
					M.jsx(P, {
						isClosed: !0,
						children: `SK-104`
					})
				]
			})
		},
		{
			name: `IssueStatusBadge`,
			components: [`IssueStatusBadge`],
			description: `A status under the project’s own name, tinted by its category: not started, in progress, done or cancelled. Pick it for the status of an issue in lists, cards and headers.`,
			usage: `<IssueStatusBadge category="in_progress">{status.name}</IssueStatusBadge>`,
			accessibility: `The name is plain text, so it is read as written. Each category has its own glyph shape (an empty ring, a dashed ring, a ticked ring, a struck ring), hidden from screen readers. Text and tint pairs come from the tokens in every theme, and a transparent border keeps the outline in forced colours. Long names truncate with the full name in the title.`,
			pl: {
				description: `Status pod własną nazwą projektu, podbarwiony według kategorii: nierozpoczęte, w toku, zrobione albo anulowane. Wybierz go dla statusu zgłoszenia na listach, kartach i w nagłówkach.`,
				accessibility: `Nazwa jest zwykłym tekstem, więc jest odczytywana tak, jak napisano. Każda kategoria ma własny kształt znaku (pusty pierścień, przerywany pierścień, pierścień z ptaszkiem, przekreślony pierścień), ukryty przed czytnikami ekranu. Pary tekstu i podbarwienia pochodzą z tokenów w każdym motywie, a przezroczysta ramka zachowuje obrys w trybie wymuszonych kolorów. Długie nazwy są ucinane, z pełną nazwą w title.`
			},
			render: () => M.jsxs(`div`, {
				className: `flex flex-wrap gap-2`,
				children: [
					M.jsx(G, {
						category: `todo`,
						children: `To do`
					}),
					M.jsx(G, {
						category: `in_progress`,
						children: `In progress`
					}),
					M.jsx(G, {
						category: `in_progress`,
						children: `In review`
					}),
					M.jsx(G, {
						category: `done`,
						children: `Done`
					}),
					M.jsx(G, {
						category: `canceled`,
						children: `Won’t do`
					}),
					M.jsx(G, {
						category: `todo`,
						size: `sm`,
						children: `Small`
					}),
					M.jsx(G, {
						category: `in_progress`,
						className: `max-w-40`,
						children: `Waiting for the security review of the release`
					})
				]
			})
		},
		{
			name: `PriorityBadge`,
			components: [`PriorityBadge`],
			description: `The priority of an issue as an arrow glyph and a word. Pick compact on cards, where only the glyph shows.`,
			usage: `<PriorityBadge level="high" label={t('priority.high')} fieldLabel={t('fields.priority')} compact />`,
			accessibility: `Arrows climb with the level, so the order reads without colour. The word is always in the page: compact hides it from sight only, and fieldLabel is read before it, so a card says "Priority High". The glyph is hidden from screen readers.`,
			pl: {
				description: `Priorytet zgłoszenia jako strzałka i słowo. Wybierz compact na kartach, gdzie widać tylko znak.`,
				accessibility: `Strzałki rosną wraz z poziomem, więc kolejność da się odczytać bez koloru. Słowo jest zawsze na stronie: compact ukrywa je tylko dla oka, a fieldLabel jest odczytywane przed nim, więc karta mówi „Priority High”. Znak jest ukryty przed czytnikami ekranu.`
			},
			render: () => M.jsxs(`div`, {
				className: `flex flex-col gap-3`,
				children: [M.jsxs(`div`, {
					className: `flex flex-wrap gap-4`,
					children: [
						M.jsx(z, {
							level: `urgent`,
							label: `Urgent`
						}),
						M.jsx(z, {
							level: `high`,
							label: `High`
						}),
						M.jsx(z, {
							level: `medium`,
							label: `Medium`
						}),
						M.jsx(z, {
							level: `low`,
							label: `Low`
						}),
						M.jsx(z, {
							level: `lowest`,
							label: `Lowest`
						})
					]
				}), M.jsxs(`div`, {
					className: `flex flex-wrap gap-4`,
					children: [
						M.jsx(z, {
							level: `urgent`,
							label: `Urgent`,
							fieldLabel: `Priority`,
							compact: !0
						}),
						M.jsx(z, {
							level: `high`,
							label: `High`,
							fieldLabel: `Priority`,
							compact: !0
						}),
						M.jsx(z, {
							level: `medium`,
							label: `Medium`,
							fieldLabel: `Priority`,
							compact: !0
						}),
						M.jsx(z, {
							level: `low`,
							label: `Low`,
							fieldLabel: `Priority`,
							compact: !0
						}),
						M.jsx(z, {
							level: `lowest`,
							label: `Lowest`,
							fieldLabel: `Priority`,
							compact: !0
						})
					]
				})]
			})
		},
		{
			name: `IssueTypeBadge`,
			components: [`IssueTypeBadge`],
			description: `The kind of an issue as a glyph and a word: bug, feature, task, improvement or epic. Pass icon for a kind the app defines itself.`,
			usage: `<IssueTypeBadge kind="bug" label={t('types.bug')} />`,
			accessibility: `Each kind has its own glyph shape, hidden from screen readers; the word carries the meaning and stays for screen readers when compact hides it.`,
			pl: {
				description: `Rodzaj zgłoszenia jako znak i słowo: błąd, funkcja, zadanie, ulepszenie albo epik. Przekaż icon dla rodzaju, który aplikacja definiuje sama.`,
				accessibility: `Każdy rodzaj ma własny kształt znaku, ukryty przed czytnikami ekranu; znaczenie niesie słowo, które zostaje dla czytników ekranu, gdy compact ukrywa je wizualnie.`
			},
			render: () => M.jsxs(`div`, {
				className: `flex flex-wrap gap-4`,
				children: [
					M.jsx(F, {
						kind: `bug`,
						label: `Bug`
					}),
					M.jsx(F, {
						kind: `feature`,
						label: `Feature`
					}),
					M.jsx(F, {
						kind: `task`,
						label: `Task`
					}),
					M.jsx(F, {
						kind: `improvement`,
						label: `Improvement`
					}),
					M.jsx(F, {
						kind: `epic`,
						label: `Epic`
					}),
					M.jsx(F, {
						kind: `bug`,
						label: `Bug`,
						compact: !0
					})
				]
			})
		},
		{
			name: `LabelBadge`,
			components: [`LabelBadge`],
			description: `One label with the colour the project picked for it. Pass onRemove where labels are edited.`,
			usage: `<LabelBadge color={label.color} onRemove={() => remove(label)} removeLabel={t('labels.remove', { name: label.name })}>
  {label.name}
</LabelBadge>`,
			accessibility: `The colour only tints a dot hidden from screen readers; the text sits on the neutral surface, so any project colour keeps it readable. The remove button is 24px, named by removeLabel, with a visible focus ring. Long names truncate with the full name in the title.`,
			pl: {
				description: `Jedna etykieta w kolorze, który wybrał dla niej projekt. Przekaż onRemove tam, gdzie etykiety są edytowane.`,
				accessibility: `Kolor wypełnia tylko kropkę ukrytą przed czytnikami ekranu; tekst leży na neutralnej powierzchni, więc każdy kolor projektu zachowuje czytelność. Przycisk usuwania ma 24 px, jest nazwany przez removeLabel i ma widoczną obwódkę fokusa. Długie nazwy są ucinane, z pełną nazwą w title.`
			},
			render: () => M.jsx(dn, {})
		},
		{
			name: `LabelList`,
			components: [`LabelList`],
			description: `The labels of an issue as a named, wrapping list. Pick max where space is short; the rest fold behind a +N button.`,
			usage: `<LabelList labels={issue.labels} label={t('fields.labels')} max={3}
  moreLabel={(n) => t('labels.more', { count: n })} lessLabel={t('labels.fewer')} />`,
			accessibility: `A list named by label, so screen readers say how many labels there are. The +N button is named by moreLabel, says aria-expanded and controls the list; it keeps focus when the list opens and becomes the button that folds it back.`,
			pl: {
				description: `Etykiety zgłoszenia jako nazwana, zawijająca się lista. Wybierz max tam, gdzie brakuje miejsca; reszta składa się za przyciskiem +N.`,
				accessibility: `Lista nazwana przez label, więc czytniki ekranu mówią, ile jest etykiet. Przycisk +N jest nazwany przez moreLabel, ma aria-expanded i steruje listą; zachowuje fokus, gdy lista się otwiera, i staje się przyciskiem, który ją składa z powrotem.`
			},
			render: () => M.jsxs(`div`, {
				className: `flex max-w-md flex-col gap-3`,
				children: [
					M.jsx(L, {
						labels: [q.frontend, q.a11y],
						label: `Labels`
					}),
					M.jsx(L, {
						labels: Object.values(q),
						label: `Labels`,
						max: 3,
						moreLabel: (e) => `Show ${e} more labels`,
						lessLabel: `Show fewer`
					}),
					M.jsx(L, {
						labels: [],
						label: `Labels`,
						emptyLabel: `No labels`
					})
				]
			})
		},
		{
			name: `IssueRow`,
			components: [`IssueRow`],
			description: `One issue on one line, as on the dashboard. Pick it for short lists such as "Assigned to me"; use IssueTable for long lists people sort.`,
			usage: `<ul>{issues.map((issue) => (
  <IssueRow key={issue.key} elementType="li" issue={issue} labelsLabel={t('fields.labels')} unassignedLabel={t('issue.unassigned')} />
))}</ul>`,
			accessibility: `The title is a link whose hit area covers the row, and the row draws its focus ring. isCurrent sets aria-current and adds an accent rule. Overdue dates change their glyph and read overdueLabel. In a narrow container the facts wrap under the title, so nothing scrolls sideways at 320px or 400% zoom.`,
			pl: {
				description: `Jedno zgłoszenie w jednej linii, jak na pulpicie. Wybierz go dla krótkich list, takich jak „Assigned to me”; dla długich list, które ludzie sortują, użyj IssueTable.`,
				accessibility: `Tytuł jest linkiem, którego pole trafienia pokrywa wiersz, a wiersz rysuje własną obwódkę fokusa. isCurrent ustawia aria-current i dodaje linię w kolorze akcentu. Przeterminowane daty zmieniają znak i odczytują overdueLabel. W wąskim kontenerze fakty zawijają się pod tytuł, więc nic nie przewija się na boki przy 320 px ani powiększeniu 400%.`
			},
			render: () => M.jsx(`ul`, {
				className: `flex flex-col gap-1`,
				children: J.slice(0, 4).map((e) => M.jsx(ut, {
					elementType: `li`,
					issue: e,
					labelsLabel: `Labels`,
					unassignedLabel: `Unassigned`,
					priorityLabel: `Priority`,
					dueLabel: `Due`,
					overdueLabel: `Overdue`,
					isCurrent: e.key === `SK-102`
				}, e.key))
			})
		},
		{
			name: `IssueTable`,
			components: [`IssueTable`],
			description: `The issue list of a project on the shared Table, with sorting, empty, loading and error states. Pick stack, the default, to turn rows into cards below 36rem, or scroll to keep the grid in its own scrolling box.`,
			usage: `<IssueTable caption={t('issues.open')} issues={issues} headers={headers}
  labelsLabel={t('fields.labels')} unassignedLabel={t('issue.unassigned')}
  sort={sort} onSortChange={setSort} sortable={['key', 'priority']} />`,
			accessibility: `A native table with a caption, column headers and the title as row header. Sortable headers are buttons and carry aria-sort. In the stacked layout each cell keeps its column name as a visible label and the table roles stay in place. Loading is a polite status, an error is an assertive alert with an icon.`,
			pl: {
				description: `Lista zgłoszeń projektu na wspólnej Table, z sortowaniem oraz stanami pustej listy, ładowania i błędu. Wybierz stack, domyślne, aby zamieniać wiersze w karty poniżej 36 rem, albo scroll, aby zachować siatkę we własnym przewijanym polu.`,
				accessibility: `Natywna tabela z podpisem, nagłówkami kolumn i tytułem jako nagłówkiem wiersza. Sortowalne nagłówki są przyciskami i mają aria-sort. W układzie w stosie każda komórka zachowuje nazwę kolumny jako widoczną etykietę, a role tabeli zostają na miejscu. Ładowanie jest statusem typu polite, błąd komunikatem typu assertive z ikoną.`
			},
			render: () => M.jsx(un, {})
		},
		{
			name: `Board`,
			components: [
				`Board`,
				`BoardColumn`,
				`BoardCard`,
				`BoardAnnouncer`
			],
			description: `The Kanban board of a project: a column per status, cards that move between them, and a voice that says how the move went. The board is controlled; apply onMove with moveBoardCards and save it. Turn on "Fail the next save" to see the error path.`,
			usage: `<BoardAnnouncer message={message} />
<Board aria-label={t('board.title')} columns={columns} labels={labels}
  onMove={(move) => { setColumns((c) => moveBoardCards(c, move)); save(move) }} />`,
			accessibility: `Each column is a section named by its heading, holding a React Aria GridList: one tab stop per column, arrow keys between cards, typeahead by key and title. Cards move by pointer drag, by keyboard and screen reader through the drag handle (Enter, then arrows and Enter, with React Aria’s spoken instructions), and by the move menu, the one-pointer way to move that WCAG 2.5.7 asks for. Focus follows a card that the menu moved. BoardAnnouncer reads saved moves politely and failed ones assertively, and its visible message stays until the next one. Over a work in progress limit the count gains a warning glyph and overLimit words. Columns stack below 48rem and scroll in their own box above it.`,
			pl: {
				description: `Tablica Kanban projektu: kolumna na każdy status, karty, które się między nimi przenoszą, i głos, który mówi, jak poszło przeniesienie. Tablica jest kontrolowana; zastosuj onMove przez moveBoardCards i zapisz. Włącz „Fail the next save”, aby zobaczyć ścieżkę błędu.`,
				accessibility: `Każda kolumna jest sekcją nazwaną swoim nagłówkiem i zawiera GridList z React Aria: jeden przystanek Tab na kolumnę, klawisze strzałek między kartami, wyszukiwanie po wpisaniu według klucza i tytułu. Karty przenosi się przeciąganiem wskaźnikiem, klawiaturą i czytnikiem ekranu przez uchwyt przeciągania (Enter, potem strzałki i Enter, z mówionymi instrukcjami React Aria) oraz menu przenoszenia, czyli sposobem na przeniesienie jednym wskaźnikiem, o który prosi WCAG 2.5.7. Fokus podąża za kartą, którą przeniosło menu. BoardAnnouncer odczytuje zapisane przeniesienia w trybie polite, a nieudane w trybie assertive, a jego widoczny komunikat zostaje do następnego. Przy przekroczeniu limitu pracy w toku licznik dostaje znak ostrzeżenia i słowa z overLimit. Kolumny układają się w stos poniżej 48 rem i przewijają się we własnym polu powyżej niego.`
			},
			render: () => M.jsx(cn, {})
		},
		{
			name: `Board states`,
			components: [`Board`, `BoardColumn`],
			description: `A read-only board, the loading, error and empty states of the board, and a column that is still loading.`,
			usage: `<Board aria-label={t('board.title')} columns={columns} labels={labels} isReadOnly />
<Board aria-label={t('board.title')} columns={[]} labels={labels} error={t('board.failed')} />`,
			accessibility: `A read-only board drops the drag handles and menus, and cards still open the issue. Loading is a status with a spinner and words, and sets aria-busy; an error is an assertive alert with a glyph, since nothing else on the board works.`,
			pl: {
				description: `Tablica tylko do odczytu, stany ładowania, błędu i pustej tablicy oraz kolumna, która jeszcze się ładuje.`,
				accessibility: `Tablica tylko do odczytu pomija uchwyty przeciągania i menu, a karty nadal otwierają zgłoszenie. Ładowanie jest statusem ze wskaźnikiem i słowami i ustawia aria-busy; błąd jest komunikatem typu assertive ze znakiem, bo nic innego na tablicy nie działa.`
			},
			render: () => M.jsx(ln, {})
		},
		{
			name: `TaskCard`,
			components: [`TaskCard`],
			description: `A task from any connected tracker, as in the task list of the Agent. Pick it for lists where one task opens next to the list, and put the start button in actions.`,
			usage: `<TaskCard taskKey="SK-102" title={task.title} status={<Badge>{task.status}</Badge>}
  meta={[tracker.name, project.name, ago(task.updated)]} onPress={() => open(task)} isCurrent={open === task.key} />`,
			accessibility: `The title is the card’s button or link and its hit area covers the card; actions sit above it and stay separately reachable. isCurrent sets aria-current with an accent rule. isPending sets aria-busy and shows a spinner with pendingLabel, and the card cannot be opened twice. Long titles stop at two lines with the full title in the tooltip and for screen readers.`,
			pl: {
				description: `Zadanie z dowolnego połączonego trackera, jak na liście zadań Agenta. Wybierz ją dla list, w których jedno zadanie otwiera się obok listy, i umieść przycisk startu w actions.`,
				accessibility: `Tytuł jest przyciskiem albo linkiem karty, a jego pole trafienia pokrywa kartę; akcje leżą nad nim i pozostają osiągalne osobno. isCurrent ustawia aria-current z linią w kolorze akcentu. isPending ustawia aria-busy i pokazuje wskaźnik z pendingLabel, a karty nie można otworzyć dwa razy. Długie tytuły kończą się po dwóch liniach, z pełnym tytułem w dymku podpowiedzi i dla czytników ekranu.`
			},
			render: () => M.jsx(er, {})
		}
	]
};
export { sn as t };
