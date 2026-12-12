import { n as e, r as t } from "./rolldown-runtime.XKyaHtl9.js";
import { n, t as r } from "./react-dom.B9zIfLd2.js";
import { c as i, d as a, f as o, l as s, u as c } from "./ListBox.B4StHPdN.js";
import { $ as l, At as u, Bt as d, Ct as f, H as p, Ht as m, I as h, Kt as g, Mt as _, N as v, Nt as y, Ot as b, P as x, Pt as S, Q as C, Qt as w, Rt as T, Ut as E, Vt as D, X as O, Xt as k, Zt as A, _ as j, ct as M, d as N, en as P, et as F, g as I, ht as ee, jt as te, nn as L, nt as R, q as ne, qt as z, rn as re, st as ie, t as ae, tt as oe, v as se, x as ce, y as le } from "./useOverflow.7j_41BBS.js";
import { t as ue } from "./useDragAndDrop.BBLiwLRa.js";
import { t as de } from "./useListData.NOa4VaOj.js";
import { a as fe } from "./doc.Z6XjBBHr.js";
import { t as B } from "./Button.Uy4gpDi2.js";
import { t as pe } from "./IconButton.gfmKMcDm.js";
import { t as V } from "./Badge.DE6YmnB8.js";
import { t as me } from "./Segmented.ClV-Vr7m.js";
import { t as he } from "./BulkActionBar.C_9djhXx.js";
import { t as ge } from "./with-selector.CJmDlHHt.js";
import { a as _e, o as H } from "./Checkbox.2tVSRwZE.js";
import { _ as ve, a as U, b as ye, c as W, d as be, g as xe, h as G, i as Se, l as Ce, m as we, n as Te, o as Ee, r as De, s as Oe, t as ke, v as K } from "./useCollection.Bt84NdY_.js";
import { n as Ae, r as je } from "./Autocomplete.CNndoq1L.js";
import { n as Me, t as Ne } from "./SearchField.B8OXZ_7t.js";
import { c as Pe, n as Fe, r as Ie, s as Le } from "./FocusScope.B2Y9HiZ4.js";
import { i as Re, n as ze, t as Be } from "./Tree.BGhuKr1n.js";
import { a as Ve, d as He, i as Ue, l as We, n as Ge, o as Ke, r as qe, t as Je, u as Ye } from "./CollectionBuilder.DeELan4F.js";
import { a as Xe, i as Ze, l as Qe, o as $e, t as et } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { t as tt } from "./useControlledState.DijOhE0s.js";
import { n as nt } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { r as rt } from "./useOverlayTriggerState.pfFp3TQR.js";
import { i as it, r as at } from "./useGridListItem.DjiLz4MN.js";
import { t as ot } from "./useHasTabbableChild.DlfTUUCy.js";
import { t as st } from "./useUpdateEffect.xGlqOFQC.js";
import { a as ct, r as lt } from "./GridList.BiNGren5.js";
import { t as ut } from "./useMove.Dh-hH97Y.js";
import { n as dt } from "./VisuallyHidden.CyBsnN3z.js";
import { a as ft, i as pt, n as mt, o as ht, r as gt, s as _t, t as vt } from "./internal.D7ewXujN.js";
import { n as yt, t as bt } from "./Table.BVxIPKqS.js";
import { t as xt } from "./Pagination.DtPBYmyR.js";
import { a as St, t as Ct } from "./MenuItem.34AA1-KK.js";
import { t as wt } from "./MenuCheckItem.BtoCG3rZ.js";
import { t as Tt } from "./Popover._UkBzwa3.js";
import { r as Et } from "./useFormValidation.B_U_AIbJ.js";
import { n as Dt, t as Ot } from "./ToggleButton.B29D5Lu8.js";
import { t as kt } from "./TextField.ToMg1mXk.js";
import { n as At, t as jt } from "./List.B7UTItrY.js";
import { t as Mt } from "./NudgeButtons.CjWycnCJ.js";
import { t as Nt } from "./TreeView.D9yjEkGt.js";
for (var q = t(n(), 1), Pt = class {
	constructor(e) {
		this.keyMap = new Map(), this.keyMap = new Map(), this.columnCount = e?.columnCount, this.rows = [];
		let t = (r) => {
			let i = this.keyMap.get(r.key);
			e.visitNode && (r = e.visitNode(r)), this.keyMap.set(r.key, r);
			let a = new Set(), o = null, s = !1;
			if (r.type === `item`) {
				for (let e of r.childNodes) if (e.props?.colSpan !== void 0) {
					s = !0;
					break;
				}
			}
			for (let e of r.childNodes) e.type === `cell` && s && (e.colspan = e.props?.colSpan, e.colSpan = e.props?.colSpan, e.colIndex = o ? (o.colIndex ?? o.index) + (o.colSpan ?? 1) : e.index), e.type === `cell` && e.parentKey == null && (e.parentKey = r.key), a.add(e.key), o ? (o.nextKey = e.key, e.prevKey = o.key) : e.prevKey = null, t(e), o = e;
			if (o && (o.nextKey = null), i) for (let e of i.childNodes) a.has(e.key) || n(e);
		}, n = (e) => {
			this.keyMap.delete(e.key);
			for (let t of e.childNodes) this.keyMap.get(t.key) === t && n(t);
		}, r = null;
		for (let [n, i] of e.items.entries()) {
			let e = {
				...i,
				level: i.level ?? 0,
				key: i.key ?? `row-` + n,
				type: i.type ?? `row`,
				value: i.value ?? null,
				hasChildNodes: !0,
				childNodes: [...i.childNodes],
				rendered: i.rendered,
				textValue: i.textValue ?? ``,
				index: i.index ?? n
			};
			r ? (r.nextKey = e.key, e.prevKey = r.key) : e.prevKey = null, this.rows.push(e), t(e), r = e;
		}
		r && (r.nextKey = null);
	}
	*[Symbol.iterator]() {
		yield* [...this.rows];
	}
	get size() {
		return [...this.rows].length;
	}
	getKeys() {
		return this.keyMap.keys();
	}
	getKeyBefore(e) {
		let t = this.keyMap.get(e);
		return t ? t.prevKey ?? null : null;
	}
	getKeyAfter(e) {
		let t = this.keyMap.get(e);
		return t ? t.nextKey ?? null : null;
	}
	getFirstKey() {
		return [...this.rows][0]?.key;
	}
	getLastKey() {
		let e = [...this.rows];
		return e[e.length - 1]?.key;
	}
	getItem(e) {
		return this.keyMap.get(e) ?? null;
	}
	at(e) {
		let t = [...this.getKeys()];
		return this.getItem(t[e]);
	}
	getChildren(e) {
		return this.keyMap.get(e)?.childNodes || [];
	}
}, Ft = `row-header-column-` + Math.random().toString(36).slice(2), It = `row-header-column-` + Math.random().toString(36).slice(2); Ft === It;) It = `row-header-column-` + Math.random().toString(36).slice(2);
function Lt(e, t) {
	if (t.length === 0) return [];
	let n = [], r = new Map();
	for (let i of t) {
		let t = i.parentKey, a = [i];
		for (; t != null;) {
			let n = e.get(t);
			if (!n) break;
			if (r.has(n)) {
				n.colSpan ??= 0, n.colSpan++, n.colspan = n.colSpan;
				let { column: e, index: t } = r.get(n);
				if (t > a.length) break;
				for (let n = t; n < a.length; n++) e.splice(n, 0, null);
				for (let t = a.length; t < e.length; t++) e[t] && r.has(e[t]) && (r.get(e[t]).index = t);
			} else n.colSpan = 1, n.colspan = 1, a.push(n), r.set(n, {
				column: a,
				index: a.length - 1
			});
			t = n.parentKey;
		}
		n.push(a), i.index = n.length - 1;
	}
	let i = Math.max(...n.map((e) => e.length)), a = Array(i).fill(0).map(() => []), o = 0;
	for (let e of n) {
		let t = i - 1;
		for (let n of e) {
			if (n) {
				let e = a[t], r = e.reduce((e, t) => e + (t.colSpan ?? 1), 0);
				if (r < o) {
					let i = {
						type: `placeholder`,
						key: `placeholder-` + n.key,
						colspan: o - r,
						colSpan: o - r,
						index: r,
						value: null,
						rendered: null,
						level: t,
						hasChildNodes: !1,
						childNodes: [],
						textValue: ``
					};
					e.length > 0 && (e[e.length - 1].nextKey = i.key, i.prevKey = e[e.length - 1].key), e.push(i);
				}
				e.length > 0 && (e[e.length - 1].nextKey = n.key, n.prevKey = e[e.length - 1].key), n.level = t, n.colIndex = o, e.push(n);
			}
			t--;
		}
		o++;
	}
	let s = 0;
	for (let e of a) {
		let n = e.reduce((e, t) => e + (t.colSpan ?? 1), 0);
		if (n < t.length) {
			let r = {
				type: `placeholder`,
				key: `placeholder-` + e[e.length - 1].key,
				colSpan: t.length - n,
				colspan: t.length - n,
				index: n,
				value: null,
				rendered: null,
				level: s,
				hasChildNodes: !1,
				childNodes: [],
				textValue: ``,
				prevKey: e[e.length - 1].key
			};
			e.push(r);
		}
		s++;
	}
	return a.map((e, t) => ({
		type: `headerrow`,
		key: `headerrow-` + t,
		index: t,
		value: null,
		rendered: null,
		level: 0,
		hasChildNodes: !0,
		childNodes: e,
		textValue: ``
	}));
}
var Rt = class extends Pt {
	constructor(e, t, n) {
		let r = new Set(), i = null, a = [];
		if (n?.showSelectionCheckboxes) {
			let e = {
				type: `column`,
				key: Ft,
				value: null,
				textValue: ``,
				level: 0,
				index: +!!n?.showDragButtons,
				hasChildNodes: !1,
				rendered: null,
				childNodes: [],
				props: { isSelectionCell: !0 }
			};
			a.unshift(e);
		}
		if (n?.showDragButtons) {
			let e = {
				type: `column`,
				key: It,
				value: null,
				textValue: ``,
				level: 0,
				index: 0,
				hasChildNodes: !1,
				rendered: null,
				childNodes: [],
				props: { isDragButtonCell: !0 }
			};
			a.unshift(e);
		}
		let o = [], s = new Map(), c = (e) => {
			switch (e.type) {
				case `body`:
					i = e;
					break;
				case `column`:
					s.set(e.key, e), e.hasChildNodes || (a.push(e), e.props.isRowHeader && r.add(e.key));
					break;
				case `item`:
					o.push(e);
					return;
			}
			for (let t of e.childNodes) c(t);
		};
		for (let t of e) c(t);
		let l = Lt(s, a);
		if (l.forEach((e, t) => o.splice(t, 0, e)), super({
			columnCount: a.length,
			items: o,
			visitNode: (e) => (e.column = a[e.index], e)
		}), this._size = 0, this.columns = a, this.rowHeaderColumnKeys = r, this.body = i, this.headerRows = l, this._size = [...i.childNodes].length, this.rowHeaderColumnKeys.size === 0) {
			let e = this.columns.find((e) => !e.props?.isDragButtonCell && !e.props?.isSelectionCell);
			e && this.rowHeaderColumnKeys.add(e.key);
		}
	}
	*[Symbol.iterator]() {
		yield* this.body.childNodes;
	}
	get size() {
		return this._size;
	}
	getKeys() {
		return this.keyMap.keys();
	}
	getKeyBefore(e) {
		return this.keyMap.get(e)?.prevKey ?? null;
	}
	getKeyAfter(e) {
		return this.keyMap.get(e)?.nextKey ?? null;
	}
	getFirstKey() {
		return W(this.body.childNodes)?.key ?? null;
	}
	getLastKey() {
		return Oe(this.body.childNodes)?.key ?? null;
	}
	getItem(e) {
		return e === this.body.key ? this.body : this.keyMap.get(e) ?? null;
	}
	at(e) {
		let t = [...this.getKeys()];
		return this.getItem(t[e]);
	}
	getChildren(e) {
		if (e === this.body.key) return this.body.childNodes;
		let t = this.getItem(e);
		return t?.type === `item` ? [...t.childNodes].filter((e) => e.type === `cell`) : super.getChildren(e);
	}
	getTextValue(e) {
		let t = this.getItem(e);
		if (!t) return ``;
		if (t.textValue) return t.textValue;
		let n = this.rowHeaderColumnKeys;
		if (n) {
			let e = [];
			for (let r of t.childNodes) {
				let t = this.columns[r.index];
				if (n.has(t.key) && r.textValue && e.push(r.textValue), e.length === n.size) break;
			}
			return e.join(` `);
		}
		return ``;
	}
};
function zt(e) {
	return e != null && (!isNaN(e) || String(e).match(/^(\d+)(?=%$)/) !== null);
}
function Bt(e) {
	if (!e || typeof e == `number`) return 1;
	let t = e.match(/^(.+)(?=fr$)/);
	return t ? parseFloat(t[0]) : 1;
}
function Vt(e, t) {
	if (typeof e == `string`) {
		let n = e.match(/^(\d+)(?=%$)/);
		if (!n) throw Error(`Only percentages or numbers are supported for static column widths`);
		return t * (parseFloat(n[0]) / 100);
	}
	return e;
}
function Ht(e, t) {
	return e == null ? 2 ** 53 - 1 : Vt(e, t);
}
function Ut(e, t) {
	return e == null ? 0 : Vt(e, t);
}
function Wt(e, t, n, r, i) {
	let a = e, o = Math.floor(e), s = e - o > 0;
	e = o;
	let c = !1, l = t.map((t, a) => {
		let o = n.get(t.key) == null ? t.width ?? t.defaultWidth ?? r?.(a) ?? `1fr` : n.get(t.key) ?? `1fr`, s = !1, l = 0, u = 0, d = 0;
		zt(o) ? (l = Vt(o, e), s = !0) : (u = Bt(o), u <= 0 && (s = !0));
		let f = Ut(t.minWidth ?? i?.(a) ?? 0, e), p = Ht(t.maxWidth, e), m = Math.max(f, Math.min(l, p));
		return s ? d = m : l > m && (s = !0, d = m), s || (c = !0), {
			frozen: s,
			baseSize: l,
			hypotheticalMainSize: m,
			min: f,
			max: p,
			flex: u,
			targetMainSize: d,
			violation: 0
		};
	});
	for (; c;) {
		let t = 0, n = 0;
		l.forEach((e) => {
			e.frozen ? t += e.targetMainSize : (t += e.baseSize, n += e.flex);
		});
		let r = e - t;
		r > 0 && l.forEach((e) => {
			if (!e.frozen) {
				let t = e.flex / n;
				e.targetMainSize = e.baseSize + t * r;
			}
		});
		let i = 0;
		l.forEach((e) => {
			if (e.violation = 0, !e.frozen) {
				let { min: t, max: n, targetMainSize: r } = e;
				e.targetMainSize = Math.max(t, Math.min(r, n)), e.violation = e.targetMainSize - r, i += e.violation;
			}
		}), c = !1, l.forEach((e) => {
			i === 0 || Math.sign(i) === Math.sign(e.violation) ? e.frozen = !0 : e.frozen || (c = !0);
		});
	}
	let u = Gt(l);
	if (s && u.length > 0) {
		let e = a.toString().split(`.`)[1], t = u[u.length - 1].toString();
		u[u.length - 1] = Number(t + `.` + e);
	}
	return u;
}
function Gt(e) {
	let t = 0, n = 0, r = [];
	return e.forEach(function(e) {
		let i = e.targetMainSize, a = Math.round(i + t) - n;
		t += i, n += a, r.push(a);
	}), r;
}
var Kt = class {
	constructor(e) {
		this.columnWidths = new Map(), this.columnMinWidths = new Map(), this.columnMaxWidths = new Map(), this.getDefaultWidth = e?.getDefaultWidth ?? (() => `1fr`), this.getDefaultMinWidth = e?.getDefaultMinWidth ?? (() => 75);
	}
	splitColumnsIntoControlledAndUncontrolled(e) {
		return e.reduce((e, t) => (t.props.width == null ? e[1].set(t.key, t) : e[0].set(t.key, t), e), [new Map(), new Map()]);
	}
	recombineColumns(e, t, n, r) {
		return new Map(e.map((e) => n.has(e.key) ? [e.key, t.get(e.key)] : [e.key, r.get(e.key).props.width]));
	}
	getInitialUncontrolledWidths(e) {
		return new Map(Array.from(e).map(([e, t]) => [e, t.props.defaultWidth ?? this.getDefaultWidth?.(t) ?? `1fr`]));
	}
	getColumnWidth(e) {
		return this.columnWidths.get(e) ?? 0;
	}
	getColumnMinWidth(e) {
		return this.columnMinWidths.get(e) ?? 0;
	}
	getColumnMaxWidth(e) {
		return this.columnMaxWidths.get(e) ?? 0;
	}
	resizeColumnWidth(e, t, n, r) {
		let i = this.columnWidths, a = !0, o = new Map();
		return r = Math.max(this.getColumnMinWidth(n), Math.min(this.getColumnMaxWidth(n), Math.floor(r))), e.columns.forEach((e) => {
			e.key === n ? (o.set(e.key, r), a = !1) : a ? o.set(e.key, i.get(e.key) ?? 0) : o.set(e.key, e.props.width ?? t.get(e.key));
		}), o;
	}
	buildColumnWidths(e, t, n) {
		return this.columnWidths = new Map(), this.columnMinWidths = new Map(), this.columnMaxWidths = new Map(), Wt(e, t.columns.map((e) => ({
			...e.props,
			key: e.key
		})), n, (e) => this.getDefaultWidth(t.columns[e]), (e) => this.getDefaultMinWidth(t.columns[e])).forEach((n, r) => {
			let i = t.columns[r].key, a = t.columns[r];
			this.columnWidths.set(i, n), this.columnMinWidths.set(i, Ut(a.props.minWidth ?? this.getDefaultMinWidth(a), e)), this.columnMaxWidths.set(i, Ht(a.props.maxWidth, e));
		}), this.columnWidths;
	}
};
function qt(e, t) {
	let { getDefaultWidth: n, getDefaultMinWidth: r, tableWidth: i = 0 } = e, [a, o] = (0, q.useState)(null), s = (0, q.useMemo)(() => new Kt({
		getDefaultWidth: n,
		getDefaultMinWidth: r
	}), [n, r]), [c, l] = (0, q.useMemo)(() => s.splitColumnsIntoControlledAndUncontrolled(t.collection.columns), [t.collection.columns, s]), [u, d] = (0, q.useState)(() => s.getInitialUncontrolledWidths(l)), [f, p] = (0, q.useState)(t.collection.columns);
	t.collection.columns !== f && ((t.collection.columns.length !== f.length || t.collection.columns.some((e, t) => e.key !== f[t].key)) && d(s.getInitialUncontrolledWidths(l)), p(t.collection.columns));
	let m = (0, q.useMemo)(() => s.recombineColumns(t.collection.columns, u, l, c), [
		t.collection.columns,
		u,
		l,
		c,
		s
	]), h = (0, q.useCallback)((e) => {
		o(e);
	}, [o]), g = (0, q.useCallback)((e, n) => {
		let r = s.resizeColumnWidth(t.collection, u, e, n), i = new Map(Array.from(l).map(([e]) => [e, r.get(e)]));
		return i.set(e, n), d(i), r;
	}, [
		l,
		d,
		s,
		t.collection,
		u
	]), _ = (0, q.useCallback)(() => {
		o(null);
	}, [o]), v = (0, q.useMemo)(() => s.buildColumnWidths(i, t.collection, m), [
		i,
		t.collection,
		m,
		s
	]);
	return (0, q.useMemo)(() => ({
		resizingColumn: a,
		updateResizedColumns: g,
		startResize: h,
		endResize: _,
		getColumnWidth: (e) => s.getColumnWidth(e),
		getColumnMinWidth: (e) => s.getColumnMinWidth(e),
		getColumnMaxWidth: (e) => s.getColumnMaxWidth(e),
		tableState: t,
		columnWidths: v
	}), [
		s,
		v,
		a,
		g,
		h,
		_,
		t
	]);
}
function Jt(e) {
	let { collection: t, focusMode: n } = e, r = e.UNSAFE_selectionState || De(e), i = (0, q.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : new Set(), [e.disabledKeys]), a = r.setFocusedKey;
	r.setFocusedKey = (e, r) => {
		if (n === `cell` && e != null) {
			let n = t.getItem(e);
			if (n?.type === `item`) {
				let i = U(n, t);
				e = r === `last` ? Oe(i)?.key ?? null : W(i)?.key ?? null;
			}
		}
		a(e, r);
	};
	let o = (0, q.useMemo)(() => new Te(t, r), [t, r]), s = (0, q.useRef)(null);
	return (0, q.useEffect)(() => {
		if (r.focusedKey != null && s.current && !t.getItem(r.focusedKey)) {
			let e = s.current.getItem(r.focusedKey), n = e?.parentKey != null && (e.type === `cell` || e.type === `rowheader` || e.type === `column`) ? s.current.getItem(e.parentKey) : e;
			if (!n) {
				r.setFocusedKey(null);
				return;
			}
			let i = s.current.rows, a = t.rows, c = i.length - a.length, l = Math.min(c > 1 ? Math.max(n.index - c + 1, 0) : n.index, a.length - 1), u = null;
			for (let e = Math.max(0, l); e < a.length; e++) if (!o.isDisabled(a[e].key) && a[e].type !== `headerrow`) {
				u = a[e];
				break;
			}
			if (u === null) {
				for (let e = l - 1; e >= 0; e--) if (!o.isDisabled(a[e].key) && a[e].type !== `headerrow`) {
					u = a[e];
					break;
				}
			}
			if (u) {
				let i = u.hasChildNodes ? [...U(u, t)] : [], a = u.hasChildNodes && n !== e && e && e.index < i.length ? i[e.index].key : u.key;
				r.setFocusedKey(a);
			} else r.setFocusedKey(null);
		}
		s.current = t;
	}, [
		t,
		o,
		r,
		r.focusedKey
	]), {
		collection: t,
		disabledKeys: i,
		isKeyboardNavigationDisabled: !1,
		selectionManager: o
	};
}
var Yt = {
	ascending: `descending`,
	descending: `ascending`
};
function Xt(e) {
	let [t, n] = (0, q.useState)(!1), { selectionMode: r = `none`, showSelectionCheckboxes: i, showDragButtons: a, treeColumn: o = null } = e, s = (0, q.useMemo)(() => ({
		showSelectionCheckboxes: i && r !== `none`,
		showDragButtons: a,
		selectionMode: r,
		columns: []
	}), [
		e.children,
		i,
		r,
		a
	]), c = ke(e, (0, q.useCallback)((e) => new Rt(e, null, s), [s]), s), { disabledKeys: l, selectionManager: u } = Jt({
		...e,
		collection: c,
		disabledBehavior: e.disabledBehavior || `selection`
	}), [d, f] = tt(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set(), e.onExpandedChange);
	return {
		collection: c,
		disabledKeys: l,
		selectionManager: u,
		showSelectionCheckboxes: e.showSelectionCheckboxes || !1,
		sortDescriptor: e.sortDescriptor ?? null,
		isKeyboardNavigationDisabled: c.size === 0 || t,
		setKeyboardNavigationDisabled: n,
		sort(t, n) {
			e.onSortChange?.({
				column: t,
				direction: n ?? (e.sortDescriptor?.column === t ? Yt[e.sortDescriptor.direction] : `ascending`)
			});
		},
		expandedKeys: d,
		toggleKey(e) {
			f((t) => {
				let n = new Set(t);
				return n.has(e) ? n.delete(e) : n.add(e), n;
			});
		},
		treeColumn: o
	};
}
function Zt(e, t) {
	let n = (0, q.useMemo)(() => t ? e.collection.filter(t) : e.collection, [e.collection, t]), r = e.selectionManager.withCollection(n);
	return {
		...e,
		collection: n,
		selectionManager: r
	};
}
var Qt = class {
	constructor(e) {
		if (this.collection = e.collection, this.disabledKeys = e.disabledKeys, this.disabledBehavior = e.disabledBehavior || `all`, this.direction = e.direction, this.collator = e.collator, !e.layout && !e.ref) throw Error(`Either a layout or a ref must be specified.`);
		this.layoutDelegate = e.layoutDelegate || (e.layout ? new $t(e.layout) : new $e(e.ref)), this.focusMode = e.focusMode ?? `row`;
	}
	isCell(e) {
		return e.type === `cell`;
	}
	isRow(e) {
		return e.type === `row` || e.type === `item`;
	}
	isDisabled(e) {
		return this.disabledBehavior === `all` && (e.props?.isDisabled || this.disabledKeys.has(e.key)) && e.props?.disabledBehavior !== `selection`;
	}
	findPreviousKey(e, t, n = !1) {
		let r = e == null ? this.collection.getLastKey() : this.collection.getKeyBefore(e);
		for (; r != null;) {
			let e = this.collection.getItem(r);
			if (!e) return null;
			if ((n || !this.isDisabled(e)) && (!t || t(e))) return r;
			r = this.collection.getKeyBefore(r);
		}
		return null;
	}
	findNextKey(e, t, n = !1) {
		let r = e == null ? this.collection.getFirstKey() : this.collection.getKeyAfter(e);
		for (; r != null;) {
			let e = this.collection.getItem(r);
			if (!e) return null;
			if ((n || !this.isDisabled(e)) && (!t || t(e))) return r;
			if (r = this.collection.getKeyAfter(r), r == null) return null;
		}
		return null;
	}
	getKeyForItemInRowByIndex(e, t = 0) {
		if (t < 0) return null;
		let n = this.collection.getItem(e);
		if (!n) return null;
		let r = 0;
		for (let e of U(n, this.collection)) {
			if (e.colSpan && e.colSpan + r > t || (e.colSpan && (r = r + e.colSpan - 1), r === t)) return e.key ?? null;
			r++;
		}
		return null;
	}
	getKeyBelow(e, t) {
		let n = e, r = this.collection.getItem(n);
		if (!r || (this.isCell(r) && (n = r.parentKey ?? null), n == null)) return null;
		if (n = this.findNextKey(n, (e) => e.type === `item`, t?.includeDisabled), n != null) {
			if (this.isCell(r)) {
				let e = r.colIndex ? r.colIndex : r.index;
				return this.getKeyForItemInRowByIndex(n, e);
			}
			if (this.focusMode === `row`) return n;
		}
		return null;
	}
	getKeyAbove(e, t) {
		let n = e, r = this.collection.getItem(n);
		if (!r || (this.isCell(r) && (n = r.parentKey ?? null), n == null)) return null;
		if (n = this.findPreviousKey(n, (e) => e.type === `item`, t?.includeDisabled), n != null) {
			if (this.isCell(r)) {
				let e = r.colIndex ? r.colIndex : r.index;
				return this.getKeyForItemInRowByIndex(n, e);
			}
			if (this.focusMode === `row`) return n;
		}
		return null;
	}
	getKeyRightOf(e) {
		let t = this.collection.getItem(e);
		if (!t) return null;
		if (this.isRow(t)) {
			let e = U(t, this.collection);
			return (this.direction === `rtl` ? Oe(e)?.key : W(e)?.key) ?? null;
		}
		if (this.isCell(t) && t.parentKey != null) {
			let n = this.collection.getItem(t.parentKey);
			if (!n) return null;
			let r = U(n, this.collection), i = (this.direction === `rtl` ? Ee(r, t.index - 1) : Ee(r, t.index + 1)) ?? null;
			return i ? i.key ?? null : this.focusMode === `row` ? t.parentKey ?? null : (this.direction === `rtl` ? this.getFirstKey(e) : this.getLastKey(e)) ?? null;
		}
		return null;
	}
	getKeyLeftOf(e) {
		let t = this.collection.getItem(e);
		if (!t) return null;
		if (this.isRow(t)) {
			let e = U(t, this.collection);
			return (this.direction === `rtl` ? W(e)?.key : Oe(e)?.key) ?? null;
		}
		if (this.isCell(t) && t.parentKey != null) {
			let n = this.collection.getItem(t.parentKey);
			if (!n) return null;
			let r = U(n, this.collection), i = (this.direction === `rtl` ? Ee(r, t.index + 1) : Ee(r, t.index - 1)) ?? null;
			return i ? i.key ?? null : this.focusMode === `row` ? t.parentKey ?? null : (this.direction === `rtl` ? this.getLastKey(e) : this.getFirstKey(e)) ?? null;
		}
		return null;
	}
	getFirstKey(e, t) {
		let n = e ?? null, r;
		if (n != null) {
			if (r = this.collection.getItem(n), !r) return null;
			if (this.isCell(r) && !t && r.parentKey != null) {
				let e = this.collection.getItem(r.parentKey);
				return e ? W(U(e, this.collection))?.key ?? null : null;
			}
		}
		if (n = this.findNextKey(void 0, (e) => e.type === `item`), n != null && (r && this.isCell(r) && t || this.focusMode === `cell`)) {
			let e = this.collection.getItem(n);
			if (!e) return null;
			n = W(U(e, this.collection))?.key ?? null;
		}
		return n;
	}
	getLastKey(e, t) {
		let n = e ?? null, r;
		if (n != null) {
			if (r = this.collection.getItem(n), !r) return null;
			if (this.isCell(r) && !t && r.parentKey != null) {
				let e = this.collection.getItem(r.parentKey);
				if (!e) return null;
				let t = U(e, this.collection);
				return Oe(t)?.key ?? null;
			}
		}
		if (n = this.findPreviousKey(void 0, (e) => e.type === `item`), n != null && (r && this.isCell(r) && t || this.focusMode === `cell`)) {
			let e = this.collection.getItem(n);
			if (!e) return null;
			let t = U(e, this.collection);
			n = Oe(t)?.key ?? null;
		}
		return n;
	}
	getKeyPageAbove(e) {
		let t = e, n = this.layoutDelegate.getItemRect(t);
		if (!n) return null;
		let r = Math.max(0, n.y + n.height - this.layoutDelegate.getVisibleRect().height);
		for (; n && n.y > r && t != null && (t = this.getKeyAbove(t) ?? null, t != null);) n = this.layoutDelegate.getItemRect(t);
		return t;
	}
	getKeyPageBelow(e) {
		let t = e, n = this.layoutDelegate.getItemRect(t);
		if (!n) return null;
		let r = this.layoutDelegate.getVisibleRect().height, i = Math.min(this.layoutDelegate.getContentSize().height, n.y + r);
		for (; n && n.y + n.height < i;) {
			let e = this.getKeyBelow(t);
			if (e == null) break;
			n = this.layoutDelegate.getItemRect(e), t = e;
		}
		return t;
	}
	getKeyForSearch(e, t) {
		let n = t ?? null;
		if (!this.collator) return null;
		let r = this.collection;
		if (n = t ?? this.getFirstKey(), n == null) return null;
		let i = r.getItem(n);
		if (!i) return null;
		i.type === `cell` && (n = i.parentKey ?? null);
		let a = !1;
		for (; n != null;) {
			let t = r.getItem(n);
			if (!t) return null;
			if (t.textValue) {
				let n = t.textValue.slice(0, e.length);
				if (this.collator.compare(n, e) === 0) return this.isRow(t) && this.focusMode === `cell` ? W(U(t, this.collection))?.key ?? null : t.key;
			}
			n = this.findNextKey(n, (e) => e.type === `item`), n == null && !a && (n = this.getFirstKey(), a = !0);
		}
		return null;
	}
}, $t = class {
	constructor(e) {
		this.layout = e;
	}
	getContentSize() {
		return this.layout.getContentSize();
	}
	getItemRect(e) {
		return this.layout.getLayoutInfo(e)?.rect || null;
	}
	getVisibleRect() {
		return this.layout.virtualizer.visibleRect;
	}
}, en = new WeakMap();
function tn(e, t, n) {
	let { isVirtualized: r, disallowTypeAhead: i, keyboardDelegate: a, focusMode: o, scrollRef: s, getRowText: c, onRowAction: d, onCellAction: f, escapeKeyBehavior: m = `clearSelection`, shouldSelectOnPressUp: h, keyboardNavigationBehavior: g = `arrow` } = e, { selectionManager: _ } = t;
	!e[`aria-label`] && !e[`aria-labelledby`] && console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);
	let v = Ze({
		usage: `search`,
		sensitivity: `base`
	}), { direction: y } = l(), b = t.selectionManager.disabledBehavior, x = (0, q.useMemo)(() => a || new Qt({
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		disabledBehavior: b,
		ref: n,
		direction: y,
		collator: v,
		focusMode: o
	}), [
		a,
		t.collection,
		t.disabledKeys,
		b,
		n,
		y,
		v,
		o
	]), { collectionProps: C } = be({
		ref: n,
		selectionManager: _,
		keyboardDelegate: x,
		isVirtualized: r,
		scrollRef: s,
		disallowTypeAhead: i,
		escapeKeyBehavior: m
	}), w = P(e.id);
	en.set(t, {
		keyboardDelegate: x,
		actions: {
			onRowAction: d,
			onCellAction: f
		},
		shouldSelectOnPressUp: h,
		keyboardNavigationBehavior: g
	});
	let T = at({
		selectionManager: _,
		hasItemActions: !!(d || f)
	}), E = p(e, { labelable: !0 }), D = (0, q.useCallback)((e) => {
		_.isFocused ? u(e.currentTarget, S(e)) || _.setFocused(!1) : u(e.currentTarget, S(e)) && _.setFocused(!0);
	}, [_]), O = (0, q.useMemo)(() => ({
		onBlur: C.onBlur,
		onFocus: D
	}), [D, C.onBlur]), k = ot(n, { isDisabled: t.collection.size !== 0 }), j = A(E, {
		role: `grid`,
		id: w,
		"aria-multiselectable": _.selectionMode === `multiple` ? `true` : void 0
	}, t.isKeyboardNavigationDisabled ? O : C, t.collection.size === 0 && { tabIndex: k ? -1 : 0 } || void 0, T);
	return r && (j[`aria-rowcount`] = t.collection.size, j[`aria-colcount`] = t.collection.columnCount), it({ getRowText: c }, t), { gridProps: j };
}
var nn = new WeakMap();
function rn(e) {
	return typeof e == `string` ? e.replace(/\s*/g, ``) : `` + e;
}
function an(e, t) {
	let n = nn.get(e);
	if (!n) throw Error(`Unknown grid`);
	return `${n}-${rn(t)}`;
}
function on(e, t, n) {
	let r = nn.get(e);
	if (!r) throw Error(`Unknown grid`);
	return `${r}-${rn(t)}-${rn(n)}`;
}
function sn(e, t) {
	return [...e.collection.rowHeaderColumnKeys].map((n) => on(e, t, n)).join(` `);
}
var cn = {};
cn = {
	ascending: `تصاعدي`,
	ascendingSort: (e) => `\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62D}\u{633}\u{628} \u{627}\u{644}\u{639}\u{645}\u{648}\u{62F} ${e.columnName} \u{628}\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62A}\u{635}\u{627}\u{639}\u{62F}\u{64A}`,
	collapse: `طي`,
	columnSize: (e) => `${e.value} \u{628}\u{627}\u{644}\u{628}\u{643}\u{633}\u{644}`,
	descending: `تنازلي`,
	descendingSort: (e) => `\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62D}\u{633}\u{628} \u{627}\u{644}\u{639}\u{645}\u{648}\u{62F} ${e.columnName} \u{628}\u{62A}\u{631}\u{62A}\u{64A}\u{628} \u{62A}\u{646}\u{627}\u{632}\u{644}\u{64A}`,
	expand: `تمديد`,
	resizerDescription: `اضغط على مفتاح Enter لبدء تغيير الحجم`,
	select: `تحديد`,
	selectAll: `تحديد الكل`,
	sortable: `عمود قابل للترتيب`
};
var ln = {};
ln = {
	ascending: `възходящ`,
	ascendingSort: (e) => `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{430}\u{43D}\u{43E} \u{43F}\u{43E} \u{43A}\u{43E}\u{43B}\u{43E}\u{43D}\u{430} ${e.columnName} \u{432}\u{44A}\u{432} \u{432}\u{44A}\u{437}\u{445}\u{43E}\u{434}\u{44F}\u{449} \u{440}\u{435}\u{434}`,
	collapse: `Свиване`,
	columnSize: (e) => `${e.value} \u{43F}\u{438}\u{43A}\u{441}\u{435}\u{43B}\u{430}`,
	descending: `низходящ`,
	descendingSort: (e) => `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{430}\u{43D}\u{43E} \u{43F}\u{43E} \u{43A}\u{43E}\u{43B}\u{43E}\u{43D}\u{430} ${e.columnName} \u{432} \u{43D}\u{438}\u{437}\u{445}\u{43E}\u{434}\u{44F}\u{449} \u{440}\u{435}\u{434}`,
	expand: `Разширяване`,
	resizerDescription: `Натиснете „Enter“, за да започнете да преоразмерявате`,
	select: `Изберете`,
	selectAll: `Изберете всичко`,
	sortable: `сортираща колона`
};
var un = {};
un = {
	ascending: `vzestupně`,
	ascendingSort: (e) => `\u{159}azeno vzestupn\u{11B} podle sloupce ${e.columnName}`,
	collapse: `Sbalit`,
	columnSize: (e) => `${e.value} pixel\u{16F}`,
	descending: `sestupně`,
	descendingSort: (e) => `\u{159}azeno sestupn\u{11B} podle sloupce ${e.columnName}`,
	expand: `Roztáhnout`,
	resizerDescription: `Stisknutím klávesy Enter začnete měnit velikost`,
	select: `Vybrat`,
	selectAll: `Vybrat vše`,
	sortable: `sloupec s možností řazení`
};
var dn = {};
dn = {
	ascending: `stigende`,
	ascendingSort: (e) => `sorteret efter kolonne ${e.columnName} i stigende r\xe6kkef\xf8lge`,
	collapse: `Skjul`,
	columnSize: (e) => `${e.value} pixels`,
	descending: `faldende`,
	descendingSort: (e) => `sorteret efter kolonne ${e.columnName} i faldende r\xe6kkef\xf8lge`,
	expand: `Udvid`,
	resizerDescription: `Tryk på Enter for at ændre størrelse`,
	select: `Vælg`,
	selectAll: `Vælg alle`,
	sortable: `sorterbar kolonne`
};
var fn = {};
fn = {
	ascending: `aufsteigend`,
	ascendingSort: (e) => `sortiert nach Spalte ${e.columnName} in aufsteigender Reihenfolge`,
	collapse: `Reduzieren`,
	columnSize: (e) => `${e.value} Pixel`,
	descending: `absteigend`,
	descendingSort: (e) => `sortiert nach Spalte ${e.columnName} in absteigender Reihenfolge`,
	expand: `Erweitern`,
	resizerDescription: `Eingabetaste zum Starten der Größenänderung drücken`,
	select: `Auswählen`,
	selectAll: `Alles auswählen`,
	sortable: `sortierbare Spalte`
};
var pn = {};
pn = {
	ascending: `αύξουσα`,
	ascendingSort: (e) => `\u{3B4}\u{3B9}\u{3B1}\u{3BB}\u{3BF}\u{3B3}\u{3AE} \u{3B1}\u{3BD}\u{3AC} \u{3C3}\u{3C4}\u{3AE}\u{3BB}\u{3B7} ${e.columnName} \u{3C3}\u{3B5} \u{3B1}\u{3CD}\u{3BE}\u{3BF}\u{3C5}\u{3C3}\u{3B1} \u{3C3}\u{3B5}\u{3B9}\u{3C1}\u{3AC}`,
	collapse: `Σύμπτυξη`,
	columnSize: (e) => `${e.value} pixel`,
	descending: `φθίνουσα`,
	descendingSort: (e) => `\u{3B4}\u{3B9}\u{3B1}\u{3BB}\u{3BF}\u{3B3}\u{3AE} \u{3B1}\u{3BD}\u{3AC} \u{3C3}\u{3C4}\u{3AE}\u{3BB}\u{3B7} ${e.columnName} \u{3C3}\u{3B5} \u{3C6}\u{3B8}\u{3AF}\u{3BD}\u{3BF}\u{3C5}\u{3C3}\u{3B1} \u{3C3}\u{3B5}\u{3B9}\u{3C1}\u{3AC}`,
	expand: `Ανάπτυξη`,
	resizerDescription: `Πατήστε Enter για έναρξη της αλλαγής μεγέθους`,
	select: `Επιλογή`,
	selectAll: `Επιλογή όλων`,
	sortable: `Στήλη διαλογής`
};
var mn = {};
mn = {
	select: `Select`,
	selectAll: `Select All`,
	sortable: `sortable column`,
	ascending: `ascending`,
	descending: `descending`,
	ascendingSort: (e) => `sorted by column ${e.columnName} in ascending order`,
	descendingSort: (e) => `sorted by column ${e.columnName} in descending order`,
	columnSize: (e) => `${e.value} pixels`,
	resizerDescription: `Press Enter to start resizing`,
	expand: `Expand`,
	collapse: `Collapse`
};
var hn = {};
hn = {
	ascending: `ascendente`,
	ascendingSort: (e) => `ordenado por columna ${e.columnName} en sentido ascendente`,
	collapse: `Contraer`,
	columnSize: (e) => `${e.value} p\xedxeles`,
	descending: `descendente`,
	descendingSort: (e) => `ordenado por columna ${e.columnName} en orden descendente`,
	expand: `Ampliar`,
	resizerDescription: `Pulse Intro para empezar a redimensionar`,
	select: `Seleccionar`,
	selectAll: `Seleccionar todos`,
	sortable: `columna ordenable`
};
var gn = {};
gn = {
	ascending: `tõusev järjestus`,
	ascendingSort: (e) => `sorditud veeru j\xe4rgi ${e.columnName} t\xf5usvas j\xe4rjestuses`,
	collapse: `Ahenda`,
	columnSize: (e) => `${e.value} pikslit`,
	descending: `laskuv järjestus`,
	descendingSort: (e) => `sorditud veeru j\xe4rgi ${e.columnName} laskuvas j\xe4rjestuses`,
	expand: `Laienda`,
	resizerDescription: `Suuruse muutmise alustamiseks vajutage klahvi Enter`,
	select: `Vali`,
	selectAll: `Vali kõik`,
	sortable: `sorditav veerg`
};
var _n = {};
_n = {
	ascending: `nouseva`,
	ascendingSort: (e) => `lajiteltu sarakkeen ${e.columnName} mukaan nousevassa j\xe4rjestyksess\xe4`,
	collapse: `Pienennä`,
	columnSize: (e) => `${e.value} pikseli\xe4`,
	descending: `laskeva`,
	descendingSort: (e) => `lajiteltu sarakkeen ${e.columnName} mukaan laskevassa j\xe4rjestyksess\xe4`,
	expand: `Laajenna`,
	resizerDescription: `Aloita koon muutos painamalla Enter-näppäintä`,
	select: `Valitse`,
	selectAll: `Valitse kaikki`,
	sortable: `lajiteltava sarake`
};
var vn = {};
vn = {
	ascending: `croissant`,
	ascendingSort: (e) => `tri\xe9 en fonction de la colonne\xa0${e.columnName} par ordre croissant`,
	collapse: `Réduire`,
	columnSize: (e) => `${e.value}\xa0pixels`,
	descending: `décroissant`,
	descendingSort: (e) => `tri\xe9 en fonction de la colonne\xa0${e.columnName} par ordre d\xe9croissant`,
	expand: `Développer`,
	resizerDescription: `Appuyez sur Entrée pour commencer le redimensionnement.`,
	select: `Sélectionner`,
	selectAll: `Sélectionner tout`,
	sortable: `colonne triable`
};
var yn = {};
yn = {
	ascending: `עולה`,
	ascendingSort: (e) => `\u{5DE}\u{5D5}\u{5D9}\u{5DF} \u{5DC}\u{5E4}\u{5D9} \u{5E2}\u{5DE}\u{5D5}\u{5D3}\u{5D4} ${e.columnName} \u{5D1}\u{5E1}\u{5D3}\u{5E8} \u{5E2}\u{5D5}\u{5DC}\u{5D4}`,
	collapse: `כווץ`,
	columnSize: (e) => `${e.value} \u{5E4}\u{5D9}\u{5E7}\u{5E1}\u{5DC}\u{5D9}\u{5DD}`,
	descending: `יורד`,
	descendingSort: (e) => `\u{5DE}\u{5D5}\u{5D9}\u{5DF} \u{5DC}\u{5E4}\u{5D9} \u{5E2}\u{5DE}\u{5D5}\u{5D3}\u{5D4} ${e.columnName} \u{5D1}\u{5E1}\u{5D3}\u{5E8} \u{5D9}\u{5D5}\u{5E8}\u{5D3}`,
	expand: `הרחב`,
	resizerDescription: `הקש Enter כדי לשנות את הגודל`,
	select: `בחר`,
	selectAll: `בחר הכול`,
	sortable: `עמודה שניתן למיין`
};
var bn = {};
bn = {
	ascending: `rastući`,
	ascendingSort: (e) => `razvrstano po stupcima ${e.columnName} rastu\u{107}em redoslijedom`,
	collapse: `Sažmi`,
	columnSize: (e) => `${e.value} piksela`,
	descending: `padajući`,
	descendingSort: (e) => `razvrstano po stupcima ${e.columnName} padaju\u{107}im redoslijedom`,
	expand: `Proširi`,
	resizerDescription: `Pritisnite Enter da biste započeli promenu veličine`,
	select: `Odaberite`,
	selectAll: `Odaberite sve`,
	sortable: `stupac koji se može razvrstati`
};
var xn = {};
xn = {
	ascending: `növekvő`,
	ascendingSort: (e) => `rendezve a(z) ${e.columnName} oszlop szerint, n\xf6vekv\u{151} sorrendben`,
	collapse: `Összecsukás`,
	columnSize: (e) => `${e.value} k\xe9ppont`,
	descending: `csökkenő`,
	descendingSort: (e) => `rendezve a(z) ${e.columnName} oszlop szerint, cs\xf6kken\u{151} sorrendben`,
	expand: `Kibontás`,
	resizerDescription: `Nyomja le az Enter billentyűt az átméretezés megkezdéséhez`,
	select: `Kijelölés`,
	selectAll: `Összes kijelölése`,
	sortable: `rendezendő oszlop`
};
var Sn = {};
Sn = {
	ascending: `crescente`,
	ascendingSort: (e) => `in ordine crescente in base alla colonna ${e.columnName}`,
	collapse: `Comprimi`,
	columnSize: (e) => `${e.value} pixel`,
	descending: `decrescente`,
	descendingSort: (e) => `in ordine decrescente in base alla colonna ${e.columnName}`,
	expand: `Espandi`,
	resizerDescription: `Premi Invio per iniziare a ridimensionare`,
	select: `Seleziona`,
	selectAll: `Seleziona tutto`,
	sortable: `colonna ordinabile`
};
var Cn = {};
Cn = {
	ascending: `昇順`,
	ascendingSort: (e) => `\u{5217} ${e.columnName} \u{3092}\u{6607}\u{9806}\u{3067}\u{4E26}\u{3079}\u{66FF}\u{3048}`,
	collapse: `折りたたむ`,
	columnSize: (e) => `${e.value} \u{30D4}\u{30AF}\u{30BB}\u{30EB}`,
	descending: `降順`,
	descendingSort: (e) => `\u{5217} ${e.columnName} \u{3092}\u{964D}\u{9806}\u{3067}\u{4E26}\u{3079}\u{66FF}\u{3048}`,
	expand: `展開`,
	resizerDescription: `Enter キーを押してサイズ変更を開始`,
	select: `選択`,
	selectAll: `すべて選択`,
	sortable: `並べ替え可能な列`
};
var wn = {};
wn = {
	ascending: `오름차순`,
	ascendingSort: (e) => `${e.columnName} \u{C5F4}\u{C744} \u{AE30}\u{C900}\u{C73C}\u{B85C} \u{C624}\u{B984}\u{CC28}\u{C21C}\u{C73C}\u{B85C} \u{C815}\u{B82C}\u{B428}`,
	collapse: `접기`,
	columnSize: (e) => `${e.value} \u{D53D}\u{C140}`,
	descending: `내림차순`,
	descendingSort: (e) => `${e.columnName} \u{C5F4}\u{C744} \u{AE30}\u{C900}\u{C73C}\u{B85C} \u{B0B4}\u{B9BC}\u{CC28}\u{C21C}\u{C73C}\u{B85C} \u{C815}\u{B82C}\u{B428}`,
	expand: `펼치기`,
	resizerDescription: `크기 조정을 시작하려면 Enter를 누르세요.`,
	select: `선택`,
	selectAll: `모두 선택`,
	sortable: `정렬 가능한 열`
};
var Tn = {};
Tn = {
	ascending: `didėjančia tvarka`,
	ascendingSort: (e) => `surikiuota pagal stulpel\u{12F} ${e.columnName} did\u{117}jan\u{10D}ia tvarka`,
	collapse: `Sutraukti`,
	columnSize: (e) => `${e.value} piks.`,
	descending: `mažėjančia tvarka`,
	descendingSort: (e) => `surikiuota pagal stulpel\u{12F} ${e.columnName} ma\u{17E}\u{117}jan\u{10D}ia tvarka`,
	expand: `Išskleisti`,
	resizerDescription: `Paspauskite „Enter“, kad pradėtumėte keisti dydį`,
	select: `Pasirinkti`,
	selectAll: `Pasirinkti viską`,
	sortable: `rikiuojamas stulpelis`
};
var En = {};
En = {
	ascending: `augošā secībā`,
	ascendingSort: (e) => `k\u{101}rtots p\u{113}c kolonnas ${e.columnName} augo\u{161}\u{101} sec\u{12B}b\u{101}`,
	collapse: `Sakļaut`,
	columnSize: (e) => `${e.value} pikse\u{13C}i`,
	descending: `dilstošā secībā`,
	descendingSort: (e) => `k\u{101}rtots p\u{113}c kolonnas ${e.columnName} dilsto\u{161}\u{101} sec\u{12B}b\u{101}`,
	expand: `Izvērst`,
	resizerDescription: `Nospiediet Enter, lai sāktu izmēru mainīšanu`,
	select: `Atlasīt`,
	selectAll: `Atlasīt visu`,
	sortable: `kārtojamā kolonna`
};
var Dn = {};
Dn = {
	ascending: `stigende`,
	ascendingSort: (e) => `sortert etter kolonne ${e.columnName} i stigende rekkef\xf8lge`,
	collapse: `Skjul`,
	columnSize: (e) => `${e.value} piksler`,
	descending: `synkende`,
	descendingSort: (e) => `sortert etter kolonne ${e.columnName} i synkende rekkef\xf8lge`,
	expand: `Utvid`,
	resizerDescription: `Trykk på Enter for å starte størrelsesendring`,
	select: `Velg`,
	selectAll: `Velg alle`,
	sortable: `kolonne som kan sorteres`
};
var On = {};
On = {
	ascending: `oplopend`,
	ascendingSort: (e) => `gesorteerd in oplopende volgorde in kolom ${e.columnName}`,
	collapse: `Samenvouwen`,
	columnSize: (e) => `${e.value} pixels`,
	descending: `aflopend`,
	descendingSort: (e) => `gesorteerd in aflopende volgorde in kolom ${e.columnName}`,
	expand: `Uitvouwen`,
	resizerDescription: `Druk op Enter om het formaat te wijzigen`,
	select: `Selecteren`,
	selectAll: `Alles selecteren`,
	sortable: `sorteerbare kolom`
};
var kn = {};
kn = {
	ascending: `rosnąco`,
	ascendingSort: (e) => `posortowano wed\u{142}ug kolumny ${e.columnName} w porz\u{105}dku rosn\u{105}cym`,
	collapse: `Zwiń`,
	columnSize: (e) => `Liczba pikseli: ${e.value}`,
	descending: `malejąco`,
	descendingSort: (e) => `posortowano wed\u{142}ug kolumny ${e.columnName} w porz\u{105}dku malej\u{105}cym`,
	expand: `Rozwiń`,
	resizerDescription: `Naciśnij Enter, aby rozpocząć zmienianie rozmiaru`,
	select: `Zaznacz`,
	selectAll: `Zaznacz wszystko`,
	sortable: `kolumna z możliwością sortowania`
};
var An = {};
An = {
	ascending: `crescente`,
	ascendingSort: (e) => `classificado pela coluna ${e.columnName} em ordem crescente`,
	collapse: `Recolher`,
	columnSize: (e) => `${e.value} pixels`,
	descending: `decrescente`,
	descendingSort: (e) => `classificado pela coluna ${e.columnName} em ordem decrescente`,
	expand: `Expandir`,
	resizerDescription: `Pressione Enter para começar a redimensionar`,
	select: `Selecionar`,
	selectAll: `Selecionar tudo`,
	sortable: `coluna classificável`
};
var jn = {};
jn = {
	ascending: `ascendente`,
	ascendingSort: (e) => `Ordenar por coluna ${e.columnName} em ordem ascendente`,
	collapse: `Colapsar`,
	columnSize: (e) => `${e.value} pixels`,
	descending: `descendente`,
	descendingSort: (e) => `Ordenar por coluna ${e.columnName} em ordem descendente`,
	expand: `Expandir`,
	resizerDescription: `Prima Enter para iniciar o redimensionamento`,
	select: `Selecionar`,
	selectAll: `Selecionar tudo`,
	sortable: `Coluna ordenável`
};
var Mn = {};
Mn = {
	ascending: `crescătoare`,
	ascendingSort: (e) => `sortate dup\u{103} coloana ${e.columnName} \xeen ordine cresc\u{103}toare`,
	collapse: `Restrângeți`,
	columnSize: (e) => `${e.value} pixeli`,
	descending: `descrescătoare`,
	descendingSort: (e) => `sortate dup\u{103} coloana ${e.columnName} \xeen ordine descresc\u{103}toare`,
	expand: `Extindeți`,
	resizerDescription: `Apăsați pe Enter pentru a începe redimensionarea`,
	select: `Selectare`,
	selectAll: `Selectare totală`,
	sortable: `coloană sortabilă`
};
var Nn = {};
Nn = {
	ascending: `возрастание`,
	ascendingSort: (e) => `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{43E}\u{432}\u{430}\u{442}\u{44C} \u{441}\u{442}\u{43E}\u{43B}\u{431}\u{435}\u{446} ${e.columnName} \u{432} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{435} \u{432}\u{43E}\u{437}\u{440}\u{430}\u{441}\u{442}\u{430}\u{43D}\u{438}\u{44F}`,
	collapse: `Свернуть`,
	columnSize: (e) => `${e.value} \u{43F}\u{438}\u{43A}\u{441}.`,
	descending: `убывание`,
	descendingSort: (e) => `\u{441}\u{43E}\u{440}\u{442}\u{438}\u{440}\u{43E}\u{432}\u{430}\u{442}\u{44C} \u{441}\u{442}\u{43E}\u{43B}\u{431}\u{435}\u{446} ${e.columnName} \u{432} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{435} \u{443}\u{431}\u{44B}\u{432}\u{430}\u{43D}\u{438}\u{44F}`,
	expand: `Развернуть`,
	resizerDescription: `Нажмите клавишу Enter для начала изменения размеров`,
	select: `Выбрать`,
	selectAll: `Выбрать все`,
	sortable: `сортируемый столбец`
};
var Pn = {};
Pn = {
	ascending: `vzostupne`,
	ascendingSort: (e) => `zoraden\xe9 zostupne pod\u{13E}a st\u{13A}pca ${e.columnName}`,
	collapse: `Zbaliť`,
	columnSize: (e) => `Po\u{10D}et pixelov: ${e.value}`,
	descending: `zostupne`,
	descendingSort: (e) => `zoraden\xe9 zostupne pod\u{13E}a st\u{13A}pca ${e.columnName}`,
	expand: `Rozbaliť`,
	resizerDescription: `Stlačením klávesu Enter začnete zmenu veľkosti`,
	select: `Vybrať`,
	selectAll: `Vybrať všetko`,
	sortable: `zoraditeľný stĺpec`
};
var Fn = {};
Fn = {
	ascending: `naraščajoče`,
	ascendingSort: (e) => `razvr\u{161}\u{10D}eno po stolpcu ${e.columnName} v nara\u{161}\u{10D}ajo\u{10D}em vrstnem redu`,
	collapse: `Strni`,
	columnSize: (e) => `${e.value} slikovnih pik`,
	descending: `padajoče`,
	descendingSort: (e) => `razvr\u{161}\u{10D}eno po stolpcu ${e.columnName} v padajo\u{10D}em vrstnem redu`,
	expand: `Razširi`,
	resizerDescription: `Pritisnite tipko Enter da začnete spreminjati velikost`,
	select: `Izberite`,
	selectAll: `Izberite vse`,
	sortable: `razvrstljivi stolpec`
};
var In = {};
In = {
	ascending: `rastući`,
	ascendingSort: (e) => `sortirano po kolonama ${e.columnName} rastu\u{107}im redosledom`,
	collapse: `Skupi`,
	columnSize: (e) => `${e.value} piksela`,
	descending: `padajući`,
	descendingSort: (e) => `sortirano po kolonama ${e.columnName} padaju\u{107}im redosledom`,
	expand: `Proširi`,
	resizerDescription: `Pritisnite Enter da biste započeli promenu veličine`,
	select: `Izaberite`,
	selectAll: `Izaberite sve`,
	sortable: `kolona koja se može sortirati`
};
var Ln = {};
Ln = {
	ascending: `stigande`,
	ascendingSort: (e) => `sorterat p\xe5 kolumn ${e.columnName} i stigande ordning`,
	collapse: `Dölj`,
	columnSize: (e) => `${e.value} pixlar`,
	descending: `fallande`,
	descendingSort: (e) => `sorterat p\xe5 kolumn ${e.columnName} i fallande ordning`,
	expand: `Expandera`,
	resizerDescription: `Tryck på Retur för att börja ändra storlek`,
	select: `Markera`,
	selectAll: `Markera allt`,
	sortable: `sorterbar kolumn`
};
var Rn = {};
Rn = {
	ascending: `artan sırada`,
	ascendingSort: (e) => `${e.columnName} s\xfctuna g\xf6re artan d\xfczende s\u{131}rala`,
	collapse: `Daralt`,
	columnSize: (e) => `${e.value} piksel`,
	descending: `azalan sırada`,
	descendingSort: (e) => `${e.columnName} s\xfctuna g\xf6re azalan d\xfczende s\u{131}rala`,
	expand: `Genişlet`,
	resizerDescription: `Yeniden boyutlandırmak için Enter'a basın`,
	select: `Seç`,
	selectAll: `Tümünü Seç`,
	sortable: `Sıralanabilir sütun`
};
var zn = {};
zn = {
	ascending: `висхідний`,
	ascendingSort: (e) => `\u{432}\u{456}\u{434}\u{441}\u{43E}\u{440}\u{442}\u{43E}\u{432}\u{430}\u{43D}\u{43E} \u{437}\u{430} \u{441}\u{442}\u{43E}\u{432}\u{43F}\u{446}\u{435}\u{43C} ${e.columnName} \u{443} \u{432}\u{438}\u{441}\u{445}\u{456}\u{434}\u{43D}\u{43E}\u{43C}\u{443} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{443}`,
	collapse: `Згорнути`,
	columnSize: (e) => `${e.value} \u{43F}\u{456}\u{43A}\u{441}.`,
	descending: `низхідний`,
	descendingSort: (e) => `\u{432}\u{456}\u{434}\u{441}\u{43E}\u{440}\u{442}\u{43E}\u{432}\u{430}\u{43D}\u{43E} \u{437}\u{430} \u{441}\u{442}\u{43E}\u{432}\u{43F}\u{446}\u{435}\u{43C} ${e.columnName} \u{443} \u{43D}\u{438}\u{437}\u{445}\u{456}\u{434}\u{43D}\u{43E}\u{43C}\u{443} \u{43F}\u{43E}\u{440}\u{44F}\u{434}\u{43A}\u{443}`,
	expand: `Розгорнути`,
	resizerDescription: `Натисніть Enter, щоб почати зміну розміру`,
	select: `Вибрати`,
	selectAll: `Вибрати все`,
	sortable: `сортувальний стовпець`
};
var Bn = {};
Bn = {
	ascending: `升序`,
	ascendingSort: (e) => `\u{6309}\u{5217} ${e.columnName} \u{5347}\u{5E8F}\u{6392}\u{5E8F}`,
	collapse: `折叠`,
	columnSize: (e) => `${e.value} \u{50CF}\u{7D20}`,
	descending: `降序`,
	descendingSort: (e) => `\u{6309}\u{5217} ${e.columnName} \u{964D}\u{5E8F}\u{6392}\u{5E8F}`,
	expand: `扩展`,
	resizerDescription: `按 Enter 开始调整大小。`,
	select: `选择`,
	selectAll: `全选`,
	sortable: `可排序的列`
};
var Vn = {};
Vn = {
	ascending: `遞增`,
	ascendingSort: (e) => `\u{5DF2}\u{4F9D}\u{64DA}\u{300C}${e.columnName}\u{300D}\u{6B04}\u{905E}\u{589E}\u{6392}\u{5E8F}`,
	collapse: `收合`,
	columnSize: (e) => `${e.value} \u{50CF}\u{7D20}`,
	descending: `遞減`,
	descendingSort: (e) => `\u{5DF2}\u{4F9D}\u{64DA}\u{300C}${e.columnName}\u{300D}\u{6B04}\u{905E}\u{6E1B}\u{6392}\u{5E8F}`,
	expand: `展開`,
	resizerDescription: `按 Enter 鍵以開始調整大小`,
	select: `選取`,
	selectAll: `全選`,
	sortable: `可排序的欄`
};
var Hn = {};
Hn = {
	"ar-AE": cn,
	"bg-BG": ln,
	"cs-CZ": un,
	"da-DK": dn,
	"de-DE": fn,
	"el-GR": pn,
	"en-US": mn,
	"es-ES": hn,
	"et-EE": gn,
	"fi-FI": _n,
	"fr-FR": vn,
	"he-IL": yn,
	"hr-HR": bn,
	"hu-HU": xn,
	"it-IT": Sn,
	"ja-JP": Cn,
	"ko-KR": wn,
	"lt-LT": Tn,
	"lv-LV": En,
	"nb-NO": Dn,
	"nl-NL": On,
	"pl-PL": kn,
	"pt-BR": An,
	"pt-PT": jn,
	"ro-RO": Mn,
	"ru-RU": Nn,
	"sk-SK": Pn,
	"sl-SI": Fn,
	"sr-SP": In,
	"sv-SE": Ln,
	"tr-TR": Rn,
	"uk-UA": zn,
	"zh-CN": Bn,
	"zh-TW": Vn
};
var Un = class extends Qt {
	isCell(e) {
		return e.type === `cell` || e.type === `rowheader` || e.type === `column`;
	}
	getKeyBelow(e, t) {
		let n = this.collection.getItem(e);
		if (!n) return null;
		if (n.type === `column`) {
			let e = W(U(n, this.collection));
			if (e) return e.key;
			let t = this.getFirstKey();
			return t == null || !this.collection.getItem(t) ? null : super.getKeyForItemInRowByIndex(t, n.index);
		}
		return super.getKeyBelow(e, t);
	}
	getKeyAbove(e, t) {
		let n = this.collection.getItem(e);
		if (!n) return null;
		if (n.type === `column`) {
			let e = n.parentKey == null ? null : this.collection.getItem(n.parentKey);
			return e && e.type === `column` ? e.key : null;
		}
		let r = super.getKeyAbove(e, t), i = r == null ? null : this.collection.getItem(r);
		return i && i.type !== `headerrow` ? r : this.isCell(n) ? this.collection.columns[n.index].key : this.collection.columns[0].key;
	}
	findNextColumnKey(e) {
		let t = this.findNextKey(e.key, (e) => e.type === `column`);
		if (t != null) return t;
		let n = this.collection.headerRows[e.level];
		for (let e of U(n, this.collection)) if (e.type === `column`) return e.key;
		return null;
	}
	findPreviousColumnKey(e) {
		let t = this.findPreviousKey(e.key, (e) => e.type === `column`);
		if (t != null) return t;
		let n = this.collection.headerRows[e.level], r = [...U(n, this.collection)];
		for (let e = r.length - 1; e >= 0; e--) {
			let t = r[e];
			if (t.type === `column`) return t.key;
		}
		return null;
	}
	getKeyRightOf(e) {
		let t = this.collection.getItem(e);
		return t ? t.type === `column` ? this.direction === `rtl` ? this.findPreviousColumnKey(t) : this.findNextColumnKey(t) : super.getKeyRightOf(e) : null;
	}
	getKeyLeftOf(e) {
		let t = this.collection.getItem(e);
		return t ? t.type === `column` ? this.direction === `rtl` ? this.findNextColumnKey(t) : this.findPreviousColumnKey(t) : super.getKeyLeftOf(e) : null;
	}
	getKeyForSearch(e, t) {
		if (!this.collator) return null;
		let n = this.collection, r = t ?? this.getFirstKey();
		if (r == null) return null;
		let i = n.getItem(r);
		i?.type === `cell` && (r = i.parentKey ?? null);
		let a = !1;
		for (; r != null;) {
			let o = n.getItem(r);
			if (!o) return null;
			if (o.textValue) {
				let t = o.textValue.slice(0, e.length);
				if (this.collator.compare(t, e) === 0) return o.key;
			}
			for (let r of U(o, this.collection)) {
				let a = n.columns[r.index];
				if (n.rowHeaderColumnKeys.has(a.key) && r.textValue) {
					let a = r.textValue.slice(0, e.length);
					if (this.collator.compare(a, e) === 0) return (t == null ? i : n.getItem(t))?.type === `cell` ? r.key : o.key;
				}
			}
			r = this.getKeyBelow(r), r == null && !a && (r = this.getFirstKey(), a = !0);
		}
		return null;
	}
};
function Wn(e) {
	return e && e.__esModule ? e.default : e;
}
function Gn(e, t, n) {
	let { keyboardDelegate: r, isVirtualized: i, layoutDelegate: a, layout: o } = e, s = Ze({
		usage: `search`,
		sensitivity: `base`
	}), { direction: c } = l(), u = t.selectionManager.disabledBehavior, d = (0, q.useMemo)(() => r || new Un({
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		disabledBehavior: u,
		ref: n,
		direction: c,
		collator: s,
		layoutDelegate: a,
		layout: o
	}), [
		r,
		t.collection,
		t.disabledKeys,
		u,
		n,
		c,
		s,
		a,
		o
	]), f = P(e.id);
	nn.set(t, f);
	let { gridProps: p } = tn({
		...e,
		id: f,
		keyboardDelegate: d
	}, t, n);
	i && (p[`aria-rowcount`] = t.collection.size + t.collection.headerRows.length), t.treeColumn != null && (p.role = `treegrid`);
	let { column: m, direction: h } = t.sortDescriptor || {}, g = nt(Wn(Hn), `@react-aria/table`), _ = (0, q.useMemo)(() => {
		let e = t.collection.columns.find((e) => e.key === m)?.textValue ?? ``;
		return h && m ? g.format(`${h}Sort`, { columnName: e }) : void 0;
	}, [
		h,
		m,
		t.collection.columns
	]), v = we(_);
	return st(() => {
		_ && ce(_, `assertive`, 500);
	}, [_]), { gridProps: A(p, v, { "aria-describedby": [v[`aria-describedby`], p[`aria-describedby`]].filter(Boolean).join(` `) }) };
}
function Kn(e, t, n) {
	let { node: r, isVirtualized: i, focusMode: a, allowsArrowNavigation: o, shouldSelectOnPressUp: s, onAction: c } = e, { direction: d } = l(), { keyboardDelegate: f, actions: { onCellAction: p }, keyboardNavigationBehavior: m } = en.get(t), h = a ?? (m === `tab` ? `cell` : `child`), g = (0, q.useRef)(null), v = (0, q.useRef)(null), y = () => {
		if (n.current) {
			let e = Ie(n.current);
			if (h === `child`) {
				let i = _(T(n.current));
				if (te(n.current) && n.current !== i) return;
				let a = T(n.current);
				if (!i || i === a.body || i === n.current) {
					let e = v.current;
					if (e && g.current === r.key && u(n.current, e)) {
						C(e);
						return;
					}
				}
				let o = t.selectionManager.childFocusStrategy === `last` ? qn(e) : e.firstChild();
				if (o) {
					C(o);
					return;
				}
			}
			(g.current != null && r.key !== g.current || !te(n.current)) && C(n.current);
		}
	}, { itemProps: b, isPressed: x } = Ce({
		selectionManager: t.selectionManager,
		key: r.key,
		ref: n,
		isVirtualized: i,
		focus: y,
		shouldSelectOnPressUp: s,
		onAction: p ? () => p(r.key) : c,
		isDisabled: t.collection.size === 0
	}), w = A(b, {
		role: `gridcell`,
		onKeyDownCapture: m !== `tab` || o ? (e) => {
			let i = _(T(n.current));
			if (!u(e.currentTarget, S(e)) || t.isKeyboardNavigationDisabled || !n.current || !i) return;
			let a = Ie(n.current);
			switch (a.currentNode = i, e.key) {
				case `ArrowLeft`: {
					let t = d === `rtl` ? a.nextNode() : a.previousNode();
					if (h === `child` && t === n.current && (t = null), e.preventDefault(), e.stopPropagation(), t) C(t), G(t, { containingElement: Qe(n.current) });
					else {
						if (f.getKeyLeftOf?.(r.key) !== r.key) {
							n.current.parentElement?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent));
							break;
						}
						h === `cell` && d === `rtl` ? (C(n.current), G(n.current, { containingElement: Qe(n.current) })) : (a.currentNode = n.current, t = d === `rtl` ? a.firstChild() : qn(a), t && (C(t), G(t, { containingElement: Qe(n.current) })));
					}
					break;
				}
				case `ArrowRight`: {
					let t = d === `rtl` ? a.previousNode() : a.nextNode();
					if (h === `child` && t === n.current && (t = null), e.preventDefault(), e.stopPropagation(), t) C(t), G(t, { containingElement: Qe(n.current) });
					else {
						if (f.getKeyRightOf?.(r.key) !== r.key) {
							n.current.parentElement?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent));
							break;
						}
						h === `cell` && d === `ltr` ? (C(n.current), G(n.current, { containingElement: Qe(n.current) })) : (a.currentNode = n.current, t = d === `rtl` ? qn(a) : a.firstChild(), t && (C(t), G(t, { containingElement: Qe(n.current) })));
					}
					break;
				}
				case `ArrowUp`:
				case `ArrowDown`: !e.altKey && u(n.current, S(e)) && (e.stopPropagation(), e.preventDefault(), n.current.parentElement?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent)));
			}
		} : void 0,
		onKeyDown: m === `tab` ? (e) => {
			let r = _(T(n.current));
			if (u(e.currentTarget, S(e)) && !t.isKeyboardNavigationDisabled && n.current && r) {
				if (m === `tab` && S(e) !== n.current && e.key !== `Tab`) e.stopPropagation();
				else if (e.key === `Tab` && m === `tab`) {
					let t = Ie(n.current, { tabbable: !0 });
					t.currentNode = r, (e.shiftKey ? t.previousNode() : t.nextNode()) && e.stopPropagation();
				}
			}
		} : void 0,
		"aria-colspan": r.colSpan,
		"aria-colindex": r.colIndex == null ? void 0 : r.colIndex + 1,
		colSpan: i ? void 0 : r.colSpan,
		onFocus: (e) => {
			if (g.current = r.key, S(e) !== n.current) {
				let i = S(e);
				n.current && u(n.current, i) && (v.current = i), M() || t.selectionManager.setFocusedKey(r.key);
			} else h === `child` && e.relatedTarget && u(n.current, e.relatedTarget) || requestAnimationFrame(() => {
				h === `child` && _(T(n.current)) === n.current && y();
			});
		},
		...h === `child` && m === `tab` ? { tabIndex: -1 } : {}
	});
	return i && (w[`aria-colindex`] = (r.colIndex ?? r.index) + 1), s && w.tabIndex != null && w.onPointerDown == null && (w.onPointerDown = (e) => {
		let t = e.currentTarget, n = t.getAttribute(`tabindex`);
		t.removeAttribute(`tabindex`), requestAnimationFrame(() => {
			n != null && t.setAttribute(`tabindex`, n);
		});
	}), {
		gridCellProps: w,
		isPressed: x
	};
}
function qn(e) {
	let t = null, n = null;
	do
		n = e.lastChild(), n && (t = n);
	while (n);
	return t;
}
function Jn(e) {
	return e && e.__esModule ? e.default : e;
}
function Yn(e, t, n) {
	let { node: r } = e, i = r.props.allowsSorting, { gridCellProps: a } = Kn({
		focusMode: `child`,
		...e
	}, t, n), o = r.props.isSelectionCell && t.selectionManager.selectionMode === `single`, { pressProps: s, isPressed: c } = h({
		isDisabled: !i || o,
		onPress() {
			t.sort(r.key);
		},
		ref: n
	}), { focusableProps: l } = ne({}, n), u, d = t.sortDescriptor?.column === r.key, p = t.sortDescriptor?.direction;
	r.props.allowsSorting && !f() && (u = d ? p : `none`);
	let m = nt(Jn(Hn), `@react-aria/table`), g;
	i && (g = `${m.format(`sortable`)}`, d && p && f() && (g = `${g}, ${m.format(p)}`));
	let _ = we(g), v = t.collection.size === 0;
	return (0, q.useEffect)(() => {
		v && t.selectionManager.focusedKey === r.key && t.selectionManager.setFocusedKey(null);
	}, [
		v,
		t.selectionManager,
		r.key
	]), {
		columnHeaderProps: {
			...A(l, a, s, _, v ? { tabIndex: -1 } : null),
			role: `columnheader`,
			id: an(t, r.key),
			"aria-colspan": r.colSpan && r.colSpan > 1 ? r.colSpan : void 0,
			"aria-sort": u
		},
		isPressed: c
	};
}
function Xn(e, t, n) {
	let { node: r, isVirtualized: i, shouldSelectOnPressUp: a, onAction: o } = e, { actions: s, shouldSelectOnPressUp: c } = en.get(t), l = s.onRowAction ? () => s.onRowAction?.(r.key) : o, { itemProps: u, ...d } = Ce({
		selectionManager: t.selectionManager,
		key: r.key,
		ref: n,
		isVirtualized: i,
		shouldSelectOnPressUp: c || a,
		onAction: l || r?.props?.onAction ? re(r?.props?.onAction, l) : void 0,
		isDisabled: t.collection.size === 0
	}), f = t.selectionManager.isSelected(r.key), p = {
		role: `row`,
		"aria-selected": t.selectionManager.selectionMode === `none` ? void 0 : f,
		"aria-disabled": d.isDisabled || void 0,
		...u
	};
	return i && (p[`aria-rowindex`] = r.index + 1), {
		rowProps: p,
		...d
	};
}
function Zn(e) {
	return e && e.__esModule ? e.default : e;
}
var Qn = {
	expand: {
		ltr: `ArrowRight`,
		rtl: `ArrowLeft`
	},
	collapse: {
		ltr: `ArrowLeft`,
		rtl: `ArrowRight`
	}
};
function $n(e, t, n) {
	let { node: r, isVirtualized: i } = e, { rowProps: a, ...o } = Xn(e, t, n), { direction: s } = l();
	i && t.treeColumn == null ? a[`aria-rowindex`] = r.index + 1 + t.collection.headerRows.length : delete a[`aria-rowindex`];
	let c = t.treeColumn != null && (t.expandedKeys === `all` || t.expandedKeys.has(r.key)), u = nt(Zn(Hn), `@react-aria/table`), d = oe({
		"aria-label": c ? u.format(`collapse`) : u.format(`expand`),
		"aria-labelledby": sn(t, r.key)
	}), f = {}, p = {};
	if (t.treeColumn != null) {
		let e = t.collection.getItem(r.key);
		if (e != null) {
			let n = er(t.collection, r), i = e.props?.hasChildRows || e.props?.UNSTABLE_childItems || n?.type !== `cell`, a = t.collection.getItem(r.parentKey), c = a.type === `tablebody` || a.type === `body`, l = er(t.collection, a);
			for (; l && l.type !== `item` && l.prevKey != null;) l = t.collection.getItem(l.prevKey);
			f = {
				onKeyDown: (n) => {
					n.key === Qn.expand[s] && t.selectionManager.focusedKey === e.key && i && t.expandedKeys !== `all` && !t.expandedKeys.has(e.key) ? (t.toggleKey(e.key), n.stopPropagation()) : n.key === Qn.collapse[s] && t.selectionManager.focusedKey === e.key && (t.expandedKeys === `all` ? t.expandedKeys === `all` && (t.toggleKey(e.key), n.stopPropagation()) : i && t.expandedKeys.has(e.key) ? (t.toggleKey(e.key), n.stopPropagation()) : !t.expandedKeys.has(e.key) && e.parentKey != null && e.level > 0 && (t.selectionManager.setFocusedKey(e.parentKey), n.stopPropagation()));
				},
				"aria-expanded": i ? t.expandedKeys === `all` || t.expandedKeys.has(r.key) : void 0,
				"aria-level": e.level + 1,
				"aria-posinset": e.index - (c ? 0 : t.collection.columnCount) + 1,
				"aria-setsize": l.index - (c ? 0 : t.collection.columnCount) + 1
			}, p = {
				isDisabled: o.isDisabled,
				onPress: () => {
					o.isDisabled || (t.toggleKey(r.key), t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(r.key));
				},
				excludeFromTabOrder: !0,
				preventFocusOnPress: !0,
				"data-react-aria-prevent-focus": !0,
				...d
			};
		}
	}
	let m = ee(r.props), h = o.hasAction ? m : {};
	return {
		rowProps: {
			...A(a, f, h),
			"aria-labelledby": sn(t, r.key)
		},
		expandButtonProps: p,
		...o
	};
}
function er(e, t) {
	return `lastChildKey` in t ? t.lastChildKey == null ? null : e.getItem(t.lastChildKey) : Array.from(t.childNodes).findLast((e) => e.parentKey === t.key);
}
function tr(e, t, n) {
	let { node: r, isVirtualized: i } = e, a = { role: `row` };
	return i && t.treeColumn == null && (a[`aria-rowindex`] = r.index + 1), { rowProps: a };
}
function nr(e, t, n) {
	let { gridCellProps: r, isPressed: i } = Kn(e, t, n), a = e.node.column?.key;
	return a != null && t.collection.rowHeaderColumnKeys.has(a) && (r.role = `rowheader`, r.id = on(t, e.node.parentKey, a)), {
		gridCellProps: r,
		isPressed: i
	};
}
function rr(e) {
	return e && e.__esModule ? e.default : e;
}
function ir(e, t) {
	let { key: n } = e, { checkboxProps: r } = ct(e, t);
	return { checkboxProps: {
		...r,
		"aria-labelledby": `${r.id} ${sn(t, n)}`
	} };
}
function ar(e) {
	let { isEmpty: t, isSelectAll: n, selectionMode: r } = e.selectionManager;
	return { checkboxProps: {
		"aria-label": nt(rr(Hn), `@react-aria/table`).format(r === `single` ? `select` : `selectAll`),
		isSelected: n,
		isDisabled: r !== `multiple` || e.collection.size === 0 || e.collection.rows.length === 1 && e.collection.rows[0].type === `loader`,
		isIndeterminate: !t && !n,
		onChange: () => e.selectionManager.toggleSelectAll()
	} };
}
function or(e) {
	return e && e.__esModule ? e.default : e;
}
function sr(e, t, n) {
	let { column: r, triggerRef: i, isDisabled: a, onResizeStart: o, onResize: s, onResizeEnd: c, "aria-label": u } = e, d = nt(or(Hn), `@react-aria/table`), f = P(), p = t.resizingColumn === r.key, m = (0, q.useRef)(p), g = (0, q.useRef)(null), v = (0, q.useRef)(!1), y = t.tableState.isKeyboardNavigationDisabled, [b, x] = (0, q.useState)(!1), { direction: w } = l(), T = (0, q.useCallback)((e) => {
		m.current || (g.current = t.updateResizedColumns(e.key, t.getColumnWidth(e.key)), t.startResize(e.key), t.tableState.setKeyboardNavigationDisabled(!0), o?.(g.current)), m.current = !0;
	}, [t, o]), E = (0, q.useCallback)((e, n) => {
		let r = t.updateResizedColumns(e.key, n);
		s?.(r), g.current = r;
	}, [t, s]), D = (0, q.useCallback)((e) => {
		m.current && (g.current ??= t.updateResizedColumns(e.key, t.getColumnWidth(e.key)), t.endResize(), t.tableState.setKeyboardNavigationDisabled(!1), c?.(g.current), m.current = !1, i?.current && !v.current && C(i.current)), g.current = null;
	}, [
		t,
		i,
		c
	]), k = () => {
		if (y) D(r);
		else return !1;
	}, { keyboardProps: j } = O({ shortcuts: {
		Escape: () => k(),
		Enter: () => {
			y ? D(r) : T(r);
		},
		" ": () => k(),
		Tab: () => k()
	} }), M = (0, q.useRef)(0), { moveProps: N } = ut({
		onMoveStart(e) {
			M.current = t.getColumnWidth(r.key), e.pointerType === `mouse` && x(!0), T(r);
		},
		onMove(e) {
			let { deltaX: t, deltaY: n, pointerType: i } = e;
			w === `rtl` && (t *= -1), i === `keyboard` && (n !== 0 && t === 0 && (t = n * -1), t *= 10), t !== 0 && (M.current += t, E(r, M.current));
		},
		onMoveEnd(e) {
			let { pointerType: t } = e;
			M.current = 0, x(!1), (t === `mouse` || t === `touch` && v.current) && D(r);
		}
	}), F = (0, q.useCallback)((e) => {
		y && N.onKeyDown?.(e);
	}, [y, N]), I = Math.floor(t.getColumnMinWidth(r.key)), ee = Math.floor(t.getColumnMaxWidth(r.key));
	ee === 1 / 0 && (ee = 2 ** 53 - 1);
	let te = Math.floor(t.getColumnWidth(r.key)), L = ie();
	L === `virtual` && typeof window < `u` && `ontouchstart` in window && (L = `touch`);
	let ne = i?.current == null && (L === `keyboard` || L === `virtual`) && !p ? d.format(`resizerDescription`) : void 0, z = we(ne), re = {
		"aria-label": u,
		"aria-orientation": `horizontal`,
		"aria-labelledby": `${f} ${an(t.tableState, r.key)}`,
		"aria-valuetext": d.format(`columnSize`, { value: te }),
		type: `range`,
		min: I,
		max: ee,
		value: te,
		...z
	}, ae = (0, q.useCallback)(() => {
		n.current && C(n.current);
	}, [n]), oe = t.resizingColumn, se = (0, q.useRef)(null), ce = R(T);
	(0, q.useEffect)(() => {
		if (se.current !== oe && oe != null && oe === r.key) {
			v.current = _() === n.current, ce(r);
			let e = setTimeout(() => ae(), 0), t = setTimeout(ae, 400);
			return () => {
				clearTimeout(e), clearTimeout(t);
			};
		}
		se.current = oe;
	}, [
		oe,
		r,
		ae,
		n
	]);
	let le = (e) => {
		let n = t.getColumnWidth(r.key), i = parseFloat(S(e).value);
		i = i > n ? n + 10 : n - 10, E(r, i);
	}, { pressProps: ue } = h({
		preventFocusOnPress: !0,
		onPressStart: (e) => {
			e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.pointerType === `keyboard` || (e.pointerType === `virtual` && t.resizingColumn != null ? D(r) : (ae(), e.pointerType !== `virtual` && T(r)));
		},
		onPress: (e) => {
			(e.pointerType === `touch` && v.current || e.pointerType === `mouse`) && t.resizingColumn != null && D(r);
		}
	}), { visuallyHiddenProps: de } = dt();
	return {
		resizerProps: A(j, {
			...N,
			onKeyDown: F
		}, ue, { style: { touchAction: `none` } }),
		inputProps: A(de, {
			id: f,
			onBlur: () => {
				D(r);
			},
			onChange: le,
			disabled: a
		}, re),
		isResizing: p,
		isMouseResizing: b
	};
}
function cr() {
	return { rowGroupProps: { role: `rowgroup` } };
}
function lr() {
	return cr();
}
var ur = t(r(), 1);
function dr(e) {
	return e && e.__esModule ? e.default : e;
}
var fr = class extends Ke {
	withExpandedKeys(e) {
		let t = this.clone();
		return t.expandedKeys = e, t.frozen = this.frozen, t.rows = Array.from(t.getRows()), t;
	}
	addNode(e) {
		super.addNode(e), this.columnsDirty ||= e.type === `column`, e.type === `tableheader` && (this.head = e);
	}
	getRows() {
		let e = [];
		for (let t of this) (t.type === `tablebody` || t.type === `tablefooter`) && e.push(...this.getChildren(t.key));
		return e;
	}
	get body() {
		for (let e of this) if (e.type === `tablebody`) return e;
		return new Nr(-2);
	}
	commit(e, t, n = !1) {
		this.updateColumns(n), this.firstKey = e, this.lastKey = t, this.rows = [];
		for (let e of this.getRows()) {
			let t = e.lastChildKey;
			if (t != null) {
				let e = this.getItem(t);
				for (; e && e.type !== `cell`;) e = e.prevKey == null ? null : this.getItem(e.prevKey);
				if (e) {
					let t = (e.colIndex ?? e.index) + (e.colSpan ?? 1);
					if (t !== this.columns.length && !n) throw Error(`Cell count must match column count. Found ${t} cells and ${this.columns.length} columns.`);
				}
			}
			this.rows.push(e);
		}
		super.commit(e, t, n);
	}
	updateColumns(e) {
		if (!this.columnsDirty) return;
		this.rowHeaderColumnKeys = new Set(), this.columns = [];
		let t = new Map(), n = (e) => {
			e.type === `column` && (t.set(e.key, e), e.hasChildNodes || (e.index = this.columns.length, this.columns.push(e), e.props.isRowHeader && this.rowHeaderColumnKeys.add(e.key)));
			for (let t of this.getChildren(e.key)) n(t);
		};
		for (let e of this.getChildren(this.head.key)) n(e);
		if (this.headerRows = Lt(t, this.columns), this.columnsDirty = !1, this.rowHeaderColumnKeys.size === 0 && this.columns.length > 0 && !e) throw Error(`A table must have at least one Column with the isRowHeader prop set to true`);
	}
	get columnCount() {
		return this.columns.length;
	}
	*[Symbol.iterator]() {
		let e = this.firstKey;
		for (; e != null;) {
			let t = this.getItem(e);
			t && (yield t), e = t?.nextKey ?? null;
		}
	}
	getFirstKey() {
		for (let e of this) if (e.type === `tablebody`) return e.firstChildKey ?? null;
		return null;
	}
	getLastKey() {
		let e = this.lastKey;
		if (e == null) return null;
		let t = this.getItem(e);
		for (; t?.lastChildKey != null && (t.type !== `item` || this.expandedKeys.has(t.key));) t = this.getItem(t.lastChildKey);
		return t?.key;
	}
	getKeyAfter(e) {
		let t = this.getItem(e);
		if (t?.type === `column`) return t.nextKey ?? null;
		if (!t) return null;
		if (t.type === `item` && t.firstChildKey != null && this.expandedKeys.has(t.key)) {
			let e = this.getItem(t.firstChildKey);
			for (; e;) {
				if (e.type === `item`) return e.key;
				e = e.nextKey == null ? null : this.getItem(e.nextKey);
			}
		}
		return super.getKeyAfter(e);
	}
	getKeyBefore(e) {
		let t = this.getItem(e);
		if (t?.type === `column`) return t.prevKey ?? null;
		if (!t) return null;
		let n = null;
		if (t.prevKey != null) {
			for (t = this.getItem(t.prevKey); t && (t.type !== `item` || this.expandedKeys.has(t.key)) && t.lastChildKey != null;) t = this.getItem(t.lastChildKey);
			n = t?.key ?? null;
		}
		return n ??= t.parentKey, n != null && this.getItem(n)?.type === `tableheader` ? null : n;
	}
	getChildren(e) {
		let t = this.getItem(e);
		if (!t) {
			for (let t of this.headerRows) if (t.key === e) return t.childNodes;
		}
		let n = this;
		return t?.type === `tablebody` || t?.type === `tablefooter` ? { *[Symbol.iterator]() {
			let e = t.firstChildKey, r = e == null ? null : n.getItem(e);
			for (; r;) {
				yield r;
				let e = n.getKeyAfter(r.key);
				if (r = e == null ? null : n.getItem(e), r && r.parentKey === t.parentKey) break;
			}
		} } : { *[Symbol.iterator]() {
			let t = n.getItem(e), r = t?.firstChildKey == null ? null : n.getItem(t.firstChildKey);
			for (; r && (yield r, r = r.nextKey == null ? null : n.getItem(r.nextKey), t?.type !== `item` || r?.type === `cell`););
		} };
	}
	clone() {
		let e = super.clone();
		return e.headerRows = this.headerRows, e.columns = this.columns, e.rows = this.rows, e.rowHeaderColumnKeys = this.rowHeaderColumnKeys, e.head = this.head, e;
	}
	getTextValue(e) {
		let t = this.getItem(e);
		if (!t) return ``;
		if (t.textValue) return t.textValue;
		let n = this.rowHeaderColumnKeys, r = [];
		for (let t of this.getChildren(e)) {
			let e = this.columns[t.index];
			if (n.has(e.key) && t.textValue && r.push(t.textValue), r.length === n.size) break;
		}
		return r.join(` `);
	}
	constructor(...e) {
		super(...e), this.headerRows = [], this.columns = [], this.rows = [], this.rowHeaderColumnKeys = new Set(), this.head = new Cr(-1), this.columnsDirty = !0, this.expandedKeys = new Set();
	}
}, pr = (0, q.createContext)(null), mr = (0, q.forwardRef)(function(e, t) {
	let n = k(t), r = (0, q.useRef)(null), i = (0, q.useRef)(null), [a, o] = (0, q.useState)(0);
	L(() => {
		let e = r.current;
		for (; e && e !== n.current && !xe(e);) e = e.parentElement;
		i.current = e;
	}, [n]), rt({
		ref: i,
		box: `border-box`,
		onResize() {
			o(i.current?.clientWidth ?? 0);
		}
	}), L(() => {
		o(i.current?.clientWidth ?? 0);
	}, []);
	let s = (0, q.useMemo)(() => ({
		tableRef: r,
		scrollRef: i,
		tableWidth: a,
		useTableColumnResizeState: qt,
		onResizeStart: e.onResizeStart,
		onResize: e.onResize,
		onResizeEnd: e.onResizeEnd
	}), [
		r,
		a,
		e.onResizeStart,
		e.onResize,
		e.onResizeEnd
	]);
	return q.createElement(z.div, {
		render: e.render,
		...p(e, { global: !0 }),
		ref: n,
		className: e.className || `react-aria-ResizableTableContainer`,
		style: e.style,
		onScroll: e.onScroll
	}, q.createElement(pr.Provider, { value: s }, e.children));
}), hr = (0, q.createContext)(null), gr = (0, q.createContext)(null), _r = (0, q.createContext)(null), vr = (0, q.forwardRef)(function(e, t) {
	[e, t] = m(e, t, hr);
	let n = De(e), { selectionBehavior: r, selectionMode: i, disallowEmptySelection: a } = n, o = !!e.dragAndDropHooks?.useDraggableCollectionState, s = (0, q.useMemo)(() => ({
		selectionBehavior: i === `none` ? null : r,
		selectionMode: i,
		disallowEmptySelection: a,
		allowsDragging: o
	}), [
		r,
		i,
		a,
		o
	]), c = q.createElement(Sr.Provider, { value: s }, q.createElement(Ue, e));
	return q.createElement(Ge, {
		content: c,
		createCollection: () => new fr()
	}, (r) => q.createElement(xr, {
		props: e,
		forwardedRef: t,
		selectionState: n,
		collection: r
	}));
}), yr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.table, {
		...e,
		ref: t
	});
}), br = {
	expand: {
		ltr: `ArrowRight`,
		rtl: `ArrowLeft`
	},
	collapse: {
		ltr: `ArrowLeft`,
		rtl: `ArrowRight`
	}
};
function xr({ props: e, forwardedRef: t, selectionState: n, collection: r }) {
	[e, t] = m(e, t, je);
	let { shouldUseVirtualFocus: i, disallowTypeAhead: s, filter: u, ...d } = e, f = (0, q.useContext)(pr);
	t = k((0, q.useMemo)(() => w(t, f?.tableRef), [t, f?.tableRef]));
	let [h, g] = tt(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set(), e.onExpandedChange);
	r = (0, q.useMemo)(() => r.withExpandedKeys(h), [r, h]);
	let _ = Xt({
		...d,
		collection: r,
		children: void 0,
		UNSAFE_selectionState: n,
		expandedKeys: h,
		onExpandedChange: g
	}), v = Zt(_, u), { isVirtualized: y, layoutDelegate: b, dropTargetDelegate: S, CollectionRoot: C } = (0, q.useContext)(K), { dragAndDropHooks: T } = e, { gridProps: O } = Gn({
		...d,
		layoutDelegate: b,
		isVirtualized: y
	}, v, t), j = v.selectionManager, M = !!T?.useDraggableCollectionState, N = !!T?.useDroppableCollectionState;
	(0, q.useRef)(M), (0, q.useRef)(N), (0, q.useEffect)(() => {}, [M, N]);
	let P, F, I, ee = !1, te = null, L = (0, q.useRef)(null), { direction: R } = l(), [ne] = (0, q.useState)(() => new Re());
	if (M && T) {
		P = T.useDraggableCollectionState({
			collection: v.collection,
			selectionManager: j,
			preview: T.renderDragPreview ? L : void 0
		}), T.useDraggableCollection({}, P, t);
		let e = T.DragPreview;
		te = T.renderDragPreview ? q.createElement(e, { ref: L }, T.renderDragPreview) : null;
	}
	if (N && T) {
		F = T.useDroppableCollectionState({
			collection: v.collection,
			selectionManager: j
		});
		let e = new Xe({
			collection: v.collection,
			disabledKeys: j.disabledKeys,
			disabledBehavior: j.disabledBehavior,
			ref: t,
			layoutDelegate: b
		}), n = T.dropTargetDelegate || S || new T.ListDropTargetDelegate(r.rows, t);
		ne.setup(n, _, R), I = T.useDroppableCollection({
			keyboardDelegate: e,
			dropTargetDelegate: ne,
			onDropActivate: (e) => {
				if (e.target.type === `item`) {
					let t = e.target.key, n = _.collection.getItem(t), r = h.has(t);
					n && n.hasChildNodes && (!r || T?.isVirtualDragging?.()) && _.toggleKey(t);
				}
			},
			onKeyDown: (e) => {
				let t = F?.target;
				if (t && t.type === `item` && t.dropPosition === `on`) {
					let n = _.collection.getItem(t.key);
					(e.key === br.expand[R] && n?.hasChildNodes && !_.expandedKeys.has(t.key) || e.key === br.collapse[R] && n?.hasChildNodes && _.expandedKeys.has(t.key)) && _.toggleKey(t.key);
				}
			}
		}, F, t), ee = F.isDropTarget({ type: `root` });
	}
	let { focusProps: z, isFocused: re, isFocusVisible: ie } = x(), ae = E({
		...e,
		children: void 0,
		defaultClassName: `react-aria-Table`,
		values: {
			isDropTarget: ee,
			isFocused: re,
			isFocusVisible: ie,
			state: v
		}
	}), oe = !(!M || P?.isDisabled), se = ae.style, ce = null;
	f && (ce = f.useTableColumnResizeState({ tableWidth: f.tableWidth }, v), y || (se = {
		...se,
		tableLayout: `fixed`,
		width: `min-content`
	}));
	let le = p(e, { global: !0 });
	return q.createElement(D, { values: [
		[gr, v],
		[_r, ce],
		[c, {
			dragAndDropHooks: T,
			dragState: P,
			dropState: F
		}],
		[o, { render: Ur }],
		[je, null],
		[Ae, null]
	] }, q.createElement(Fe, null, q.createElement(yr, {
		...A(le, ae, O, z, I?.collectionProps),
		style: se,
		ref: t,
		slot: e.slot || void 0,
		onScroll: e.onScroll,
		"data-allows-dragging": oe || void 0,
		"data-drop-target": ee || void 0,
		"data-focused": re || void 0,
		"data-focus-visible": ie || void 0
	}, q.createElement(Pe, null, q.createElement(C, {
		collection: v.collection,
		scrollRef: f?.scrollRef ?? t,
		persistedKeys: a(j, T, F)
	})))), te);
}
var Sr = (0, q.createContext)(null), Cr = class extends He {
	static {
		this.type = `tableheader`;
	}
}, wr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.thead, {
		...e,
		ref: t
	});
}), Tr = qe(Cr, (e, t) => {
	let n = (0, q.useContext)(gr).collection, r = Ve({
		items: n.headerRows,
		children: (0, q.useCallback)((e) => {
			switch (e.type) {
				case `headerrow`: return q.createElement(Dr, { item: e });
				default: throw Error(`Unsupported node type in TableHeader: ` + e.type);
			}
		}, [])
	}), { rowGroupProps: i } = lr(), { hoverProps: a, isHovered: o } = v({
		onHoverStart: e.onHoverStart,
		onHoverChange: e.onHoverChange,
		onHoverEnd: e.onHoverEnd
	}), s = E({
		...e,
		children: void 0,
		defaultClassName: `react-aria-TableHeader`,
		values: { isHovered: o }
	});
	return q.createElement(wr, {
		...A(p(e, { global: !0 }), i, a),
		...s,
		ref: t,
		"data-hovered": o || void 0
	}, r);
}, (e) => q.createElement(Ue, {
	dependencies: e.dependencies,
	items: e.columns
}, e.children)), Er = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(`div`, {
		...e,
		ref: t
	}) : q.createElement(`tr`, {
		...e,
		ref: t
	});
});
function Dr({ item: e }) {
	let t = (0, q.useRef)(null), n = (0, q.useContext)(gr), { isVirtualized: r, CollectionBranch: i } = (0, q.useContext)(K), { rowProps: a } = tr({
		node: e,
		isVirtualized: r
	}, n, t), { checkboxProps: o } = ar(n);
	return q.createElement(Er, {
		...a,
		ref: t
	}, q.createElement(D, { values: [[_e, { slots: { selection: o } }], [H, { slots: { selection: o } }]] }, q.createElement(i, {
		collection: n.collection,
		parent: e
	})));
}
var Or = class extends He {
	static {
		this.type = `column`;
	}
}, kr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.th, {
		...e,
		ref: t
	});
}), Ar = Je(Or, (e, t, n) => {
	let r = k(t), i = (0, q.useContext)(gr), { isVirtualized: a } = (0, q.useContext)(K), { columnHeaderProps: o, isPressed: s } = Yn({
		node: n,
		isVirtualized: a,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, i, r), { isFocused: c, isFocusVisible: l, focusProps: u } = x(), d = (0, q.useContext)(_r), f = !1;
	d && (f = d.resizingColumn === n.key);
	let { hoverProps: m, isHovered: h } = v({ isDisabled: !e.allowsSorting }), g = E({
		...e,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-Column`,
		values: {
			isHovered: h,
			isPressed: s,
			isFocused: c,
			isFocusVisible: l,
			allowsSorting: n.props.allowsSorting,
			sortDirection: i.sortDescriptor?.column === n.key ? i.sortDescriptor.direction : void 0,
			isResizing: f,
			startResize: () => {
				if (d) d.startResize(n.key), i.setKeyboardNavigationDisabled(!0);
				else throw Error(`Wrap your <Table> in a <ResizableTableContainer> to enable column resizing`);
			},
			sort: (e) => {
				i.sort(n.key, e);
			}
		}
	}), _ = g.style;
	d && (_ = {
		..._,
		width: d.getColumnWidth(n.key)
	});
	let y = p(e, { global: !0 });
	return delete y.id, q.createElement(kr, {
		...A(y, o, u, m),
		...g,
		style: _,
		ref: r,
		"data-hovered": h || void 0,
		"data-pressed": s || void 0,
		"data-focused": c || void 0,
		"data-focus-visible": l || void 0,
		"data-resizing": f || void 0,
		"data-allows-sorting": n.props.allowsSorting || void 0,
		"data-sort-direction": i.sortDescriptor?.column === n.key ? i.sortDescriptor.direction : void 0
	}, q.createElement(D, { values: [[jr, {
		column: n,
		triggerRef: r
	}], [K, ye]] }, g.children));
}), jr = (0, q.createContext)(null), Mr = (0, q.forwardRef)(function(e, t) {
	let n = (0, q.useContext)(_r);
	if (!n) throw Error(`Wrap your <Table> in a <ResizableTableContainer> to enable column resizing`);
	let r = nt(dr(Me), `react-aria-components`), { onResizeStart: i, onResize: a, onResizeEnd: o } = (0, q.useContext)(pr), { column: s, triggerRef: c } = (0, q.useContext)(jr), u = (0, q.useRef)(null), { resizerProps: d, inputProps: f, isResizing: m, isMouseResizing: h } = sr({
		column: s,
		"aria-label": e[`aria-label`] || r.format(`tableResizer`),
		onResizeStart: i,
		onResize: a,
		onResizeEnd: o,
		triggerRef: c
	}, n, u), { focusProps: g, isFocused: _, isFocusVisible: y } = x(), { hoverProps: b, isHovered: S } = v(e), C = n.getColumnMinWidth(s.key) >= n.getColumnWidth(s.key), w = n.getColumnMaxWidth(s.key) <= n.getColumnWidth(s.key), { direction: T } = l(), D = `both`;
	D = C ? T === `rtl` ? `right` : `left` : w ? T === `rtl` ? `left` : `right` : `both`;
	let O = k(t), [j, M] = (0, q.useState)(``);
	(0, q.useEffect)(() => {
		if (!O.current) return;
		let e = window.getComputedStyle(O.current);
		M(e.cursor);
	}, [O, D]);
	let N = E({
		...e,
		defaultClassName: `react-aria-ColumnResizer`,
		values: {
			isFocused: _,
			isFocusVisible: y,
			isResizing: m,
			isHovered: S,
			resizableDirection: D
		}
	}), P = p(e, { global: !0 });
	return q.createElement(z.div, {
		ref: O,
		role: `presentation`,
		...A(P, N, d, b),
		"data-hovered": S || void 0,
		"data-focused": _ || void 0,
		"data-focus-visible": y || void 0,
		"data-resizing": m || void 0,
		"data-resizable-direction": D
	}, N.children, q.createElement(`input`, {
		ref: u,
		...A(f, g)
	}), m && h && ur.createPortal(q.createElement(`div`, {
		style: {
			position: `fixed`,
			top: 0,
			left: 0,
			bottom: 0,
			right: 0,
			cursor: j
		},
		"data-testid": `cursor-overlay`
	}), document.body));
}), Nr = class extends Ye {
	static {
		this.type = `tablebody`;
	}
}, Pr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.tbody, {
		...e,
		ref: t
	});
}), Fr = qe(Nr, (e, t, n) => {
	let r = (0, q.useContext)(gr), { isVirtualized: i } = (0, q.useContext)(K), a = r.collection, { CollectionBranch: o } = (0, q.useContext)(K), { dragAndDropHooks: l, dropState: u } = (0, q.useContext)(c), d = !!l?.useDroppableCollectionState && !u?.isDisabled, f = d && !!u && (u.isDropTarget({ type: `root` }) ?? !1), m = a.size === 0, h = {
		isDropTarget: f,
		isEmpty: m
	}, g = E({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: `react-aria-TableBody`,
		values: h
	}), _, v = a.columnCount;
	if (m && e.renderEmptyState && r) {
		let t = {}, n = {}, r = {};
		i ? (n[`aria-colspan`] = v, r = { display: `contents` }) : n.colSpan = v, _ = q.createElement(Rr, {
			role: `row`,
			...t,
			style: r
		}, q.createElement(Vr, {
			role: `rowheader`,
			...n,
			style: r
		}, e.renderEmptyState(h)));
	}
	let { rowGroupProps: y } = lr(), b = p(e, { global: !0 });
	return q.createElement(Pr, {
		...A(b, g, y),
		ref: t,
		"data-empty": m || void 0
	}, d && q.createElement(Jr, null), q.createElement(o, {
		collection: a,
		parent: n,
		renderDropIndicator: s(l, u)
	}), _);
});
(class extends Ye {
	static {
		this.type = `tablefooter`;
	}
});
var Ir = (0, q.createContext)({ isFocusVisibleWithinRow: !1 }), Lr = class extends He {
	static {
		this.type = `item`;
	}
	filter(e, t, n) {
		let r = e.getChildren(this.key);
		for (let i of r) if (n(i.textValue, i)) {
			let n = this.clone();
			return t.addDescendants(n, e), n;
		}
		return null;
	}
}, Rr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.tr, {
		...e,
		ref: t
	});
}), zr = qe(Lr, (e, t, n) => {
	let r = k(t), i = (0, q.useContext)(gr), { dragAndDropHooks: a, dragState: o, dropState: s } = (0, q.useContext)(c), { isVirtualized: l, CollectionBranch: u } = (0, q.useContext)(K), d = o && !(o.isDisabled || o.selectionManager.isDisabled(n.key)), { rowProps: f, expandButtonProps: m, ...h } = $n({
		node: n,
		shouldSelectOnPressUp: !!o,
		isVirtualized: l
	}, i, r), { isFocused: _, isFocusVisible: y, focusProps: b } = x(), { isFocusVisible: S, focusProps: C } = x({ within: !0 }), { hoverProps: w, isHovered: T } = v({
		isDisabled: !h.allowsSelection && !h.hasAction && !d,
		onHoverStart: e.onHoverStart,
		onHoverChange: e.onHoverChange,
		onHoverEnd: e.onHoverEnd
	}), { checkboxProps: O } = ir({ key: n.key }, i), j;
	o && a && (j = a.useDraggableItem({
		key: n.key,
		hasDragButton: !0
	}, o));
	let M, N = (0, q.useRef)(null), { visuallyHiddenProps: P } = dt();
	s && a && (M = a.useDropIndicator({ target: {
		type: `item`,
		key: n.key,
		dropPosition: `on`
	} }, s, N));
	let F = (0, q.useRef)(null);
	(0, q.useEffect)(() => {
		o && F.current;
	}, []);
	let I = o && o.isDragging(n.key), { children: ee, ...te } = e, L = e.hasChildItems || i.collection.getItem(n.lastChildKey)?.type !== `cell`, R = L && i.expandedKeys.has(n.key), ne = E({
		...te,
		id: void 0,
		defaultClassName: `react-aria-Row`,
		defaultStyle: { "--table-row-level": n.level + 1 },
		values: {
			...h,
			state: i,
			isHovered: T,
			isFocused: _,
			isFocusVisible: y,
			selectionMode: i.selectionManager.selectionMode,
			selectionBehavior: i.selectionManager.selectionBehavior,
			isDragging: I,
			isDropTarget: M?.isDropTarget,
			isFocusVisibleWithin: S,
			id: n.key,
			hasChildItems: L,
			isExpanded: R,
			level: n.level + 1
		}
	}), z = p(e, { global: !0 });
	return delete z.id, delete z.onClick, q.createElement(q.Fragment, null, M && !M.isHidden && q.createElement(Rr, {
		role: `row`,
		style: { height: 0 }
	}, q.createElement(Vr, {
		role: `gridcell`,
		colSpan: i.collection.columnCount,
		style: { padding: 0 }
	}, q.createElement(`div`, {
		role: `button`,
		...P,
		...M.dropIndicatorProps,
		ref: N
	}))), q.createElement(Rr, {
		...A(z, ne, f, b, w, j?.dragProps, C),
		ref: r,
		"data-disabled": h.isDisabled || void 0,
		"data-selected": h.isSelected || void 0,
		"data-hovered": T || void 0,
		"data-focused": h.isFocused || void 0,
		"data-focus-visible": y || void 0,
		"data-pressed": h.isPressed || void 0,
		"data-dragging": I || void 0,
		"data-drop-target": M?.isDropTarget || void 0,
		"data-selection-mode": i.selectionManager.selectionMode === `none` ? void 0 : i.selectionManager.selectionMode,
		"data-focus-visible-within": S || void 0,
		"data-expanded": R || void 0,
		"data-has-child-items": L || void 0,
		"data-level": n.level + 1
	}, q.createElement(D, { values: [
		[_e, { slots: {
			[g]: {},
			selection: O
		} }],
		[H, { slots: {
			[g]: {},
			selection: O
		} }],
		[se, { slots: {
			[g]: {},
			chevron: m,
			drag: {
				...j?.dragButtonProps,
				ref: F,
				style: { pointerEvents: `none` }
			}
		} }],
		[Le, { isSelected: h.isSelected }],
		[Ir, { isFocusVisibleWithinRow: S }]
	] }, q.createElement(u, {
		collection: i.collection,
		parent: n
	}))));
}, (e) => {
	if (e.id == null && typeof e.children == `function`) throw Error(`No id detected for the Row element. The Row element requires a id to be provided to it when the cells are rendered dynamically.`);
	let t = [e.value].concat(e.dependencies);
	return q.createElement(Ue, {
		dependencies: t,
		items: e.columns,
		idScope: e.id
	}, e.children);
}), Br = class extends He {
	static {
		this.type = `cell`;
	}
}, Vr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.td, {
		...e,
		ref: t
	});
}), Hr = Je(Br, (e, t, n) => {
	let r = k(t), i = (0, q.useContext)(gr), { dragState: a } = (0, q.useContext)(c), { isVirtualized: o } = (0, q.useContext)(K);
	n.column = i.collection.columns[n.index];
	let { gridCellProps: s, isPressed: l } = nr({
		node: n,
		shouldSelectOnPressUp: !!a,
		isVirtualized: o,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, i, r), { isFocused: u, isFocusVisible: d, focusProps: f } = x(), { hoverProps: m, isHovered: h } = v({}), { isFocusVisibleWithinRow: g } = (0, q.useContext)(Ir), _ = n.parentKey != null && i.selectionManager.isSelected(n.parentKey), y = n.colIndex || n.index, b = i.collection.getItem(n.parentKey), S = b.props.hasChildItems || i.collection.getItem(b.lastChildKey)?.type !== `cell`, C = S && i.expandedKeys.has(n.parentKey), w = i.selectionManager.isDisabled(n.parentKey), T = E({
		...e,
		id: void 0,
		defaultClassName: `react-aria-Cell`,
		values: {
			isFocused: u,
			isFocusVisible: d,
			isFocusVisibleWithinRow: g,
			isPressed: l,
			isHovered: h,
			isSelected: _,
			id: n.key,
			columnIndex: y,
			hasChildItems: S,
			isExpanded: C,
			isDisabled: w,
			level: b.level + 1,
			isTreeColumn: n.column.key === i.treeColumn
		}
	}), D = p(e, { global: !0 });
	return delete D.id, q.createElement(Vr, {
		...A(D, T, s, f, m),
		ref: r,
		"data-focused": u || void 0,
		"data-focus-visible": d || void 0,
		"data-focus-visible-within-row": g || void 0,
		"data-pressed": l || void 0,
		"data-selected": _ || void 0,
		"data-column-index": y,
		"data-expanded": C || void 0,
		"data-has-child-items": S || void 0,
		"data-level": b.level + 1,
		"data-tree-column": n.column.key === i.treeColumn || void 0,
		"data-disabled": w || void 0
	}, q.createElement(K.Provider, { value: ye }, T.children));
});
function Ur(e, t) {
	t = k(t);
	let { dragAndDropHooks: n, dropState: r } = (0, q.useContext)(c), i = (0, q.useRef)(null), { dropIndicatorProps: a, isHidden: o, isDropTarget: s } = n.useDropIndicator(e, r, i);
	if (o) return null;
	let l = r && e.target.type === `item` ? (r.collection.getItem(e.target.key)?.level || 0) + 1 : 1;
	return q.createElement(qr, {
		...e,
		dropIndicatorProps: a,
		isDropTarget: s,
		buttonRef: i,
		level: l,
		ref: t
	});
}
var Wr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.tr, {
		...e,
		ref: t
	});
}), Gr = (0, q.forwardRef)(function(e, t) {
	let { isVirtualized: n } = (0, q.useContext)(K);
	return n ? q.createElement(z.div, {
		...e,
		ref: t
	}) : q.createElement(z.td, {
		...e,
		ref: t
	});
});
function Kr(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, buttonRef: i, level: a, ...o } = e, s = (0, q.useContext)(gr), { visuallyHiddenProps: c } = dt(), l = E({
		...o,
		defaultClassName: `react-aria-DropIndicator`,
		defaultStyle: { "--table-row-level": a + 1 },
		values: { isDropTarget: r }
	});
	return q.createElement(Wr, {
		...p(e, { global: !0 }),
		...l,
		role: `row`,
		ref: t,
		"data-drop-target": r || void 0,
		"aria-level": a
	}, q.createElement(Gr, {
		role: `gridcell`,
		colSpan: s.collection.columnCount,
		style: { padding: 0 }
	}, q.createElement(`div`, {
		...c,
		role: `button`,
		...n,
		ref: i
	}), l.children));
}
var qr = (0, q.forwardRef)(Kr);
function Jr() {
	let e = (0, q.useContext)(gr), { dragAndDropHooks: t, dropState: n } = (0, q.useContext)(c), r = (0, q.useRef)(null), { dropIndicatorProps: i } = t.useDropIndicator({ target: { type: `root` } }, n, r), a = n.isDropTarget({ type: `root` }), { visuallyHiddenProps: o } = dt();
	return !a && i[`aria-hidden`] ? null : q.createElement(Rr, {
		role: `row`,
		"aria-hidden": i[`aria-hidden`],
		style: { height: 0 }
	}, q.createElement(Vr, {
		role: `gridcell`,
		colSpan: e.collection.columnCount,
		style: { padding: 0 }
	}, q.createElement(`div`, {
		role: `button`,
		...o,
		...i,
		ref: r
	})));
}
var Yr = Je(We, function(e, t, n) {
	let r = (0, q.useContext)(gr), { isVirtualized: i } = (0, q.useContext)(K), { isLoading: a, onLoadMore: o, scrollOffset: s, ...c } = e, l = r.collection.columns.length, u = (0, q.useRef)(null), d = (0, q.useMemo)(() => ({
		onLoadMore: o,
		collection: r?.collection,
		sentinelRef: u,
		scrollOffset: s
	}), [
		o,
		s,
		r?.collection
	]);
	et(d, u);
	let f = E({
		...c,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-TableLoadingIndicator`,
		defaultStyle: { "--table-row-level": n.level + 1 },
		values: void 0
	}), m = {}, h = {}, g = {};
	return i ? (h[`aria-colspan`] = l, g = { display: `contents` }) : h.colSpan = l, q.createElement(q.Fragment, null, q.createElement(Rr, {
		style: { height: 0 },
		inert: Se(!0)
	}, q.createElement(Vr, { style: {
		padding: 0,
		border: 0
	} }, q.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: u,
		style: {
			position: `relative`,
			height: 1,
			width: 1
		}
	}))), a && f.children && q.createElement(Rr, {
		...A(p(e, { global: !0 }), m),
		...f,
		role: `row`,
		ref: t,
		"aria-level": n.level + 1,
		"data-level": n.level + 1
	}, q.createElement(Vr, {
		role: `rowheader`,
		...h,
		style: g
	}, f.children)));
}), Xr = class e {
	constructor(e = 0, t = 0) {
		this.x = e, this.y = t;
	}
	copy() {
		return new e(this.x, this.y);
	}
	equals(e) {
		return this.x === e.x && this.y === e.y;
	}
	isOrigin() {
		return this.x === 0 && this.y === 0;
	}
}, J = class e {
	constructor(e = 0, t = 0, n = 0, r = 0) {
		this.x = e, this.y = t, this.width = n, this.height = r;
	}
	get maxX() {
		return this.x + this.width;
	}
	get maxY() {
		return this.y + this.height;
	}
	get area() {
		return this.width * this.height;
	}
	get topLeft() {
		return new Xr(this.x, this.y);
	}
	get topRight() {
		return new Xr(this.maxX, this.y);
	}
	get bottomLeft() {
		return new Xr(this.x, this.maxY);
	}
	get bottomRight() {
		return new Xr(this.maxX, this.maxY);
	}
	intersects(e) {
		return this.area > 0 && e.area > 0 && this.x <= e.x + e.width && e.x <= this.x + this.width && this.y <= e.y + e.height && e.y <= this.y + this.height;
	}
	containsRect(e) {
		return this.x <= e.x && this.y <= e.y && this.maxX >= e.maxX && this.maxY >= e.maxY;
	}
	containsPoint(e) {
		return this.x <= e.x && this.y <= e.y && this.maxX >= e.x && this.maxY >= e.y;
	}
	getCornerInRect(e) {
		for (let t of [
			`topLeft`,
			`topRight`,
			`bottomLeft`,
			`bottomRight`
		]) if (e.containsPoint(this[t])) return t;
		return null;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.width === this.width && e.height === this.height;
	}
	pointEquals(e) {
		return this.x === e.x && this.y === e.y;
	}
	sizeEquals(e) {
		return this.width === e.width && this.height === e.height;
	}
	union(t) {
		let n = Math.min(this.x, t.x), r = Math.min(this.y, t.y), i = Math.max(this.maxX, t.maxX) - n, a = Math.max(this.maxY, t.maxY) - r;
		return new e(n, r, i, a);
	}
	intersection(t) {
		if (!this.intersects(t)) return new e(0, 0, 0, 0);
		let n = Math.max(this.x, t.x), r = Math.max(this.y, t.y);
		return new e(n, r, Math.min(this.maxX, t.maxX) - n, Math.min(this.maxY, t.maxY) - r);
	}
	copy() {
		return new e(this.x, this.y, this.width, this.height);
	}
}, Y = class e {
	constructor(e = 0, t = 0) {
		this.width = Math.max(e, 0), this.height = Math.max(t, 0);
	}
	copy() {
		return new e(this.width, this.height);
	}
	equals(e) {
		return this.width === e.width && this.height === e.height;
	}
	get area() {
		return this.width * this.height;
	}
}, Zr = 0, Qr = class {
	constructor(e, t) {
		this.virtualizer = e, this.key = ++Zr, this.viewType = t, this.children = new Set(), this.reusableViews = new Map(), this.layoutInfo = null, this.content = null, this.rendered = null;
	}
	prepareForReuse() {
		this.content = null, this.rendered = null, this.layoutInfo = null;
	}
	getReusableView(e) {
		let t = this.reusableViews.get(e);
		return t && t.length > 0 ? t.shift() : new ei(this.virtualizer, this, e);
	}
	reuseChild(e) {
		e.prepareForReuse();
		let t = this.reusableViews.get(e.viewType);
		t || (t = [], this.reusableViews.set(e.viewType, t)), t.push(e);
	}
}, $r = class extends Qr {
	constructor(e) {
		super(e, `root`);
	}
}, ei = class extends Qr {
	constructor(e, t, n) {
		super(e, n), this.parent = t;
	}
};
function ti(e, t) {
	if (e === t) return !0;
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
var ni = class {
	setVisibleRect(e) {
		let t = performance.now() - this.startTime;
		t < 500 && (e.x !== this.visibleRect.x && t > 0 && (this.velocity.x = (e.x - this.visibleRect.x) / t), e.y !== this.visibleRect.y && t > 0 && (this.velocity.y = (e.y - this.visibleRect.y) / t)), this.startTime = performance.now(), this.visibleRect = e;
	}
	getOverscannedRect() {
		let e = this.visibleRect.copy(), t = this.visibleRect.height / 3;
		e.height += t, this.velocity.y < 0 && (e.y -= t);
		let n = this.visibleRect.width / 3;
		return e.width += n, this.velocity.x < 0 && (e.x -= n), e;
	}
	constructor() {
		this.startTime = 0, this.velocity = new Xr(0, 0), this.visibleRect = new J();
	}
}, ri = 4;
function ii(e) {
	return e === `x` ? `width` : `height`;
}
function ai(e, t, n, r, i) {
	let a = n(e.key);
	if (!a) return null;
	let o = a.rect[e.corner][t] - r[t] - e.offset;
	if (o === 0) return null;
	let s = r[t] + o, c = ii(t), l = Math.max(0, i[c] - r[c]), u = Math.max(0, Math.min(l, s));
	return u === r[t] ? null : u;
}
function oi(e, t, n, r, i = () => !0) {
	let a = ii(t), o = null;
	for (let [s, c] of r) {
		if (!c || !i(c)) continue;
		let r = c.rect.intersection(n)[a];
		if (c.rect.area > 0 && r >= ri) {
			let r = c.rect.getCornerInRect(n) ?? `topLeft`, i = c.rect[r][t] - n[t];
			(!o || (e === `end` ? i < o.offset : i > o.offset)) && (o = {
				key: s,
				corner: r,
				offset: i
			});
		}
	}
	return o;
}
function si(e, t, n, r) {
	if (e === `start`) return 0;
	let i = ii(t);
	return Math.max(0, n[i] - r[i]);
}
function ci(e, t, n, r, i) {
	if (n === `start`) return e[r] <= i;
	let a = ii(r);
	return t[a] - (e[r] + e[a]) <= i;
}
function li(e, t, n, r, i, a, o, s, c, l) {
	let u = (e) => t === `x` ? new J(e, c.y, c.width, c.height) : new J(c.x, e, c.width, c.height);
	if (n) {
		let e = ai(n, t, s, c, l);
		if (e != null) return u(e);
	}
	if (r && !i && (!a || o > 0)) {
		let n = u(si(e, t, l, c));
		return n.equals(c) ? null : n;
	}
	return null;
}
var ui = class {
	reset() {
		this.hasSnappedToEdge = !1, this.hadEstimatedVisibleItems = !1, this.wasNearAnchorEdge = !1;
	}
	captureBeforeLayout(e, t, n) {
		return e ? oi(e.edge, e.axis, n, t, e.isAnchorable) : null;
	}
	resolveAfterLayout(e) {
		let { anchorInfo: t, anchor: n, postLayoutInfos: r, previousVisibleRect: i, previousContentSize: a, contentSize: o, itemSizeChanged: s, isScrolling: c, getLayoutInfo: l } = e;
		if (!t) return null;
		let u = this.hadEstimatedVisibleItems, d = this.wasNearAnchorEdge, f = !1;
		for (let e of r.values()) if (e.estimatedSize) {
			f = !0;
			break;
		}
		if (this.hadEstimatedVisibleItems = f, u || (this.wasNearAnchorEdge = ci(i, a, t.edge, t.axis, t.threshold)), i.area === 0) return null;
		let p = t.axis === `x` ? `width` : `height`, m = o[p] - a[p], h = !this.hasSnappedToEdge;
		if (this.hasSnappedToEdge = !0, !(h || m !== 0 || s)) return null;
		let g = h || u && d || ci(i, a, t.edge, t.axis, t.threshold);
		u || (this.wasNearAnchorEdge = g);
		let _ = h || u && d ? null : n;
		return li(t.edge, t.axis, _, g, c, s, m, l, i, o);
	}
	constructor() {
		this.hasSnappedToEdge = !1, this.hadEstimatedVisibleItems = !1, this.wasNearAnchorEdge = !1;
	}
}, di = class {
	constructor(e) {
		this.delegate = e.delegate, this.collection = e.collection, this.layout = e.layout, this.contentSize = new Y(), this.visibleRect = new J(), this.size = new Y(), this.persistedKeys = new Set(), this._visibleViews = new Map(), this._renderedContent = new WeakMap(), this._rootView = new $r(this), this._isScrolling = !1, this._invalidationContext = {}, this._overscanManager = new ni(), this._scrollAnchor = new ui();
	}
	isPersistedKey(e) {
		if (this.persistedKeys.has(e)) return !0;
		for (let t of this.persistedKeys) for (; t != null;) {
			let n = this.layout.getLayoutInfo(t);
			if (!n || n.parentKey == null) break;
			if (t = n.parentKey, t === e) return !0;
		}
		return !1;
	}
	getParentView(e) {
		return e.parentKey == null ? this._rootView : this._visibleViews.get(e.parentKey);
	}
	getReusableView(e) {
		let t = this.getParentView(e).getReusableView(e.type);
		return t.layoutInfo = e, this._renderView(t), t;
	}
	_renderView(e) {
		if (e.layoutInfo) {
			let { type: t, key: n, content: r } = e.layoutInfo;
			e.content = r || this.collection.getItem(n), e.rendered = this._renderContent(t, e.content);
		}
	}
	_renderContent(e, t) {
		let n = t == null ? null : this._renderedContent.get(t);
		if (n != null) return n;
		let r = this.delegate.renderView(e, t);
		return t && this._renderedContent.set(t, r), r;
	}
	keyAtPoint(e) {
		let t = new J(e.x, e.y, 1, 1), n = t.area === 0 ? [] : this.layout.getVisibleLayoutInfos(t);
		for (let e of n) if (e.rect.intersects(t)) return e.key;
		return null;
	}
	relayout(e = {}) {
		let t = this.layout.UNSTABLE_getScrollAnchorInfo?.(e.layoutOptions) ?? null, n = null;
		if (t) {
			let e = [];
			for (let [t, n] of this._visibleViews) {
				let r = this.layout.getLayoutInfo(t) ?? n.layoutInfo;
				r && e.push([t, r]);
			}
			n = this._scrollAnchor.captureBeforeLayout(t, e, this.visibleRect);
		}
		let r = this.contentSize, i = this.visibleRect;
		this.layout.update(e);
		let a = this.layout.getContentSize();
		this.contentSize = new Y(a.width, a.height);
		let o = this._scrollAnchor.resolveAfterLayout({
			anchorInfo: t,
			anchor: n,
			postLayoutInfos: t ? this.getVisibleLayoutInfos() : new Map(),
			previousVisibleRect: i,
			previousContentSize: r,
			contentSize: this.contentSize,
			itemSizeChanged: e.itemSizeChanged ?? !1,
			isScrolling: this._isScrolling,
			getLayoutInfo: (e) => this.layout.getLayoutInfo(e)
		});
		if (o) {
			this.delegate.setVisibleRect(o);
			return;
		}
		let s = this.visibleRect, c = e.contentChanged ? 0 : s.x, l = e.contentChanged ? 0 : s.y;
		if (c = Math.max(0, Math.min(this.contentSize.width - s.width, c)), l = Math.max(0, Math.min(this.contentSize.height - s.height, l)), c !== s.x || l !== s.y) {
			let e = new J(c, l, s.width, s.height);
			this.delegate.setVisibleRect(e);
		} else this.updateSubviews();
	}
	getVisibleLayoutInfos() {
		let e;
		e = this._overscanManager.getOverscannedRect();
		let t = this.layout.getVisibleLayoutInfos(e), n = new Map();
		for (let e of t) n.set(e.key, e);
		return n;
	}
	updateSubviews() {
		let e = this.getVisibleLayoutInfos(), t = new Set();
		for (let [n, r] of this._visibleViews) {
			let i = e.get(n);
			i && r.parent === this.getParentView(i) || (this._visibleViews.delete(n), r.parent.reuseChild(r), t.add(r));
		}
		for (let [n, r] of e) {
			let e = this._visibleViews.get(n);
			if (!e) e = this.getReusableView(r), e.parent.children.add(e), this._visibleViews.set(n, e), t.delete(e);
			else {
				e.layoutInfo = r;
				let t = this.collection.getItem(r.key);
				e.content !== t && (e.content != null && this._renderedContent.delete(e.content), this._renderView(e));
			}
		}
		for (let e of t) e.parent.children.delete(e), e.parent.reusableViews.clear();
		if (!this._isScrolling) for (let t of e.keys()) {
			let e = this._visibleViews.get(t);
			e.parent.children.delete(e), e.parent.children.add(e);
		}
	}
	render(e) {
		let t = this, n = !1, r = !1, i = !1, a = !1, o = !1, s = !1, c = !1, l = !1;
		if (e.collection !== this.collection && (t.collection = e.collection, n = !0), (e.layout !== this.layout || this.layout.virtualizer !== this) && (this.layout && (this.layout.virtualizer = null), e.layout.virtualizer = this, t.layout = e.layout, this._scrollAnchor.reset(), n = !0), e.persistedKeys && !ti(e.persistedKeys, this.persistedKeys) && (t.persistedKeys = e.persistedKeys, l = !0), !this.visibleRect.equals(e.visibleRect) || !this.size.equals(e.size)) {
			this._overscanManager.setVisibleRect(e.visibleRect);
			let s = new J(this.visibleRect.x, this.visibleRect.y, this.size.width, this.size.height), c = new J(e.visibleRect.x, e.visibleRect.y, e.size.width, e.size.height);
			this.layout.shouldInvalidate(c, s) ? (r = !e.visibleRect.pointEquals(this.visibleRect), i = !this.size.equals(e.size), a = this.size.width !== e.size.width, o = this.size.height !== e.size.height, n = !0) : l = !0, t.visibleRect = e.visibleRect, t.size = e.size;
		}
		return e.invalidationContext !== this._invalidationContext && (e.invalidationContext && (i ||= e.invalidationContext.sizeChanged || !1, a ||= e.invalidationContext.widthChanged || !1, o ||= e.invalidationContext.heightChanged || !1, r ||= e.invalidationContext.offsetChanged || !1, s ||= e.invalidationContext.itemSizeChanged || !1, c ||= e.invalidationContext.layoutOptions != null && this._invalidationContext.layoutOptions != null && e.invalidationContext.layoutOptions !== this._invalidationContext.layoutOptions && this.layout.shouldInvalidateLayoutOptions(e.invalidationContext.layoutOptions, this._invalidationContext.layoutOptions), n ||= s || i || r || c), this._invalidationContext = e.invalidationContext), e.isScrolling !== this._isScrolling && (this._isScrolling = e.isScrolling, e.isScrolling || (l = !0)), n ? this.relayout({
			offsetChanged: r,
			sizeChanged: i,
			widthChanged: a,
			heightChanged: o,
			itemSizeChanged: s,
			layoutOptionsChanged: c,
			layoutOptions: this._invalidationContext.layoutOptions
		}) : l && this.updateSubviews(), Array.from(this._rootView.children);
	}
	getVisibleView(e) {
		return this._visibleViews.get(e);
	}
	invalidate(e) {
		this.delegate.invalidate(e);
	}
	updateItemSize(e, t) {
		this.layout.updateItemSize && this.layout.updateItemSize(e, t) && this.invalidate({ itemSizeChanged: !0 });
	}
}, fi = typeof document < `u` ? q.useLayoutEffect : () => {};
function pi(e) {
	let [t, n] = (0, q.useState)(new J(0, 0, 0, 0)), [r, i] = (0, q.useState)(new Y()), [a, o] = (0, q.useState)(!1), [s, c] = (0, q.useState)({}), l = (0, q.useRef)(!1), [u] = (0, q.useState)(() => new di({
		collection: e.collection,
		layout: e.layout,
		delegate: {
			setVisibleRect(e) {
				n(e), l.current = !0;
			},
			renderView: e.renderView,
			invalidate: c
		}
	}));
	fi(() => {
		l.current && (l.current = !1, e.onVisibleRectChange(t));
	});
	let d = (0, q.useMemo)(() => e.layoutOptions == null ? s : {
		...s,
		layoutOptions: e.layoutOptions
	}, [s, e.layoutOptions]), f = u.render({
		layout: e.layout,
		collection: e.collection,
		persistedKeys: e.persistedKeys,
		layoutOptions: e.layoutOptions,
		visibleRect: t,
		size: e.allowsWindowScrolling ? r : t,
		invalidationContext: d,
		isScrolling: a
	}), p = u.contentSize, m = (0, q.useCallback)(() => {
		o(!0);
	}, []), h = (0, q.useCallback)(() => {
		o(!1);
	}, []);
	return (0, q.useMemo)(() => ({
		virtualizer: u,
		visibleViews: f,
		setVisibleRect: n,
		size: r,
		setSize: i,
		contentSize: p,
		isScrolling: a,
		startScrolling: m,
		endScrolling: h
	}), [
		u,
		f,
		n,
		r,
		i,
		p,
		a,
		m,
		h
	]);
}
var mi = class {
	shouldInvalidate(e, t) {
		return e.width !== t.width || e.height !== t.height;
	}
	shouldInvalidateLayoutOptions(e, t) {
		return e !== t;
	}
	update(e) {}
	getItemRect(e) {
		return this.getLayoutInfo(e)?.rect ?? null;
	}
	getVisibleRect() {
		return this.virtualizer.visibleRect;
	}
	constructor() {
		this.virtualizer = null;
	}
}, X = class e {
	constructor(e, t, n) {
		this.type = e, this.key = t, this.parentKey = null, this.content = null, this.rect = n, this.estimatedSize = !1, this.isSticky = !1, this.opacity = 1, this.transform = null, this.zIndex = 0, this.allowOverflow = !1;
	}
	copy() {
		let t = new e(this.type, this.key, this.rect.copy());
		return t.estimatedSize = this.estimatedSize, t.opacity = this.opacity, t.transform = this.transform, t.parentKey = this.parentKey, t.content = this.content, t.isSticky = this.isSticky, t.zIndex = this.zIndex, t.allowOverflow = this.allowOverflow, t;
	}
}, hi = 48, gi = class extends mi {
	constructor(e = {}) {
		super(), this.rowSize = e?.rowSize ?? e?.rowHeight ?? null, this.orientation = e.orientation ?? `vertical`, this.estimatedRowSize = e?.estimatedRowSize ?? e?.estimatedRowHeight ?? null, this.headingSize = e?.headingSize ?? e?.headingHeight ?? null, this.estimatedHeadingSize = e?.estimatedHeadingSize ?? e?.estimatedHeadingHeight ?? null, this.loaderSize = e?.loaderSize ?? e?.loaderHeight ?? null, this.dropIndicatorThickness = e.dropIndicatorThickness || 2, this.gap = e.gap || 0, this.padding = e.padding || 0, this.layoutNodes = new Map(), this.rootNodes = [], this.lastCollection = null, this.invalidateEverything = !1, this.validRect = new J(), this.requestedRect = new J(), this.contentSize = new Y();
	}
	get collection() {
		return this.virtualizer.collection;
	}
	get rowHeight() {
		return this.rowSize;
	}
	get estimatedRowHeight() {
		return this.estimatedRowSize;
	}
	get headingHeight() {
		return this.headingSize;
	}
	get estimatedHeadingHeight() {
		return this.estimatedHeadingSize;
	}
	get loaderHeight() {
		return this.loaderSize;
	}
	getLayoutInfo(e) {
		return this.ensureLayoutInfo(e), this.layoutNodes.get(e)?.layoutInfo || null;
	}
	getVisibleLayoutInfos(e) {
		let t = this.orientation === `horizontal` ? `x` : `y`, n = this.orientation === `horizontal` ? `width` : `height`;
		if (e[n] > 1) {
			let r = (this.rowSize ?? this.estimatedRowSize ?? hi) + this.gap;
			e = e.copy();
			let i = Math.floor(e[t] / r) * r, a = e[n] + e[t] - i;
			e[t] = i, e[n] = Math.ceil(a / r) * r;
		}
		this.layoutIfNeeded(e);
		let r = [], i = (t) => {
			for (let n of t) this.isVisible(n, e) && (r.push(n.layoutInfo), n.children && i(n.children));
		};
		return i(this.rootNodes), r;
	}
	layoutIfNeeded(e) {
		if (this.lastCollection) {
			this.requestedRect.containsRect(e) || (this.requestedRect = this.requestedRect.union(e), this.rootNodes = this.buildCollection());
			for (let e of this.virtualizer.persistedKeys) if (this.ensureLayoutInfo(e)) return;
		}
	}
	ensureLayoutInfo(e) {
		return !this.layoutNodes.has(e) && this.requestedRect.area < this.contentSize.area && this.lastCollection ? (this.requestedRect = new J(0, 0, 1 / 0, 1 / 0), this.rootNodes = this.buildCollection(), this.requestedRect = new J(0, 0, this.contentSize.width, this.contentSize.height), !0) : !1;
	}
	isVisible(e, t) {
		return e.layoutInfo.rect.intersects(t) || e.layoutInfo.isSticky || e.layoutInfo.type === `header` || e.layoutInfo.type === `loader` || this.virtualizer.isPersistedKey(e.layoutInfo.key);
	}
	shouldInvalidateEverything(e) {
		let t = e.layoutOptions;
		return e.sizeChanged || this.rowSize !== (t?.rowSize ?? t?.rowHeight ?? this.rowSize) || this.orientation !== (t?.orientation ?? this.orientation) || this.headingSize !== (t?.headingSize ?? t?.headingHeight ?? this.headingSize) || this.loaderSize !== (t?.loaderSize ?? t?.loaderHeight ?? this.loaderSize) || this.gap !== (t?.gap ?? this.gap) || this.padding !== (t?.padding ?? this.padding);
	}
	shouldInvalidateLayoutOptions(e, t) {
		return (e?.rowSize ?? e?.rowHeight) !== (t?.rowSize ?? t?.rowHeight) || e.orientation !== t.orientation || (e?.estimatedRowSize ?? e?.estimatedRowHeight) !== (t?.estimatedRowSize ?? t?.estimatedRowHeight) || (e?.headingSize ?? e?.headingHeight) !== (t?.headingSize ?? t?.headingHeight) || (e?.estimatedHeadingSize ?? e?.estimatedHeadingHeight) !== (t?.estimatedHeadingSize ?? t?.estimatedHeadingHeight) || (e?.loaderSize ?? e?.loaderHeight) !== (t?.loaderSize ?? t?.loaderHeight) || e.dropIndicatorThickness !== t.dropIndicatorThickness || e.gap !== t.gap || e.padding !== t.padding;
	}
	update(e) {
		let t = this.virtualizer.collection;
		this.invalidateEverything = this.shouldInvalidateEverything(e), this.invalidateEverything && (this.requestedRect = this.virtualizer.visibleRect.copy(), this.layoutNodes.clear());
		let n = e.layoutOptions;
		if (this.rowSize = n?.rowSize ?? n?.rowHeight ?? this.rowSize, this.orientation = n?.orientation ?? this.orientation, this.estimatedRowSize = n?.estimatedRowSize ?? n?.estimatedRowHeight ?? this.estimatedRowSize, this.headingSize = n?.headingSize ?? n?.headingHeight ?? this.headingSize, this.estimatedHeadingSize = n?.estimatedHeadingSize ?? n?.estimatedHeadingHeight ?? this.estimatedHeadingSize, this.loaderSize = n?.loaderSize ?? n?.loaderHeight ?? this.loaderSize, this.dropIndicatorThickness = n?.dropIndicatorThickness ?? this.dropIndicatorThickness, this.gap = n?.gap ?? this.gap, this.padding = n?.padding ?? this.padding, this.rootNodes = this.buildCollection(), this.lastCollection && t !== this.lastCollection) for (let e of this.lastCollection.getKeys()) t.getItem(e) || this.layoutNodes.get(e) && this.layoutNodes.delete(e);
		this.lastCollection = t, this.invalidateEverything = !1, this.validRect = this.requestedRect.copy();
	}
	buildCollection(e = this.padding) {
		let t = this.virtualizer.collection, n = this.orientation === `horizontal` ? `x` : `y`, r = this.orientation === `horizontal` ? `maxX` : `maxY`, i = _i(t, (e) => e.type !== `content`), a = i.filter((e) => e.type === `loader`), o = [], s = t?.size === 0;
		s && (e = 0);
		for (let t of i) {
			let s = (this.rowSize ?? this.estimatedRowSize ?? hi) + this.gap;
			if (t.type === `item` && e + s < this.requestedRect[n] && !this.isValid(t, e)) {
				e += s;
				continue;
			}
			let c = this.orientation === `horizontal` ? this.buildChild(t, e, this.padding, null) : this.buildChild(t, this.padding, e, null);
			if (e = c.layoutInfo.rect[r] + this.gap, o.push(c), t.type === `loader`) {
				let e = a.indexOf(t);
				a.splice(e, 1);
			}
			if ((t.type === `item` || t.type === `loader`) && e > this.requestedRect[r]) {
				let n = i.indexOf(t);
				for (let t of a) {
					let a = i.indexOf(t);
					e += (a - n - 1) * s;
					let c = this.orientation === `horizontal` ? this.buildChild(t, e, this.padding, null) : this.buildChild(t, this.padding, e, null);
					o.push(c), e = c.layoutInfo.rect[r], n = a;
				}
				e += (i.length - n - 1) * s;
				break;
			}
		}
		return e = Math.max(e - this.gap, 0), e += s ? 0 : this.padding, this.contentSize = this.orientation === `horizontal` ? new Y(e, this.virtualizer.size.height) : new Y(this.virtualizer.size.width, e), o;
	}
	isValid(e, t) {
		let n = this.layoutNodes.get(e.key), r = this.orientation === `horizontal` ? `x` : `y`;
		return !this.invalidateEverything && !!n && n.node === e && t === n.layoutInfo.rect[r] && n.layoutInfo.rect.intersects(this.validRect) && n.validRect.containsRect(n.layoutInfo.rect.intersection(this.requestedRect));
	}
	buildChild(e, t, n, r) {
		if (this.isValid(e, this.orientation === `horizontal` ? t : n)) return this.layoutNodes.get(e.key);
		let i = this.buildNode(e, t, n);
		return i.layoutInfo.parentKey = r ?? null, i.layoutInfo.allowOverflow = !0, this.layoutNodes.set(e.key, i), i;
	}
	buildNode(e, t, n) {
		switch (e.type) {
			case `section`: return this.buildSection(e, t, n);
			case `item`: return this.buildItem(e, t, n);
			case `header`: return this.buildSectionHeader(e, t, n);
			case `loader`: return this.buildLoader(e, t, n);
			case `separator`: return this.buildItem(e, t, n);
			case `submenutrigger`: return this.buildSection(e, t, n);
			default: throw Error(`Unsupported node type: ` + e.type);
		}
	}
	buildLoader(e, t, n) {
		let r = new J(t, n, this.padding, 0), i = new X(e.type, e.key, r);
		return this.orientation === `horizontal` ? (r.height = this.virtualizer.contentSize.height - this.padding - n, r.width = e.props.isLoading ? this.loaderSize ?? this.rowSize ?? this.estimatedRowSize ?? hi : 0) : (r.width = this.virtualizer.contentSize.width - this.padding - t, r.height = e.props.isLoading ? this.loaderSize ?? this.rowSize ?? this.estimatedRowSize ?? hi : 0), {
			layoutInfo: i,
			validRect: r.intersection(this.requestedRect)
		};
	}
	buildSection(e, t, n) {
		let r = this.virtualizer.collection, i = this.virtualizer.size.width - this.padding - t, a = this.virtualizer.size.height - this.padding - n, o = this.orientation === `horizontal` ? new J(t, n, 0, a) : new J(t, n, i, 0), s = new X(e.type, e.key, o), c = this.orientation === `horizontal` ? t : n, l = this.orientation === `horizontal` ? `x` : `y`, u = this.orientation === `horizontal` ? `maxX` : `maxY`, d = this.orientation === `horizontal` ? `width` : `height`, f = 0, p = [];
		for (let i of U(e, r)) {
			if (i.type === `content`) continue;
			let a = (this.rowSize ?? this.estimatedRowSize ?? hi) + this.gap;
			if (c + a < this.requestedRect[l] && !this.isValid(e, c)) {
				c += a, f++;
				continue;
			}
			let o = this.orientation === `horizontal` ? this.buildChild(i, c, n, s.key) : this.buildChild(i, t, c, s.key);
			if (c = o.layoutInfo.rect[u] + this.gap, p.push(o), c > this.requestedRect[u]) {
				c += ([...U(e, r)].length - (p.length + f)) * a;
				break;
			}
		}
		return c -= this.gap, o[d] = c - (this.orientation === `horizontal` ? t : n), {
			layoutInfo: s,
			children: p,
			validRect: s.rect.intersection(this.requestedRect),
			node: e
		};
	}
	buildSectionHeader(e, t, n) {
		let r = this.orientation === `horizontal` ? `height` : `width`, i = this.orientation === `horizontal` ? `width` : `height`, a = this.virtualizer.size[r] - this.padding - (this.orientation === `horizontal` ? n : t), o = this.headingSize, s = !1;
		if (o == null) {
			let t = this.layoutNodes.get(e.key), n = t?.layoutInfo;
			if (n) {
				let c = this.virtualizer.collection.getItem(e.key), l = this.lastCollection ? this.lastCollection.getItem(e.key) : null;
				o = t.layoutInfo.rect[i], s = a !== n.rect[r] || c !== l || n.estimatedSize;
			} else o = e.rendered ? this.estimatedHeadingSize : 0, s = !0;
		}
		o ??= hi;
		let c = this.orientation === `horizontal` ? new J(t, n, o, a - n) : new J(t, n, a - t, o), l = new X(`header`, e.key, c);
		return l.estimatedSize = s, {
			layoutInfo: l,
			children: [],
			validRect: l.rect.intersection(this.requestedRect),
			node: e
		};
	}
	buildItem(e, t, n) {
		let r = this.orientation === `horizontal` ? `height` : `width`, i = this.orientation === `horizontal` ? `width` : `height`, a = this.virtualizer.size[r] - this.padding - (this.orientation === `horizontal` ? n : t), o = this.rowSize, s = !1;
		if (o == null) {
			let t = this.layoutNodes.get(e.key);
			t ? (o = t.layoutInfo.rect[i], s = a !== t.layoutInfo.rect[r] || e !== t.node || t.layoutInfo.estimatedSize) : (o = this.estimatedRowSize, s = !0);
		}
		o ??= hi;
		let c = this.orientation === `horizontal` ? new J(t, n, o, a) : new J(t, n, a, o), l = new X(e.type, e.key, c);
		return l.estimatedSize = s, {
			layoutInfo: l,
			children: [],
			validRect: l.rect.intersection(this.requestedRect),
			node: e
		};
	}
	updateItemSize(e, t) {
		let n = this.layoutNodes.get(e);
		if (!n) return !1;
		let r = this.virtualizer.collection, i = n.layoutInfo, a = this.orientation === `horizontal` ? `x` : `y`, o = this.orientation === `horizontal` ? `width` : `height`;
		if (i.estimatedSize = !1, i.rect[o] !== t[o]) {
			let s = i.copy();
			s.rect[o] = t[o], n.layoutInfo = s, this.validRect[o] = Math.min(this.validRect[o], i.rect[a] - this.validRect[a]), n.node?.type === `item` && (this.requestedRect[o] += s.rect[o] - i.rect[o]), this.updateLayoutNode(e, i, s);
			let c = i.parentKey == null ? null : r.getItem(i.parentKey);
			for (; c;) this.updateLayoutNode(c.key, i, s), c = c.parentKey == null ? null : r.getItem(c.parentKey);
			return !0;
		}
		return !1;
	}
	updateLayoutNode(e, t, n) {
		let r = this.layoutNodes.get(e);
		r && (r.validRect = r.validRect.intersection(this.validRect), r.layoutInfo === t && (r.layoutInfo = n));
	}
	getContentSize() {
		return this.contentSize;
	}
	getDropTargetFromPoint(e, t, n) {
		e += this.virtualizer.visibleRect.x, t += this.virtualizer.visibleRect.y;
		let r = new J(e, Math.max(0, t - this.gap), 1, Math.max(1, this.gap * 2)), i = this.getVisibleLayoutInfos(r), a = null, o = 1 / 0;
		for (let e of i) {
			if (!e.rect.intersects(r)) continue;
			let n = Math.abs(e.rect.y - t), i = Math.abs(e.rect.maxY - t), s = Math.min(n, i);
			s < o && (o = s, a = e.key);
		}
		if (a == null || this.virtualizer.collection.size === 0) return { type: `root` };
		let s = this.getLayoutInfo(a);
		if (!s) return null;
		let c = s.rect, l = {
			type: `item`,
			key: s.key,
			dropPosition: `on`
		};
		return n(l) ? t <= c.y + 10 && n({
			...l,
			dropPosition: `before`
		}) ? l.dropPosition = `before` : t >= c.maxY - 10 && n({
			...l,
			dropPosition: `after`
		}) && (l.dropPosition = `after`) : t <= c.y + c.height / 2 && n({
			...l,
			dropPosition: `before`
		}) ? l.dropPosition = `before` : n({
			...l,
			dropPosition: `after`
		}) && (l.dropPosition = `after`), l;
	}
	getDropTargetLayoutInfo(e) {
		let t = this.getLayoutInfo(e.key), n;
		if (e.dropPosition === `before`) n = this.orientation === `horizontal` ? new J(Math.max(0, t.rect.x - this.dropIndicatorThickness / 2), t.rect.y, this.dropIndicatorThickness, t.rect.height) : new J(t.rect.x, Math.max(0, t.rect.y - this.dropIndicatorThickness / 2), t.rect.width, this.dropIndicatorThickness);
		else if (e.dropPosition === `after`) {
			let r = this.collection.getItem(e.key);
			if (r) {
				let n = r.level ?? 0, i = this.collection.getKeyAfter(e.key);
				for (; i != null;) {
					let e = this.collection.getItem(i);
					if (!e || e.level <= n) break;
					t = this.getLayoutInfo(i) || t, i = this.collection.getKeyAfter(i);
				}
			}
			n = this.orientation === `horizontal` ? new J(t.rect.maxX - this.dropIndicatorThickness / 2, t.rect.y, this.dropIndicatorThickness, t.rect.height) : new J(t.rect.x, t.rect.maxY - this.dropIndicatorThickness / 2, t.rect.width, this.dropIndicatorThickness);
		} else n = t.rect;
		return new X(`dropIndicator`, e.key + `:` + e.dropPosition, n);
	}
};
function _i(e, t) {
	let n = [];
	for (let r of e) t(r) && n.push(r);
	return n;
}
var vi = 48, yi = class extends gi {
	constructor(e) {
		super(e), this.lastCollection = null, this.columnWidths = new Map(), this.lastPersistedKeys = null, this.persistedIndices = new Map(), this.stickyColumnIndices = [];
	}
	get collection() {
		return this.virtualizer.collection;
	}
	get rowHeight() {
		return super.rowHeight;
	}
	get estimatedRowHeight() {
		return super.estimatedRowHeight;
	}
	get headingHeight() {
		return super.headingHeight;
	}
	get estimatedHeadingHeight() {
		return super.estimatedHeadingHeight;
	}
	get loaderHeight() {
		return super.loaderHeight;
	}
	columnsChanged(e, t) {
		return !t || e.columns !== t.columns && e.columns.length !== t.columns.length || e.columns.some((e, n) => e.key !== t.columns[n].key || e.props.width !== t.columns[n].props.width || e.props.minWidth !== t.columns[n].props.minWidth || e.props.maxWidth !== t.columns[n].props.maxWidth);
	}
	shouldInvalidateLayoutOptions(e, t) {
		return e.columnWidths !== t.columnWidths || super.shouldInvalidateLayoutOptions(e, t);
	}
	update(e) {
		let t = this.virtualizer.collection;
		if (e.layoutOptions?.columnWidths) {
			for (let [t, n] of e.layoutOptions.columnWidths) if (this.columnWidths.get(t) !== n) {
				this.columnWidths = e.layoutOptions.columnWidths, e.sizeChanged = !0;
				break;
			}
		} else if (e.sizeChanged || this.columnsChanged(t, this.lastCollection)) {
			let n = new Kt({});
			this.columnWidths = n.buildColumnWidths(this.virtualizer.size.width - this.padding * 2, t, new Map()), e.sizeChanged = !0;
		}
		super.update(e);
	}
	buildCollection() {
		this.stickyColumnIndices = [];
		let e = this.virtualizer.collection;
		for (let t of e.columns) (this.isStickyColumn(t) || e.rowHeaderColumnKeys.has(t.key)) && this.stickyColumnIndices.push(t.index);
		let t = [], n = 0, r = 0;
		if (e.head) {
			for (let i of e) switch (i.type) {
				case `tableheader`: {
					let e = this.buildTableHeader();
					n = e.layoutInfo.rect.maxY + this.gap, r = Math.max(r, e.layoutInfo.rect.width), this.layoutNodes.set(e.layoutInfo.key, e), t.push(e);
					break;
				}
				case `tablebody`:
				case `tablefooter`: {
					let e = this.buildRowGroup(n, i);
					n = e.layoutInfo.rect.maxY + this.gap, r = Math.max(r, e.layoutInfo.rect.width), this.layoutNodes.set(e.layoutInfo.key, e), t.push(e);
					break;
				}
			}
			n > 0 && (n -= this.gap);
			for (let e of t) e.layoutInfo.rect.width = r;
		} else {
			let e = this.buildTableHeader();
			this.layoutNodes.set(e.layoutInfo.key, e);
			let i = this.buildBody(e.layoutInfo.rect.maxY + this.gap);
			i.layoutInfo.rect.width = Math.max(e.layoutInfo.rect.width, i.layoutInfo.rect.width), n = i.layoutInfo.rect.maxY, r = i.layoutInfo.rect.width, t = [e, i];
		}
		return this.lastPersistedKeys = null, this.contentSize = new Y(r + this.padding * 2, n + this.padding), t;
	}
	buildTableHeader() {
		let e = this.virtualizer.collection, t = new J(this.padding, this.padding, 0, 0), n = new X(`header`, e.head?.key ?? `header`, t);
		n.isSticky = !0, n.zIndex = 1;
		let r = this.padding, i = 0, a = [];
		for (let t of e.headerRows) {
			let e = this.buildChild(t, this.padding, r, n.key);
			e.layoutInfo.parentKey = n.key, r = e.layoutInfo.rect.maxY, i = Math.max(i, e.layoutInfo.rect.width), e.index = a.length, a.push(e);
		}
		return t.width = i, t.height = r - this.padding, {
			layoutInfo: n,
			children: a,
			validRect: n.rect,
			node: e.head
		};
	}
	buildHeaderRow(e, t, n) {
		let r = new J(t, n, 0, 0), i = new X(`headerrow`, e.key, r), a = 0, o = [];
		for (let r of U(e, this.virtualizer.collection)) {
			let e = this.buildChild(r, t, n, i.key);
			e.layoutInfo.parentKey = i.key, t = e.layoutInfo.rect.maxX, a = Math.max(a, e.layoutInfo.rect.height), e.index = o.length, o.push(e);
		}
		for (let [e, t] of o.entries()) t.layoutInfo.zIndex = o.length - e + 1;
		return this.setChildHeights(o, a), r.height = a, r.width = t - r.x, {
			layoutInfo: i,
			children: o,
			validRect: r,
			node: e
		};
	}
	setChildHeights(e, t) {
		for (let n of e) n.layoutInfo.rect.height !== t && (n.layoutInfo = n.layoutInfo.copy(), n.layoutInfo.rect.height = t);
	}
	getRenderedColumnWidth(e) {
		let t = this.virtualizer.collection, n = e.colSpan ?? 1, r = e.colIndex ?? e.index, i = 0;
		for (let e = r; e < r + n; e++) {
			let n = t.columns[e];
			n?.key != null && (i += this.columnWidths.get(n.key) ?? 0);
		}
		return i;
	}
	getEstimatedHeight(e, t, n, r) {
		let i = !1;
		if (n == null) {
			let a = this.layoutNodes.get(e.key);
			a ? (n = a.layoutInfo.rect.height, i = e !== a.node || t !== a.layoutInfo.rect.width || a.layoutInfo.estimatedSize) : (n = r ?? vi, i = !0);
		}
		return {
			height: n,
			isEstimated: i
		};
	}
	getEstimatedRowHeight() {
		return this.rowHeight ?? this.estimatedRowHeight ?? vi;
	}
	buildColumn(e, t, n) {
		let r = this.getRenderedColumnWidth(e), { height: i, isEstimated: a } = this.getEstimatedHeight(e, r, this.headingHeight ?? this.rowHeight, this.estimatedHeadingHeight ?? this.estimatedRowHeight), o = new J(t, n, r, i), s = new X(e.type, e.key, o);
		return s.isSticky = this.isStickyColumn(e), s.zIndex = s.isSticky ? 2 : 1, s.estimatedSize = a, {
			layoutInfo: s,
			children: [],
			validRect: s.rect,
			node: e
		};
	}
	isStickyColumn(e) {
		return !1;
	}
	buildBody(e) {
		let t = this.virtualizer.collection;
		return this.buildRowGroup(e, t.body);
	}
	buildRowGroup(e, t) {
		let n = this.virtualizer.collection, r = new J(this.padding, e, 0, 0), i = new X(`rowgroup`, t.key, r), a = e, o = 0, s = [], c = this.getEstimatedRowHeight() + this.gap, l = U(t, n);
		for (let t of l) {
			if (e + c < this.requestedRect.y && !this.isValid(t, e) || e > this.requestedRect.maxY && t.type !== `loader`) {
				e += c;
				continue;
			}
			let n = this.buildChild(t, this.padding, e, i.key);
			n.layoutInfo.parentKey = i.key, n.index = s.length, e = n.layoutInfo.rect.maxY + this.gap, o = Math.max(o, n.layoutInfo.rect.width), s.push(n);
		}
		return n?.size === 0 ? e = this.virtualizer.size.height : e -= this.gap, r.width = o, r.height = e - a, {
			layoutInfo: i,
			children: s,
			validRect: i.rect.intersection(this.requestedRect),
			node: t
		};
	}
	buildLoader(e, t, n) {
		let r = super.buildLoader(e, t, n), i = this.virtualizer.collection;
		return r.layoutInfo.rect.width = this.layoutNodes.get(i.head?.key ?? `header`).layoutInfo.rect.width, r.validRect = r.layoutInfo.rect.intersection(this.requestedRect), r;
	}
	buildNode(e, t, n) {
		switch (e.type) {
			case `headerrow`: return this.buildHeaderRow(e, t, n);
			case `item`: return this.buildRow(e, t, n);
			case `column`:
			case `placeholder`: return this.buildColumn(e, t, n);
			case `cell`: return this.buildCell(e, t, n);
			case `loader`: return this.buildLoader(e, t, n);
			default: throw Error(`Unknown node type ` + e.type);
		}
	}
	buildRow(e, t, n) {
		let r = this.virtualizer.collection, i = new J(t, n, 0, 0), a = new X(`row`, e.key, i), o = [], s = 0;
		for (let i of U(e, r)) if (i.type === `cell`) {
			if (t > this.requestedRect.maxX) {
				let e = this.layoutNodes.get(i.key);
				if (e) e.layoutInfo.rect.x = t, t += e.layoutInfo.rect.width;
				else break;
			} else {
				let e = this.buildChild(i, t, n, a.key);
				t = e.layoutInfo.rect.maxX, s = Math.max(s, e.layoutInfo.rect.height), e.index = o.length, o.push(e);
			}
		}
		return this.setChildHeights(o, s), i.width = this.layoutNodes.get(r.head?.key ?? `header`).layoutInfo.rect.width, i.height = s, {
			layoutInfo: a,
			children: o,
			validRect: i.intersection(this.requestedRect),
			node: e
		};
	}
	buildCell(e, t, n) {
		let r = this.getRenderedColumnWidth(e), { height: i, isEstimated: a } = this.getEstimatedHeight(e, r, this.rowHeight, this.estimatedRowHeight), o = new J(t, n, r, i), s = new X(e.type, e.key, o);
		return s.isSticky = this.isStickyColumn(e), s.zIndex = s.isSticky ? 2 : 1, s.estimatedSize = a, {
			layoutInfo: s,
			children: [],
			validRect: o,
			node: e
		};
	}
	getVisibleLayoutInfos(e) {
		if (e.height > 1) {
			let t = this.getEstimatedRowHeight();
			e.y = Math.floor(e.y / t) * t, e.height = Math.ceil(e.height / t) * t;
		}
		this.layoutIfNeeded(e);
		let t = [];
		this.buildPersistedIndices();
		for (let n of this.rootNodes) t.push(n.layoutInfo), this.addVisibleLayoutInfos(t, n, e);
		return t;
	}
	addVisibleLayoutInfos(e, t, n) {
		if (t.children && t.children.length !== 0) switch (t.layoutInfo.type) {
			case `header`:
				for (let r of t.children) e.push(r.layoutInfo), this.addVisibleLayoutInfos(e, r, n);
				break;
			case `rowgroup`: {
				let r = this.binarySearch(t.children, n.topLeft, `y`), i = this.binarySearch(t.children, n.bottomRight, `y`), a = this.persistedIndices.get(t.layoutInfo.key), o = 0;
				for (; a && o < a.length && a[o] < r;) {
					let r = a[o];
					r < t.children.length && (e.push(t.children[r].layoutInfo), this.addVisibleLayoutInfos(e, t.children[r], n)), o++;
				}
				for (let s = r; s <= i; s++) {
					for (; a && o < a.length && a[o] < s;) o++;
					e.push(t.children[s].layoutInfo), this.addVisibleLayoutInfos(e, t.children[s], n);
				}
				for (; a && o < a.length;) {
					let r = a[o++];
					r < t.children.length && (e.push(t.children[r].layoutInfo), this.addVisibleLayoutInfos(e, t.children[r], n));
				}
				let s = t.children.at(-1);
				s?.layoutInfo.type === `loader` && e.push(s.layoutInfo);
				break;
			}
			case `headerrow`:
			case `row`: {
				let r = this.binarySearch(t.children, n.topLeft, `x`), i = this.binarySearch(t.children, n.topRight, `x`), a = 0, o = this.persistedIndices.get(t.layoutInfo.key) || this.stickyColumnIndices;
				for (; a < o.length && o[a] < r;) {
					let n = o[a];
					n < t.children.length && e.push(t.children[n].layoutInfo), a++;
				}
				for (let n = r; n <= i; n++) {
					for (; a < o.length && o[a] < n;) a++;
					e.push(t.children[n].layoutInfo);
				}
				for (; a < o.length;) {
					let n = o[a++];
					n < t.children.length && e.push(t.children[n].layoutInfo);
				}
				break;
			}
			default: throw Error(`Unknown node type ` + t.layoutInfo.type);
		}
	}
	binarySearch(e, t, n) {
		let r = 0, i = e.length - 1;
		for (; r <= i;) {
			let a = r + i >> 1, o = e[a];
			if (n === `x` && o.layoutInfo.rect.maxX <= t.x || n === `y` && o.layoutInfo.rect.maxY <= t.y) r = a + 1;
			else if (n === `x` && o.layoutInfo.rect.x > t.x || n === `y` && o.layoutInfo.rect.y > t.y) i = a - 1;
			else return a;
		}
		return Math.max(0, Math.min(e.length - 1, r));
	}
	buildPersistedIndices() {
		if (this.virtualizer.persistedKeys !== this.lastPersistedKeys) {
			this.lastPersistedKeys = this.virtualizer.persistedKeys, this.persistedIndices.clear();
			for (let e of this.virtualizer.persistedKeys) {
				let t = this.layoutNodes.get(e)?.layoutInfo;
				for (; t && t.parentKey;) {
					let e = this.virtualizer.collection.getItem(t.key), n = this.persistedIndices.get(t.parentKey);
					n || (n = e?.type === `cell` || e?.type === `column` ? [...this.stickyColumnIndices] : [], this.persistedIndices.set(t.parentKey, n));
					let r = this.layoutNodes.get(t.key)?.index;
					r != null && !n.includes(r) && n.push(r), t = this.layoutNodes.get(t.parentKey)?.layoutInfo;
				}
			}
			for (let e of this.persistedIndices.values()) e.sort((e, t) => e - t);
		}
	}
	getDropTargetFromPoint(e, t, n) {
		e += this.virtualizer.visibleRect.x, t += this.virtualizer.visibleRect.y;
		let r = new J(e, Math.max(0, t - this.gap), 1, Math.max(1, this.gap * 2)), i = this.getVisibleLayoutInfos(r), a = null, o = 1 / 0;
		for (let e of i) {
			if (e.type !== `row` || !e.rect.intersects(r)) continue;
			let n = Math.abs(e.rect.y - t), i = Math.abs(e.rect.maxY - t), s = Math.min(n, i);
			s < o && (o = s, a = e.key);
		}
		if (a == null || this.virtualizer.collection.size === 0) return { type: `root` };
		let s = this.getLayoutInfo(a);
		if (!s) return null;
		let c = s.rect, l = {
			type: `item`,
			key: s.key,
			dropPosition: `on`
		};
		return n(l) ? t <= c.y + 10 && n({
			...l,
			dropPosition: `before`
		}) ? l.dropPosition = `before` : t >= c.maxY - 10 && n({
			...l,
			dropPosition: `after`
		}) && (l.dropPosition = `after`) : t <= c.y + c.height / 2 && n({
			...l,
			dropPosition: `before`
		}) ? l.dropPosition = `before` : n({
			...l,
			dropPosition: `after`
		}) && (l.dropPosition = `after`), l;
	}
	getDropTargetLayoutInfo(e) {
		let t = super.getDropTargetLayoutInfo(e);
		return t.parentKey = this.virtualizer.collection.getItem(e.key)?.parentKey ?? null, t;
	}
}, bi = class extends yi {
	useLayoutOptions() {
		let e = (0, q.useContext)(_r);
		return (0, q.useMemo)(() => ({ columnWidths: e?.columnWidths }), [e?.columnWidths]);
	}
}, xi = null;
function Si(e = !1) {
	if (xi === null || e) {
		let e = document.createElement(`div`), t = e.style;
		t.width = `50px`, t.height = `50px`, t.overflow = `scroll`, t.direction = `rtl`;
		let n = document.createElement(`div`), r = n.style;
		return r.width = `100px`, r.height = `100px`, e.appendChild(n), document.body.appendChild(e), e.scrollLeft > 0 ? xi = `positive-descending` : (e.scrollLeft = 1, xi = e.scrollLeft === 0 ? `negative` : `positive-ascending`), document.body.removeChild(e), xi;
	}
	return xi;
}
function Ci(e, t) {
	let { scrollLeft: n } = e;
	if (t === `rtl`) {
		let { scrollWidth: t, clientWidth: r } = e;
		switch (Si()) {
			case `negative`:
				n = -n;
				break;
			case `positive-descending`: n = t - r - n;
		}
	}
	return n;
}
function wi(e, t) {
	let { contentSize: n, onVisibleRectChange: r, onSizeChange: i, innerStyle: a, onScrollStart: o, onScrollEnd: s, scrollDirection: c = `both`, onScroll: f, allowsWindowScrolling: p, ...m } = e, h = (0, q.useRef)({
		scrollPosition: new Xr(),
		size: new Y(),
		viewportOffset: new Xr(),
		viewportSize: new Y(),
		scrollEndTime: 0,
		scrollTimeout: null,
		isScrolling: !1,
		lastVisibleRect: new J()
	}).current, { direction: g } = l(), _ = (0, q.useCallback)(() => {
		let e = p ? new J(h.viewportOffset.x + h.scrollPosition.x, h.viewportOffset.y + h.scrollPosition.y, Math.max(0, Math.min(h.size.width - h.viewportOffset.x, h.viewportSize.width)), Math.max(0, Math.min(h.size.height - h.viewportOffset.y, h.viewportSize.height))) : new J(h.scrollPosition.x, h.scrollPosition.y, h.size.width, h.size.height);
		(e.area > 0 || h.lastVisibleRect.area > 0) && (r(e), h.lastVisibleRect = e);
	}, [
		h,
		p,
		r
	]), [v, b] = (0, q.useState)(!1), x = (0, q.useCallback)((e) => {
		let r = S(e);
		if (u(r, t.current)) {
			if (f && r === t.current && f(e), r !== t.current) {
				let e = t.current.getBoundingClientRect(), n = e.x < 0 ? -e.x : 0, r = e.y < 0 ? -e.y : 0;
				if (n === h.viewportOffset.x && r === h.viewportOffset.y) return;
				h.viewportOffset = new Xr(n, r);
			} else {
				let e = r.scrollTop, t = Ci(r, g);
				h.scrollPosition = new Xr(Math.max(0, Math.min(t, n.width - h.size.width)), Math.max(0, Math.min(e, n.height - h.size.height)));
			}
			(0, ur.flushSync)(() => {
				_(), h.isScrolling || (h.isScrolling = !0, b(!0), window.dispatchEvent(new Event(`tk.disconnect-observer`)), o && o());
				let e = Date.now();
				h.scrollEndTime <= e + 50 && (h.scrollEndTime = e + 300, h.scrollTimeout != null && clearTimeout(h.scrollTimeout), h.scrollTimeout = setTimeout(() => {
					h.isScrolling = !1, b(!1), h.scrollTimeout = null, window.dispatchEvent(new Event(`tk.connect-observer`)), s && s();
				}, 300));
			});
		}
	}, [
		f,
		t,
		g,
		h,
		n,
		_,
		o,
		s
	]);
	(0, q.useEffect)(() => d(y(t.current, T(t.current)), `scroll`, x, !0), [x, t]), (0, q.useEffect)(() => () => {
		h.scrollTimeout != null && clearTimeout(h.scrollTimeout), h.isScrolling && window.dispatchEvent(new Event(`tk.connect-observer`));
	}, []);
	let C = (0, q.useRef)(!1), w = (0, q.useCallback)((e) => {
		let n = t.current;
		if (!n || C.current) return;
		C.current = !0, Object.getOwnPropertyNames(window.HTMLElement.prototype).includes(`clientWidth`), Object.getOwnPropertyNames(window.HTMLElement.prototype).includes(`clientHeight`);
		let r = n.clientWidth, a = n.clientHeight, o = r, s = a, c = window.innerWidth, l = window.innerHeight, u = h.viewportSize.width !== c || h.viewportSize.height !== l;
		u && (h.viewportSize = new Y(c, l)), (h.size.width !== o || h.size.height !== s || u) && (h.size = new Y(o, s), e(() => {
			_(), i?.(h.size);
		}), (r !== n.clientWidth || a !== n.clientHeight) && (h.size = new Y(n.clientWidth, n.clientHeight), e(() => {
			_(), i?.(h.size);
		}))), C.current = !1;
	}, [
		t,
		h,
		_,
		i
	]), E = R(w);
	L(() => {
		h.viewportSize = new Y(window.innerWidth, window.innerHeight);
		let e = () => {
			E(ur.flushSync);
		};
		return window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e);
	}, [h]);
	let D = (0, q.useRef)(null), [O, k] = (0, q.useState)({});
	L(() => {
		if (!C.current && (D.current == null || !n.equals(D.current))) {
			if (typeof IS_REACT_ACT_ENVIRONMENT == `boolean` ? IS_REACT_ACT_ENVIRONMENT : typeof jest < `u`) {
				k({}), D.current = n;
				return;
			}
			queueMicrotask(() => E(ur.flushSync));
		}
		D.current = n;
	}), L(() => {
		E((e) => e());
	}, [O]);
	let A = (0, q.useCallback)(() => {
		w(ur.flushSync);
	}, [w]);
	rt({
		ref: t,
		box: `border-box`,
		onResize: A
	});
	let j = {
		padding: 0,
		...m.style
	};
	return c === `horizontal` ? (j.overflowX = `auto`, j.overflowY = `hidden`) : c === `vertical` || n.width === h.size.width ? (j.overflowY = `auto`, j.overflowX = `hidden`) : j.overflow = `auto`, a = {
		width: Number.isFinite(n.width) ? n.width : void 0,
		height: Number.isFinite(n.height) ? n.height : void 0,
		pointerEvents: v ? `none` : `auto`,
		position: `relative`,
		...a
	}, {
		isScrolling: v,
		scrollViewProps: {
			...m,
			style: j
		},
		contentProps: {
			role: `presentation`,
			style: a
		}
	};
}
function Ti(e) {
	let { layoutInfo: t, virtualizer: n, ref: r, shouldObserveItemSize: i } = e, a = t?.key, o = (0, q.useCallback)(() => {
		if (a != null && r.current) {
			if (!b(r.current)) return;
			let e = Ei(r.current);
			n.updateItemSize(a, e);
		}
	}, [
		n,
		a,
		r
	]), s = R(o);
	return L(() => {
		t?.estimatedSize && s();
	}), (0, q.useEffect)(() => {
		if (!i) return;
		let e = r.current;
		if (!e || typeof ResizeObserver > `u`) return;
		let t = new ResizeObserver((e) => {
			e.length && s();
		});
		for (let n of e.children) t.observe(n);
		return () => {
			t.disconnect();
		};
	}, [
		i,
		r,
		a
	]), { updateSize: o };
}
function Ei(e) {
	let t = e.style.height;
	e.style.height = ``;
	let n = new Y(e.scrollWidth, e.scrollHeight);
	return e.style.height = t, n;
}
function Di(e) {
	let { style: t, className: n, layoutInfo: r, virtualizer: i, parent: a, children: o, shouldObserveItemSize: s } = e, { direction: c } = l(), u = (0, q.useRef)(null);
	return Ti({
		layoutInfo: r,
		virtualizer: i,
		ref: u,
		shouldObserveItemSize: s
	}), q.createElement(`div`, {
		role: `presentation`,
		ref: u,
		className: n,
		style: {
			...ki(r, c, a),
			...t
		}
	}, o);
}
var Oi = new WeakMap();
function ki(e, t, n) {
	let r = t === `rtl` ? `right` : `left`, i = Oi.get(e);
	if (i && i[r] != null) {
		if (!n) return i;
		let t = e.rect.y - n.rect.y, a = e.rect.x - n.rect.x;
		if (i.top === t && i[r] === a) return i;
	}
	let a = {
		top: e.rect.y - (n && !(n.allowOverflow && e.isSticky) ? n.rect.y : 0),
		[r]: e.rect.x - (n && !(n.allowOverflow && e.isSticky) ? n.rect.x : 0),
		width: e.rect.width,
		height: e.rect.height
	};
	Object.entries(a).forEach(([e, t]) => {
		Number.isFinite(t) || (a[e] = void 0);
	});
	let o = {
		position: e.isSticky ? `sticky` : `absolute`,
		display: e.isSticky ? `inline-block` : void 0,
		overflow: e.allowOverflow ? `visible` : `hidden`,
		opacity: e.opacity,
		zIndex: e.zIndex,
		transform: e.transform ?? void 0,
		contain: `size layout style`,
		...a
	};
	return Oi.set(e, o), o;
}
var Ai = (0, q.createContext)(null), ji = (0, q.createContext)(null);
function Mi(e) {
	let { children: t, layout: n, layoutOptions: r, shouldObserveItemSize: i } = e, a = (0, q.useMemo)(() => typeof n == `function` ? new n() : n, [n]), o = (0, q.useMemo)(() => ({
		isVirtualized: !0,
		layoutDelegate: a,
		dropTargetDelegate: a.getDropTargetFromPoint ? a : void 0,
		CollectionRoot: Ni,
		CollectionBranch: Pi
	}), [a]);
	return q.createElement(K.Provider, { value: o }, q.createElement(ji.Provider, { value: {
		layout: a,
		layoutOptions: r,
		shouldObserveItemSize: i
	} }, t));
}
function Ni({ collection: e, persistedKeys: t, scrollRef: n, renderDropIndicator: r }) {
	let { layout: i, layoutOptions: a, shouldObserveItemSize: o } = (0, q.useContext)(ji), s = i.useLayoutOptions?.(), c = pi({
		allowsWindowScrolling: !0,
		layout: i,
		collection: e,
		renderView: (e, t) => t?.render?.(t),
		onVisibleRectChange(e) {
			let t = n?.current;
			t && (t.scrollLeft = e.x, t.scrollTop = e.y);
		},
		persistedKeys: t,
		layoutOptions: (0, q.useMemo)(() => a && s ? {
			...a,
			...s
		} : a || s, [a, s])
	}), { contentProps: l } = wi({
		onVisibleRectChange: c.setVisibleRect,
		onSizeChange: c.setSize,
		contentSize: c.contentSize,
		onScrollStart: c.startScrolling,
		onScrollEnd: c.endScrolling,
		allowsWindowScrolling: !0
	}, n);
	return q.createElement(`div`, l, q.createElement(Ai.Provider, { value: c }, Fi(null, c.visibleViews, r, o)));
}
function Pi({ parent: e, renderDropIndicator: t }) {
	let n = (0, q.useContext)(Ai).virtualizer.getVisibleView(e.key), { shouldObserveItemSize: r } = (0, q.useContext)(ji);
	return Fi(n, Array.from(n.children), t, r);
}
function Fi(e, t, n, r) {
	return t.map((t) => Ii(e, t, n, r));
}
function Ii(e, t, n, r) {
	let i = q.createElement(Di, {
		key: t.key,
		layoutInfo: t.layoutInfo,
		virtualizer: t.virtualizer,
		parent: e?.layoutInfo,
		shouldObserveItemSize: r
	}, t.rendered), { collection: a, layout: o } = t.virtualizer, s = t.content;
	return s?.type === `item` && n && o.getDropTargetLayoutInfo && (i = q.createElement(q.Fragment, { key: t.key }, Li(e, t, {
		type: `item`,
		key: t.content.key,
		dropPosition: `before`
	}, n), i, ve(a, s, (r) => Li(e, t, r, n)))), i;
}
function Li(e, t, n, r) {
	let i = r(n);
	if (i) {
		let r = t.virtualizer.layout.getDropTargetLayoutInfo(n);
		i = q.createElement(Di, {
			layoutInfo: r,
			virtualizer: t.virtualizer,
			parent: e?.layoutInfo
		}, i);
	}
	return i;
}
function Ri(e) {
	return zi(e) || typeof e == `function` || Bi(e);
}
function zi(e) {
	return typeof e == `function` && (() => {
		let t = Object.getPrototypeOf(e);
		return t.prototype && t.prototype.isReactComponent;
	})();
}
function Bi(e) {
	return typeof e == `object` && typeof e.$$typeof == `symbol` && [`react.memo`, `react.forward_ref`].includes(e.$$typeof.description);
}
function Vi(e, t) {
	return e == null ? null : Ri(e) ? q.createElement(e, t) : e;
}
function Hi(e) {
	if (`cell` in e && e.cell) {
		let t = e.cell, n = t.column.columnDef, r = t, i = n;
		return r.getIsAggregated?.() ? Vi(i.aggregatedCell ?? n.cell, t.getContext()) : r.getIsPlaceholder?.() ? null : Vi(n.cell, t.getContext());
	}
	return `header` in e && e.header ? Vi(e.header.column.columnDef.header, e.header.getContext()) : `footer` in e && e.footer ? Vi(e.footer.column.columnDef.footer, e.footer.getContext()) : null;
}
function Ui({ update: e, notify: t, unwatched: n }) {
	return {
		link: r,
		unlink: i,
		propagate: a,
		checkDirty: o,
		shallowPropagate: s
	};
	function r(e, t, n) {
		let r = t.depsTail;
		if (r !== void 0 && r.dep === e) return;
		let i = r === void 0 ? t.deps : r.nextDep;
		if (i !== void 0 && i.dep === e) {
			i.version = n, t.depsTail = i;
			return;
		}
		let a = e.subsTail;
		if (a !== void 0 && a.version === n && a.sub === t) return;
		let o = t.depsTail = e.subsTail = {
			version: n,
			dep: e,
			sub: t,
			prevDep: r,
			nextDep: i,
			prevSub: a,
			nextSub: void 0
		};
		i !== void 0 && (i.prevDep = o), r === void 0 ? t.deps = o : r.nextDep = o, a === void 0 ? e.subs = o : a.nextSub = o;
	}
	function i(e, t = e.sub) {
		let r = e.dep, i = e.prevDep, a = e.nextDep, o = e.nextSub, s = e.prevSub;
		return a === void 0 ? t.depsTail = i : a.prevDep = i, i === void 0 ? t.deps = a : i.nextDep = a, o === void 0 ? r.subsTail = s : o.prevSub = s, s === void 0 ? (r.subs = o) === void 0 && n(r) : s.nextSub = o, a;
	}
	function a(e) {
		let n = e.nextSub, r;
		top: do {
			let i = e.sub, a = i.flags;
			if (a & 60 ? a & 12 ? a & 4 ? !(a & 48) && c(e, i) ? (i.flags = a | 40, a &= 1) : a = 0 : i.flags = a & -9 | 32 : a = 0 : i.flags = a | 32, a & 2 && t(i), a & 1) {
				let t = i.subs;
				if (t !== void 0) {
					let i = (e = t).nextSub;
					i !== void 0 && (r = {
						value: n,
						prev: r
					}, n = i);
					continue;
				}
			}
			if ((e = n) !== void 0) n = e.nextSub;
			else {
				for (; r !== void 0;) if (e = r.value, r = r.prev, e !== void 0) {
					n = e.nextSub;
					continue top;
				}
				break;
			}
		} while (1);
	}
	function o(t, n) {
		let r, i = 0, a = !1;
		top: do {
			let o = t.dep, c = o.flags;
			if (n.flags & 16) a = !0;
			else if ((c & 17) == 17) {
				if (e(o)) {
					let e = o.subs;
					e.nextSub !== void 0 && s(e), a = !0;
				}
			} else if ((c & 33) == 33) {
				(t.nextSub !== void 0 || t.prevSub !== void 0) && (r = {
					value: t,
					prev: r
				}), t = o.deps, n = o, ++i;
				continue;
			}
			if (!a) {
				let e = t.nextDep;
				if (e !== void 0) {
					t = e;
					continue;
				}
			}
			for (; i--;) {
				let i = n.subs, o = i.nextSub !== void 0;
				if (o ? (t = r.value, r = r.prev) : t = i, a) {
					if (e(n)) {
						o && s(i), n = t.sub;
						continue;
					}
					a = !1;
				} else n.flags &= -33;
				n = t.sub;
				let c = t.nextDep;
				if (c !== void 0) {
					t = c;
					continue top;
				}
			}
			return a;
		} while (1);
	}
	function s(e) {
		do {
			let n = e.sub, r = n.flags;
			(r & 48) == 32 && (n.flags = r | 16, (r & 6) == 2 && t(n));
		} while ((e = e.nextSub) !== void 0);
	}
	function c(e, t) {
		let n = t.depsTail;
		for (; n !== void 0;) {
			if (n === e) return !0;
			n = n.prevDep;
		}
		return !1;
	}
}
function Wi(e, t, n) {
	let r = typeof e == `object`, i = r ? e : void 0;
	return {
		next: (r ? e.next : e)?.bind(i),
		error: (r ? e.error : t)?.bind(i),
		complete: (r ? e.complete : n)?.bind(i)
	};
}
var Gi = [], Ki = 0, { link: qi, unlink: Ji, propagate: Yi, checkDirty: Xi, shallowPropagate: Zi } = Ui({
	update(e) {
		return e._update();
	},
	notify(e) {
		Gi[$i++] = e, e.flags &= -3;
	},
	unwatched(e) {
		e.depsTail !== void 0 && (e.depsTail = void 0, e.flags = 17, ra(e));
	}
}), Qi = 0, $i = 0, ea, ta = 0;
function na(e) {
	try {
		++ta, e();
	} finally {
		--ta || ia();
	}
}
function ra(e) {
	let t = e.depsTail, n = t === void 0 ? e.deps : t.nextDep;
	for (; n !== void 0;) n = Ji(n, e);
}
function ia() {
	if (!(ta > 0)) {
		for (; Qi < $i;) {
			let e = Gi[Qi];
			Gi[Qi++] = void 0, e.notify();
		}
		Qi = 0, $i = 0;
	}
}
function aa(e, t) {
	let n = typeof e == `function`, r = e, i = {
		_snapshot: n ? void 0 : e,
		subs: void 0,
		subsTail: void 0,
		deps: void 0,
		depsTail: void 0,
		flags: +!n,
		get() {
			return ea !== void 0 && qi(i, ea, Ki), i._snapshot;
		},
		subscribe(e) {
			let t = Wi(e), n = { current: !1 }, r = oa(() => {
				i.get(), n.current ? (ea = void 0, t.next?.(i._snapshot)) : n.current = !0;
			});
			return { unsubscribe: () => {
				r.stop();
			} };
		},
		_update(e) {
			let a = ea, o = t?.compare ?? Object.is;
			if (n) ea = i, ++Ki, i.depsTail = void 0;
			else if (e === void 0) return !1;
			n && (i.flags = 5);
			try {
				let t = i._snapshot, a = typeof e == `function` ? e(t) : e === void 0 && n ? r(t) : e;
				return t === void 0 || !o(t, a) ? (i._snapshot = a, !0) : !1;
			} finally {
				ea = a, n && (i.flags &= -5), ra(i);
			}
		}
	};
	return n ? (i.flags = 17, i.get = function() {
		let e = i.flags;
		if (e & 16 || e & 32 && Xi(i.deps, i)) {
			if (i._update()) {
				let e = i.subs;
				e !== void 0 && Zi(e);
			}
		} else e & 32 && (i.flags = e & -33);
		return ea !== void 0 && qi(i, ea, Ki), i._snapshot;
	}) : i.set = function(e) {
		if (i._update(e)) {
			let e = i.subs;
			e !== void 0 && (Yi(e), Zi(e), ia());
		}
	}, i;
}
function oa(e) {
	let t = () => {
		let t = ea;
		ea = n, ++Ki, n.depsTail = void 0, n.flags = 6;
		try {
			return e();
		} finally {
			ea = t, n.flags &= -5, ra(n);
		}
	}, n = {
		deps: void 0,
		depsTail: void 0,
		subs: void 0,
		subsTail: void 0,
		flags: 6,
		notify() {
			let e = this.flags;
			e & 16 || e & 32 && Xi(this.deps, this) ? t() : this.flags = 2;
		},
		stop() {
			this.flags = 0, this.depsTail = void 0, ra(this);
		}
	};
	return t(), n;
}
function sa(e, t) {
	if (Object.is(e, t)) return !0;
	if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
	if (e instanceof Map && t instanceof Map) {
		if (e.size !== t.size) return !1;
		for (let [n, r] of e) if (!t.has(n) || !Object.is(r, t.get(n))) return !1;
		return !0;
	}
	if (e instanceof Set && t instanceof Set) {
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		return !0;
	}
	if (e instanceof Date && t instanceof Date) return e.getTime() === t.getTime();
	let n = ca(e);
	if (n.length !== ca(t).length) return !1;
	for (let r = 0; r < n.length; r++) if (!Object.prototype.hasOwnProperty.call(t, n[r]) || !Object.is(e[n[r]], t[n[r]])) return !1;
	return !0;
}
function ca(e) {
	return Object.keys(e).concat(Object.getOwnPropertySymbols(e));
}
var la = ge();
function ua(e, t) {
	return e === t;
}
function da(e, t = (e) => e, n) {
	let r = n?.compare ?? ua, i = (0, q.useCallback)((t) => {
		let { unsubscribe: n } = e.subscribe(t);
		return n;
	}, [e]), a = (0, q.useCallback)(() => e.get(), [e]);
	return (0, la.useSyncExternalStoreWithSelector)(i, a, a, t, r);
}
function fa(e) {
	let t = da(e.source, e.selector, { compare: sa });
	return typeof e.children == `function` ? e.children(t) : e.children;
}
function pa(e) {
	let t = e;
	return Object.defineProperty(e, "state", { get() {
		return e.get();
	} }), `set` in e && (t.setState = e.set.bind(e)), t;
}
function ma(e) {
	let { createAtom: t, batch: n } = e, r = t(0);
	return {
		createOptionsStore: !1,
		wrapExternalAtoms: !1,
		addSubscription: () => {
			throw Error(`Feature not supported in current reactivity implementation`);
		},
		unmount: () => {
			throw Error(`Feature not supported in current reactivity implementation`);
		},
		schedule: e.schedule ?? ((e) => queueMicrotask(e)),
		batch: n,
		untrack: (e) => e(),
		createReadonlyAtom: (e, n) => {
			let i = n?.compare ?? Object.is, a = !1, o, s = () => {
				let t = e();
				return a && i(o, t) || (o = t, a = !0), o;
			}, c = t(() => (r.get(), s()), { compare: i });
			return {
				get: s,
				subscribe: c.subscribe.bind(c)
			};
		},
		createWritableAtom: (e, n) => t(e, { compare: n?.compare }),
		commit: () => {
			r.set((e) => e + 1);
		}
	};
}
function ha(e, t = Object.is) {
	let n = !1, r;
	return {
		get: e.get,
		markCommitted: (e) => {
			r = e, n = !0;
		},
		subscribe: (i) => e.subscribe((e) => {
			n && t(r, e) || i(e);
		})
	};
}
function ga() {
	return ma({
		createAtom: aa,
		batch: na
	});
}
function _a(e, t) {
	return typeof e == `function` ? e(t) : e;
}
function va(e) {
	if (Array.isArray(e)) return e.map(va);
	if (e && typeof e == `object`) {
		let t = Object.getPrototypeOf(e);
		if (t !== Object.prototype && t !== null) return e;
		let n = t === null ? Z() : {}, r = Object.keys(e);
		for (let t = 0; t < r.length; t++) {
			let i = r[t];
			Object.defineProperty(n, i, {
				configurable: !0,
				enumerable: !0,
				value: va(e[i]),
				writable: !0
			});
		}
		return n;
	}
	return e;
}
function ya(e, t) {
	let n = Object.keys(t), r = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		!i.startsWith(`_memo_`) && i !== `_cellsCache` && (r[i] = t[i]);
	}
	return e;
}
function Z() {
	return Object.create(null);
}
function ba(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
function xa(e, t) {
	return (n) => {
		(t.options.atoms?.[e] ?? t.baseAtoms[e]).set((e) => _a(n, e));
	};
}
function Sa(e) {
	if (typeof e != `object` || !e) return !1;
	if (Array.isArray(e)) return !0;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Ca(e) {
	return Reflect.ownKeys(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
var wa = 3;
function Ta(e, t) {
	return Ea(e, t, wa);
}
function Ea(e, t, n) {
	if (Object.is(e, t)) return !0;
	if (n <= 0 || !Sa(e) || !Sa(t) || (Array.isArray(e) || Array.isArray(t)) && (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length)) return !1;
	let r = Ca(e), i = Ca(t);
	if (r.length !== i.length) return !1;
	let a = e, o = t;
	for (let e = 0; e < r.length; e++) {
		let i = r[e];
		if (!Object.prototype.propertyIsEnumerable.call(t, i) || !Ea(a[i], o[i], n - 1)) return !1;
	}
	return !0;
}
function Da(e, t, n, r = Ta) {
	let i = `on${t.charAt(0).toUpperCase()}${t.slice(1)}Change`, a = e.options[i];
	a && a((e) => {
		let t = _a(n, e);
		return r(e, t) ? e : t;
	});
}
function Oa(e) {
	return e instanceof Function;
}
function ka(e, t) {
	let n = [], r = (e) => {
		e.forEach((e) => {
			n.push(e);
			let i = t(e);
			i.length && r(i);
		});
	};
	return r(e), n;
}
var Aa = ({ fn: e, memoDeps: t, onAfterCompare: n, onAfterUpdate: r, onBeforeCompare: i, onBeforeUpdate: a }) => {
	let o = [], s;
	return (c) => {
		i?.();
		let l = t?.(c), u = !l || l.length !== o?.length;
		if (!u && l) {
			for (let e = 0; e < l.length; e++) if (l[e] !== o[e]) {
				u = !0;
				break;
			}
		}
		return n?.(u), u && (o = l, a?.(), s = e(...l ?? []), r?.(s)), s;
	};
};
function ja(e) {
	let t = !1;
	return () => {
		t ? e() : t = !0;
	};
}
function Ma({ feature: e, fnName: t, objectId: n, onAfterUpdate: r, table: i, ...a }) {
	let o = { onAfterUpdate: r ? () => {
		let { schedule: e, untrack: t } = i._reactivity;
		e(() => t(() => r()));
	} : void 0 };
	return Aa({
		...a,
		...o
	});
}
function Na(e, t = `_`) {
	let [n, r] = e.replace(t, ` `).split(` `);
	return {
		fnKey: r,
		fnName: `${n}.${r}`,
		parentName: n
	};
}
function Pa(e, t, n) {
	for (let [r, { fn: i, memoDeps: a }] of Object.entries(n)) {
		let { fnKey: n, fnName: o } = Na(r);
		t[n] = a ? Ma({
			memoDeps: a,
			fn: i,
			fnName: o,
			table: t,
			feature: e
		}) : i;
	}
}
function Fa(e, t, n, r) {
	for (let [i, { fn: a, memoDeps: o }] of Object.entries(r)) {
		let { fnKey: r, fnName: s } = Na(i);
		if (o) {
			let i = `_memo_${r}`;
			t[r] = function(...t) {
				if (!this[i]) {
					let t = this;
					this[i] = Ma({
						memoDeps: (e) => o(t, e),
						fn: (...e) => a(t, ...e),
						fnName: s,
						objectId: t.id,
						table: n,
						feature: e
					});
				}
				return this[i](...t);
			};
		} else t[r] = function(...e) {
			return a(this, ...e);
		};
	}
}
function Ia(e) {
	return e.row.getValue(e.column.id);
}
function La(e) {
	return e.getValue() ?? e.table.options.renderFallbackValue;
}
function Ra(e) {
	return {
		table: e.table,
		column: e.column,
		row: e.row,
		cell: e,
		getValue: () => e.getValue(),
		renderValue: () => e.renderValue()
	};
}
var za = { assignCellPrototype: (e, t) => {
	Fa(`coreCellsFeature`, e, t, {
		cell_getValue: { fn: (e) => Ia(e) },
		cell_renderValue: { fn: (e) => La(e) },
		cell_getContext: {
			fn: (e) => Ra(e),
			memoDeps: (e) => [e]
		}
	});
} };
function Ba(e) {
	if (!e._columnPrototype) {
		e._columnPrototype = { table: e };
		let t = Object.values(e._features);
		for (let n = 0; n < t.length; n++) t[n].assignColumnPrototype?.(e._columnPrototype, e);
	}
	return e._columnPrototype;
}
function Va(e, t, n, r) {
	let i = {
		...e.getDefaultColumnDef(),
		...t
	}, a = i.accessorKey, o = a === void 0 ? void 0 : String(a), s = i.id ?? o?.replaceAll(`.`, `_`) ?? (typeof i.header == `string` ? i.header : void 0), c;
	if (i.accessorFn) c = i.accessorFn;
	else if (a !== void 0) {
		if (typeof a == `string` && a.includes(`.`)) {
			let e = a.split(`.`);
			c = (t) => {
				let n = t;
				for (let t = 0; t < e.length; t++) {
					let r = e[t];
					n = n?.[r];
				}
				return n;
			};
		} else c = (e) => e[i.accessorKey];
	}
	if (!s) throw Error();
	let l = Ba(e), u = Object.create(l);
	u.accessorFn = c, u.columnDef = i, u.columns = [], u.depth = n, u.id = `${String(s)}`, u.parent = r;
	let d = e._columnInstanceInitFns;
	for (let e = 0; e < d.length; e++) d[e](u);
	return u;
}
function Ha(e) {
	return e.getIsVisible?.() ?? !0;
}
function Ua(e) {
	return e.getVisibleLeafColumns?.() ?? e.getAllLeafColumns();
}
function Wa(e, t) {
	let n = e, r = t;
	return n.getOrderColumnsFn?.()(r) ?? n._orderGroupedColumns?.(r) ?? t;
}
function Ga(e, t, n, r) {
	return e._orderByColumnPinning?.(t, n, r) ?? t;
}
function Ka(e) {
	return e.getGlobalFilterFn?.();
}
function qa(e) {
	return e.getCanGlobalFilter?.() ?? !1;
}
function Ja(e, t) {
	return e._expandRows?.(t) ?? t;
}
function Ya(e) {
	e.autoResetExpanded?.();
}
function Xa(e) {
	e.autoResetPageIndex?.();
}
function Za(e) {
	e.autoResetSorting?.();
}
function Qa(e) {
	e.autoResetCellSelection?.();
}
function $a(e) {
	return [e, ...e.columns.flatMap((e) => e.getFlatColumns())];
}
function eo(e) {
	if (e.columns.length) {
		let t = e.columns.flatMap((e) => e.getLeafColumns());
		return Wa(e.table, t);
	}
	return [e];
}
function to(e) {
	return {
		header: (e) => {
			let t = e.header.column.columnDef;
			return t.accessorKey ? t.accessorKey : t.accessorFn ? t.id : null;
		},
		cell: (e) => e.renderValue()?.toString?.() ?? null,
		...Object.values(e._features).reduce((e, t) => Object.assign(e, t.getDefaultColumnDef?.()), {}),
		...e.options.defaultColumn
	};
}
function no(e, t, n, r = 0) {
	let i = Array(t.length);
	for (let a = 0; a < t.length; a++) {
		if (!(a in t)) continue;
		let o = t[a], s = Va(e, o, r, n), c = o;
		s.columns = c.columns ? no(e, c.columns, s, r + 1) : [], i[a] = s;
	}
	return i;
}
function ro(e) {
	return no(e, e.options.columns);
}
function io(e) {
	return e.getAllColumns().flatMap((e) => e.getFlatColumns());
}
function ao(e) {
	let t = Z(), n = e.getAllFlatColumns();
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		t[r.id] = r;
	}
	return t;
}
function oo(e) {
	return Wa(e, e.getAllColumns().flatMap((e) => e.getLeafColumns()));
}
function so(e) {
	let t = Z(), n = e.getAllLeafColumns();
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		t[r.id] = r;
	}
	return t;
}
function co(e, t) {
	return e.getAllFlatColumnsById()[t];
}
var lo = {
	assignColumnPrototype: (e, t) => {
		Fa(`coreColumnsFeature`, e, t, {
			column_getFlatColumns: {
				fn: (e) => $a(e),
				memoDeps: (e) => [e.table.options.columns]
			},
			column_getLeafColumns: {
				fn: (e) => eo(e),
				memoDeps: (e) => [
					e.table.atoms.columnOrder?.get(),
					e.table.atoms.grouping?.get(),
					e.table.options.columns,
					e.table.options.groupedColumnMode
				]
			}
		});
	},
	constructTableAPIs: (e) => {
		Pa(`coreColumnsFeature`, e, {
			table_getDefaultColumnDef: {
				fn: () => to(e),
				memoDeps: () => [e.options.defaultColumn]
			},
			table_getAllColumns: {
				fn: () => ro(e),
				memoDeps: () => [e.options.columns]
			},
			table_getAllFlatColumns: {
				fn: () => io(e),
				memoDeps: () => [e.options.columns]
			},
			table_getAllFlatColumnsById: {
				fn: () => ao(e),
				memoDeps: () => [e.options.columns]
			},
			table_getAllLeafColumns: {
				fn: () => oo(e),
				memoDeps: () => [
					e.atoms.columnOrder?.get(),
					e.atoms.grouping?.get(),
					e.options.columns,
					e.options.groupedColumnMode
				]
			},
			table_getAllLeafColumnsById: {
				fn: () => so(e),
				memoDeps: () => [e.getAllLeafColumns()]
			},
			table_getColumn: { fn: (t) => co(e, t) }
		});
	}
};
function uo(e) {
	if (!e._headerPrototype) {
		e._headerPrototype = { table: e };
		let t = Object.values(e._features);
		for (let n = 0; n < t.length; n++) t[n].assignHeaderPrototype?.(e._headerPrototype, e);
	}
	return e._headerPrototype;
}
function fo(e, t, n) {
	let r = uo(e), i = Object.create(r);
	i.colSpan = 0, i.column = t, i.depth = n.depth, i.headerGroup = null, i.id = n.id ?? t.id, i.index = n.index, i.isPlaceholder = !!n.isPlaceholder, i.placeholderId = n.placeholderId, i.rowSpan = 0, i.subHeaders = [];
	let a = e._headerInstanceInitFns;
	for (let e = 0; e < a.length; e++) a[e](i);
	return i;
}
function po(e, t = 1) {
	let n = t;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Ha(i) && i.columns.length && (n = Math.max(n, po(i.columns, t + 1)));
	}
	return n;
}
function mo(e, t) {
	return e ? `${e}_${t}` : String(t);
}
function ho(e, t, n, r) {
	let i = e ?? ``;
	return t && (i = i ? `${i}_${t}` : String(t)), n && (i = i ? `${i}_${n}` : n), r && (i = i ? `${i}_${r}` : r), i;
}
function go(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) e[r].column === t && n++;
	return n;
}
function _o(e, t, n, r, i, a) {
	let o = {
		depth: t,
		id: mo(r, t),
		headers: []
	}, s = [];
	for (let i = 0; i < e.length; i++) {
		if (!(i in e)) continue;
		let a = e[i], c = s[s.length - 1], l = a.column.depth === o.depth, u, d = !1;
		if (l && a.column.parent ? u = a.column.parent : (u = a.column, d = !0), c && c.column === u) c.subHeaders.push(a);
		else {
			let e = fo(n, u, {
				id: ho(r, t, u.id, a.id),
				isPlaceholder: d,
				placeholderId: d ? String(go(s, u)) : void 0,
				depth: t,
				index: s.length
			});
			e.subHeaders.push(a), s.push(e);
		}
		o.headers.push(a), a.headerGroup = o;
	}
	for (let e = 0; e < a.length; e++) a[e](o);
	i.push(o), t > 0 && _o(s, t - 1, n, r, i, a);
}
function vo(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (!Ha(n.column)) continue;
		let r = 0;
		if (n.subHeaders.length) {
			vo(n.subHeaders);
			for (let e = 0; e < n.subHeaders.length; e++) {
				let t = n.subHeaders[e];
				Ha(t.column) && (r += t.colSpan);
			}
		} else r = 1;
		if (n.colSpan = r, n.isPlaceholder && n.subHeaders.length === 1 && n.subHeaders[0].column === n.column) {
			let e = 1, t = n.subHeaders[0];
			for (; t;) t.rowSpan = 0, e++, t = t.subHeaders.length === 1 && t.subHeaders[0].column === n.column ? t.subHeaders[0] : void 0;
			n.rowSpan = e;
		} else n.rowSpan = 1;
	}
}
function yo(e, t, n, r) {
	let i = po(e), a = [], o = n._headerGroupInstanceInitFns, s = Array(t.length);
	for (let e = 0; e < t.length; e++) e in t && (s[e] = fo(n, t[e], {
		depth: i,
		index: e
	}));
	return _o(s, i - 1, n, r, a, o), a.reverse(), vo(a[0]?.headers ?? []), a;
}
function bo(e, t) {
	for (let n = 0; n < e.subHeaders.length; n++) bo(e.subHeaders[n], t);
	t.push(e);
}
function xo(e) {
	let t = [];
	return bo(e, t), t;
}
function So(e) {
	return {
		column: e.column,
		header: e,
		table: e.column.table
	};
}
function Co(e) {
	return yo(e.getAllColumns(), Ga(e, Ua(e), (e) => e.id), e);
}
function wo(e) {
	return [...e.getHeaderGroups()].reverse();
}
function To(e) {
	let t = e.getHeaderGroups(), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e].headers;
		for (let e = 0; e < r.length; e++) n.push(r[e]);
	}
	return n;
}
function Eo(e) {
	let t = e.getHeaderGroups()[0]?.headers ?? [], n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e].getLeafHeaders();
		for (let e = 0; e < r.length; e++) n.push(r[e]);
	}
	return n;
}
var Do = {
	assignHeaderPrototype: (e, t) => {
		Fa(`coreHeadersFeature`, e, t, {
			header_getLeafHeaders: {
				fn: (e) => xo(e),
				memoDeps: (e) => [e.column.table.options.columns]
			},
			header_getContext: {
				fn: (e) => So(e),
				memoDeps: (e) => [e.column.table.options.columns]
			}
		});
	},
	constructTableAPIs: (e) => {
		Pa(`coreHeadersFeature`, e, {
			table_getHeaderGroups: {
				fn: () => Co(e),
				memoDeps: () => [
					e.options.columns,
					e.atoms.columnOrder?.get(),
					e.atoms.grouping?.get(),
					e.atoms.columnPinning?.get(),
					e.atoms.columnVisibility?.get(),
					e.options.groupedColumnMode
				]
			},
			table_getFooterGroups: {
				fn: () => wo(e),
				memoDeps: () => [e.getHeaderGroups()]
			},
			table_getFlatHeaders: {
				fn: () => To(e),
				memoDeps: () => [e.getHeaderGroups()]
			},
			table_getLeafHeaders: {
				fn: () => Eo(e),
				memoDeps: () => [e.getHeaderGroups()]
			}
		});
	}
};
function Oo(e) {
	if (!e._rowPrototype) {
		e._rowPrototype = { table: e };
		let t = Object.values(e._features);
		for (let n = 0; n < t.length; n++) t[n].assignRowPrototype?.(e._rowPrototype, e);
	}
	return e._rowPrototype;
}
var ko = (e, t, n, r, i, a, o) => {
	let s = Oo(e), c = Object.create(s);
	c._displayIndexCache = -1, c._uniqueValuesCache = Z(), c._valuesCache = Z(), c.depth = i, c.id = t, c.index = r, c.original = n, c.parentId = o, c.subRows = a ?? [];
	let l = e._rowInstanceInitFns;
	for (let e = 0; e < l.length; e++) l[e](c);
	return c;
};
function Ao() {
	return (e) => Ma({
		feature: `coreRowModelsFeature`,
		table: e,
		fnName: `table.getCoreRowModel`,
		memoDeps: () => [e.options.data],
		fn: () => Mo(e, e.options.data),
		onAfterUpdate: ja(() => {
			Ya(e), Xa(e), Za(e), Qa(e);
		})
	});
}
function jo(e, t, n, r = 0, i) {
	let a = [];
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = ko(e, e.getRowId(s, o, i), s, o, r, void 0, i?.id);
		t.flatRows.push(c), t.rowsById[c.id] = c, a.push(c), e.options.getSubRows && (c.originalSubRows = e.options.getSubRows(s, o), c.originalSubRows?.length && (c.subRows = jo(e, t, c.originalSubRows, r + 1, c)));
	}
	return a;
}
function Mo(e, t) {
	let n = {
		rows: [],
		flatRows: [],
		rowsById: Z()
	};
	return n.rows = jo(e, n, t), n;
}
function No(e) {
	return e._rowModels.coreRowModel || (e._rowModels.coreRowModel = e.options.features.coreRowModel?.(e) ?? Ao()(e)), e._rowModels.coreRowModel();
}
function Po(e) {
	return e.getCoreRowModel();
}
function Fo(e) {
	return e._rowModels.filteredRowModel || (e._rowModels.filteredRowModel = e.options.features.filteredRowModel?.(e)), e.options.manualFiltering || !e._rowModels.filteredRowModel ? e.getPreFilteredRowModel() : e._rowModels.filteredRowModel();
}
function Io(e) {
	return e.getFilteredRowModel();
}
function Lo(e) {
	return e._rowModels.groupedRowModel || (e._rowModels.groupedRowModel = e.options.features.groupedRowModel?.(e)), e.options.manualGrouping || !e._rowModels.groupedRowModel ? e.getPreGroupedRowModel() : e._rowModels.groupedRowModel();
}
function Ro(e) {
	return e.getGroupedRowModel();
}
function zo(e) {
	return e._rowModels.sortedRowModel || (e._rowModels.sortedRowModel = e.options.features.sortedRowModel?.(e)), e.options.manualSorting || !e._rowModels.sortedRowModel ? e.getPreSortedRowModel() : e._rowModels.sortedRowModel();
}
function Bo(e) {
	return e.getSortedRowModel();
}
function Vo(e) {
	return e._rowModels.expandedRowModel || (e._rowModels.expandedRowModel = e.options.features.expandedRowModel?.(e)), e.options.manualExpanding || !e._rowModels.expandedRowModel ? e.getPreExpandedRowModel() : e._rowModels.expandedRowModel();
}
function Ho(e) {
	return e.getExpandedRowModel();
}
function Uo(e) {
	return e._rowModels.paginatedRowModel || (e._rowModels.paginatedRowModel = e.options.features.paginatedRowModel?.(e)), e.options.manualPagination || !e._rowModels.paginatedRowModel ? e.getPrePaginatedRowModel() : e._rowModels.paginatedRowModel();
}
function Wo(e) {
	return e.getPaginatedRowModel();
}
var Go = { constructTableAPIs: (e) => {
	Pa(`coreRowModelsFeature`, e, {
		table_getCoreRowModel: { fn: () => No(e) },
		table_getPreFilteredRowModel: { fn: () => Po(e) },
		table_getFilteredRowModel: { fn: () => Fo(e) },
		table_getPreGroupedRowModel: { fn: () => Io(e) },
		table_getGroupedRowModel: { fn: () => Lo(e) },
		table_getPreSortedRowModel: { fn: () => Ro(e) },
		table_getSortedRowModel: { fn: () => zo(e) },
		table_getPreExpandedRowModel: { fn: () => Bo(e) },
		table_getExpandedRowModel: { fn: () => Vo(e) },
		table_getPrePaginatedRowModel: { fn: () => Ho(e) },
		table_getPaginatedRowModel: { fn: () => Uo(e) },
		table_getRowModel: { fn: () => Wo(e) }
	});
} };
function Ko(e) {
	if (!e._cellPrototype) {
		e._cellPrototype = { table: e };
		let t = Object.values(e._features);
		for (let n = 0; n < t.length; n++) t[n].assignCellPrototype?.(e._cellPrototype, e);
	}
	return e._cellPrototype;
}
function qo(e, t, n) {
	let r = Ko(n), i = Object.create(r);
	i.column = e, i.id = `${t.id}_${e.id}`, i.row = t;
	let a = n._cellInstanceInitFns;
	for (let e = 0; e < a.length; e++) a[e](i);
	return i;
}
function Jo(e) {
	let t = e.table.getRowsInDisplayOrder(), n = e._displayIndexCache;
	return t[n] === e ? n : -1;
}
function Yo(e) {
	let t = e.getPrePaginatedRowModel(), n = e.options.paginateExpandedRows === !1 ? Ja(e, t).rows : t.rows;
	for (let e = 0; e < n.length; e++) n[e]._displayIndexCache = e;
	return n;
}
function Xo(e, t) {
	if (ba(e._valuesCache, t)) return e._valuesCache[t];
	let n = e.table.getColumn(t);
	if (n?.accessorFn) return e._valuesCache[t] = n.accessorFn(e.original, e.index), e._valuesCache[t];
}
function Zo(e, t) {
	if (ba(e._uniqueValuesCache, t)) return e._uniqueValuesCache[t];
	let n = e.table.getColumn(t);
	if (n?.accessorFn) return n.columnDef.getUniqueValues ? (e._uniqueValuesCache[t] = n.columnDef.getUniqueValues(e.original, e.index), e._uniqueValuesCache[t]) : (e._uniqueValuesCache[t] = [e.getValue(t)], e._uniqueValuesCache[t]);
}
function Qo(e, t) {
	return e.getValue(t) ?? e.table.options.renderFallbackValue;
}
function $o(e) {
	return ka(e.subRows, (e) => e.subRows);
}
function es(e) {
	let t = e.getCoreRowModel().flatRows, n = 0;
	for (let e = 0; e < t.length; e++) n = Math.max(n, t[e].depth);
	return n;
}
function ts(e) {
	if (e.parentId) return e.table.getCoreRowModel().rowsById[e.parentId] ?? e.table.getRow(e.parentId, !0);
}
function ns(e) {
	let t = [], n = e;
	for (;;) {
		let e = n.getParentRow();
		if (!e) break;
		t.push(e), n = e;
	}
	return t.reverse();
}
function rs(e) {
	let t = e.table.getAllLeafColumns(), n = e._cellsCache;
	n ||= e._cellsCache = new WeakMap();
	let r = Array(t.length);
	for (let i = 0; i < t.length; i++) {
		let a = t[i], o = n.get(a);
		o || (o = qo(a, e, e.table), n.set(a, o)), r[i] = o;
	}
	return r;
}
function is(e) {
	let t = Z(), n = e.getAllCells();
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		t[r.column.id] = r;
	}
	return t;
}
function as(e, t, n, r) {
	return t.options.getRowId?.(e, n, r) ?? (r ? `${r.id}.${n}` : String(n));
}
function os(e, t, n) {
	let r = (n ? e.getPrePaginatedRowModel() : e.getRowModel()).rowsById[t];
	if (!r && (r = e.getCoreRowModel().rowsById[t], !r)) throw Error();
	return r;
}
var ss = {
	assignRowPrototype: (e, t) => {
		Fa(`coreRowsFeature`, e, t, {
			row_getDisplayIndex: { fn: (e) => Jo(e) },
			row_getAllCellsByColumnId: {
				fn: (e) => is(e),
				memoDeps: (e) => [e.getAllCells()]
			},
			row_getAllCells: {
				fn: (e) => rs(e),
				memoDeps: (e) => [e.table.getAllLeafColumns()]
			},
			row_getLeafRows: {
				fn: (e) => $o(e),
				memoDeps: (e) => [e.subRows]
			},
			row_getParentRow: { fn: (e) => ts(e) },
			row_getParentRows: { fn: (e) => ns(e) },
			row_getUniqueValues: { fn: (e, t) => Zo(e, t) },
			row_getValue: { fn: (e, t) => Xo(e, t) },
			row_renderValue: { fn: (e, t) => Qo(e, t) }
		});
	},
	constructTableAPIs: (e) => {
		Pa(`coreRowsFeature`, e, {
			table_getRowsInDisplayOrder: {
				fn: () => Yo(e),
				memoDeps: () => [
					e.getPrePaginatedRowModel().rows,
					e.options.paginateExpandedRows,
					e.options.paginateExpandedRows === !1 ? e.atoms.expanded?.get() : void 0
				]
			},
			table_getRowId: { fn: (t, n, r) => as(t, e, n, r) },
			table_getRow: { fn: (t, n) => os(e, t, n) },
			table_getMaxSubRowDepth: {
				fn: () => es(e),
				memoDeps: () => [e.getCoreRowModel()]
			}
		});
	}
};
function cs(e, t, n = (e, t) => e === t) {
	let r = t === void 0 ? e.options.state : t;
	e._reactivity.batch(() => {
		if (r) for (let t in r) {
			let i = e.baseAtoms[t];
			if (!i) continue;
			let a = r[t], o = a === void 0 ? e.initialState[t] : a;
			n(e._reactivity.untrack(() => i.get()), o) || i.set(() => o);
		}
	});
}
function ls(e, t, n = (e, t) => e === t) {
	e._reactivity.batch(() => {
		cs(e, t, n), e._reactivity.commit?.();
	});
}
function us(e) {
	let t = va(e.initialState);
	e._reactivity.batch(() => {
		let n = Object.keys(t);
		for (let r = 0; r < n.length; r++) {
			let i = n[r];
			e.baseAtoms[i].set(t[i]);
		}
	});
	let n = Object.values(e._features);
	for (let t = 0; t < n.length; t++) n[t].resetTableInstanceData?.(e);
}
function ds(e, t) {
	let { features: n, atoms: r, initialState: i } = e.options;
	if (!e.options.mergeOptions) return {
		...e.options,
		...t,
		features: n,
		atoms: r,
		initialState: i
	};
	let a = e.options.mergeOptions(e.options, t), o = { ...Object.getOwnPropertyDescriptors(a) };
	return Object.defineProperties(Object.create(Object.getPrototypeOf(a)), {
		...o,
		features: {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		},
		atoms: {
			value: r,
			enumerable: !0,
			configurable: !0,
			writable: !0
		},
		initialState: {
			value: i,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}
	});
}
function fs(e, t, n) {
	let r = ds(e, _a(t, e.options));
	e.optionsStore ? e.optionsStore.set(() => r) : e.options = r, n?.syncExternalState !== !1 && ls(e, r.state ?? null);
}
var ps = {
	coreCellsFeature: za,
	coreColumnsFeature: lo,
	coreHeadersFeature: Do,
	coreRowModelsFeature: Go,
	coreRowsFeature: ss,
	coreTablesFeature: { constructTableAPIs: (e) => {
		Pa(`coreTablesFeature`, e, {
			table_reset: { fn: () => us(e) },
			table_setOptions: { fn: (t) => fs(e, t) }
		});
	} }
};
function ms(e) {
	return e;
}
function hs(e, t = {}) {
	return Object.values(e).forEach((e) => {
		t = e.getInitialState?.(t) ?? t;
	}), va(t);
}
function gs(e) {
	let t = e.features.coreReactivityFeature, { aggregationFns: n, columnMeta: r, coreRowModel: i, expandedRowModel: a, facetedMinMaxValues: o, facetedRowModel: s, facetedUniqueValues: c, filterFns: l, filterMeta: u, filteredRowModel: d, groupedRowModel: f, paginatedRowModel: p, sortFns: m, sortedRowModel: h, tableMeta: g, ..._ } = e.features, v = {
		_cellInstanceInitFns: [],
		_columnInstanceInitFns: [],
		_features: {
			...ps,
			..._
		},
		_headerGroupInstanceInitFns: [],
		_headerInstanceInitFns: [],
		_reactivity: t,
		_rowInstanceInitFns: [],
		_rowModelFns: {
			aggregationFns: n,
			filterFns: l,
			sortFns: m
		},
		_rowModels: {},
		atoms: {},
		baseAtoms: {}
	}, y = Object.values(v._features), b = {
		...y.reduce((e, t) => Object.assign(e, t.getDefaultTableOptions?.(v)), {}),
		...e
	};
	if (t.wrapExternalAtoms && b.atoms) for (let [e, n] of Object.entries(b.atoms)) {
		let r = n, i = t.createWritableAtom(r.get(), { debugName: `externalAtom/${e}` });
		b.atoms[e] = i;
		let a = !1, o = r.subscribe((e) => {
			a || i.set(e);
		}), s = i.subscribe((e) => {
			a = !0, r.set(e), a = !1;
		});
		t.addSubscription(o), t.addSubscription(s);
	}
	t.createOptionsStore ? (v.optionsStore = t.createWritableAtom(b, { debugName: `table/optionsStore` }), Object.defineProperty(v, "options", {
		configurable: !0,
		enumerable: !0,
		get() {
			return v.optionsStore.get();
		},
		set(e) {
			v.optionsStore.set(() => e);
		}
	})) : v.options = b, v.initialState = hs(v._features, v.options.initialState);
	let x = Object.keys(v.initialState);
	for (let e = 0; e < x.length; e++) {
		let n = x[e];
		v.baseAtoms[n] = t.createWritableAtom(v.initialState[n], { debugName: `table/baseAtoms/${n}` }), v.atoms[n] = t.createReadonlyAtom(() => {
			let e = v.options, t = e.atoms?.[n], r = t ? t.get() : v.baseAtoms[n].get();
			if (t) return r;
			let i = e.state;
			if (i && ba(i, n)) {
				let e = i[n];
				return e === void 0 ? v.initialState[n] : e;
			}
			return r;
		}, { debugName: `table/atoms/${n}` });
	}
	cs(v), v.store = pa(t.createReadonlyAtom(() => {
		let e = {};
		for (let t = 0; t < x.length; t++) {
			let n = x[t];
			e[n] = v.atoms[n].get();
		}
		return e;
	}, {
		compare: sa,
		debugName: `table/store`
	}));
	for (let e = 0; e < y.length; e++) {
		let t = y[e];
		t.initTableInstanceData?.(v), t.initCellInstanceData && v._cellInstanceInitFns.push(t.initCellInstanceData.bind(t)), t.initColumnInstanceData && v._columnInstanceInitFns.push(t.initColumnInstanceData.bind(t)), t.initHeaderGroupInstanceData && v._headerGroupInstanceInitFns.push(t.initHeaderGroupInstanceData.bind(t)), t.initHeaderInstanceData && v._headerInstanceInitFns.push(t.initHeaderInstanceData.bind(t)), t.initRowInstanceData && v._rowInstanceInitFns.push(t.initRowInstanceData.bind(t)), t.constructTableAPIs?.(v);
	}
	return v;
}
function _s() {
	return [];
}
function vs(e) {
	let t = e.table._rowModelFns.filterFns, n = e.table.getCoreRowModel().flatRows, r;
	for (let t = 0; t < n.length; t++) {
		let i = n[t].getValue(e.id);
		if (i != null) {
			r = i;
			break;
		}
	}
	let i;
	return i = typeof r == `string` ? `includesString` : typeof r == `number` ? `inNumberRange` : typeof r == `boolean` ? `equals` : Array.isArray(r) ? `arrIncludes` : Object.prototype.toString.call(r) === `[object Date]` ? `inDateRange` : typeof r == `object` && r ? `equals` : `weakEquals`, t?.[i];
}
function ys(e) {
	let t = null, n = e.table._rowModelFns.filterFns;
	return t = Oa(e.columnDef.filterFn) ? e.columnDef.filterFn : e.columnDef.filterFn === `auto` ? vs(e) : n?.[e.columnDef.filterFn], t ?? void 0;
}
function bs(e) {
	return (e.columnDef.enableColumnFilter ?? !0) && (e.table.options.enableColumnFilters ?? !0) && (e.table.options.enableFilters ?? !0) && !!e.accessorFn;
}
function xs(e) {
	return Cs(e) > -1;
}
function Ss(e) {
	return e.table.atoms.columnFilters?.get()?.find((t) => t.id === e.id)?.value;
}
function Cs(e) {
	return e.table.atoms.columnFilters?.get()?.findIndex((t) => t.id === e.id) ?? -1;
}
function ws(e, t) {
	Ts(e.table, (n) => {
		let r = ys(e), i = n.find((t) => t.id === e.id), a = _a(t, i ? i.value : void 0);
		if (Ds(r, a, e)) return n.filter((t) => t.id !== e.id);
		let o = {
			id: e.id,
			value: a
		};
		return i ? n.map((t) => t.id === e.id ? o : t) : n.length ? [...n, o] : [o];
	});
}
function Ts(e, t) {
	let n = e.getAllLeafColumnsById();
	Da(e, `columnFilters`, (e) => _a(t, e).filter((e) => {
		let t = n[e.id];
		return !(t && Ds(ys(t), e.value, t));
	}));
}
function Es(e, t) {
	Ts(e, t ? [] : va(e.initialState.columnFilters ?? []));
}
function Ds(e, t, n) {
	return t === void 0 ? !0 : e?.autoRemove ? !!e.autoRemove(t, n) : typeof t == `string` && !t;
}
var Os = {
	getInitialState: (e) => ({
		columnFilters: _s(),
		...e
	}),
	getDefaultColumnDef: () => ({ filterFn: `auto` }),
	getDefaultTableOptions: (e) => ({
		onColumnFiltersChange: xa(`columnFilters`, e),
		filterFromLeafRows: !1,
		maxLeafRowFilterDepth: 100
	}),
	assignColumnPrototype: (e, t) => {
		Fa(`columnFilteringFeature`, e, t, {
			column_getAutoFilterFn: { fn: (e) => vs(e) },
			column_getFilterFn: { fn: (e) => ys(e) },
			column_getCanFilter: { fn: (e) => bs(e) },
			column_getIsFiltered: { fn: (e) => xs(e) },
			column_getFilterValue: { fn: (e) => Ss(e) },
			column_getFilterIndex: { fn: (e) => Cs(e) },
			column_setFilterValue: { fn: (e, t) => ws(e, t) }
		});
	},
	initRowInstanceData: (e) => {
		e.columnFilters = Z(), e.columnFiltersMeta = Z();
	},
	constructTableAPIs: (e) => {
		Pa(`columnFilteringFeature`, e, {
			table_setColumnFilters: { fn: (t) => Ts(e, t) },
			table_resetColumnFilters: { fn: (t) => Es(e, t) }
		});
	}
};
function ks(e) {
	let t = Object.assign((e, n, r, i) => {
		let a = e.getValue(n), o = t.resolveDataValue ? t.resolveDataValue(a) : a;
		return t.filter(o, r, e, n, i);
	}, e);
	return t;
}
var As = ks({
	filter: (e, t) => !!e?.includes(t),
	autoRemove: (e) => js(e),
	resolveFilterValue: (e) => String(e).toLowerCase(),
	resolveDataValue: (e) => e == null ? void 0 : String(e).toLowerCase()
});
function js(e) {
	return e == null || e === ``;
}
function Ms(e) {
	return (e.columnDef.enableGlobalFilter ?? !0) && (e.table.options.enableGlobalFilter ?? !0) && (e.table.options.enableFilters ?? !0) && (e.table.options.getColumnCanGlobalFilter?.(e) ?? !0) && !!e.accessorFn;
}
function Ns() {
	return As;
}
function Ps(e) {
	let { globalFilterFn: t } = e.options, n = e._rowModelFns.filterFns;
	return Oa(t) ? t : t === `auto` ? Ns() : n?.[t];
}
function Fs(e, t) {
	e.options.onGlobalFilterChange?.(t);
}
function Is(e, t) {
	Fs(e, t ? void 0 : va(e.initialState.globalFilter));
}
var Ls = {
	getInitialState: (e) => ({
		globalFilter: void 0,
		...e
	}),
	getDefaultTableOptions: (e) => ({
		onGlobalFilterChange: xa(`globalFilter`, e),
		globalFilterFn: `auto`,
		getColumnCanGlobalFilter: (t) => {
			if (`enableGlobalFilter` in t.columnDef && t.columnDef.enableGlobalFilter === !0) return !0;
			let n = e.getCoreRowModel().flatRows.find((e) => e.getAllCellsByColumnId()[t.id]?.getValue() != null)?.getAllCellsByColumnId()[t.id]?.getValue();
			return typeof n == `string` || typeof n == `number`;
		}
	}),
	assignColumnPrototype: (e, t) => {
		Fa(`globalFilteringFeature`, e, t, { column_getCanGlobalFilter: { fn: (e) => Ms(e) } });
	},
	constructTableAPIs: (e) => {
		Pa(`globalFilteringFeature`, e, {
			table_getGlobalAutoFilterFn: { fn: () => Ns() },
			table_getGlobalFilterFn: { fn: () => Ps(e) },
			table_setGlobalFilter: { fn: (t) => Fs(e, t) },
			table_resetGlobalFilter: { fn: (t) => Is(e, t) }
		});
	}
}, Rs = 0, zs = 10;
function Bs() {
	return {
		pageIndex: Rs,
		pageSize: zs
	};
}
function Vs(e) {
	if (e.options.autoResetAll ?? e.options.autoResetPageIndex ?? !e.options.manualPagination) {
		if ((e.atoms.pagination?.get()?.pageIndex ?? Rs) === Rs) return;
		Gs(e, !0);
	}
}
function Hs(e, t) {
	Da(e, `pagination`, t);
}
function Us(e, t) {
	Hs(e, t ? Bs() : va(e.initialState.pagination ?? Bs()));
}
function Ws(e, t) {
	Hs(e, (n) => {
		let r = _a(t, n.pageIndex), i = e.options.pageCount === void 0 || e.options.pageCount === -1 ? 2 ** 53 - 1 : e.options.pageCount - 1;
		return r = Math.max(0, Math.min(r, i)), {
			...n,
			pageIndex: r
		};
	});
}
function Gs(e, t) {
	Ws(e, t ? Rs : e.initialState.pagination?.pageIndex ?? Rs);
}
function Ks(e, t) {
	qs(e, t ? zs : e.initialState.pagination?.pageSize ?? zs);
}
function qs(e, t) {
	Hs(e, (e) => {
		let n = Math.max(1, _a(t, e.pageSize)), r = e.pageSize === 1 / 0 ? 0 : e.pageSize * e.pageIndex, i = n === 1 / 0 ? 0 : Math.floor(r / n);
		return {
			...e,
			pageIndex: i,
			pageSize: n
		};
	});
}
function Js(e) {
	let t = nc(e), n = [];
	return t && t > 0 && (n = [...Array(t)].fill(null).map((e, t) => t)), n;
}
function Ys(e) {
	return (e.atoms.pagination?.get()?.pageIndex ?? 0) > 0;
}
function Xs(e) {
	let t = e.atoms.pagination?.get()?.pageIndex ?? Rs, n = nc(e);
	return n === -1 || n !== 0 && t < n - 1;
}
function Zs(e) {
	let t = e.atoms.pagination?.get()?.pageIndex ?? Rs, n = nc(e);
	return Number.isFinite(n) && n > 0 && t < n - 1;
}
function Qs(e) {
	return Ws(e, (e) => e - 1);
}
function $s(e) {
	return Ws(e, (e) => e + 1);
}
function ec(e) {
	return Ws(e, 0);
}
function tc(e) {
	let t = nc(e);
	if (!(!Number.isFinite(t) || t <= 0)) return Ws(e, t - 1);
}
function nc(e) {
	let t = e.options.pageCount;
	if (t != null) return t;
	let n = rc(e), r = e.atoms.pagination?.get()?.pageSize ?? zs;
	return r === 1 / 0 && Number.isFinite(n) && n > 0 ? 1 : Math.ceil(n / r);
}
function rc(e) {
	return e.options.rowCount ?? e.getPrePaginatedRowModel().rows.length;
}
var ic = {
	getInitialState: (e) => ({
		...e,
		pagination: {
			...Bs(),
			...e.pagination
		}
	}),
	getDefaultTableOptions: (e) => ({ onPaginationChange: xa(`pagination`, e) }),
	constructTableAPIs: (e) => {
		Pa(`rowPaginationFeature`, e, {
			table_autoResetPageIndex: { fn: () => Vs(e) },
			table_setPagination: { fn: (t) => Hs(e, t) },
			table_resetPagination: { fn: (t) => Us(e, t) },
			table_setPageIndex: { fn: (t) => Ws(e, t) },
			table_resetPageIndex: { fn: (t) => Gs(e, t) },
			table_setPageSize: { fn: (t) => qs(e, t) },
			table_getPageCount: { fn: () => nc(e) },
			table_resetPageSize: { fn: (t) => Ks(e, t) },
			table_getPageOptions: { fn: () => Js(e) },
			table_getCanPreviousPage: { fn: () => Ys(e) },
			table_getCanNextPage: { fn: () => Xs(e) },
			table_getCanLastPage: { fn: () => Zs(e) },
			table_previousPage: { fn: () => Qs(e) },
			table_nextPage: { fn: () => $s(e) },
			table_firstPage: { fn: () => ec(e) },
			table_lastPage: { fn: () => tc(e) },
			table_getRowCount: { fn: () => rc(e) }
		});
	}
}, ac = /([0-9]+)/gm;
function oc(e) {
	let t = Object.assign((e, n, r) => {
		let i = e.getValue(r), a = n.getValue(r), o = t.resolveDataValue;
		return o && (i = o(i), a = o(a)), t.sort(i, a, e, n, r);
	}, e);
	return t;
}
var sc = oc({
	resolveDataValue: (e) => fc(e).toLowerCase(),
	sort: (e, t) => pc(e, t)
}), cc = oc({
	resolveDataValue: (e) => dc(e),
	sort: (e, t) => e > t ? 1 : e < t ? -1 : 0
}), lc = oc({ sort: (e, t) => uc(e, t) });
function uc(e, t) {
	return e === t ? 0 : e > t ? 1 : -1;
}
function dc(e) {
	return e instanceof Date ? e.getTime() : e;
}
function fc(e) {
	return typeof e == `number` ? isNaN(e) || e === 1 / 0 || e === -1 / 0 ? `` : String(e) : typeof e == `string` ? e : ``;
}
function pc(e, t) {
	let n = 0, r = 0, i = e.length, a = t.length;
	for (; n < i && r < a;) {
		let i = mc(e.charCodeAt(n)), a = mc(t.charCodeAt(r)), o = hc(e, n, i), s = hc(t, r, a);
		if (!i && !a) {
			let i = gc(e, n, o, t, r, s);
			if (i) return i;
			n = o, r = s;
			continue;
		}
		if (i !== a) return i ? 1 : -1;
		let c = _c(e, n, o, t, r, s);
		if (c) return c;
		n = o, r = s;
	}
	return yc(e, n) - yc(t, r);
}
function mc(e) {
	return e >= 48 && e <= 57;
}
function hc(e, t, n) {
	let r = t + 1;
	for (; r < e.length && mc(e.charCodeAt(r)) === n;) r++;
	return r;
}
function gc(e, t, n, r, i, a) {
	let o = n - t, s = a - i, c = o < s ? o : s;
	for (let n = 0; n < c; n++) {
		let a = e.charCodeAt(t + n), o = r.charCodeAt(i + n);
		if (a > o) return 1;
		if (o > a) return -1;
	}
	return o > s ? 1 : s > o ? -1 : 0;
}
function _c(e, t, n, r, i, a) {
	let o = t;
	for (; o < n && e.charCodeAt(o) === 48;) o++;
	let s = i;
	for (; s < a && r.charCodeAt(s) === 48;) s++;
	let c = n - o, l = a - s;
	if (c === 0 && l === 0) return 0;
	if (c <= 15 && l <= 15) {
		let t = vc(e, o, n), i = vc(r, s, a);
		return t > i ? 1 : i > t ? -1 : 0;
	}
	let u = parseInt(e.slice(t, n), 10), d = parseInt(r.slice(i, a), 10);
	return u > d ? 1 : d > u ? -1 : 0;
}
function vc(e, t, n) {
	let r = 0;
	for (let i = t; i < n; i++) r = r * 10 + e.charCodeAt(i) - 48;
	return r;
}
function yc(e, t) {
	let n = 0, r = t;
	for (; r < e.length;) n++, r = hc(e, r, mc(e.charCodeAt(r)));
	return n;
}
function bc() {
	return [];
}
function xc(e, t) {
	Da(e, `sorting`, t);
}
function Sc(e, t) {
	xc(e, t ? [] : va(e.initialState.sorting ?? []));
}
function Cc(e) {
	e.atoms.sorting && (e.options.autoResetAll ?? e.options.autoResetSorting ?? !1) && Sc(e);
}
function wc(e) {
	let t = e.table._rowModelFns.sortFns, n = e.table.getFilteredRowModel().flatRows.slice(0, 10), r, i = !1;
	for (let t = 0; t < n.length; t++) {
		let a = n[t].getValue(e.id);
		if (Object.prototype.toString.call(a) === `[object Date]`) {
			r = `datetime`;
			break;
		}
		if (typeof a == `string` && (i = !0, a.split(ac).length > 1)) {
			r = `alphanumeric`;
			break;
		}
	}
	if (!r && i && (r = `text`), r) {
		let e = t?.[r];
		if (e || r === `alphanumeric` && (e = t?.text), e) return e;
	}
	return lc;
}
function Tc(e) {
	let t = e.table.getFilteredRowModel().flatRows.slice(0, 10);
	for (let n = 0; n < t.length; n++) {
		let r = t[n].getValue(e.id);
		if (r != null) return typeof r == `string` ? `asc` : `desc`;
	}
	return `desc`;
}
function Ec(e) {
	let t = e.table._rowModelFns.sortFns;
	return Oa(e.columnDef.sortFn) ? e.columnDef.sortFn : e.columnDef.sortFn === `auto` ? wc(e) : t?.[e.columnDef.sortFn] ?? lc;
}
function Dc(e, t, n) {
	let r = kc(e, n && jc(e)), i = t !== void 0;
	xc(e.table, (a) => {
		let o = a.findIndex((t) => t.id === e.id), s = o === -1 ? void 0 : a[o], c = [], l, u = i ? t : r === `desc`, d = !!(a.length && jc(e) && n);
		return l = d ? s ? `toggle` : `add` : s ? `toggle` : `replace`, l === `toggle` && (i || r || (l = `remove`)), l === `add` ? (c = [...a, {
			id: e.id,
			desc: u
		}], c.splice(0, c.length - (e.table.options.maxMultiSortColCount ?? 2 ** 53 - 1))) : c = l === `toggle` ? d ? a.map((t) => t.id === e.id ? {
			...t,
			desc: u
		} : t) : [{
			id: e.id,
			desc: u
		}] : l === `remove` ? d ? a.filter((t) => t.id !== e.id) : [] : [{
			id: e.id,
			desc: u
		}], c;
	});
}
function Oc(e) {
	return e.columnDef.sortDescFirst ?? e.table.options.sortDescFirst ?? Tc(e) === `desc` ? `desc` : `asc`;
}
function kc(e, t) {
	let n = Oc(e), r = Mc(e);
	return r ? r !== n && (e.table.options.enableSortingRemoval ?? !0) && (!t || (e.table.options.enableMultiRemove ?? !0)) ? !1 : r === `desc` ? `asc` : `desc` : n;
}
function Ac(e) {
	return (e.columnDef.enableSorting ?? !0) && (e.table.options.enableSorting ?? !0) && !!e.accessorFn;
}
function jc(e) {
	return e.columnDef.enableMultiSort ?? e.table.options.enableMultiSort ?? !!e.accessorFn;
}
function Mc(e) {
	let t = e.table.atoms.sorting?.get()?.find((t) => t.id === e.id);
	return t ? t.desc ? `desc` : `asc` : !1;
}
function Nc(e) {
	return e.table.atoms.sorting?.get()?.findIndex((t) => t.id === e.id) ?? -1;
}
function Pc(e) {
	xc(e.table, (t) => t.length ? t.filter((t) => t.id !== e.id) : []);
}
function Fc(e) {
	let t = Ac(e);
	return (n) => {
		t && Dc(e, void 0, jc(e) ? e.table.options.isMultiSortEvent?.(n) : !1);
	};
}
var Ic = {
	getInitialState(e) {
		return {
			sorting: bc(),
			...e
		};
	},
	getDefaultColumnDef() {
		return {
			sortFn: `auto`,
			sortUndefined: 1
		};
	},
	getDefaultTableOptions(e) {
		return {
			autoResetSorting: !1,
			onSortingChange: xa(`sorting`, e),
			isMultiSortEvent: (e) => e.shiftKey
		};
	},
	assignColumnPrototype(e, t) {
		Fa(`rowSortingFeature`, e, t, {
			column_getAutoSortFn: { fn: (e) => wc(e) },
			column_getAutoSortDir: { fn: (e) => Tc(e) },
			column_getSortFn: { fn: (e) => Ec(e) },
			column_toggleSorting: { fn: (e, t, n) => Dc(e, t, n) },
			column_getFirstSortDir: { fn: (e) => Oc(e) },
			column_getNextSortingOrder: { fn: (e, t) => kc(e, t) },
			column_getCanSort: { fn: (e) => Ac(e) },
			column_getCanMultiSort: { fn: (e) => jc(e) },
			column_getIsSorted: { fn: (e) => Mc(e) },
			column_getSortIndex: { fn: (e) => Nc(e) },
			column_clearSorting: { fn: (e) => Pc(e) },
			column_getToggleSortingHandler: { fn: (e) => Fc(e) }
		});
	},
	constructTableAPIs(e) {
		Pa(`rowSortingFeature`, e, {
			table_autoResetSorting: { fn: () => Cc(e) },
			table_setSorting: { fn: (t) => xc(e, t) },
			table_resetSorting: { fn: (t) => Sc(e, t) }
		});
	}
};
function Lc(e, t, n) {
	return n.options.filterFromLeafRows ? Rc(e, t, n) : zc(e, t, n);
}
function Rc(e, t, n) {
	let r = [], i = Z(), a = n.options.maxLeafRowFilterDepth ?? 100, o = (e, r = 0) => {
		let i = [];
		for (let s of e) {
			let e = ko(n, s.id, s.original, s.index, s.depth, void 0, s.parentId);
			e.columnFilters = s.columnFilters, e.columnFiltersMeta = s.columnFiltersMeta, s.subRows.length && r < a ? (e.subRows = o(s.subRows, r + 1), (e.subRows.length || t(e)) && i.push(e)) : t(e) && (e.subRows = s.subRows, i.push(e));
		}
		return i;
	}, s = o(e);
	return Bc(s, r, i), {
		rows: s,
		flatRows: r,
		rowsById: i
	};
}
function zc(e, t, n) {
	let r = [], i = Z(), a = n.options.maxLeafRowFilterDepth ?? 100, o = (e, s = 0) => {
		let c = [];
		for (let l of e) if (t(l)) {
			if (l.subRows.length && s < a) {
				let e = ko(n, l.id, l.original, l.index, l.depth, void 0, l.parentId), t = l;
				e.columnFilters = t.columnFilters, e.columnFiltersMeta = t.columnFiltersMeta, c.push(e), r.push(e), i[e.id] = e, e.subRows = o(l.subRows, s + 1);
			} else c.push(l), r.push(l), i[l.id] = l, l.subRows.length && s >= a && Bc(l.subRows, r, i);
		}
		return c;
	};
	return {
		rows: o(e),
		flatRows: r,
		rowsById: i
	};
}
function Bc(e, t, n) {
	for (let r of e) t.push(r), n[r.id] = r, r.subRows.length && Bc(r.subRows, t, n);
}
function Vc() {
	return (e) => {
		let t = e;
		return Ma({
			feature: `columnFilteringFeature`,
			table: t,
			fnName: `table.getFilteredRowModel`,
			memoDeps: () => [
				t.getPreFilteredRowModel(),
				t.atoms.columnFilters?.get(),
				t.atoms.globalFilter?.get()
			],
			fn: () => Hc(t),
			onAfterUpdate: ja(() => Xa(t))
		});
	};
}
function Hc(e) {
	let t = e.getPreFilteredRowModel(), n = e.atoms.columnFilters?.get(), r = e.atoms.globalFilter?.get(), i = r != null && r !== ``;
	if (!t.rows.length || !n?.length && !i) {
		let e = t.flatRows;
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			n.columnFilters = Z(), n.columnFiltersMeta = Z();
		}
		return t;
	}
	let a = [], o = [];
	n?.forEach((t) => {
		let n = co(e, t.id);
		if (!n) return;
		let r = ys(n);
		r && a.push({
			id: t.id,
			filterFn: r,
			resolvedValue: r.resolveFilterValue?.(t.value) ?? t.value
		});
	});
	let s = n?.map((e) => e.id) ?? [];
	if (i) {
		let t = Ka(e), n = t ? e.getAllLeafColumns().filter(qa) : [];
		t && n.length && (s.push(`__global__`), n.forEach((e) => {
			o.push({
				id: e.id,
				filterFn: t,
				resolvedValue: t.resolveFilterValue?.(r) ?? r
			});
		}));
	}
	let c = t.flatRows;
	for (let e = 0; e < c.length; e++) {
		let t = c[e];
		if (t.columnFilters = Z(), t.columnFiltersMeta = Z(), a.length) for (let e = 0; e < a.length; e++) {
			let n = a[e], r = n.id;
			t.columnFilters[r] = n.filterFn(t, r, n.resolvedValue, (e) => {
				t.columnFiltersMeta ||= Z(), t.columnFiltersMeta[r] = e;
			});
		}
		if (o.length) {
			for (let e = 0; e < o.length; e++) {
				let n = o[e], r = n.id;
				if (n.filterFn(t, r, n.resolvedValue, (e) => {
					t.columnFiltersMeta ||= Z(), t.columnFiltersMeta[r] = e;
				})) {
					t.columnFilters.__global__ = !0;
					break;
				}
			}
			t.columnFilters.__global__ !== !0 && (t.columnFilters.__global__ = !1);
		}
	}
	return Lc(t.rows, (e) => {
		for (let t = 0; t < s.length; t++) if (e.columnFilters[s[t]] === !1) return !1;
		return !0;
	}, e);
}
function Uc() {
	return (e) => {
		let t = e;
		return Ma({
			feature: `rowPaginationFeature`,
			table: t,
			fnName: `table.getPaginatedRowModel`,
			memoDeps: () => [
				t.getPrePaginatedRowModel(),
				t.atoms.pagination?.get(),
				t.options.paginateExpandedRows ? void 0 : t.atoms.expanded?.get()
			],
			fn: () => Wc(t)
		});
	};
}
function Wc(e) {
	let t = e.getPrePaginatedRowModel(), n = e.atoms.pagination?.get();
	if (!t.rows.length) return t;
	let { pageSize: r, pageIndex: i } = n ?? Bs(), { rows: a, flatRows: o, rowsById: s } = t, c = a;
	if (r !== 1 / 0 || i !== 0) {
		let e = r * i, t = e + r;
		c = a.slice(e, t);
	}
	let l;
	l = e.options.paginateExpandedRows ? {
		rows: c,
		flatRows: o,
		rowsById: s
	} : Ja(e, {
		rows: c,
		flatRows: o,
		rowsById: s
	}), l.flatRows = [];
	let u = new Set(), d = (e) => {
		u.has(e.id) || (u.add(e.id), l.flatRows.push(e), e.subRows.length && e.subRows.forEach(d));
	};
	return l.rows.forEach(d), l;
}
function Gc() {
	return (e) => {
		let t = e;
		return Ma({
			feature: `rowSortingFeature`,
			table: t,
			fnName: `table.getSortedRowModel`,
			memoDeps: () => [t.atoms.sorting?.get(), t.getPreSortedRowModel()],
			fn: () => Kc(t),
			onAfterUpdate: ja(() => Xa(t))
		});
	};
}
function Kc(e) {
	let t = e.getPreSortedRowModel(), n = e.atoms.sorting?.get();
	if (!t.rows.length || !n?.length) return t;
	let r = [], i = n.filter((t) => {
		let n = e.getColumn(t.id);
		return n ? Ac(n) : !1;
	});
	if (!i.length) return t;
	let a = [];
	for (let t = 0; t < i.length; t++) {
		let n = i[t], r = e.getColumn(n.id);
		r && a.push({
			id: n.id,
			desc: n.desc,
			sortUndefined: r.columnDef.sortUndefined,
			invertSorting: r.columnDef.invertSorting,
			sortFn: Ec(r)
		});
	}
	let o = (e, t) => {
		for (let n = 0; n < a.length; n++) {
			let r = a[n], i = r.sortUndefined, o = r.desc, s = 0;
			if (i) {
				let n = e.getValue(r.id), a = t.getValue(r.id), o = n === void 0, c = a === void 0;
				if (o && c) continue;
				if (o || c) {
					if (i === `first`) return o ? -1 : 1;
					if (i === `last`) return o ? 1 : -1;
					s = o ? i : -i;
				}
			}
			if (s === 0 && (s = r.sortFn(e, t, r.id)), s !== 0) return o && (s *= -1), r.invertSorting && (s *= -1), s;
		}
		return e.index - t.index;
	}, s = (e) => {
		let t = e.slice();
		t.sort(o);
		let n = !1;
		for (let i = 0; i < t.length; i++) {
			let a = t[i];
			a !== e[i] && (n = !0);
			let o = r.length;
			if (r.push(a), a.subRows.length) {
				let e = s(a.subRows);
				if (e.changed) {
					let s = Object.create(Object.getPrototypeOf(a));
					ya(s, a), s.subRows = e.rows, t[i] = s, r[o] = s, n = !0;
				}
			}
		}
		return {
			rows: t,
			changed: n
		};
	};
	return {
		rows: s(t.rows).rows,
		flatRows: r,
		rowsById: t.rowsById
	};
}
var qc = typeof window > `u` ? q.useEffect : q.useLayoutEffect;
function Jc(e, t) {
	let [{ table: n, rootSource: r }] = (0, q.useState)(() => {
		let t = gs({
			...e,
			features: {
				coreReactivityFeature: ga(),
				...e.features
			}
		});
		return t.Subscribe = ((e) => fa({
			...e,
			source: e.source ?? t.store
		})), t.FlexRender = Hi, {
			table: t,
			rootSource: ha(t.store, sa)
		};
	}), i = n;
	fs(i, (t) => ({
		...t,
		...e
	}), { syncExternalState: !1 });
	let a = i.options.state, o = r.get(), s = da(r, t, { compare: sa });
	return qc(() => {
		r.markCommitted(o), ls(i, a ?? null, sa);
	}), (0, q.useMemo)(() => ({
		...n,
		options: e,
		state: s
	}), [
		n,
		e,
		s
	]);
}
function Yc(e) {
	return e == null ? `` : e instanceof Date ? Number.isNaN(e.getTime()) ? `` : e.toISOString() : String(e);
}
var Xc = /^-?\d+([.,]\d+)?$/;
function Zc(e) {
	let t = Yc(e);
	return /^[=+\-@\t\r]/.test(t) && !Xc.test(t) && (t = `'${t}`), t = t.replace(/([;\t])([=+\-@][^;\t]*)/g, (e, t, n) => Xc.test(n) ? e : `${t}'${n}`), `"${t.replaceAll(`"`, `""`)}"`;
}
function Qc(e, t) {
	let n = [t.map((e) => Zc(e.header)).join(`,`)];
	for (let r of e) n.push(t.map((e) => Zc(e.value(r))).join(`,`));
	return `﻿${n.join(`\r
`)}\r\n`;
}
function $c(e, t) {
	if (typeof document > `u` || typeof URL.createObjectURL != `function`) return;
	let n = URL.createObjectURL(new Blob([t], { type: `text/csv;charset=utf-8` })), r = document.createElement(`a`);
	r.href = n, r.download = e.endsWith(`.csv`) ? e : `${e}.csv`, r.hidden = !0, document.body.append(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 0);
}
var Q = I(), el = {
	more: `action.more`,
	columns: `layout.columns-2`,
	download: `action.download`,
	filter: `action.filter`,
	up: `chevron.up`,
	down: `chevron.down`,
	close: `action.close`,
	arrowUp: `arrow.up`,
	arrowDown: `arrow.down`
};
function tl({ name: e, className: t }) {
	return (0, Q.jsx)(N, {
		name: el[e],
		"aria-hidden": `true`,
		className: j(`size-4 shrink-0`, t)
	});
}
var nl = [];
function rl({ facet: e, selected: t, label: n, onChange: r, container: i }) {
	let a = (0, q.useMemo)(() => new Set(t), [t]), o = (0, q.useCallback)((t) => r(e.id, t === `all` ? e.options.map((e) => e.value) : [...t].map(String)), [e, r]), s = (0, q.useMemo)(() => (0, Q.jsxs)(B, {
		variant: `outline`,
		size: `sm`,
		className: j(t.length > 0 && `border-accent bg-accent-soft`),
		children: [
			(0, Q.jsx)(tl, { name: `filter` }),
			n,
			t.length > 0 ? (0, Q.jsx)(`span`, {
				className: `rounded-full bg-accent px-1.5 text-label font-semibold text-accent-fg tabular-nums`,
				children: t.length
			}) : null
		]
	}), [n, t.length]);
	return (0, Q.jsx)(St, {
		trigger: s,
		selectionMode: `multiple`,
		selectedKeys: a,
		onSelectionChange: o,
		placement: `bottom start`,
		container: i ?? null,
		children: e.options.map((e) => (0, Q.jsx)(wt, {
			id: e.value,
			textValue: e.label,
			children: (0, Q.jsxs)(`span`, {
				className: `flex w-full items-center justify-between gap-4`,
				children: [(0, Q.jsx)(`span`, { children: e.label }), e.count === void 0 ? null : (0, Q.jsx)(`span`, {
					className: `text-caption text-muted tabular-nums`,
					children: e.count
				})]
			})
		}, e.value))
	});
}
function il({ column: e, value: t, label: n, removeLabel: r, onRemove: i }) {
	let a = (0, q.useCallback)(() => i(e, t), [
		e,
		t,
		i
	]);
	return (0, Q.jsxs)(`li`, {
		className: `inline-flex h-control-sm items-center gap-1 rounded-full border border-accent bg-accent-soft ps-2.5 pe-0.5 text-caption font-medium text-fg`,
		children: [n, (0, Q.jsx)(le, {
			"aria-label": r,
			onPress: a,
			className: `inline-grid size-6 cursor-pointer place-items-center rounded-full text-muted outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-hovered:bg-hover data-hovered:text-fg`,
			children: (0, Q.jsx)(tl, {
				name: `close`,
				className: `size-3.5`
			})
		})]
	});
}
function al({ column: e, index: t, count: n, isHidden: r, labels: i, onToggle: a, onMove: o }) {
	let s = (0, q.useCallback)(() => a(e.id), [e.id, a]), c = (0, q.useCallback)(() => o(e.id, -1), [e.id, o]), l = (0, q.useCallback)(() => o(e.id, 1), [e.id, o]), u = `inline-grid size-8 cursor-pointer place-items-center rounded-md text-muted outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-hovered:bg-hover data-hovered:text-fg data-disabled:cursor-not-allowed data-disabled:opacity-40`;
	return (0, Q.jsxs)(`li`, {
		className: `flex items-center gap-1`,
		children: [
			(0, Q.jsxs)(`label`, {
				className: `flex min-h-8 flex-1 cursor-pointer items-center gap-2 rounded-md px-1 text-body has-[input:disabled]:cursor-not-allowed has-[input:disabled]:text-muted has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid`,
				children: [(0, Q.jsx)(`input`, {
					type: `checkbox`,
					checked: !r,
					disabled: !e.canHide,
					onChange: s,
					className: `size-4 accent-(--sk-accent)`
				}), e.header]
			}),
			i.moveColumnUp ? (0, Q.jsx)(le, {
				"aria-label": i.moveColumnUp(e.header),
				isDisabled: t === 0,
				onPress: c,
				className: u,
				children: (0, Q.jsx)(tl, { name: `up` })
			}) : null,
			i.moveColumnDown ? (0, Q.jsx)(le, {
				"aria-label": i.moveColumnDown(e.header),
				isDisabled: t === n - 1,
				onPress: l,
				className: u,
				children: (0, Q.jsx)(tl, { name: `down` })
			}) : null
		]
	});
}
var ol = (e) => [{
	value: `comfortable`,
	label: e.comfortable ?? ``
}, {
	value: `compact`,
	label: e.compact ?? ``
}];
function sl({ labels: e, state: t, facets: n, columns: r, onState: i, onExport: a, container: o }) {
	let s = (0, q.useCallback)((e) => i({
		search: e,
		page: 0
	}), [i]), c = (0, q.useCallback)((e, n) => {
		let r = { ...t.filters };
		n.length > 0 ? r[e] = n : delete r[e], i({
			filters: r,
			page: 0
		});
	}, [i, t.filters]), l = (0, q.useCallback)((e, n) => c(e, (t.filters[e] ?? []).filter((e) => e !== n)), [c, t.filters]), u = (0, q.useCallback)(() => i({
		filters: {},
		search: ``,
		page: 0
	}), [i]), d = (0, q.useCallback)((e) => i({ hidden: t.hidden.includes(e) ? t.hidden.filter((t) => t !== e) : [...t.hidden, e] }), [i, t.hidden]), f = (0, q.useCallback)((e, t) => {
		let n = r.map((e) => e.id), a = n.indexOf(e), o = a + t;
		a < 0 || o < 0 || o >= n.length || (n.splice(a, 1), n.splice(o, 0, e), i({ order: n }));
	}, [r, i]), p = (0, q.useCallback)((e) => i({ density: e }), [i]), m = (0, q.useMemo)(() => ol(e), [e]), h = (0, q.useMemo)(() => (0, Q.jsxs)(B, {
		variant: `outline`,
		size: `sm`,
		children: [(0, Q.jsx)(tl, { name: `columns` }), e.columns]
	}), [e.columns]), g = n.flatMap((e) => (t.filters[e.id] ?? []).map((t) => ({
		facet: e,
		value: t,
		label: e.options.find((e) => e.value === t)?.label ?? t
	})));
	return e.search || e.facet && n.length > 0 || e.columns || e.density || e.exportCsv && a ? (0, Q.jsxs)(`div`, {
		className: `flex flex-col gap-2`,
		children: [(0, Q.jsxs)(`div`, {
			className: `flex flex-wrap items-center gap-2`,
			children: [
				e.search ? (0, Q.jsx)(Ne, {
					"aria-label": e.search,
					value: t.search,
					onChange: s,
					...e.searchPlaceholder ? { placeholder: e.searchPlaceholder } : {},
					className: `w-full min-w-0 sm:w-64`
				}) : null,
				e.facet ? n.map((n) => (0, Q.jsx)(rl, {
					facet: n,
					selected: t.filters[n.id] ?? nl,
					label: e.facet?.(n.header) ?? n.header,
					onChange: c,
					container: o ?? null
				}, n.id)) : null,
				(0, Q.jsx)(`span`, { className: `flex-1` }),
				e.density ? (0, Q.jsx)(me, {
					label: e.density,
					options: m,
					value: t.density,
					onChange: p,
					size: `sm`
				}) : null,
				e.columns ? (0, Q.jsx)(Tt, {
					trigger: h,
					label: e.columns,
					container: o ?? null,
					children: (0, Q.jsx)(`ul`, {
						className: `flex min-w-56 flex-col gap-0.5`,
						children: r.map((n, i) => (0, Q.jsx)(al, {
							column: n,
							index: i,
							count: r.length,
							isHidden: t.hidden.includes(n.id),
							labels: e,
							onToggle: d,
							onMove: f
						}, n.id))
					})
				}) : null,
				e.exportCsv && a ? (0, Q.jsxs)(B, {
					variant: `outline`,
					size: `sm`,
					onPress: a,
					children: [(0, Q.jsx)(tl, { name: `download` }), e.exportCsv]
				}) : null
			]
		}), g.length > 0 ? (0, Q.jsxs)(`div`, {
			className: `flex flex-wrap items-center gap-2`,
			children: [(0, Q.jsx)(`ul`, {
				className: `flex flex-wrap items-center gap-1.5`,
				children: g.map((t) => (0, Q.jsx)(il, {
					column: t.facet.id,
					value: t.value,
					label: `${t.facet.header}: ${t.label}`,
					removeLabel: e.removeFilter?.(t.facet.header, t.label) ?? `${t.facet.header}: ${t.label}`,
					onRemove: l
				}, `${t.facet.id}:${t.value}`))
			}), e.clearFilters ? (0, Q.jsx)(B, {
				variant: `ghost`,
				size: `sm`,
				onPress: u,
				children: e.clearFilters
			}) : null]
		}) : null]
	}) : null;
}
function cl({ label: e, sizes: t, value: n, optionLabel: r, onChange: i, container: a }) {
	let o = (0, q.useMemo)(() => new Set([String(n)]), [n]), s = (0, q.useCallback)((e) => {
		let t = e === `all` ? void 0 : [...e][0];
		t !== void 0 && i(Number(t));
	}, [i]), c = (0, q.useMemo)(() => (0, Q.jsxs)(B, {
		variant: `ghost`,
		size: `sm`,
		"aria-label": `${e}: ${r(n)}`,
		children: [r(n), (0, Q.jsx)(tl, {
			name: `down`,
			className: `size-3.5`
		})]
	}), [
		e,
		r,
		n
	]);
	return (0, Q.jsxs)(`span`, {
		className: `inline-flex items-center gap-1 text-caption text-muted`,
		children: [(0, Q.jsx)(`span`, {
			"aria-hidden": !0,
			children: e
		}), (0, Q.jsx)(St, {
			trigger: c,
			selectionMode: `single`,
			selectedKeys: o,
			onSelectionChange: s,
			placement: `top start`,
			container: a ?? null,
			children: t.map((e) => (0, Q.jsx)(wt, {
				id: String(e),
				children: r(e)
			}, e))
		})]
	});
}
function ll({ labels: e, page: t, pageSize: n, total: r, sizes: i, onState: a, container: o }) {
	let s = Math.max(1, Math.ceil(r / n)), c = r === 0 ? 0 : t * n + 1, l = Math.min(r, (t + 1) * n), u = (0, q.useCallback)((e) => a({ page: e - 1 }), [a]), d = (0, q.useCallback)((e) => a({
		pageSize: e,
		page: 0
	}), [a]), f = (0, q.useCallback)((t) => e.pageSizeOption?.(t) ?? String(t), [e]);
	return (0, Q.jsxs)(`div`, {
		className: `flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-caption text-muted`,
		children: [(0, Q.jsxs)(`div`, {
			className: `flex flex-wrap items-center gap-x-4 gap-y-1`,
			children: [e.range ? (0, Q.jsx)(`span`, {
				className: `tabular-nums`,
				children: e.range(c, l, r)
			}) : null, e.pageSize && i.length > 1 ? (0, Q.jsx)(cl, {
				label: e.pageSize,
				sizes: i,
				value: n,
				optionLabel: f,
				onChange: d,
				container: o ?? null
			}) : null]
		}), e.pagination && e.previous && e.next && e.page && e.pageStatus && s > 1 ? (0, Q.jsx)(`div`, {
			className: `ms-auto min-w-0 grow basis-72 [&>nav]:justify-end`,
			children: (0, Q.jsx)(xt, {
				label: e.pagination,
				page: t + 1,
				pageCount: s,
				onChange: u,
				previousLabel: e.previous,
				nextLabel: e.next,
				pageLabel: e.page,
				statusLabel: e.pageStatus
			})
		}) : null]
	});
}
function ul({ columns: e, rows: t, label: n }) {
	let r = Array.from({ length: t }, (e, t) => t), i = Array.from({ length: Math.max(1, e) }, (e, t) => t);
	return (0, Q.jsxs)(`div`, {
		className: `flex flex-col`,
		children: [(0, Q.jsx)(`output`, {
			className: `sr-only`,
			children: n
		}), (0, Q.jsx)(`div`, {
			"aria-hidden": !0,
			className: `flex flex-col`,
			children: r.map((e) => (0, Q.jsx)(`div`, {
				className: `flex items-center gap-4 border-b border-border px-4 py-3 last:border-b-0`,
				children: i.map((e) => (0, Q.jsx)(`span`, { className: j(`h-3 rounded-full bg-sunken motion-safe:animate-pulse [.a11y-reduce-motion_&]:animate-none`, e === 0 ? `w-40` : `flex-1`) }, e))
			}, e))
		})]
	});
}
function dl({ src: e, alt: t = `` }) {
	return (0, Q.jsx)(`img`, {
		src: e,
		alt: t,
		loading: `lazy`,
		decoding: `async`,
		className: `size-10 shrink-0 rounded-md border border-border bg-sunken object-cover`
	});
}
function fl({ label: e, tone: t, icon: n }) {
	return (0, Q.jsx)(V, {
		tone: t ?? `neutral`,
		...n ? { icon: n } : {},
		children: e
	});
}
function pl({ actions: e, label: t, container: n }) {
	let r = (0, q.useCallback)((t) => e.find((e) => e.id === t)?.onAction(), [e]), i = (0, q.useMemo)(() => e.filter((e) => e.isDisabled).map((e) => e.id), [e]), a = (0, q.useMemo)(() => (0, Q.jsx)(le, {
		"aria-label": t,
		className: `inline-grid size-8 cursor-pointer place-items-center rounded-md text-muted outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus data-focus-visible:outline-solid data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`,
		children: (0, Q.jsx)(tl, {
			name: `more`,
			className: `size-5`
		})
	}), [t]);
	return (0, Q.jsx)(St, {
		trigger: a,
		onAction: r,
		disabledKeys: i,
		container: n ?? null,
		children: e.map((e) => (0, Q.jsx)(Ct, {
			id: e.id,
			textValue: e.label,
			...e.icon ? { icon: e.icon } : {},
			...e.tone === `danger` ? { tone: `danger` } : {},
			children: e.label
		}, e.id))
	});
}
var ml = {
	sorting: [],
	search: ``,
	filters: {},
	hidden: [],
	order: [],
	widths: {},
	page: 0,
	pageSize: 25,
	density: `comfortable`
};
function hl(...e) {
	return Object.assign({}, ml, ...e.filter(Boolean));
}
var gl = (e) => e ? e.split(`,`).filter(Boolean) : [];
function _l(e) {
	let t = {};
	for (let n of gl(e)) {
		let e = n.lastIndexOf(`.`), r = Number(n.slice(e + 1));
		e > 0 && Number.isFinite(r) && r > 0 && (t[n.slice(0, e)] = Math.round(r));
	}
	return t;
}
var vl = (e) => Object.entries(e).map(([e, t]) => `${e}.${Math.round(t)}`).join(`,`);
function yl(e, t = ``, n) {
	let r = new URLSearchParams(e), i = (e) => `${t}${e}`, a = hl(n), o = {};
	for (let [e, t] of r) e.startsWith(i(`f.`)) && (o[e.slice(i(`f.`).length)] = gl(t));
	let s = r.get(i(`sort`)), c = Number(r.get(i(`page`))), l = Number(r.get(i(`size`))), u = r.get(i(`density`));
	return {
		...a,
		sorting: s === null ? a.sorting : gl(s).map((e) => {
			let [t = ``, n] = e.split(`.`);
			return {
				id: t,
				desc: n === `desc`
			};
		}),
		search: r.get(i(`q`)) ?? a.search,
		filters: Object.keys(o).length > 0 ? o : a.filters,
		hidden: r.has(i(`hide`)) ? gl(r.get(i(`hide`))) : a.hidden,
		order: r.has(i(`order`)) ? gl(r.get(i(`order`))) : a.order,
		widths: r.has(i(`w`)) ? _l(r.get(i(`w`)) ?? ``) : a.widths,
		page: Number.isInteger(c) && c > 0 ? c - 1 : a.page,
		pageSize: Number.isInteger(l) && l > 0 ? l : a.pageSize,
		density: u === `compact` || u === `comfortable` ? u : a.density
	};
}
var bl = (e) => e.map((e) => `${e.id}.${e.desc ? `desc` : `asc`}`).join(`,`);
function xl(e, t, n = ``, r) {
	let i = new URLSearchParams(t), a = (e) => `${n}${e}`, o = hl(r), s = Array.from(i.keys()).filter((e) => e.startsWith(a(`f.`)));
	for (let e of s) i.delete(e);
	let c = (e, t, n) => {
		t === n ? i.delete(a(e)) : i.set(a(e), t);
	};
	c(`q`, e.search, o.search), c(`sort`, bl(e.sorting), bl(o.sorting)), c(`page`, String(e.page + 1), String(o.page + 1)), c(`size`, String(e.pageSize), String(o.pageSize)), c(`hide`, e.hidden.join(`,`), o.hidden.join(`,`)), c(`order`, e.order.join(`,`), o.order.join(`,`)), c(`w`, vl(e.widths), vl(o.widths)), c(`density`, e.density, o.density);
	for (let [t, n] of Object.entries(e.filters)) n.length > 0 && i.set(a(`f.${t}`), n.join(`,`));
	let l = i.toString();
	return l ? `?${l}` : ``;
}
var Sl = `sk-table-url`;
function Cl(e) {
	return window.addEventListener(`popstate`, e), window.addEventListener(Sl, e), () => {
		window.removeEventListener(`popstate`, e), window.removeEventListener(Sl, e);
	};
}
var wl = () => window.location.search, Tl = () => ``;
function El({ prefix: e = ``, defaults: t, history: n = `replace` } = {}) {
	let r = (0, q.useSyncExternalStore)(Cl, wl, Tl);
	return {
		state: (0, q.useMemo)(() => yl(r, e, t), [
			r,
			e,
			t
		]),
		onStateChange: (0, q.useCallback)((r) => {
			let i = xl(r, window.location.search, e, t), a = `${window.location.pathname}${i}${window.location.hash}`;
			n === `push` ? window.history.pushState(window.history.state, ``, a) : window.history.replaceState(window.history.state, ``, a), window.dispatchEvent(new Event(Sl));
		}, [
			e,
			t,
			n
		])
	};
}
var Dl = ms({
	rowSortingFeature: Ic,
	sortedRowModel: Gc(),
	sortFns: {
		alphanumeric: sc,
		basic: lc,
		datetime: cc
	},
	columnFilteringFeature: Os,
	globalFilteringFeature: Ls,
	filteredRowModel: Vc(),
	rowPaginationFeature: ic,
	paginatedRowModel: Uc()
});
function Ol(e) {
	return e.normalize(`NFD`).replace(/\p{Diacritic}/gu, ``).replaceAll(`ł`, `l`).toLowerCase();
}
var kl = (e, t, n) => Ol(String(e.getValue(t) ?? ``)).includes(Ol(n)), Al = (e, t, n) => n.length === 0 || n.includes(String(e.getValue(t) ?? ``));
Al.autoRemove = (e) => !Array.isArray(e) || e.length === 0;
function jl(e) {
	return e.columnDef.enableGlobalFilter !== !1;
}
var Ml = {
	text: `text-start`,
	numeric: `text-end tabular-nums`,
	actions: `w-px whitespace-nowrap text-end`
}, Nl = [], Pl = {}, Fl = [], Il = j(`border-b border-border bg-sunken px-4 align-bottom text-label font-semibold whitespace-nowrap text-muted uppercase`, `data-allows-sorting:cursor-default data-hovered:data-allows-sorting:text-fg`, pt), Ll = j(`cursor-default bg-surface transition-colors data-hovered:not-data-selected:bg-hover data-disabled:cursor-not-allowed data-disabled:opacity-50 [&:last-child>*]:border-b-0`, pt, ht), Rl = j(Ll, `h-full`), zl = j(`border-b border-border px-4 align-middle [overflow-wrap:break-word]`, pt), Bl = {
	comfortable: {
		head: `py-2.5`,
		cell: `py-3`
	},
	compact: {
		head: `py-1.5`,
		cell: `py-1.5`
	}
};
function Vl(e) {
	return e.kind ?? (e.type === `number` ? `numeric` : `text`);
}
function Hl(e) {
	return e == null ? null : e instanceof Date ? Number.isNaN(e.getTime()) ? null : e.toLocaleDateString() : typeof e == `number` ? e.toLocaleString() : String(e);
}
function Ul(e, t) {
	if (e.cell) return e.cell(t);
	let n = e.thumbnail?.(t);
	if (n) return (0, Q.jsx)(dl, {
		src: n.src,
		alt: n.alt
	});
	let r = e.badge?.(t);
	return r ? (0, Q.jsx)(fl, {
		label: r.label,
		tone: r.tone,
		icon: r.icon
	}) : Hl(e.value?.(t));
}
function Wl(e) {
	let t = {};
	for (let [n, r] of e) typeof r == `number` && (t[String(n)] = Math.round(r));
	return t;
}
function Gl(e) {
	return typeof e.facet == `object` ? e.facet : {};
}
function Kl({ columns: e, items: t, rowKey: n, rowTextValue: r, selectAllLabel: i, selectLabel: a, emptyState: o, isLoading: s, loadingLabel: c, error: l, onLoadMore: u, isLoadingMore: d = !1, loadingMoreLabel: f, labels: p = Pl, state: m, defaultState: h, onStateChange: g, manual: _ = !1, total: v, pageSizes: y = Fl, rowActions: b, bulkActions: x, resizable: S = !1, stickyFirstColumn: C = !0, virtualized: w = !1, rowHeight: T, exportFileName: E = `table`, onExport: D, container: O, className: k, tableClassName: A, ...M }) {
	let P = M.sortDescriptor !== void 0 || M.onSortChange !== void 0, F = y.length > 0, I = S && !w, ee = S || w, [te, L] = (0, q.useState)(() => hl(h)), R = (0, q.useMemo)(() => hl(te, m), [te, m]), ne = (0, q.useCallback)((e) => {
		let t = {
			...R,
			...e
		};
		L(t), g?.(t);
	}, [R, g]), [z, re] = (0, q.useState)(null), ie = z ?? R.widths, oe = (0, q.useMemo)(() => ({
		onResize: (e) => re(Wl(e)),
		onResizeEnd: (e) => {
			re(null), ne({ widths: {
				...R.widths,
				...Wl(e)
			} });
		}
	}), [R.widths, ne]), se = (0, q.useMemo)(() => e.map((e) => ({
		id: e.id,
		accessorFn: (t) => {
			let n = e.value?.(t);
			return n instanceof Date ? n : n === void 0 ? null : n;
		},
		sortFn: e.type === `date` ? `datetime` : e.type === `number` ? `basic` : `alphanumeric`,
		sortUndefined: `last`,
		enableSorting: e.value !== void 0,
		enableGlobalFilter: e.value !== void 0 && e.type !== `date`,
		filterFn: Al
	})), [e]), ce = t, le = (0, q.useMemo)(() => P ? [] : R.sorting, [P, R.sorting]), ue = (0, q.useMemo)(() => Object.entries(R.filters).map(([e, t]) => ({
		id: e,
		value: t
	})), [R.filters]), de = (0, q.useMemo)(() => ({
		pageIndex: F ? R.page : 0,
		pageSize: F ? R.pageSize : Math.max(1, ce.length)
	}), [
		F,
		R.page,
		R.pageSize,
		ce.length
	]), fe = (0, q.useCallback)((e) => String(n(e)), [n]), B = Jc((0, q.useMemo)(() => ({
		features: Dl,
		columns: se,
		data: ce,
		getRowId: fe,
		state: {
			sorting: le,
			globalFilter: R.search,
			columnFilters: ue,
			pagination: de
		},
		manualSorting: _ || P,
		manualFiltering: _,
		manualPagination: _ || !F,
		..._ && v !== void 0 ? { rowCount: v } : {},
		globalFilterFn: kl,
		getColumnCanGlobalFilter: jl,
		enableMultiSort: !0,
		autoResetPageIndex: !1
	}), [
		se,
		ce,
		fe,
		le,
		R.search,
		ue,
		de,
		_,
		P,
		F,
		v
	])), pe = B.getRowModel().rows.map((e) => e.original), V = _ ? v ?? t.length : B.getFilteredRowModel().rows.length, me = Math.max(1, Math.ceil(V / R.pageSize)), ge = F ? Math.min(R.page, me - 1) : 0, _e = (0, q.useMemo)(() => {
		let t = new Map(e.map((e) => [e.id, e]));
		return [...R.order.map((e) => t.get(e)).filter((e) => e !== void 0), ...e.filter((e) => !R.order.includes(e.id))];
	}, [e, R.order]), H = e.find((e) => e.isRowHeader)?.id ?? e.find((e) => Vl(e) !== `actions`)?.id, ve = (0, q.useMemo)(() => _e.filter((e) => e.id === H || !R.hidden.includes(e.id)), [
		_e,
		H,
		R.hidden
	]), U = (0, q.useMemo)(() => _e.map((e) => ({
		id: e.id,
		header: e.header,
		canHide: e.id !== H && e.canHide !== !1
	})), [_e, H]), ye = (0, q.useMemo)(() => {
		let n = Ol(R.search.trim()), r = e.filter((e) => e.value && e.type !== `date`), i = (t, i) => (!n || r.some((e) => Ol(String(e.value?.(t) ?? ``)).includes(n))) && Object.entries(R.filters).every(([n, r]) => n === i || r.length === 0 || r.includes(String(e.find((e) => e.id === n)?.value?.(t) ?? ``)));
		return e.filter((e) => e.facet).map((e) => {
			let n = Gl(e);
			if (n.options || _) return {
				id: e.id,
				header: e.header,
				options: (n.options ?? []).map((e) => ({
					value: e.value,
					label: e.label
				}))
			};
			let r = new Map();
			for (let n of t) {
				let t = e.value?.(n);
				t != null && t !== `` && i(n, e.id) && r.set(String(t), (r.get(String(t)) ?? 0) + 1);
			}
			return {
				id: e.id,
				header: e.header,
				options: [...r.entries()].map(([e, t]) => ({
					value: e,
					label: n.label?.(e) ?? e,
					count: t
				})).toSorted((e, t) => e.label.localeCompare(t.label))
			};
		});
	}, [
		e,
		t,
		_,
		R.filters,
		R.search
	]), W = M.selectionMode === `multiple` && M.selectionBehavior !== `replace`, [be, xe] = (0, q.useState)(() => new Set()), G = M.selectedKeys ?? be, { onSelectionChange: Se } = M, Ce = (0, q.useCallback)((e) => {
		xe(e), Se?.(e);
	}, [Se]), we = (0, q.useCallback)(() => Ce(new Set()), [Ce]), Te = G === `all` ? V : G.size, Ee = (0, q.useMemo)(() => G === `all` ? `all` : t.filter((e) => G.has(n(e))), [
		G,
		t,
		n
	]), De = (0, q.useRef)(!1), Oe = (0, q.useRef)(null), { attachBox: ke, frameProps: K, hintProps: Ae } = ae();
	(0, q.useEffect)(() => {
		let e = Oe.current;
		if (!e) return;
		let t = (e) => {
			De.current = e.shiftKey;
		};
		return e.addEventListener(`pointerdown`, t, !0), e.addEventListener(`keydown`, t, !0), () => {
			e.removeEventListener(`pointerdown`, t, !0), e.removeEventListener(`keydown`, t, !0);
		};
	}, []);
	let { onSortChange: je } = M, Me = (0, q.useCallback)((e) => {
		if (P) {
			je?.(e);
			return;
		}
		let t = String(e.column), n = R.sorting.find((e) => e.id === t), r = De.current ? n ? R.sorting.map((e) => e.id === t ? {
			id: t,
			desc: !e.desc
		} : e) : [...R.sorting, {
			id: t,
			desc: !1
		}] : [{
			id: t,
			desc: e.direction === `descending`
		}];
		ne({
			sorting: r,
			page: 0
		});
	}, [
		P,
		je,
		R.sorting,
		ne
	]), Ne = R.sorting[0], Pe = M.sortDescriptor ?? (Ne && !P ? {
		column: Ne.id,
		direction: Ne.desc ? `descending` : `ascending`
	} : void 0), Fe = (0, q.useCallback)(() => {
		let e = _ ? [...t] : B.getPrePaginatedRowModel().rows.map((e) => e.original);
		D ? D(e) : $c(E, Qc(e, ve.filter((e) => e.value || e.csv).map((e) => ({
			header: e.header,
			value: (t) => (e.csv ?? e.value)?.(t)
		}))));
	}, [
		_,
		t,
		B,
		D,
		ve,
		E
	]), Ie = !!(s && _ && t.length > 0), Le = (0, q.useMemo)(() => ft({
		emptyState: o,
		isLoading: s && !Ie,
		loadingLabel: c,
		error: l
	}), [
		o,
		s,
		Ie,
		c,
		l
	]), Re = !Le || Le.kind === `empty`, ze = Re ? pe : Nl, Be = Bl[R.density], Ve = C && !w, He = p.rowActions, We = !!(b && He), Ge = (0, q.useMemo)(() => [
		ve,
		W,
		a,
		H,
		Be,
		We,
		Ve,
		w,
		R.sorting
	], [
		ve,
		W,
		a,
		H,
		Be,
		We,
		Ve,
		w,
		R.sorting
	]), Ke = (0, q.useCallback)(() => Le ? Le.kind === `loading` ? (0, Q.jsx)(ul, {
		columns: ve.length,
		rows: Math.min(F ? R.pageSize : 8, 8),
		label: Le.content
	}) : (0, Q.jsx)(vt, {
		kind: Le.kind,
		children: Le.content
	}) : null, [
		Le,
		ve.length,
		F,
		R.pageSize
	]), qe = (0, q.useMemo)(() => ({
		rowHeight: T ?? (R.density === `compact` ? 40 : 52),
		headingHeight: 40
	}), [T, R.density]), Je = (e, t) => Ve ? j(`sticky`, t, e === `checkbox` || !W ? `start-0` : `start-12`) : void 0, Ye = (0, Q.jsxs)(vr, {
		...M,
		...Pe ? { sortDescriptor: Pe } : {},
		onSortChange: Me,
		...M.selectionMode ? {
			selectedKeys: G,
			onSelectionChange: Ce
		} : {},
		"aria-busy": Ie || void 0,
		className: j(`w-full border-separate border-spacing-0 text-start text-body text-fg`, Ie && `opacity-60`, w && `block h-full overflow-auto`, A),
		children: [(0, Q.jsxs)(Tr, {
			className: `sticky top-0 z-(--sk-z-sticky)`,
			children: [
				W ? (0, Q.jsx)(Ar, {
					width: 48,
					minWidth: 48,
					className: j(Il, Be.head, `w-12 px-3`, Je(`checkbox`, `z-2 bg-sunken`)),
					children: (0, Q.jsx)(gt, { label: i })
				}) : null,
				ve.map((e) => {
					let t = Vl(e), n = R.sorting.findIndex((t) => t.id === e.id), r = n >= 0 ? R.sorting[n] : void 0, i = P ? e.allowsSorting ?? !1 : e.allowsSorting ?? e.value !== void 0, a = e.id === H;
					return (0, Q.jsx)(Ar, {
						id: e.id,
						textValue: e.header,
						isRowHeader: a,
						allowsSorting: i,
						...I && ie[e.id] !== void 0 ? { width: ie[e.id] ?? null } : ee && e.width ? { defaultWidth: e.width } : {},
						...ee ? { minWidth: e.minWidth ?? 80 } : {},
						className: j(Il, Be.head, Ml[t], a && Je(`first`, `z-2 bg-sunken`)),
						children: ({ sortDirection: a }) => (0, Q.jsxs)(`span`, {
							className: `flex items-center gap-1`,
							children: [e.hideHeader ? (0, Q.jsx)(`span`, {
								className: `sr-only`,
								children: e.header
							}) : i ? (0, Q.jsxs)(yt, {
								direction: a ?? (r && !P ? r.desc ? `descending` : `ascending` : void 0),
								align: t === `numeric` ? `end` : `start`,
								className: `min-w-0 flex-1`,
								children: [e.header, n >= 0 && R.sorting.length > 1 && r ? (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(`sup`, {
									"aria-hidden": !0,
									className: `ms-0.5 text-[0.625rem] text-accent-text tabular-nums`,
									children: n + 1
								}), n > 0 && p.sortPosition ? (0, Q.jsxs)(`span`, {
									className: `sr-only`,
									children: [`, `, p.sortPosition(n + 1, r.desc ? `descending` : `ascending`)]
								}) : null] }) : null]
							}) : (0, Q.jsx)(`span`, {
								className: `min-w-0 flex-1`,
								children: e.header
							}), I ? (0, Q.jsx)(Mr, {
								...p.resizeColumn ? { "aria-label": p.resizeColumn(e.header) } : {},
								className: `-me-3 ms-auto h-5 w-1.5 shrink-0 cursor-col-resize rounded-full bg-border outline-none data-focus-visible:bg-focus data-hovered:bg-border-strong data-resizing:bg-accent`
							}) : null]
						})
					}, e.id);
				}),
				We ? (0, Q.jsx)(Ar, {
					width: 56,
					minWidth: 56,
					className: j(Il, Be.head, `w-14 px-2 text-end`),
					children: (0, Q.jsx)(`span`, {
						className: `sr-only`,
						children: p.actionsColumn
					})
				}) : null
			]
		}), (0, Q.jsxs)(Fr, {
			renderEmptyState: Ke,
			dependencies: Ge,
			children: [(0, Q.jsx)(Ue, {
				items: ze,
				dependencies: Ge,
				children: (e) => {
					let t = r?.(e);
					return (0, Q.jsxs)(zr, {
						id: n(e),
						...t ? { textValue: t } : {},
						className: w ? Rl : Ll,
						children: [
							W ? (0, Q.jsx)(Hr, {
								className: j(zl, Be.cell, `w-12 px-3`, Je(`checkbox`, `z-1 bg-inherit`)),
								children: (0, Q.jsx)(gt, { label: a })
							}) : null,
							ve.map((t) => (0, Q.jsx)(Hr, {
								className: j(zl, Be.cell, Ml[Vl(t)], t.id === H && `font-medium`, t.id === H && Je(`first`, `z-1 bg-inherit`), w && `truncate`),
								children: Ul(t, e)
							}, t.id)),
							We && b && He ? (0, Q.jsx)(Hr, {
								className: j(zl, `w-14 px-2 py-0 text-end`),
								children: (0, Q.jsx)(pl, {
									actions: b(e),
									label: He(t ?? String(n(e))),
									container: O
								})
							}) : null
						]
					});
				}
			}), u && Re ? (0, Q.jsx)(Yr, {
				onLoadMore: u,
				isLoading: d,
				className: `[&>td]:border-t [&>td]:border-border`,
				children: (0, Q.jsxs)(`output`, {
					className: `flex items-center justify-center gap-2 py-3 text-caption text-muted`,
					children: [(0, Q.jsx)(N, {
						name: `status.loading`,
						"aria-hidden": `true`,
						className: j(`size-4`, _t)
					}), (0, Q.jsx)(`span`, { children: f })]
				})
			}) : null]
		})]
	}), Xe = j(w ? `relative max-w-full overscroll-contain rounded-lg border border-border bg-surface flex flex-col overflow-hidden` : `sk-table-scroll__box`, k), Ze = w ? (0, Q.jsx)(Mi, {
		layout: bi,
		layoutOptions: qe,
		children: Ye
	}) : Ye;
	return (0, Q.jsxs)(`div`, {
		ref: Oe,
		"data-density": R.density,
		className: `flex min-w-0 flex-col gap-3`,
		children: [
			(0, Q.jsx)(sl, {
				labels: p,
				state: R,
				facets: ye,
				columns: U,
				onState: ne,
				onExport: p.exportCsv ? Fe : void 0,
				container: O
			}),
			x && W && p.selected && p.bulkActions ? (0, Q.jsx)(he, {
				count: Te,
				countLabel: p.selected,
				"aria-label": p.bulkActions,
				...p.clearSelection ? {
					onClear: we,
					clearLabel: p.clearSelection
				} : {},
				children: x(Ee)
			}) : null,
			p.results && (R.search || Object.keys(R.filters).length > 0) ? (0, Q.jsx)(`span`, {
				className: `sr-only`,
				"aria-live": `polite`,
				children: p.results(V)
			}) : null,
			!w && p.scrollHint && Ae ? (0, Q.jsx)(`p`, {
				...Ae,
				children: p.scrollHint
			}) : null,
			w ? I ? (0, Q.jsx)(mr, {
				...oe,
				className: Xe,
				children: Ze
			}) : (0, Q.jsx)(`div`, {
				className: Xe,
				children: Ze
			}) : (0, Q.jsx)(`div`, {
				className: `sk-table-scroll`,
				...K,
				children: I ? (0, Q.jsx)(mr, {
					ref: ke,
					...oe,
					className: Xe,
					children: Ze
				}) : (0, Q.jsx)(`div`, {
					ref: ke,
					className: Xe,
					children: Ze
				})
			}),
			F ? (0, Q.jsx)(ll, {
				labels: p,
				page: ge,
				pageSize: R.pageSize,
				total: V,
				sizes: y,
				onState: ne,
				container: O
			}) : null
		]
	});
}
var ql = {
	inline: {
		list: `flex flex-col`,
		group: `grid gap-0.5 py-2 @md:grid-cols-[minmax(8rem,1fr)_minmax(0,2fr)] @md:gap-4`
	},
	stacked: {
		list: `flex flex-col`,
		group: `flex flex-col gap-0.5 py-2`
	},
	columns: {
		list: `grid gap-x-6 gap-y-1 @md:grid-cols-2 @3xl:grid-cols-3`,
		group: `flex flex-col gap-0.5 py-2`
	}
};
function Jl(e) {
	return e == null || e === ``;
}
function Yl({ items: e, layout: t = `inline`, emptyValue: n, divided: r = !1, className: i, ...a }) {
	return (0, Q.jsx)(`dl`, {
		...a,
		className: j(`@container min-w-0 text-body`, ql[t].list, r && t !== `columns` && `divide-y divide-border`, i),
		children: e.map((e, r) => (0, Q.jsxs)(`div`, {
			className: j(`min-w-0`, ql[t].group),
			children: [(0, Q.jsx)(`dt`, {
				className: `text-caption font-medium text-muted [overflow-wrap:anywhere]`,
				children: e.label
			}), (0, Q.jsxs)(`dd`, {
				className: `min-w-0 text-fg [overflow-wrap:anywhere]`,
				children: [Jl(e.value) ? (0, Q.jsx)(`span`, {
					className: `text-muted`,
					children: n ?? `—`
				}) : e.value, e.hint ? (0, Q.jsx)(`span`, {
					className: `mt-0.5 block text-caption text-muted`,
					children: e.hint
				}) : null]
			})]
		}, e.id ?? r))
	});
}
var Xl = j(`group/item flex min-w-0 cursor-default items-center gap-3 rounded-md px-3 py-2 transition-colors`, `data-hovered:not-data-selected:bg-hover data-pressed:not-data-selected:bg-hover data-[href]:cursor-pointer`, `data-disabled:cursor-not-allowed data-disabled:opacity-50 data-dragging:opacity-60`, pt, ht);
function Zl({ title: e, textValue: t, description: n, icon: r, meta: i, actions: a, truncate: o = !1, selectLabel: s, dragLabel: c, className: l, ...u }) {
	let d = t ?? (typeof e == `string` ? e : void 0);
	return (0, Q.jsx)(lt, {
		...u,
		...d === void 0 ? {} : { textValue: d },
		className: j(Xl, l),
		children: ({ selectionMode: t, selectionBehavior: l, allowsDragging: u }) => (0, Q.jsxs)(Q.Fragment, { children: [
			u ? (0, Q.jsx)(mt, { label: c }) : null,
			t !== `none` && l === `toggle` ? (0, Q.jsx)(gt, { label: s }) : null,
			r ? (0, Q.jsx)(`span`, {
				className: `flex size-6 shrink-0 items-center justify-center text-muted [&_svg]:size-4`,
				children: r
			}) : null,
			(0, Q.jsxs)(`span`, {
				className: `flex min-w-0 flex-1 flex-col`,
				children: [(0, Q.jsx)(`span`, {
					className: j(`font-medium`, o ? `truncate` : `[overflow-wrap:anywhere]`),
					children: e
				}), n ? (0, Q.jsx)(`span`, {
					className: j(`text-caption text-muted`, o ? `truncate` : `[overflow-wrap:anywhere]`),
					children: n
				}) : null]
			}),
			i ? (0, Q.jsx)(`span`, {
				className: `flex shrink-0 items-center gap-2 text-caption text-muted`,
				children: i
			}) : null,
			a ? (0, Q.jsx)(`span`, {
				className: `flex shrink-0 items-center gap-1`,
				children: a
			}) : null
		] })
	});
}
function Ql(e) {
	let { page: t, ...n } = hl(e), r = Object.fromEntries(Object.entries(n.filters).filter(([, e]) => e.length > 0).map(([e, t]) => [e, t.toSorted()]).toSorted(([e], [t]) => String(e).localeCompare(String(t)))), i = Object.fromEntries(Object.entries(n.widths).toSorted(([e], [t]) => e.localeCompare(t)));
	return JSON.stringify({
		...n,
		filters: r,
		widths: i
	});
}
var $l = j(`inline-flex h-control-sm cursor-pointer items-center gap-1.5 rounded-md border border-transparent px-2.5 text-caption font-medium text-muted transition-colors duration-(--sk-duration-fast)`, `data-hovered:bg-hover data-hovered:text-fg data-selected:border-border data-selected:bg-surface data-selected:text-fg data-selected:shadow-sm`, `forced-colors:data-selected:border-[Highlight]`);
function eu({ nameLabel: e, confirmLabel: t, cancelLabel: n, onSave: r, close: i }) {
	let [a, o] = (0, q.useState)(``), s = (0, q.useCallback)((e) => {
		e.preventDefault();
		let t = a.trim();
		t && (r(t), i());
	}, [
		a,
		r,
		i
	]);
	return (0, Q.jsxs)(Et, {
		onSubmit: s,
		className: `flex w-64 max-w-full flex-col gap-3`,
		children: [(0, Q.jsx)(kt, {
			label: e,
			value: a,
			onChange: o,
			isRequired: !0,
			autoFocus: !0
		}), (0, Q.jsxs)(`div`, {
			className: `flex justify-end gap-2`,
			children: [n ? (0, Q.jsx)(B, {
				variant: `ghost`,
				size: `sm`,
				onPress: i,
				children: n
			}) : null, (0, Q.jsx)(B, {
				type: `submit`,
				size: `sm`,
				isDisabled: !a.trim(),
				children: t
			})]
		})]
	});
}
function tu({ label: e, views: t, state: n, onApply: r, onSave: i, onRemove: a, saveLabel: o, nameLabel: s, confirmLabel: c, cancelLabel: l, removeLabel: u, container: d, className: f }) {
	let p = (0, q.useMemo)(() => Ql(n), [n]), m = (0, q.useMemo)(() => t.find((e) => Ql(e.state) === p), [t, p]), h = (0, q.useMemo)(() => m ? [m.id] : [], [m]), g = (0, q.useCallback)((e) => {
		let [n] = e === `all` ? [] : [...e], i = t.find((e) => e.id === String(n ?? m?.id));
		i && r(hl(i.state));
	}, [
		t,
		m,
		r
	]), _ = (0, q.useCallback)(() => {
		m && a?.(m.id);
	}, [m, a]), v = (0, q.useMemo)(() => (0, Q.jsxs)(B, {
		variant: `outline`,
		size: `sm`,
		children: [(0, Q.jsx)(N, {
			name: `action.save`,
			"aria-hidden": `true`,
			className: `size-4`
		}), o]
	}), [o]), y = !!(m?.removable && a && u);
	return (0, Q.jsxs)(`div`, {
		className: j(`flex min-w-0 flex-wrap items-center gap-2`, f),
		children: [
			(0, Q.jsx)(Dt, {
				"aria-label": e,
				selectionMode: `single`,
				selectedKeys: h,
				onSelectionChange: g,
				className: `inline-flex max-w-full flex-wrap gap-0.5 rounded-lg border border-border bg-sunken p-0.5`,
				children: t.map((e) => (0, Q.jsx)(Ot, {
					id: e.id,
					className: $l,
					children: e.name
				}, e.id))
			}),
			y && m && u ? (0, Q.jsx)(pe, {
				label: u(m.name),
				variant: `ghost`,
				size: `sm`,
				tooltip: !1,
				onPress: _,
				children: (0, Q.jsx)(N, {
					name: `action.delete`,
					"aria-hidden": `true`,
					className: `size-4`
				})
			}) : null,
			i && o && s ? (0, Q.jsx)(Tt, {
				label: o,
				placement: `bottom start`,
				container: d ?? null,
				trigger: v,
				children: (e) => (0, Q.jsx)(eu, {
					nameLabel: s,
					confirmLabel: c ?? o,
					cancelLabel: l,
					onSave: i,
					close: e
				})
			}) : null
		]
	});
}
var nu = `sk-saved-views`, ru = [];
function iu(e) {
	if (!e || typeof window > `u`) return `[]`;
	try {
		return window.localStorage.getItem(e) ?? `[]`;
	} catch {
		return `[]`;
	}
}
function au(e) {
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? t.filter((e) => typeof e == `object` && !!e && typeof e.id == `string` && typeof e.name == `string` && typeof e.state == `object`) : ru;
	} catch {
		return ru;
	}
}
function ou(e) {
	return window.addEventListener(`storage`, e), window.addEventListener(nu, e), () => {
		window.removeEventListener(`storage`, e), window.removeEventListener(nu, e);
	};
}
function su({ storageKey: e, defaults: t = ru } = {}) {
	let [n, r] = (0, q.useState)(ru), i = (0, q.useSyncExternalStore)(ou, () => iu(e), () => `[]`), a = (0, q.useMemo)(() => e ? au(i) : n, [
		e,
		i,
		n
	]), o = (0, q.useCallback)((t) => {
		if (!e) r(t);
		else {
			try {
				window.localStorage.setItem(e, JSON.stringify(t));
			} catch {
				r(t);
			}
			window.dispatchEvent(new Event(nu));
		}
	}, [e]), s = (0, q.useCallback)((e, t) => {
		let { page: n, ...r } = t, i = {
			id: `view-${Date.now().toString(36)}`,
			name: e,
			state: r,
			removable: !0
		};
		return o([...a, i]), i;
	}, [a, o]), c = (0, q.useCallback)((e) => o(a.filter((t) => t.id !== e)), [a, o]);
	return {
		views: (0, q.useMemo)(() => [...t, ...a], [t, a]),
		save: s,
		remove: c
	};
}
function cu(e, t, n, r, i) {
	let a = new Set(t);
	if (a.has(n)) return [...e];
	let o = e.filter((e) => a.has(i(e))), s = e.filter((e) => !a.has(i(e))), c = s.findIndex((e) => i(e) === n);
	if (c < 0 || o.length === 0) return [...e];
	let l = r === `before` ? c : c + 1;
	return [
		...s.slice(0, l),
		...o,
		...s.slice(l)
	];
}
function lu(e, t, n, r) {
	let i = e.findIndex((e) => r(e) === t), a = n === `up` ? i - 1 : i + 1;
	if (i < 0 || a < 0 || a >= e.length) return [...e];
	let o = [...e], s = o[i];
	return o[i] = o[a], o[a] = s, o;
}
function uu(e, t, n = null, r = 1) {
	for (let [i, a] of e.entries()) {
		if (a.id === t) return {
			parent: n,
			siblings: e,
			index: i,
			depth: r
		};
		let o = a.children ? uu(a.children, t, a, r + 1) : null;
		if (o) return o;
	}
	return null;
}
function du(e, t) {
	let n = uu(e, t);
	return n ? n.siblings[n.index] ?? null : null;
}
function fu(e, t, n) {
	let r = du(e, t);
	return r ? r.id === n || du(r.children ?? [], n) !== null : !1;
}
function pu(e, t) {
	return {
		...e,
		children: t
	};
}
function mu(e, t, n) {
	let r = [];
	for (let i of e) t.has(i.id) ? n.push(i) : r.push(i.children ? pu(i, mu(i.children, t, n)) : i);
	return r;
}
function hu(e, t, n, r) {
	let i = [], a = !1;
	for (let o of e) if (!a && o.id === n) a = !0, r === `before` ? i.push(...t, o) : r === `after` ? i.push(o, ...t) : i.push(pu(o, [...o.children ?? [], ...t]));
	else {
		if (!a && o.children) {
			let e = hu(o.children, t, n, r);
			if (e.done) {
				a = !0, i.push(pu(o, e.tree));
				continue;
			}
		}
		i.push(o);
	}
	return {
		tree: i,
		done: a
	};
}
function gu(e, t, n, r) {
	let i = new Set(t);
	if ([...i].some((t) => fu(e, t, n))) return [...e];
	let a = [], o = mu(e, i, a);
	if (a.length === 0) return [...e];
	let s = hu(o, a, n, r);
	return s.done ? s.tree : [...e];
}
function _u(e, t, n) {
	let r = uu(e, t);
	if (!r) return [...e];
	let { siblings: i, index: a, parent: o } = r;
	if (n === `up` || n === `down`) {
		let r = i[n === `up` ? a - 1 : a + 1];
		return r ? gu(e, [t], r.id, n === `up` ? `before` : `after`) : [...e];
	}
	if (n === `indent`) {
		let n = i[a - 1];
		return n ? gu(e, [t], n.id, `on`) : [...e];
	}
	return o ? gu(e, [t], o.id, `after`) : [...e];
}
function vu(e, t, n) {
	let r = uu(e, t);
	return r ? n === `up` || n === `indent` ? r.index > 0 : n === `down` ? r.index < r.siblings.length - 1 : r.parent !== null : !1;
}
function yu({ item: e, itemKey: t, text: n, index: r, total: i, labels: a, nudges: o, isDisabled: s, onNudge: c, selectLabel: l, description: u, icon: d, meta: f, actions: p }) {
	let m = (0, q.useCallback)((t) => c(e, t), [c, e]), h = (0, q.useMemo)(() => o || p ? (0, Q.jsxs)(Q.Fragment, { children: [p?.(e), o && a.moveUp && a.moveDown ? (0, Q.jsx)(Mt, {
		previousLabel: a.moveUp(n),
		nextLabel: a.moveDown(n),
		isFirst: r === 0,
		isLast: r === i - 1,
		isDisabled: s,
		onMove: m
	}) : null] }) : null, [
		o,
		p,
		e,
		a,
		n,
		r,
		i,
		s,
		m
	]);
	return (0, Q.jsx)(Zl, {
		id: t,
		title: n,
		textValue: n,
		dragLabel: a.drag(n),
		...l === void 0 ? {} : { selectLabel: l },
		...u ? { description: u(e) } : {},
		...d ? { icon: d(e) } : {},
		...f ? { meta: f(e) } : {},
		...h ? { actions: h } : {}
	});
}
var bu = `mx-2 h-0.5 rounded-full outline-hidden data-drop-target:bg-accent forced-colors:data-drop-target:bg-[Highlight]`;
function xu({ label: e, items: t, getKey: n, getText: r, onReorder: a, labels: o, description: s, icon: c, meta: l, actions: u, selectionMode: d = `none`, selectedKeys: f, onSelectionChange: p, selectLabel: m, isDisabled: h = !1, bordered: g = !0, emptyState: _, isLoading: v, loadingLabel: y, error: b, className: x }) {
	let [S, C] = (0, q.useState)(``), w = (0, q.useMemo)(() => new Map(t.map((e) => [n(e), e])), [t, n]), T = (0, q.useMemo)(() => ({
		getItems: (e) => [...e].map((e) => {
			let t = w.get(e);
			return { "text/plain": t ? r(t) : String(e) };
		}),
		onReorder: (e) => {
			e.target.dropPosition !== `on` && a(cu(t, e.keys, e.target.key, e.target.dropPosition, n));
		},
		renderDropIndicator: (e) => (0, Q.jsx)(i, {
			target: e,
			className: bu
		}),
		isDisabled: h
	}), [
		w,
		r,
		a,
		t,
		n,
		h
	]), { dragAndDropHooks: E } = ue(T), D = (0, q.useCallback)((e, i) => {
		let s = n(e), c = lu(t, s, i === `previous` ? `up` : `down`, n);
		if (a(c), o.moved) {
			let t = c.findIndex((e) => n(e) === s) + 1;
			C(o.moved(r(e), t, c.length));
		}
	}, [
		t,
		n,
		r,
		a,
		o
	]), O = !!(o.moveUp && o.moveDown), k = (0, q.useMemo)(() => [
		t,
		O,
		h,
		o
	], [
		t,
		O,
		h,
		o
	]);
	return (0, Q.jsxs)(`div`, {
		className: `flex min-w-0 flex-col`,
		children: [(0, Q.jsx)(jt, {
			"aria-label": e,
			items: t,
			dependencies: k,
			dragAndDropHooks: E,
			selectionMode: d,
			...f === void 0 ? {} : { selectedKeys: f },
			...p ? { onSelectionChange: p } : {},
			bordered: g,
			..._ === void 0 ? {} : { emptyState: _ },
			...v === void 0 ? {} : { isLoading: v },
			...y === void 0 ? {} : { loadingLabel: y },
			...b === void 0 ? {} : { error: b },
			...x === void 0 ? {} : { className: x },
			children: (e) => (0, Q.jsx)(yu, {
				item: e,
				itemKey: n(e),
				text: r(e),
				index: t.indexOf(e),
				total: t.length,
				labels: o,
				nudges: O,
				isDisabled: h,
				onNudge: D,
				selectLabel: m,
				description: s,
				icon: c,
				meta: l,
				actions: u
			}, n(e))
		}), (0, Q.jsx)(`span`, {
			className: `sr-only`,
			"aria-live": `polite`,
			children: S
		})]
	});
}
var Su = j(`group/row cursor-default rounded-md transition-colors`, `data-hovered:not-data-selected:bg-hover data-pressed:not-data-selected:bg-hover data-[href]:cursor-pointer`, `data-disabled:cursor-not-allowed data-disabled:opacity-50 data-dragging:opacity-60`, pt, ht);
function $({ title: e, textValue: t, icon: n, expandedIcon: r, meta: i, actions: a, children: o, truncate: s = !0, selectLabel: c, dragLabel: l, className: u, ...d }) {
	let f = t ?? (typeof e == `string` ? e : ``);
	return (0, Q.jsxs)(ze, {
		...d,
		textValue: f,
		className: j(Su, u),
		children: [(0, Q.jsx)(Be, { children: ({ hasChildItems: t, isExpanded: o, selectionMode: u, selectionBehavior: d, allowsDragging: f }) => (0, Q.jsxs)(`div`, {
			className: `flex min-h-control-sm min-w-0 items-center gap-1 py-0.5 ps-[calc(min(var(--tree-item-level,1)_-_1,8)*1.25rem)] pe-1`,
			children: [
				f ? (0, Q.jsx)(mt, { label: l }) : null,
				t ? (0, Q.jsx)(le, {
					slot: `chevron`,
					className: `inline-grid size-6 shrink-0 cursor-default place-items-center rounded-sm text-muted outline-hidden data-hovered:bg-hover data-hovered:text-fg`,
					children: (0, Q.jsx)(N, {
						name: `chevron.right`,
						"aria-hidden": `true`,
						className: j(`size-4 transition-transform duration-(--sk-duration-fast) motion-reduce:transition-none rtl:-scale-x-100`, o && `rotate-90`)
					})
				}) : (0, Q.jsx)(`span`, {
					"aria-hidden": `true`,
					className: `size-6 shrink-0`
				}),
				u !== `none` && d === `toggle` ? (0, Q.jsx)(gt, { label: c }) : null,
				n ? (0, Q.jsx)(`span`, {
					className: `flex size-5 shrink-0 items-center justify-center text-muted [&_svg]:size-4`,
					children: o && r ? r : n
				}) : null,
				(0, Q.jsx)(`span`, {
					className: j(`min-w-0 flex-1`, s ? `truncate` : `[overflow-wrap:anywhere]`),
					children: e
				}),
				i ? (0, Q.jsx)(`span`, {
					className: `flex shrink-0 items-center gap-1.5 text-caption text-muted`,
					children: i
				}) : null,
				a ? (0, Q.jsx)(`span`, {
					className: `flex shrink-0 items-center gap-1`,
					children: a
				}) : null
			]
		}) }), o]
	});
}
var Cu = [
	`up`,
	`down`,
	`indent`,
	`outdent`
], wu = {
	up: (0, Q.jsx)(N, {
		name: `arrow.up`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	down: (0, Q.jsx)(N, {
		name: `arrow.down`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	indent: (0, Q.jsx)(N, {
		name: `chevron.right`,
		"aria-hidden": `true`,
		className: `size-4 rtl:-scale-x-100`
	}),
	outdent: (0, Q.jsx)(N, {
		name: `chevron.left`,
		"aria-hidden": `true`,
		className: `size-4 rtl:-scale-x-100`
	})
}, Tu = {
	up: `moveUp`,
	down: `moveDown`,
	indent: `indent`,
	outdent: `outdent`
}, Eu = `inline-grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm text-muted outline-hidden data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50`;
function Du({ label: e, usable: t, available: n, labels: r, onStep: i, isDisabled: a, container: o }) {
	let s = (0, q.useMemo)(() => t.filter((e) => !n.includes(e)), [t, n]), c = (0, q.useCallback)((e) => i(String(e)), [i]), l = (0, q.useMemo)(() => (0, Q.jsx)(le, {
		"aria-label": e,
		isDisabled: a || n.length === 0,
		className: Eu,
		children: (0, Q.jsx)(N, {
			name: `action.more`,
			"aria-hidden": `true`,
			className: `size-4`
		})
	}), [
		e,
		a,
		n.length
	]);
	return (0, Q.jsx)(St, {
		trigger: l,
		onAction: c,
		disabledKeys: s,
		container: o ?? null,
		children: t.map((e) => (0, Q.jsx)(Ct, {
			id: e,
			textValue: r[Tu[e]] ?? e,
			icon: wu[e],
			children: r[Tu[e]]
		}, e))
	});
}
function Ou({ node: e, row: t }) {
	let { items: n, getText: r, labels: i, icon: a, expandedIcon: o, meta: s, usable: c, hasMenu: l, isDisabled: u, container: d, step: f } = t, p = r(e), m = (0, q.useMemo)(() => c.filter((t) => vu(n, e.id, t)), [
		c,
		n,
		e.id
	]), h = (0, q.useCallback)((t) => f(e, t), [f, e]), g = (0, q.useMemo)(() => l && i.move ? (0, Q.jsx)(Du, {
		label: i.move(p),
		usable: c,
		available: m,
		labels: i,
		onStep: h,
		isDisabled: u,
		container: d
	}) : null, [
		l,
		i,
		p,
		c,
		m,
		h,
		u,
		d
	]);
	return (0, Q.jsx)($, {
		id: e.id,
		title: p,
		textValue: p,
		dragLabel: i.drag(p),
		...a ? { icon: a(e) } : {},
		...o ? { expandedIcon: o(e) } : {},
		...s ? { meta: s(e) } : {},
		...g ? { actions: g } : {},
		children: e.children?.map((e) => (0, Q.jsx)(Ou, {
			node: e,
			row: t
		}, e.id))
	});
}
function ku({ label: e, items: t, getText: n, onChange: r, labels: a, icon: o, expandedIcon: s, meta: c, allowNesting: l = !0, expandedKeys: u, defaultExpandedKeys: d, onExpandedChange: f, selectionMode: p = `none`, selectedKeys: m, onSelectionChange: h, isDisabled: g = !1, bordered: _ = !0, container: v, emptyState: y, isLoading: b, loadingLabel: x, error: S, className: C }) {
	let [w, T] = (0, q.useState)(``), [E, D] = (0, q.useState)(() => new Set(d ?? [])), O = (0, q.useMemo)(() => u === void 0 ? E : new Set(u), [u, E]), k = (0, q.useCallback)((e) => {
		D(e), f?.(e);
	}, [f]), A = (0, q.useCallback)((e) => {
		O.has(e) || k(new Set([...O, e]));
	}, [O, k]), j = (0, q.useCallback)((e, t) => {
		if (!a.moved) return;
		let r = uu(e, t), i = r?.siblings[r.index];
		r && i && T(a.moved(n(i), {
			parent: r.parent ? n(r.parent) : null,
			position: r.index + 1,
			total: r.siblings.length
		}));
	}, [a, n]), M = (0, q.useRef)(new Set()), N = (0, q.useMemo)(() => ({
		getItems: (e) => [...e].map((e) => {
			let r = du(t, e);
			return { "text/plain": r ? n(r) : String(e) };
		}),
		onDragStart: (e) => {
			M.current = new Set(e.keys);
		},
		onDragEnd: () => {
			M.current = new Set();
		},
		getDropOperation: (e, n, r) => {
			if (e.type !== `item`) return r[0] ?? `move`;
			if (e.dropPosition === `on` && !l) return `cancel`;
			for (let n of M.current) if (fu(t, n, e.key)) return `cancel`;
			return `move`;
		},
		onMove: (e) => {
			let { key: n, dropPosition: i } = e.target;
			if (i === `on` && !l || [...e.keys].some((e) => fu(t, e, n))) return;
			let a = gu(t, e.keys, n, i);
			e.target.dropPosition === `on` && A(e.target.key), r(a);
		},
		renderDropIndicator: (e) => (0, Q.jsx)(i, {
			target: e,
			className: bu
		}),
		isDisabled: g
	}), [
		t,
		n,
		l,
		A,
		r,
		g
	]), { dragAndDropHooks: P } = ue(N), F = (0, q.useCallback)((e, n) => {
		let i = _u(t, e.id, n);
		if (n === `indent`) {
			let t = uu(i, e.id)?.parent;
			t && A(t.id);
		}
		r(i), j(i, e.id);
	}, [
		t,
		A,
		r,
		j
	]), I = (0, q.useMemo)(() => Cu.filter((e) => a[Tu[e]] && (l || e === `up` || e === `down`)), [a, l]), ee = !!a.move && I.length > 0, te = (0, q.useMemo)(() => ({
		items: t,
		getText: n,
		labels: a,
		icon: o,
		expandedIcon: s,
		meta: c,
		usable: I,
		hasMenu: ee,
		isDisabled: g,
		container: v,
		step: F
	}), [
		t,
		n,
		a,
		o,
		s,
		c,
		I,
		ee,
		g,
		v,
		F
	]), L = (0, q.useCallback)((e) => k(new Set(e)), [k]);
	return (0, Q.jsxs)(`div`, {
		className: `flex min-w-0 flex-col`,
		children: [(0, Q.jsx)(Nt, {
			"aria-label": e,
			dragAndDropHooks: P,
			expandedKeys: O,
			onExpandedChange: L,
			selectionMode: p,
			...m === void 0 ? {} : { selectedKeys: m },
			...h ? { onSelectionChange: h } : {},
			bordered: _,
			...y === void 0 ? {} : { emptyState: y },
			...b === void 0 ? {} : { isLoading: b },
			...x === void 0 ? {} : { loadingLabel: x },
			...S === void 0 ? {} : { error: S },
			...C === void 0 ? {} : { className: C },
			children: t.map((e) => (0, Q.jsx)(Ou, {
				node: e,
				row: te
			}, e.id))
		}), (0, Q.jsx)(`span`, {
			className: `sr-only`,
			"aria-live": `polite`,
			children: w
		})]
	});
}
function Au({ children: e, emptyState: t, isLoading: n, loadingLabel: r, error: i, className: a, ...o }) {
	let s = q.Children.toArray(e).length === 0, c = ft({
		emptyState: s ? t : void 0,
		isLoading: n,
		loadingLabel: r,
		error: i
	});
	return c ? (0, Q.jsx)(vt, {
		kind: c.kind,
		className: a,
		children: c.content
	}) : (0, Q.jsx)(`ol`, {
		...o,
		className: j(`flex min-w-0 flex-col text-body text-fg`, a),
		children: e
	});
}
var ju = {
	neutral: `border-border-strong bg-surface text-muted`,
	accent: `border-accent bg-accent-soft text-accent-text`,
	ok: `border-ok bg-ok-soft text-ok`,
	warn: `border-warn bg-warn-soft text-warn`,
	danger: `border-danger bg-danger-soft text-danger`,
	info: `border-info bg-info-soft text-info`
}, Mu = {
	neutral: (0, Q.jsx)(N, {
		name: `status.todo`,
		"aria-hidden": `true`,
		className: `size-2 fill-current`
	}),
	accent: (0, Q.jsx)(N, {
		name: `ai.spark`,
		"aria-hidden": `true`,
		className: `size-3.5`
	}),
	ok: (0, Q.jsx)(N, {
		name: `status.ok`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	warn: (0, Q.jsx)(N, {
		name: `status.warning`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	danger: (0, Q.jsx)(N, {
		name: `status.failed`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	info: (0, Q.jsx)(N, {
		name: `status.info`,
		"aria-hidden": `true`,
		className: `size-4`
	})
};
function Nu({ title: e, dateTime: t, time: n, actor: r, tone: i = `neutral`, toneLabel: a, icon: o, actions: s, children: c, className: l, ...u }) {
	return (0, Q.jsxs)(`li`, {
		...u,
		className: j(`relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 pb-5 last:pb-0`, `before:absolute before:start-[calc(0.875rem-0.5px)] before:top-8 before:bottom-1 before:border-s before:border-border last:before:hidden`, l),
		children: [(0, Q.jsx)(`span`, {
			className: j(`relative grid size-7 place-items-center rounded-full border [&_svg]:shrink-0`, ju[i]),
			children: o ?? Mu[i]
		}), (0, Q.jsxs)(`div`, {
			className: `min-w-0 pt-0.5`,
			children: [
				(0, Q.jsxs)(`div`, {
					className: `flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1`,
					children: [(0, Q.jsxs)(`p`, {
						className: `flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-medium [overflow-wrap:anywhere]`,
						children: [(0, Q.jsx)(`span`, {
							className: `min-w-0`,
							children: e
						}), a ? (0, Q.jsx)(V, {
							tone: i,
							children: a
						}) : null]
					}), n ? (0, Q.jsx)(`time`, {
						...t === void 0 ? {} : { dateTime: t },
						className: `shrink-0 text-caption text-muted tabular-nums`,
						children: n
					}) : null]
				}),
				r ? (0, Q.jsx)(`p`, {
					className: `text-caption text-muted [overflow-wrap:anywhere]`,
					children: r
				}) : null,
				c ? (0, Q.jsx)(`div`, {
					className: `mt-1.5 text-body text-muted [overflow-wrap:anywhere]`,
					children: c
				}) : null,
				s ? (0, Q.jsx)(`div`, {
					className: `mt-2 flex flex-wrap items-center gap-2`,
					children: s
				}) : null
			]
		})]
	});
}
function Pu({ estimatedRowHeight: e = 44, className: t, ...n }) {
	let r = (0, q.useMemo)(() => ({
		estimatedRowHeight: e,
		gap: 2,
		padding: 4
	}), [e]);
	return (0, Q.jsx)(Mi, {
		layout: gi,
		layoutOptions: r,
		children: (0, Q.jsx)(At, {
			...n,
			virtual: !0,
			...t === void 0 ? {} : { className: t }
		})
	});
}
var Fu = e({ default: () => wd }), Iu = [
	{
		id: `rel-142`,
		version: `v1.4.2`,
		project: `Release notes site`,
		status: `shipped`,
		downloads: 1240
	},
	{
		id: `rel-150`,
		version: `v1.5.0`,
		project: `Command line tools for validating accessibility and design tokens`,
		status: `planned`,
		downloads: 86
	},
	{
		id: `rel-143`,
		version: `v1.4.3`,
		project: `Docs`,
		status: `delayed`,
		downloads: 4310
	},
	{
		id: `rel-141`,
		version: `v1.4.1`,
		project: `Design tokens`,
		status: `shipped`,
		downloads: 512
	},
	{
		id: `rel-160`,
		version: `v1.6.0`,
		project: `Component gallery`,
		status: `planned`,
		downloads: 2075
	}
], Lu = new Intl.NumberFormat(`en-GB`), Ru = {
	shipped: {
		tone: `ok`,
		label: `Shipped`
	},
	planned: {
		tone: `warn`,
		label: `Planned`
	},
	delayed: {
		tone: `danger`,
		label: `Delayed`
	}
};
function zu({ status: e }) {
	let { tone: t, label: n } = Ru[e];
	return (0, Q.jsx)(V, {
		tone: t,
		children: n
	});
}
var Bu = [
	{
		id: 1,
		name: `Ada Lovelace`,
		role: `Owner`,
		seats: 12
	},
	{
		id: 2,
		name: `Grace Hopper`,
		role: `Editor`,
		seats: 4
	},
	{
		id: 3,
		name: `Alan Turing`,
		role: `Viewer`,
		seats: 1
	}
], Vu = [
	{
		id: `name`,
		header: `Name`,
		isRowHeader: !0,
		allowsSorting: !0,
		cell: (e) => e.name
	},
	{
		id: `role`,
		header: `Role`,
		allowsSorting: !0,
		cell: (e) => e.role
	},
	{
		id: `seats`,
		header: `Seats`,
		kind: `numeric`,
		allowsSorting: !0,
		cell: (e) => e.seats
	},
	{
		id: `actions`,
		header: `Actions`,
		kind: `actions`,
		hideHeader: !0,
		cell: (e) => (0, Q.jsx)(B, {
			variant: `outline`,
			size: `sm`,
			"aria-label": `Edit ${e.name}`,
			children: `Edit`
		})
	}
];
function Hu(e, t, n) {
	return e.toSorted((e, r) => {
		let i = n(e, t.column), a = n(r, t.column), o = typeof i == `number` && typeof a == `number` ? i - a : String(i).localeCompare(String(a));
		return t.direction === `descending` ? -o : o;
	});
}
function Uu() {
	let [e, t] = (0, q.useState)({
		column: `name`,
		direction: `ascending`
	}), n = (0, q.useMemo)(() => Hu(Bu, e, (e, t) => e[t]), [e]);
	return (0, Q.jsxs)(`div`, {
		className: `flex flex-col gap-6`,
		children: [
			(0, Q.jsx)(bt, {
				caption: `Team members`,
				scrollHint: `Swipe to see more`,
				columns: Vu,
				rows: n,
				rowKey: (e) => e.id,
				sort: e,
				onSortChange: t
			}),
			(0, Q.jsx)(bt, {
				caption: `Team members, stacked on narrow screens`,
				layout: `stack`,
				columns: Vu,
				rows: n,
				rowKey: (e) => e.id,
				sort: e,
				onSortChange: t
			}),
			(0, Q.jsxs)(`div`, {
				className: `grid gap-4 md:grid-cols-3`,
				children: [
					(0, Q.jsx)(bt, {
						caption: `Empty`,
						columns: Vu.slice(0, 2),
						rows: [],
						rowKey: (e) => e.id,
						emptyState: `Nobody has joined yet.`
					}),
					(0, Q.jsx)(bt, {
						caption: `Loading`,
						columns: Vu.slice(0, 2),
						rows: [],
						rowKey: (e) => e.id,
						isLoading: !0,
						loadingLabel: `Loading members`
					}),
					(0, Q.jsx)(bt, {
						caption: `Error`,
						columns: Vu.slice(0, 2),
						rows: [],
						rowKey: (e) => e.id,
						error: `Could not load members. Try again.`
					})
				]
			})
		]
	});
}
var Wu = [
	{
		id: `version`,
		header: `Version`,
		isRowHeader: !0,
		allowsSorting: !0,
		cell: (e) => (0, Q.jsx)(`span`, {
			className: `font-mono`,
			children: e.version
		})
	},
	{
		id: `project`,
		header: `Project`,
		allowsSorting: !0,
		cell: (e) => e.project
	},
	{
		id: `status`,
		header: `Status`,
		cell: (e) => (0, Q.jsx)(zu, { status: e.status })
	},
	{
		id: `downloads`,
		header: `Downloads`,
		kind: `numeric`,
		allowsSorting: !0,
		cell: (e) => Lu.format(e.downloads)
	},
	{
		id: `actions`,
		header: `Actions`,
		kind: `actions`,
		hideHeader: !0,
		cell: (e) => (0, Q.jsx)(B, {
			variant: `ghost`,
			size: `sm`,
			"aria-label": `Download ${e.version}`,
			children: `Download`
		})
	}
];
function Gu() {
	let [e, t] = (0, q.useState)({
		column: `number`,
		direction: `ascending`
	}), [n, r] = (0, q.useState)(Iu), [i, a] = (0, q.useState)(new Set([`inv-1044`])), o = (0, q.useMemo)(() => Hu(n, {
		column: String(e.column),
		direction: e.direction
	}, (e, t) => e[t]), [n, e]), s = i === `all` ? n.length : i.size, c = i === `all` ? new Set(n.map((e) => e.id)) : i;
	return (0, Q.jsxs)(`div`, {
		className: `flex flex-col gap-3`,
		children: [(0, Q.jsxs)(he, {
			"aria-label": `Actions for selected releases`,
			count: s,
			countLabel: (e) => e === 0 ? `No releases selected` : e === 1 ? `1 release selected` : `${e} releases selected`,
			onClear: () => a(new Set()),
			clearLabel: `Clear selection`,
			children: [(0, Q.jsx)(B, {
				variant: `outline`,
				size: `sm`,
				children: `Send reminder`
			}), (0, Q.jsx)(B, {
				variant: `danger`,
				size: `sm`,
				onPress: () => {
					r((e) => e.filter((e) => !c.has(e.id))), a(new Set());
				},
				children: `Delete`
			})]
		}), (0, Q.jsx)(Kl, {
			"aria-label": `Releases`,
			className: `max-h-72`,
			tableClassName: `min-w-[640px]`,
			columns: Wu,
			items: o,
			rowKey: (e) => e.id,
			rowTextValue: (e) => `${e.version} ${e.project}`,
			selectionMode: `multiple`,
			selectedKeys: i,
			onSelectionChange: a,
			sortDescriptor: e,
			onSortChange: t,
			emptyState: (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(`p`, {
				className: `font-medium text-fg`,
				children: `No releases left`
			}), (0, Q.jsx)(B, {
				variant: `outline`,
				size: `sm`,
				className: `mt-2`,
				onPress: () => r(Iu),
				children: `Restore the examples`
			})] })
		})]
	});
}
var Ku = {
	en: {
		topics: [
			`Release notes`,
			`Field guide`,
			`Design review`,
			`Accessibility audit`,
			`Migration plan`,
			`Weekly digest`,
			`Case study`,
			`Team update`
		],
		subjects: [
			`the editor`,
			`search`,
			`the newsletter`,
			`dark mode`,
			`keyboard paths`,
			`the media library`,
			`exports`,
			`the mobile app`
		],
		sections: {
			news: `News`,
			guides: `Guides`,
			product: `Product`,
			community: `Community`
		},
		statuses: {
			published: `Published`,
			draft: `Draft`,
			scheduled: `Scheduled`,
			archived: `Archived`
		}
	},
	pl: {
		topics: [
			`Informacje o wydaniu`,
			`Przewodnik`,
			`Przegląd projektu`,
			`Audyt dostępności`,
			`Plan migracji`,
			`Przegląd tygodnia`,
			`Studium przypadku`,
			`Wieści z zespołu`
		],
		subjects: [
			`edytora`,
			`wyszukiwania`,
			`newslettera`,
			`motywu nocnego`,
			`ścieżek klawiatury`,
			`biblioteki mediów`,
			`eksportu`,
			`aplikacji mobilnej`
		],
		sections: {
			news: `Aktualności`,
			guides: `Przewodniki`,
			product: `Produkt`,
			community: `Społeczność`
		},
		statuses: {
			published: `Opublikowany`,
			draft: `Szkic`,
			scheduled: `Zaplanowany`,
			archived: `W archiwum`
		}
	}
}, qu = [
	`Ada Lovelace`,
	`Grace Hopper`,
	`Alan Turing`,
	`Zofia Kowalczyk`,
	`Łukasz Żółkiewski`,
	`Hedy Lamarr`,
	`Małgorzata Ślęzak`,
	`Katherine Johnson`
], Ju = [
	`/media/ui-dialog-poster.webp`,
	`/media/ui-themes-poster.webp`,
	`/media/ui-toasts-poster.webp`,
	`/media/ui-command-palette-poster.webp`,
	`/media/ui-form-validation-poster.webp`
], Yu = [
	`news`,
	`guides`,
	`product`,
	`community`
], Xu = [
	`published`,
	`draft`,
	`scheduled`,
	`archived`
], Zu = {
	published: `ok`,
	draft: `neutral`,
	scheduled: `info`,
	archived: `warn`
};
function Qu(e, t = 2e3) {
	let n = Ku[e], r = 42, i = () => (r = (r * 1103515245 + 12345) % 2147483648, r / 2147483648), a = (e) => e[Math.floor(i() * e.length)], o = Date.UTC(2026, 10, 14);
	return Array.from({ length: t }, (e, t) => {
		let r = a(Xu);
		return {
			id: `post-${10001 + t}`,
			title: `${a(n.topics)}: ${a(n.subjects)} #${10001 + t}`,
			image: a(Ju),
			author: a(qu),
			section: a(Yu),
			status: r,
			words: 300 + Math.floor(i() * 2700),
			views: r === `draft` ? 0 : Math.floor(i() * i() * 48e3),
			updated: new Date(o - Math.floor(i() * 400) * 864e5)
		};
	});
}
var $u = {
	en: {
		label: `Posts`,
		source: `Data source`,
		client: `In the browser`,
		server: `From a server`,
		show: `Show`,
		rows: `Rows`,
		loading: `Loading`,
		empty: `Empty`,
		error: `Error`,
		columns: {
			title: `Title`,
			image: `Picture`,
			author: `Author`,
			section: `Section`,
			status: `Status`,
			words: `Words`,
			views: `Views`,
			updated: `Updated`
		},
		labels: {
			search: `Search posts`,
			searchPlaceholder: `Search posts`,
			facet: (e) => e,
			removeFilter: (e, t) => `Remove the filter ${e}: ${t}`,
			clearFilters: `Clear filters`,
			columns: `Columns`,
			moveColumnUp: (e) => `Move ${e} up`,
			moveColumnDown: (e) => `Move ${e} down`,
			density: `Row density`,
			comfortable: `Comfortable`,
			compact: `Compact`,
			exportCsv: `Export CSV`,
			scrollHint: `Swipe to see more`,
			rowActions: (e) => `Actions for ${e}`,
			actionsColumn: `Actions`,
			sortPosition: (e, t) => `sorted ${e === 2 ? `second` : `${e}th`}, ${t}`,
			resizeColumn: (e) => `Resize the ${e} column`,
			selected: (e) => e === 0 ? `No posts selected` : `${e.toLocaleString(`en`)} selected`,
			bulkActions: `Actions for selected posts`,
			clearSelection: `Clear selection`,
			range: (e, t, n) => `${e.toLocaleString(`en`)}–${t.toLocaleString(`en`)} of ${n.toLocaleString(`en`)}`,
			pageSize: `Rows per page`,
			pageSizeOption: (e) => e >= 2e3 ? `All` : String(e),
			pagination: `Pages of posts`,
			previous: `Previous page`,
			next: `Next page`,
			page: (e) => `Page ${e}`,
			pageStatus: (e, t) => `Page ${e} of ${t}`,
			results: (e) => `${e.toLocaleString(`en`)} posts match`
		},
		selectAll: `Select all posts`,
		loadingLabel: `Loading posts`,
		emptyTitle: `No posts match.`,
		emptyAction: `Clear the search and filters`,
		errorText: `Could not load posts.`,
		retry: `Try again`,
		open: `Open`,
		duplicate: `Duplicate`,
		remove: `Delete`,
		publish: `Publish`,
		archive: `Archive`,
		views: {
			label: `Views`,
			all: `All posts`,
			drafts: `Drafts`,
			popular: `Most viewed`,
			save: `Save view`,
			name: `View name`,
			cancel: `Cancel`,
			remove: (e) => `Delete the view ${e}`
		}
	},
	pl: {
		label: `Wpisy`,
		source: `Źródło danych`,
		client: `W przeglądarce`,
		server: `Z serwera`,
		show: `Pokaż`,
		rows: `Wiersze`,
		loading: `Ładowanie`,
		empty: `Pusto`,
		error: `Błąd`,
		columns: {
			title: `Tytuł`,
			image: `Obraz`,
			author: `Autor`,
			section: `Dział`,
			status: `Stan`,
			words: `Słowa`,
			views: `Odsłony`,
			updated: `Zmieniono`
		},
		labels: {
			search: `Szukaj wpisów`,
			searchPlaceholder: `Szukaj wpisów`,
			facet: (e) => e,
			removeFilter: (e, t) => `Usuń filtr ${e}: ${t}`,
			clearFilters: `Wyczyść filtry`,
			columns: `Kolumny`,
			moveColumnUp: (e) => `Przesuń ${e} wyżej`,
			moveColumnDown: (e) => `Przesuń ${e} niżej`,
			density: `Gęstość wierszy`,
			comfortable: `Wygodna`,
			compact: `Zwarta`,
			exportCsv: `Eksportuj CSV`,
			scrollHint: `Przesuń, aby zobaczyć więcej`,
			rowActions: (e) => `Akcje dla: ${e}`,
			actionsColumn: `Akcje`,
			sortPosition: (e, t) => `sortowanie ${e}., ${t === `ascending` ? `rosnąco` : `malejąco`}`,
			resizeColumn: (e) => `Zmień szerokość kolumny ${e}`,
			selected: (e) => e === 0 ? `Nie zaznaczono wpisów` : `Zaznaczono: ${e.toLocaleString(`pl`)}`,
			bulkActions: `Akcje dla zaznaczonych wpisów`,
			clearSelection: `Wyczyść zaznaczenie`,
			range: (e, t, n) => `${e.toLocaleString(`pl`)}–${t.toLocaleString(`pl`)} z ${n.toLocaleString(`pl`)}`,
			pageSize: `Wierszy na stronę`,
			pageSizeOption: (e) => e >= 2e3 ? `Wszystkie` : String(e),
			pagination: `Strony wpisów`,
			previous: `Poprzednia strona`,
			next: `Następna strona`,
			page: (e) => `Strona ${e}`,
			pageStatus: (e, t) => `Strona ${e} z ${t}`,
			results: (e) => `Pasujące wpisy: ${e.toLocaleString(`pl`)}`
		},
		selectAll: `Zaznacz wszystkie wpisy`,
		loadingLabel: `Ładowanie wpisów`,
		emptyTitle: `Żaden wpis nie pasuje.`,
		emptyAction: `Wyczyść wyszukiwanie i filtry`,
		errorText: `Nie udało się wczytać wpisów.`,
		retry: `Spróbuj ponownie`,
		open: `Otwórz`,
		duplicate: `Duplikuj`,
		remove: `Usuń`,
		publish: `Opublikuj`,
		archive: `Przenieś do archiwum`,
		views: {
			label: `Widoki`,
			all: `Wszystkie wpisy`,
			drafts: `Szkice`,
			popular: `Najczęściej czytane`,
			save: `Zapisz widok`,
			name: `Nazwa widoku`,
			cancel: `Anuluj`,
			remove: (e) => `Usuń widok ${e}`
		}
	}
}, ed = [
	25,
	50,
	100,
	2e3
];
function td(e, t, n) {
	let [r, i] = (0, q.useState)(null);
	return (0, q.useEffect)(() => {
		if (!n) return;
		let r = !0, a = setTimeout(() => {
			let n = t.search.trim().toLowerCase(), a = e.filter((e) => (!n || `${e.title} ${e.author}`.toLowerCase().includes(n)) && Object.entries(t.filters).every(([t, n]) => n.length === 0 || n.includes(String(e[t]))));
			for (let e of t.sorting.toReversed()) a = a.toSorted((t, n) => {
				let r = t[e.id], i = n[e.id], a = r < i ? -1 : +(r > i);
				return e.desc ? -a : a;
			});
			r && i({
				rows: a.slice(t.page * t.pageSize, (t.page + 1) * t.pageSize),
				total: a.length,
				asked: t
			});
		}, 450);
		return () => {
			r = !1, clearTimeout(a);
		};
	}, [
		e,
		t,
		n
	]), {
		page: r,
		isLoading: n && r?.asked !== t
	};
}
function nd(e) {
	return function() {
		return (0, Q.jsxs)(Q.Fragment, { children: [
			(0, Q.jsx)(B, {
				size: `sm`,
				variant: `outline`,
				children: e.publish
			}),
			(0, Q.jsx)(B, {
				size: `sm`,
				variant: `outline`,
				children: e.archive
			}),
			(0, Q.jsx)(B, {
				size: `sm`,
				variant: `danger`,
				children: e.remove
			})
		] });
	};
}
function rd() {
	let e = (0, q.useContext)(fe) === `pl` ? `pl` : `en`, t = $u[e], n = Ku[e], r = (0, q.useMemo)(() => Qu(e), [e]), [i, a] = (0, q.useState)(`client`), [o, s] = (0, q.useState)(`rows`), [c, l] = (0, q.useState)(new Set()), [u, d] = (0, q.useState)(null), f = El({
		prefix: `posts.`,
		defaults: { pageSize: 25 }
	}), [p, m] = (0, q.useState)(() => hl({ pageSize: 25 })), h = i === `client` ? f.state : p, g = i === `client` ? f.onStateChange : m, _ = td(r, p, i === `server`), v = su({
		storageKey: `sk-gallery-post-views`,
		defaults: (0, q.useMemo)(() => [
			{
				id: `all`,
				name: t.views.all,
				state: { pageSize: 25 }
			},
			{
				id: `drafts`,
				name: t.views.drafts,
				state: {
					pageSize: 25,
					filters: { status: [`draft`] }
				}
			},
			{
				id: `popular`,
				name: t.views.popular,
				state: {
					pageSize: 25,
					sorting: [{
						id: `views`,
						desc: !0
					}]
				}
			}
		], [t])
	}), y = (0, q.useMemo)(() => [
		{
			id: `image`,
			header: t.columns.image,
			thumbnail: (e) => ({ src: e.image }),
			hideHeader: !0,
			width: 72,
			allowsSorting: !1
		},
		{
			id: `title`,
			header: t.columns.title,
			value: (e) => e.title,
			isRowHeader: !0,
			width: 320,
			canHide: !1
		},
		{
			id: `author`,
			header: t.columns.author,
			value: (e) => e.author,
			width: 180
		},
		{
			id: `section`,
			header: t.columns.section,
			value: (e) => e.section,
			cell: (e) => n.sections[e.section],
			csv: (e) => n.sections[e.section],
			facet: {
				label: (e) => n.sections[e] ?? e,
				options: Yu.map((e) => ({
					value: e,
					label: n.sections[e]
				}))
			},
			width: 140
		},
		{
			id: `status`,
			header: t.columns.status,
			value: (e) => e.status,
			badge: (e) => ({
				label: n.statuses[e.status],
				tone: Zu[e.status]
			}),
			csv: (e) => n.statuses[e.status],
			facet: {
				label: (e) => n.statuses[e] ?? e,
				options: Xu.map((e) => ({
					value: e,
					label: n.statuses[e]
				}))
			},
			width: 150
		},
		{
			id: `words`,
			header: t.columns.words,
			value: (e) => e.words,
			type: `number`,
			width: 110
		},
		{
			id: `views`,
			header: t.columns.views,
			value: (e) => e.views,
			type: `number`,
			width: 110
		},
		{
			id: `updated`,
			header: t.columns.updated,
			value: (e) => e.updated,
			type: `date`,
			csv: (e) => e.updated.toISOString().slice(0, 10),
			width: 130
		}
	], [t, n]), b = (0, q.useMemo)(() => nd(t), [t]), x = () => g({
		...h,
		search: ``,
		filters: {},
		page: 0
	}), S = o === `rows` ? i === `client` ? r : _.page?.rows ?? [] : [], C = o === `loading` || i === `server` && o === `rows` && _.isLoading, w = h.pageSize >= 2e3;
	return (0, Q.jsxs)(`div`, {
		ref: d,
		className: `flex min-w-0 flex-col gap-3`,
		children: [
			(0, Q.jsxs)(`div`, {
				className: `flex flex-wrap items-center gap-3`,
				children: [(0, Q.jsx)(me, {
					label: t.source,
					size: `sm`,
					value: i,
					onChange: a,
					options: [{
						value: `client`,
						label: t.client
					}, {
						value: `server`,
						label: t.server
					}]
				}), (0, Q.jsx)(me, {
					label: t.show,
					size: `sm`,
					value: o,
					onChange: s,
					options: [
						{
							value: `rows`,
							label: t.rows
						},
						{
							value: `loading`,
							label: t.loading
						},
						{
							value: `empty`,
							label: t.empty
						},
						{
							value: `error`,
							label: t.error
						}
					]
				})]
			}),
			(0, Q.jsx)(tu, {
				label: t.views.label,
				views: v.views,
				state: h,
				onApply: g,
				onSave: (e) => v.save(e, h),
				onRemove: v.remove,
				saveLabel: t.views.save,
				nameLabel: t.views.name,
				cancelLabel: t.views.cancel,
				removeLabel: t.views.remove,
				container: u
			}),
			(0, Q.jsx)(Kl, {
				"aria-label": t.label,
				columns: y,
				items: S,
				rowKey: (e) => e.id,
				rowTextValue: (e) => e.title,
				labels: t.labels,
				state: h,
				onStateChange: g,
				manual: i === `server`,
				...i === `server` && _.page ? { total: _.page.total } : {},
				pageSizes: ed,
				virtualized: w,
				resizable: !0,
				selectionMode: `multiple`,
				selectedKeys: c,
				onSelectionChange: l,
				selectAllLabel: t.selectAll,
				bulkActions: b,
				rowActions: () => [
					{
						id: `open`,
						label: t.open,
						onAction: () => void 0
					},
					{
						id: `duplicate`,
						label: t.duplicate,
						onAction: () => void 0
					},
					{
						id: `delete`,
						label: t.remove,
						tone: `danger`,
						onAction: () => void 0
					}
				],
				isLoading: C,
				loadingLabel: t.loadingLabel,
				error: o === `error` ? (0, Q.jsxs)(`span`, {
					className: `flex flex-wrap items-center justify-center gap-3`,
					children: [t.errorText, (0, Q.jsx)(B, {
						size: `sm`,
						variant: `outline`,
						onPress: () => s(`rows`),
						children: t.retry
					})]
				}) : void 0,
				emptyState: (0, Q.jsxs)(`span`, {
					className: `flex flex-col items-center gap-2`,
					children: [t.emptyTitle, (0, Q.jsx)(B, {
						size: `sm`,
						variant: `outline`,
						onPress: x,
						children: t.emptyAction
					})]
				}),
				exportFileName: `posts`,
				container: u,
				className: w ? `h-[36rem]` : `max-h-[36rem]`
			})
		]
	});
}
function id() {
	let e = Wu.slice(0, 2);
	return (0, Q.jsxs)(`div`, {
		className: `grid gap-4 md:grid-cols-3`,
		children: [
			(0, Q.jsx)(Kl, {
				"aria-label": `Releases, empty`,
				columns: e,
				items: [],
				rowKey: (e) => e.id,
				emptyState: `No releases match these filters.`
			}),
			(0, Q.jsx)(Kl, {
				"aria-label": `Releases, loading`,
				columns: e,
				items: [],
				rowKey: (e) => e.id,
				isLoading: !0,
				loadingLabel: `Loading releases`
			}),
			(0, Q.jsx)(Kl, {
				"aria-label": `Releases, failed`,
				columns: e,
				items: [],
				rowKey: (e) => e.id,
				error: `Could not load releases. Check the connection and try again.`
			})
		]
	});
}
var ad = [
	{
		id: `atlas`,
		name: `Atlas`,
		description: `Documentation site and search`,
		status: {
			tone: `ok`,
			label: `Live`
		},
		updated: `2 min ago`
	},
	{
		id: `beacon`,
		name: `Beacon notifications service, with a deliberately long name to show wrapping`,
		description: `Email and push delivery for every product, retried with backoff`,
		status: {
			tone: `warn`,
			label: `Degraded`
		},
		updated: `1 h ago`
	},
	{
		id: `comet`,
		name: `Comet`,
		description: `Internal analytics`,
		status: {
			tone: `neutral`,
			label: `Paused`
		},
		updated: `Yesterday`
	}
];
function od() {
	let [e, t] = (0, q.useState)(new Set([`atlas`]));
	return (0, Q.jsx)(jt, {
		"aria-label": `Projects`,
		items: ad,
		selectionMode: `multiple`,
		selectedKeys: e,
		onSelectionChange: t,
		className: `max-w-2xl`,
		children: (e) => (0, Q.jsx)(Zl, {
			id: e.id,
			title: e.name,
			description: e.description,
			icon: (0, Q.jsx)(N, {
				name: `vcs.repository`,
				"aria-hidden": `true`
			}),
			meta: (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(V, {
				tone: e.status.tone,
				children: e.status.label
			}), (0, Q.jsx)(`span`, {
				className: `hidden sm:inline`,
				children: e.updated
			})] }),
			actions: (0, Q.jsx)(pe, {
				label: `Deploy ${e.name}`,
				size: `sm`,
				children: (0, Q.jsx)(N, {
					name: `ops.deploy`,
					"aria-hidden": `true`,
					className: `size-4`
				})
			}),
			selectLabel: `Select`
		})
	});
}
function sd() {
	let e = de({ initialItems: ad.map(({ id: e, name: t }) => ({
		id: e,
		name: t
	})) }), { dragAndDropHooks: t } = ue({
		getItems: (t) => [...t].map((t) => ({ "text/plain": e.getItem(t)?.name ?? `` })),
		onReorder: (t) => {
			t.target.dropPosition === `before` ? e.moveBefore(t.target.key, t.keys) : t.target.dropPosition === `after` && e.moveAfter(t.target.key, t.keys);
		},
		renderDropIndicator: (e) => (0, Q.jsx)(i, {
			target: e,
			className: `mx-2 h-0.5 rounded-full outline-hidden data-drop-target:bg-accent forced-colors:data-drop-target:bg-[Highlight]`
		})
	});
	return (0, Q.jsx)(jt, {
		"aria-label": `Release order`,
		items: e.items,
		dragAndDropHooks: t,
		className: `max-w-md`,
		children: (e) => (0, Q.jsx)(Zl, {
			id: e.id,
			title: e.name,
			truncate: !0
		})
	});
}
function cd() {
	return (0, Q.jsxs)(`div`, {
		className: `grid gap-4 md:grid-cols-3`,
		children: [
			(0, Q.jsx)(jt, {
				"aria-label": `Projects, empty`,
				items: [],
				emptyState: `No projects yet.`,
				children: (e) => (0, Q.jsx)(Zl, {
					id: e.id,
					title: e.name
				})
			}),
			(0, Q.jsx)(jt, {
				"aria-label": `Projects, loading`,
				items: ad,
				isLoading: !0,
				loadingLabel: `Loading projects`,
				children: (e) => (0, Q.jsx)(Zl, {
					id: e.id,
					title: e.name
				})
			}),
			(0, Q.jsx)(jt, {
				"aria-label": `Projects, failed`,
				items: ad,
				error: `Could not load projects.`,
				children: (e) => (0, Q.jsx)(Zl, {
					id: e.id,
					title: e.name
				})
			})
		]
	});
}
var ld = 1e4, ud = Array.from({ length: ld }, (e, t) => ({
	id: t,
	name: `src/modules/module-${String(t).padStart(5, `0`)}.ts`,
	size: `${(t * 37 % 900 + 12) / 10} KB`
}));
function dd() {
	return (0, Q.jsx)(Pu, {
		"aria-label": `Search results, ${ld.toLocaleString(`en-GB`)} files`,
		items: ud,
		selectionMode: `single`,
		className: `h-72 max-w-xl`,
		children: (e) => (0, Q.jsx)(Zl, {
			id: e.id,
			title: e.name,
			meta: e.size,
			icon: (0, Q.jsx)(N, {
				name: `file.source`,
				"aria-hidden": `true`
			}),
			truncate: !0
		})
	});
}
var fd = {
	en: {
		list: `Release steps`,
		tree: `Documentation pages`,
		steps: [
			`Freeze`,
			`Changelog`,
			`Tag`,
			`Publish`,
			`Announce`
		],
		hints: [
			`Stop merging into develop`,
			`Write down what changed`,
			`Mark the version`,
			`Build and upload the package`,
			`Tell the newsletter`
		],
		pages: {
			intro: `Introduction`,
			guides: `Guides`,
			install: `Install`,
			configure: `Configure`,
			deploy: `Deploy`,
			reference: `Reference`,
			cli: `Command line`,
			faq: `Questions`,
			changelog: `Changelog`
		},
		listLabels: {
			drag: (e) => `Drag ${e}`,
			moveUp: (e) => `Move ${e} up`,
			moveDown: (e) => `Move ${e} down`,
			moved: (e, t, n) => `${e} moved to place ${t} of ${n}`
		},
		treeLabels: {
			drag: (e) => `Drag ${e}`,
			move: (e) => `Move ${e}`,
			moveUp: `Move up`,
			moveDown: `Move down`,
			indent: `Move into the page above`,
			outdent: `Move out of its parent`,
			moved: (e, t) => `${e} moved to place ${t.position} of ${t.total}${t.parent ? ` under ${t.parent}` : ` at the top level`}`
		}
	},
	pl: {
		list: `Kroki wydania`,
		tree: `Strony dokumentacji`,
		steps: [
			`Zamrożenie`,
			`Lista zmian`,
			`Tag`,
			`Publikacja`,
			`Ogłoszenie`
		],
		hints: [
			`Koniec scalania do develop`,
			`Opisz, co się zmieniło`,
			`Oznacz wersję`,
			`Zbuduj i wyślij pakiet`,
			`Powiadom newsletter`
		],
		pages: {
			intro: `Wprowadzenie`,
			guides: `Przewodniki`,
			install: `Instalacja`,
			configure: `Konfiguracja`,
			deploy: `Wdrożenie`,
			reference: `Opis techniczny`,
			cli: `Wiersz poleceń`,
			faq: `Pytania`,
			changelog: `Lista zmian`
		},
		listLabels: {
			drag: (e) => `Przeciągnij: ${e}`,
			moveUp: (e) => `Przesuń wyżej: ${e}`,
			moveDown: (e) => `Przesuń niżej: ${e}`,
			moved: (e, t, n) => `${e}: miejsce ${t} z ${n}`
		},
		treeLabels: {
			drag: (e) => `Przeciągnij: ${e}`,
			move: (e) => `Przenieś: ${e}`,
			moveUp: `Przesuń wyżej`,
			moveDown: `Przesuń niżej`,
			indent: `Przenieś do strony powyżej`,
			outdent: `Wyjmij z nadrzędnej`,
			moved: (e, t) => `${e}: miejsce ${t.position} z ${t.total}${t.parent ? `, w: ${t.parent}` : `, na najwyższym poziomie`}`
		}
	}
}, pd = {
	en: `en-US`,
	pl: `pl-PL`
}, md = (e) => e.id;
function hd() {
	let e = (0, q.useContext)(fe) === `pl` ? `pl` : `en`, t = fd[e], [n, r] = (0, q.useState)(() => [
		`freeze`,
		`changelog`,
		`tag`,
		`publish`,
		`announce`
	].map((e, t) => ({
		id: e,
		index: t
	}))), i = (0, q.useCallback)((e) => t.steps[e.index] ?? e.id, [t]), a = (0, q.useCallback)((e) => t.hints[e.index], [t]);
	return (0, Q.jsx)(F, {
		locale: pd[e],
		children: (0, Q.jsx)(xu, {
			label: t.list,
			items: n,
			getKey: md,
			getText: i,
			description: a,
			labels: t.listLabels,
			onReorder: r,
			className: `max-w-md`
		})
	});
}
var gd = [
	{ id: `intro` },
	{
		id: `guides`,
		children: [
			{ id: `install` },
			{ id: `configure` },
			{ id: `deploy` }
		]
	},
	{
		id: `reference`,
		children: [{ id: `cli` }]
	},
	{ id: `faq` },
	{ id: `changelog` }
], _d = (e) => e.children?.length ? (0, Q.jsx)(N, {
	name: `folder.closed`,
	"aria-hidden": `true`
}) : (0, Q.jsx)(N, {
	name: `file.document`,
	"aria-hidden": `true`
}), vd = () => (0, Q.jsx)(N, {
	name: `folder.open`,
	"aria-hidden": `true`
}), yd = [`guides`];
function bd() {
	let e = (0, q.useContext)(fe) === `pl` ? `pl` : `en`, t = fd[e], [n, r] = (0, q.useState)(gd), [i, a] = (0, q.useState)(null), o = (0, q.useCallback)((e) => t.pages[e.id], [t]);
	return (0, Q.jsx)(F, {
		locale: pd[e],
		children: (0, Q.jsx)(`div`, {
			ref: a,
			className: `max-w-md`,
			children: (0, Q.jsx)(ku, {
				label: t.tree,
				items: n,
				getText: o,
				icon: _d,
				expandedIcon: vd,
				labels: t.treeLabels,
				onChange: r,
				defaultExpandedKeys: yd,
				container: i
			})
		})
	});
}
function xd() {
	return (0, Q.jsxs)(`div`, {
		className: `grid gap-6 md:grid-cols-2`,
		children: [(0, Q.jsxs)(Nt, {
			"aria-label": `Repository files`,
			selectionMode: `single`,
			defaultSelectedKeys: [`button`],
			defaultExpandedKeys: [`src`, `actions`],
			className: `max-h-80`,
			children: [
				(0, Q.jsxs)($, {
					id: `src`,
					title: `src`,
					icon: (0, Q.jsx)(N, {
						name: `folder.closed`,
						"aria-hidden": `true`
					}),
					expandedIcon: (0, Q.jsx)(N, {
						name: `folder.open`,
						"aria-hidden": `true`
					}),
					children: [(0, Q.jsxs)($, {
						id: `actions`,
						title: `actions`,
						icon: (0, Q.jsx)(N, {
							name: `folder.closed`,
							"aria-hidden": `true`
						}),
						expandedIcon: (0, Q.jsx)(N, {
							name: `folder.open`,
							"aria-hidden": `true`
						}),
						children: [(0, Q.jsx)($, {
							id: `button`,
							title: `Button.tsx`,
							icon: (0, Q.jsx)(N, {
								name: `file.source`,
								"aria-hidden": `true`
							}),
							meta: (0, Q.jsx)(V, {
								tone: `warn`,
								children: `Modified`
							})
						}), (0, Q.jsx)($, {
							id: `icon-button`,
							title: `IconButton.tsx`,
							icon: (0, Q.jsx)(N, {
								name: `file.source`,
								"aria-hidden": `true`
							})
						})]
					}), (0, Q.jsx)($, {
						id: `data`,
						title: `data`,
						icon: (0, Q.jsx)(N, {
							name: `folder.closed`,
							"aria-hidden": `true`
						}),
						expandedIcon: (0, Q.jsx)(N, {
							name: `folder.open`,
							"aria-hidden": `true`
						}),
						children: (0, Q.jsx)($, {
							id: `table`,
							title: `Table.tsx`,
							icon: (0, Q.jsx)(N, {
								name: `file.source`,
								"aria-hidden": `true`
							}),
							meta: (0, Q.jsx)(V, {
								tone: `ok`,
								children: `Added`
							})
						})
					})]
				}),
				(0, Q.jsx)($, {
					id: `readme`,
					title: `README.md`,
					icon: (0, Q.jsx)(N, {
						name: `file.document`,
						"aria-hidden": `true`
					})
				}),
				(0, Q.jsx)($, {
					id: `long`,
					title: `a-file-with-a-very-long-name-that-is-cut-to-one-line.config.ts`,
					icon: (0, Q.jsx)(N, {
						name: `file.source`,
						"aria-hidden": `true`
					})
				})
			]
		}), (0, Q.jsxs)(Nt, {
			"aria-label": `Site sections`,
			selectionMode: `multiple`,
			defaultExpandedKeys: [`guides`],
			children: [(0, Q.jsxs)($, {
				id: `guides`,
				title: `Guides`,
				selectLabel: `Select`,
				actions: (0, Q.jsx)(B, {
					variant: `ghost`,
					size: `sm`,
					"aria-label": `Edit Guides`,
					children: `Edit`
				}),
				children: [(0, Q.jsx)($, {
					id: `start`,
					title: `Getting started`,
					selectLabel: `Select`,
					actions: (0, Q.jsx)(B, {
						variant: `ghost`,
						size: `sm`,
						"aria-label": `Edit Getting started`,
						children: `Edit`
					})
				}), (0, Q.jsx)($, {
					id: `deploy`,
					title: `Deploying`,
					selectLabel: `Select`,
					meta: (0, Q.jsx)(V, {
						tone: `warn`,
						children: `Draft`
					})
				})]
			}), (0, Q.jsx)($, {
				id: `changelog`,
				title: `Changelog`,
				selectLabel: `Select`
			})]
		})]
	});
}
function Sd() {
	return (0, Q.jsxs)(`div`, {
		className: `grid gap-8 md:grid-cols-2`,
		children: [(0, Q.jsxs)(Au, {
			"aria-label": `Deploy history`,
			className: `max-w-md`,
			children: [
				(0, Q.jsx)(Nu, {
					title: `Deployed to production`,
					tone: `ok`,
					toneLabel: `Succeeded`,
					time: `5 min ago`,
					dateTime: `2026-11-08T14:05:00Z`,
					actor: `Ada Lovelace`
				}),
				(0, Q.jsx)(Nu, {
					title: `Health check slow`,
					tone: `warn`,
					toneLabel: `Warning`,
					time: `12 min ago`,
					dateTime: `2026-11-08T13:58:00Z`,
					actor: `Monitor`,
					children: `Response time reached 1.8 s for two minutes.`
				}),
				(0, Q.jsx)(Nu, {
					title: `Build failed`,
					tone: `danger`,
					toneLabel: `Failed`,
					time: `1 h ago`,
					dateTime: `2026-11-08T13:04:00Z`,
					actor: `Grace Hopper`,
					actions: (0, Q.jsx)(B, {
						variant: `outline`,
						size: `sm`,
						children: `View log`
					}),
					children: `Type error in src/data/Table.tsx, line 42.`
				}),
				(0, Q.jsx)(Nu, {
					title: `Branch created`,
					tone: `info`,
					toneLabel: `Info`,
					time: `Yesterday`,
					dateTime: `2026-11-07`,
					actor: `Alan Turing`
				}),
				(0, Q.jsx)(Nu, {
					title: `Project started`,
					time: `1 November`,
					dateTime: `2026-11-01`
				})
			]
		}), (0, Q.jsx)(Au, {
			"aria-label": `Empty history`,
			emptyState: `Nothing has happened here yet.`
		})]
	});
}
function Cd() {
	return (0, Q.jsxs)(`div`, {
		className: `grid gap-8 lg:grid-cols-2`,
		children: [(0, Q.jsx)(Yl, {
			"aria-label": `Account details`,
			divided: !0,
			emptyValue: `Not set`,
			items: [
				{
					label: `Name`,
					value: `Ada Lovelace`
				},
				{
					label: `Email`,
					value: `ada.lovelace@analytical-engine.example.com`
				},
				{
					label: `Phone`,
					value: null
				},
				{
					label: `Role`,
					value: (0, Q.jsx)(V, {
						tone: `accent`,
						children: `Maintainer`
					}),
					hint: `Since 1 December 2026`
				},
				{
					label: `Open issues`,
					value: 0
				}
			]
		}), (0, Q.jsx)(Yl, {
			"aria-label": `Server`,
			layout: `columns`,
			items: [
				{
					label: `Region`,
					value: `Frankfurt`
				},
				{
					label: `Uptime`,
					value: `41 days`
				},
				{
					label: `Version`,
					value: (0, Q.jsx)(`code`, { children: `2.4.1` })
				},
				{
					label: `Memory`,
					value: `3.1 of 8 GB`
				},
				{
					label: `Disk`,
					value: `62%`,
					hint: `Warns at 80%`
				},
				{
					label: `Last backup`,
					value: `Today, 03:00`
				}
			]
		})]
	});
}
var wd = {
	title: `Data`,
	status: `stable`,
	description: `Tables, lists, trees and timelines for showing records. Each collection has the same loading, empty and error states, and every interactive one runs on React Aria for keyboard, selection and screen reader support. Built to WCAG 2.2 AA as a target.`,
	pl: {
		title: `Dane`,
		description: `Tabele, listy, drzewa i osie czasu do pokazywania rekordów. Każda kolekcja ma te same stany ładowania, braku danych i błędu, a każda interaktywna działa na React Aria, który zapewnia obsługę klawiatury, zaznaczanie i wsparcie czytników ekranu. Budowane z celem WCAG 2.2 AA.`
	},
	demos: [
		{
			name: `Table`,
			components: [`Table`],
			description: `A read-only table on native table markup with a caption, row headers and optional sorting. Pick it for reports and summaries; on a phone it either scrolls in its own box or stacks each row into a labelled card.`,
			usage: `<Table
  caption="Team members"
  columns={[
    { id: 'name', header: 'Name', isRowHeader: true, allowsSorting: true, cell: (m) => m.name },
    { id: 'seats', header: 'Seats', kind: 'numeric', cell: (m) => m.seats }
  ]}
  rows={members}
  rowKey={(m) => m.id}
  layout="stack"
  sort={sort}
  onSortChange={setSort}
  emptyState="Nobody has joined yet."
/>`,
			accessibility: `Native table semantics: the caption names it, sortable headers carry aria-sort and hold a real button, and row headers are read while moving down a column. The stacked layout keeps explicit table roles and shows each column name next to its value. A box that overflows becomes a focusable, named region so it scrolls from the keyboard. Loading is a polite status with aria-busy on the table; an error is an assertive alert.`,
			pl: {
				description: `Tabela tylko do odczytu na natywnym znaczniku tabeli, z podpisem, nagłówkami wierszy i opcjonalnym sortowaniem. Wybierz ją dla raportów i podsumowań; na telefonie albo przewija się we własnym polu, albo układa każdy wiersz w kartę z etykietami.`,
				accessibility: `Natywna semantyka tabeli: podpis ją nazywa, sortowalne nagłówki mają aria-sort i zawierają prawdziwy przycisk, a nagłówki wierszy są odczytywane podczas schodzenia w dół kolumny. Układ w stosie zachowuje jawne role tabeli i pokazuje nazwę każdej kolumny obok jej wartości. Pole, które się przepełnia, staje się nazwanym regionem z fokusem, więc przewija się z klawiatury. Ładowanie jest statusem typu polite z aria-busy na tabeli; błąd jest komunikatem typu assertive.`
			},
			render: () => (0, Q.jsx)(Uu, {})
		},
		{
			name: `DataTable for an admin view`,
			components: [`DataTable`, `SavedViews`],
			description: `The full grid of an app view on 2,000 posts: search, faceted filters with chips, sort by several columns (Shift with a click adds the next key), columns to hide, reorder and resize, two densities, selection with bulk actions, a menu on every row, thumbnails and badges, pages with a page size, CSV export of the view, and the view kept in the address. SavedViews above it applies a named view with one press, marks the view that matches the table, and saves the current one under a new name (kept in this browser by useSavedViews); column widths are part of a view. Switch the source to a server to see paging and a skeleton while the next page loads, and choose All rows to render only the rows in view.`,
			usage: `const url = useTableUrlState({ prefix: 'posts.' })
const saved = useSavedViews({ storageKey: 'post-views', defaults: views })
<SavedViews label="Views" views={saved.views} state={url.state} onApply={url.onStateChange}
  onSave={(name) => saved.save(name, url.state)} onRemove={saved.remove}
  saveLabel="Save view" nameLabel="View name" removeLabel={(name) => \`Delete the view \${name}\`} />
<DataTable aria-label="Posts" columns={columns} items={posts} rowKey={(p) => p.id}
  labels={labels} {...url} pageSizes={[25, 50, 100]} resizable
  selectionMode="multiple" bulkActions={(rows) => <Button size="sm">Publish</Button>}
  rowActions={(post) => [{ id: 'open', label: 'Open', onAction: () => open(post) }]}
  isLoading={isLoading} loadingLabel="Loading posts" error={error} emptyState={empty} />
// Server data: manual total={page.total} items={page.rows}, and fetch with url.state.`,
			accessibility: `One tab stop enters the grid; arrow keys move between cells, Home and End along a row, Space selects a row, and typing jumps to a row. A header sorts on Enter or a click and only the main sort key carries aria-sort; further keys show their position and say it in words. Column edges are separators the arrow keys resize. The toolbar fields and menus are named, the filter chips each have a remove button, and the count of matching rows is read politely after a search. The row header column and the header stay in view while the box scrolls. The saved views are a group of toggle buttons named by its label, with arrow keys between them; the matching view is pressed, the save form opens in a popover with its field focused, and Enter saves. Loading is a status, an error an alert with its retry button, and every state is said in words.`,
			pl: {
				description: `Pełna siatka widoku aplikacji na 2000 wpisach: wyszukiwanie, filtry fasetowe z chipami, sortowanie po kilku kolumnach (Shift z kliknięciem dodaje kolejny klucz), kolumny do ukrycia, przestawienia i zmiany szerokości, dwie gęstości, zaznaczanie z akcjami zbiorczymi, menu przy każdym wierszu, miniatury i plakietki, strony z wyborem ich rozmiaru, eksport widoku do CSV i widok zapisany w adresie. SavedViews nad nią włącza nazwany widok jednym naciśnięciem, oznacza widok zgodny z tabelą i zapisuje bieżący pod nową nazwą (useSavedViews trzyma go w tej przeglądarce); szerokości kolumn należą do widoku. Przełącz źródło na serwer, aby zobaczyć stronicowanie i szkielet podczas wczytywania kolejnej strony, a wybierz wszystkie wiersze, aby renderować tylko te widoczne.`,
				accessibility: `Jeden przystanek Tab wchodzi do siatki; klawisze strzałek przechodzą między komórkami, Home i End wzdłuż wiersza, Spacja zaznacza wiersz, a wpisywanie przeskakuje do wiersza. Nagłówek sortuje klawiszem Enter albo kliknięciem i tylko główny klucz sortowania ma aria-sort; kolejne klucze pokazują swoją pozycję i mówią ją słowami. Krawędzie kolumn są separatorami, których szerokość zmieniają klawisze strzałek. Pola i menu paska narzędzi mają nazwy, każdy chip filtra ma przycisk usuwania, a liczba pasujących wierszy jest odczytywana po wyszukiwaniu. Kolumna nagłówków wierszy i nagłówek zostają na widoku podczas przewijania. Zapisane widoki to grupa przycisków przełączających nazwana etykietą, z klawiszami strzałek między nimi; zgodny widok jest wciśnięty, formularz zapisu otwiera się w dymku z fokusem w polu, a Enter zapisuje. Ładowanie jest statusem, błąd komunikatem z przyciskiem ponowienia, a każdy stan jest wypowiedziany słowami.`
			},
			render: () => (0, Q.jsx)(rd, {})
		},
		{
			name: `DataTable with bulk actions`,
			components: [`DataTable`, `BulkActionBar`],
			description: `An interactive grid for records people select, sort and open: a sticky header, numeric and action columns, and a selected row marked with a tint and a leading rule. BulkActionBar sits above it and acts on the selection.`,
			usage: `<BulkActionBar aria-label="Actions for selected releases" count={count}
  countLabel={(n) => \`\${n} selected\`} onClear={clear} clearLabel="Clear selection">
  <Button variant="danger" size="sm" onPress={remove}>Delete</Button>
</BulkActionBar>
<DataTable
  aria-label="Releases"
  className="max-h-72"
  columns={columns}
  items={releases}
  rowKey={(i) => i.id}
  selectionMode="multiple"
  selectedKeys={selected}
  onSelectionChange={setSelected}
  sortDescriptor={sort}
  onSortChange={setSort}
/>`,
			accessibility: `Tab enters the grid once; arrow keys move between cells, Space toggles a row, Enter opens it when onRowAction is set, and typing jumps to a row. Column headers sort with Enter and React Aria announces the new order. Row checkboxes are named after the row header. The bulk bar is a toolbar with one tab stop and arrow keys between its actions; its buttons disable while nothing is selected, and focus moves to the count when an action empties the selection.`,
			pl: {
				description: `Interaktywna siatka dla rekordów, które ludzie zaznaczają, sortują i otwierają: przyklejony nagłówek, kolumny liczbowe i akcji oraz zaznaczony wiersz oznaczony podbarwieniem i linią z przodu. BulkActionBar leży nad nią i działa na zaznaczeniu.`,
				accessibility: `Tab wchodzi do siatki raz; klawisze strzałek przechodzą między komórkami, Spacja przełącza wiersz, Enter go otwiera, gdy ustawiono onRowAction, a wpisywanie przeskakuje do wiersza. Nagłówki kolumn sortują klawiszem Enter, a React Aria ogłasza nową kolejność. Pola wyboru wierszy są nazwane nagłówkiem wiersza. Pasek akcji zbiorczych jest paskiem narzędzi z jednym przystankiem Tab i klawiszami strzałek między akcjami; jego przyciski są wyłączone, gdy nic nie jest zaznaczone, a fokus przechodzi na licznik, gdy akcja opróżnia zaznaczenie.`
			},
			render: () => (0, Q.jsx)(Gu, {})
		},
		{
			name: `DataTable states`,
			components: [`DataTable`],
			description: `The same three states every collection in this group shows in place of its rows: nothing to show, loading and a blocking error.`,
			usage: `<DataTable aria-label="Releases" columns={columns} items={[]} rowKey={(i) => i.id}
  isLoading={isLoading} loadingLabel="Loading releases"
  error={failed ? 'Could not load releases.' : undefined}
  emptyState="No releases match these filters." />`,
			accessibility: `Loading is a polite status with a spinner that stops under reduced motion. An error is an assertive alert with an icon and its own words, never colour alone. The empty state may hold a button, which stays reachable inside the grid.`,
			pl: {
				description: `Te same trzy stany, które pokazuje każda kolekcja z tej grupy zamiast wierszy: brak czegokolwiek do pokazania, ładowanie i błąd blokujący.`,
				accessibility: `Ładowanie jest statusem typu polite ze wskaźnikiem, który zatrzymuje się przy ograniczonym ruchu. Błąd jest komunikatem typu assertive z ikoną i własnymi słowami, nigdy samym kolorem. Pusty stan może zawierać przycisk, który pozostaje osiągalny wewnątrz siatki.`
			},
			render: () => (0, Q.jsx)(id, {})
		},
		{
			name: `SortHeader`,
			components: [`SortHeader`],
			description: `The label and direction arrow of a sortable column. DataTable and Table use it already; use it alone for a custom header, with onSort when it should be a button.`,
			usage: `<th aria-sort={direction ?? 'none'}>
  <SortHeader direction={direction} onSort={toggle}>Name</SortHeader>
</th>`,
			accessibility: `The arrow is hidden from screen readers; the surrounding column header says the direction through aria-sort. With onSort it is a button with a 24px target, a visible focus ring and the label as its name.`,
			pl: {
				description: `Etykieta i strzałka kierunku sortowalnej kolumny. DataTable i Table już go używają; użyj go osobno dla własnego nagłówka, z onSort, gdy ma być przyciskiem.`,
				accessibility: `Strzałka jest ukryta przed czytnikami ekranu; otaczający nagłówek kolumny podaje kierunek przez aria-sort. Z onSort jest przyciskiem o celu 24 px, widocznej obwódce fokusa i etykiecie jako nazwie.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: `flex flex-wrap gap-6 text-label font-semibold text-muted uppercase`,
				children: [
					(0, Q.jsx)(yt, { children: `Unsorted` }),
					(0, Q.jsx)(yt, {
						direction: `ascending`,
						children: `Ascending`
					}),
					(0, Q.jsx)(yt, {
						direction: `descending`,
						children: `Descending`
					}),
					(0, Q.jsx)(yt, {
						onSort: () => void 0,
						children: `As a button`
					})
				]
			})
		},
		{
			name: `List`,
			components: [`List`, `ListItem`],
			description: `An interactive list of records with an icon, title, description, trailing meta and row actions. Pick it over a table when each record reads as one line of text rather than as columns.`,
			usage: `<List aria-label="Projects" items={projects} selectionMode="multiple">
  {(p) => (
    <ListItem id={p.id} title={p.name} description={p.description}
      meta={<Badge tone="ok">Live</Badge>}
      actions={<IconButton label={\`Deploy \${p.name}\`} size="sm"><Icon name="ops.deploy" aria-hidden="true" /></IconButton>} />
  )}
</List>`,
			accessibility: `One tab stop; Up and Down move between items, Home and End jump, typing finds an item, Space selects and Enter runs onAction. Right arrow reaches the buttons inside an item. Selected items have a checkbox named after the item, a tint and a leading rule, and the system highlight in forced colours. Titles wrap at large zoom unless truncate is set.`,
			pl: {
				description: `Interaktywna lista rekordów z ikoną, tytułem, opisem, metadanymi na końcu i akcjami wiersza. Wybierz ją zamiast tabeli, gdy każdy rekord czyta się jako jedna linia tekstu, a nie jako kolumny.`,
				accessibility: `Jeden przystanek w kolejności Tab; strzałka w górę i w dół przechodzi między pozycjami, Home i End skaczą, wpisywanie znajduje pozycję, Spacja zaznacza, a Enter uruchamia onAction. Strzałka w prawo dociera do przycisków wewnątrz pozycji. Zaznaczone pozycje mają pole wyboru nazwane pozycją, podbarwienie i linię z przodu, a w trybie wymuszonych kolorów systemowe wyróżnienie. Tytuły się zawijają przy dużym powiększeniu, chyba że ustawiono truncate.`
			},
			render: () => (0, Q.jsx)(od, {})
		},
		{
			name: `List reordering`,
			components: [`List`, `ListItem`],
			description: `Pass React Aria drag and drop hooks to let people reorder items by mouse, touch or keyboard.`,
			usage: `const { dragAndDropHooks } = useDragAndDrop({ getItems, onReorder, renderDropIndicator })
<List aria-label="Release order" items={list.items} dragAndDropHooks={dragAndDropHooks}>
  {(item) => <ListItem id={item.id} title={item.name} />}
</List>`,
			accessibility: `Each item gets a drag handle with a 24px target. From the keyboard, focus the handle and press Enter to pick the item up, move with the arrow keys and press Enter to drop; React Aria announces each step, and Escape cancels.`,
			pl: {
				description: `Przekaż hooki przeciągania i upuszczania z React Aria, aby pozwolić zmieniać kolejność pozycji myszą, dotykiem lub klawiaturą.`,
				accessibility: `Każda pozycja dostaje uchwyt przeciągania o celu 24 px. Z klawiatury ustaw fokus na uchwycie i naciśnij Enter, aby podnieść pozycję, przesuń klawiszami strzałek i naciśnij Enter, aby upuścić; React Aria ogłasza każdy krok, a Escape anuluje.`
			},
			render: () => (0, Q.jsx)(sd, {})
		},
		{
			name: `List states`,
			components: [`List`],
			description: `Empty, loading and error states shown in place of the items, the same as in tables and trees.`,
			usage: `<List aria-label="Projects" items={items} isLoading={loading} loadingLabel="Loading projects"
  error={failed ? 'Could not load projects.' : undefined} emptyState="No projects yet.">
  {(p) => <ListItem id={p.id} title={p.name} />}
</List>`,
			accessibility: `Loading is a polite status, an error an assertive alert with an icon and words, and the empty state stays inside the named list.`,
			pl: {
				description: `Stany pustej listy, ładowania i błędu pokazane zamiast pozycji, takie same jak w tabelach i drzewach.`,
				accessibility: `Ładowanie jest statusem typu polite, błąd komunikatem typu assertive z ikoną i słowami, a pusty stan zostaje wewnątrz nazwanej listy.`
			},
			render: () => (0, Q.jsx)(cd, {})
		},
		{
			name: `VirtualList`,
			components: [`VirtualList`],
			description: `A List that renders only what is on screen, for thousands of results such as a file search. Give it a height; items are measured, so wrapped text and the compact density still fit.`,
			usage: `<VirtualList aria-label="Files" items={files} className="h-72">
  {(file) => <ListItem id={file.id} title={file.name} meta={file.size} truncate />}
</VirtualList>`,
			accessibility: `Behaves like List: arrow keys, Home, End, Page Up and Page Down reach items that are not rendered yet, and the grid reports the full count with aria-rowcount and each item its position.`,
			pl: {
				description: `List, który renderuje tylko to, co jest na ekranie, dla tysięcy wyników, takich jak wyszukiwanie plików. Podaj wysokość; pozycje są mierzone, więc zawinięty tekst i zwarta gęstość nadal się mieszczą.`,
				accessibility: `Zachowuje się jak List: klawisze strzałek, Home, End, Page Up i Page Down docierają do pozycji, które nie są jeszcze wyrenderowane, a siatka zgłasza pełną liczbę przez aria-rowcount, a każda pozycja swoje miejsce.`
			},
			render: () => (0, Q.jsx)(dd, {})
		},
		{
			name: `SortableList`,
			components: [`SortableList`],
			description: `A flat list a person puts in order, such as the steps of a release or the links of a menu. Every row has a drag handle and move up and move down buttons; a line shows where a dragged row lands. onReorder receives the whole list in its new order, so the app saves it in one call.`,
			usage: "<SortableList label=\"Release steps\" items={steps} getKey={(s) => s.id} getText={(s) => s.name}\n  onReorder={setSteps} labels={{ drag: (s) => `Drag ${s}`, moveUp: (s) => `Move ${s} up`,\n  moveDown: (s) => `Move ${s} down`, moved: (s, place, total) => `${s} moved to place ${place} of ${total}` }} />",
			accessibility: `A grid named by label. The drag handle is a named button: Enter starts a keyboard drag, the arrow keys pick the gap, Enter drops and Escape cancels, and React Aria says each step in the locale of its I18nProvider, here the language of the page. Dragging is never the only way: the move up and move down buttons do the same with one press, are off at the ends, keep the focus on the moved row and the new place is said in a polite status.`,
			pl: {
				description: `Płaska lista, którą ktoś ustawia w kolejności, na przykład kroki wydania albo linki menu. Każdy wiersz ma uchwyt do przeciągania oraz przyciski przesuń wyżej i niżej; linia pokazuje, gdzie wyląduje przeciągany wiersz. onReorder dostaje całą listę w nowej kolejności, więc aplikacja zapisuje ją jednym wywołaniem.`,
				accessibility: `Siatka nazwana przez label. Uchwyt jest nazwanym przyciskiem: Enter zaczyna przeciąganie klawiaturą, klawisze strzałek wybierają miejsce, Enter upuszcza, a Escape anuluje, i React Aria wypowiada każdy krok w języku swojego I18nProvider, tu w języku strony. Przeciąganie nigdy nie jest jedyną drogą: przyciski przesuń wyżej i niżej robią to samo jednym naciśnięciem, są wyłączone na końcach, fokus zostaje na przesuniętym wierszu, a nowe miejsce jest odczytywane w statusie typu polite.`
			},
			render: () => (0, Q.jsx)(hd, {})
		},
		{
			name: `SortableTree`,
			components: [`SortableTree`],
			description: `A tree a person orders and nests, such as the pages of documentation or the chapters of a guide. Drag a row between rows to move it, or onto a row to put it inside; a node never lands inside itself. The menu on every row moves it up, down, into the row above or out beside its parent. onChange receives the whole tree.`,
			usage: "<SortableTree label=\"Documentation pages\" items={pages} getText={(p) => p.title} onChange={setPages}\n  labels={{ drag: (p) => `Drag ${p}`, move: (p) => `Move ${p}`, moveUp: 'Move up', moveDown: 'Move down',\n    indent: 'Move into the page above', outdent: 'Move out of its parent' }} />",
			accessibility: `A treegrid named by label, with the keys of TreeView. The drag handle starts a keyboard drag that React Aria says in the locale of its I18nProvider, with drops before, after or on a row. Dragging is never the only way: the named move menu of every row holds the four moves, the ones a row cannot take are off, a branch opens when a row moves into it, and the new place with its parent is said in a polite status.`,
			pl: {
				description: `Drzewo, które ktoś porządkuje i zagnieżdża, na przykład strony dokumentacji albo rozdziały poradnika. Przeciągnij wiersz między wiersze, aby go przenieść, albo na wiersz, aby włożyć go do środka; węzeł nigdy nie ląduje w sobie samym. Menu przy każdym wierszu przesuwa go wyżej, niżej, do wiersza powyżej albo wyjmuje obok rodzica. onChange dostaje całe drzewo.`,
				accessibility: `Siatka drzewa nazwana przez label, z klawiszami TreeView. Uchwyt zaczyna przeciąganie klawiaturą, które React Aria wypowiada w języku swojego I18nProvider, z upuszczeniem przed, za albo na wierszu. Przeciąganie nigdy nie jest jedyną drogą: nazwane menu przenoszenia przy każdym wierszu ma cztery ruchy, te niedostępne dla wiersza są wyłączone, gałąź otwiera się, gdy wiersz do niej trafia, a nowe miejsce z rodzicem jest odczytywane w statusie typu polite.`
			},
			render: () => (0, Q.jsx)(bd, {})
		},
		{
			name: `TreeView`,
			components: [`TreeView`, `TreeRow`],
			description: `A hierarchy such as files or nested sections, with a folder icon that opens, badges and row actions. Pick it when depth matters; use List for flat records.`,
			usage: `<TreeView aria-label="Files" selectionMode="single">
  <TreeRow id="src" title="src" icon={<Icon name="folder.closed" aria-hidden="true" />} expandedIcon={<Icon name="folder.open" aria-hidden="true" />}>
    <TreeRow id="index" title="index.ts" meta={<Badge tone="warn">Modified</Badge>} />
  </TreeRow>
</TreeView>`,
			accessibility: `A treegrid with aria-level and aria-expanded on every row. Up and Down move, Right opens a branch or moves into it, Left closes it or returns to the parent, typing jumps to a row, and Enter or Space selects. The chevron has a localised Expand or Collapse name from React Aria and points the other way in right-to-left text. Indentation stops growing after eight levels so deep trees fit a phone.`,
			pl: {
				description: `Hierarchia, taka jak pliki albo zagnieżdżone sekcje, z ikoną folderu, która się otwiera, plakietkami i akcjami wiersza. Wybierz ją, gdy ważna jest głębokość; dla płaskich rekordów użyj List.`,
				accessibility: `Siatka drzewa z aria-level i aria-expanded na każdym wierszu. Strzałka w górę i w dół przesuwa, w prawo otwiera gałąź albo wchodzi do niej, w lewo ją zamyka albo wraca do rodzica, wpisywanie przeskakuje do wiersza, a Enter lub Spacja zaznacza. Strzałka rozwijania ma zlokalizowaną nazwę Rozwiń albo Zwiń z React Aria i w tekście od prawej do lewej wskazuje w przeciwną stronę. Wcięcie przestaje rosnąć po ośmiu poziomach, więc głębokie drzewa mieszczą się na telefonie.`
			},
			render: () => (0, Q.jsx)(xd, {})
		},
		{
			name: `Timeline`,
			components: [`Timeline`, `TimelineItem`],
			description: `An ordered history of events with who and when, such as the changes to a record or the steps of a deploy. Each tone has its own icon and a word, never colour alone.`,
			usage: `<Timeline aria-label="Deploy history">
  <TimelineItem title="Deployed" tone="ok" toneLabel="Succeeded"
    time="5 min ago" dateTime="2026-11-08T14:05:00Z" actor="Ada Lovelace" />
</Timeline>`,
			accessibility: `An ordered list named with aria-label, so screen readers say how many events there are. Times are time elements with a machine-readable dateTime. Icons are hidden; the tone is said by its word. The connecting line is a border, so it stays visible in forced colours.`,
			pl: {
				description: `Uporządkowana historia zdarzeń z informacją, kto i kiedy, na przykład zmiany rekordu albo kroki wdrożenia. Każdy ton ma własną ikonę i słowo, nigdy sam kolor.`,
				accessibility: `Lista uporządkowana nazwana przez aria-label, więc czytniki ekranu mówią, ile jest zdarzeń. Czasy są elementami time z czytelnym dla maszyn dateTime. Ikony są ukryte; ton jest wypowiedziany swoim słowem. Linia łącząca jest ramką, więc pozostaje widoczna w trybie wymuszonych kolorów.`
			},
			render: () => (0, Q.jsx)(Sd, {})
		},
		{
			name: `KeyValueList`,
			components: [`KeyValueList`],
			description: `Labelled facts about one thing, such as account or server details. The inline layout puts labels beside values when there is room and stacks them on a phone; columns fits more facts on wide screens.`,
			usage: `<KeyValueList emptyValue="Not set" items={[
  { label: 'Email', value: user.email },
  { label: 'Plan', value: 'Team', hint: 'Renews on 1 December' }
]} />`,
			accessibility: `A description list, so each value is read with its label. A missing value shows the emptyValue words rather than a blank. Long values such as email addresses wrap instead of overflowing, and the layout follows the width of its own box, so it reflows at 400% zoom.`,
			pl: {
				description: `Opisane fakty o jednej rzeczy, takie jak dane konta albo serwera. Układ inline stawia etykiety obok wartości, gdy jest miejsce, a na telefonie układa je w stos; columns mieści więcej faktów na szerokich ekranach.`,
				accessibility: `Lista opisów, więc każda wartość jest odczytywana razem z etykietą. Brakująca wartość pokazuje słowa z emptyValue zamiast pustego miejsca. Długie wartości, takie jak adresy e-mail, się zawijają zamiast się przepełniać, a układ podąża za szerokością własnego pola, więc układa się przy powiększeniu 400%.`
			},
			render: () => (0, Q.jsx)(Cd, {})
		}
	]
};
export { Fu as t };
