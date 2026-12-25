import { n as e, r as he } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as F, t } from "./react-dom.D67QX-DD.js";
import { c as i, d as a, f as o, l as s, u as c } from "./ListBox.DpyfXM7Z.js";
import { $ as l, At as u, Bt as d, Ct as f, H as p, Ht as m, I as h, Kt as g, Mt as _, N as v, Nt as y, Ot as b, P as x, Pt as S, Q as C, Qt as w, Rt as T, Ut as E, Vt as D, X as O, Xt as k, Zt as A, _ as j, ct as M, d as N, en as ee, et as P, g as n, ht as I, jt as L, nn as R, nt as te, q as ne, qt as z, rn as re, st as B, t as ie, tt as V, v as ae, x as oe, y as se } from "./useOverflow.B66oVrUV.js";
import { t as ce } from "./useDragAndDrop.CZDSDwnC.js";
import { t as le } from "./useListData.BM_EXF12.js";
import { a as ue } from "./doc.BrzFd5Td.js";
import { t as H } from "./Button.BowyvRdH.js";
import { t as de } from "./IconButton.BjJkKtVw.js";
import { t as fe } from "./Badge.DcIR66lV.js";
import { t as pe } from "./Segmented.iRyBeQZG.js";
import { t as me } from "./BulkActionBar.DTq_4VtI.js";
import { t as r } from "./with-selector.CIO44jRG.js";
import { a as ge, o as _e } from "./Checkbox.Dzyh568_.js";
import { _ as et, a as U, b as tt, c as W, d as G, g as nt, h as rt, i as it, l as at, m as ot, n as st, o as ct, r as lt, s as ut, t as dt, v as K } from "./useCollection.B72urF6F.js";
import { n as ft, r as pt } from "./Autocomplete.CTpFc7fG.js";
import { n as mt, t as ht } from "./SearchField.CmMFZEGn.js";
import { c as gt, n as _t, r as en, s as tn } from "./FocusScope.DUyiifMt.js";
import { i as nn, n as rn, t as an } from "./Tree.D_ZEIpGc.js";
import { a as on, d as sn, i as cn, l as ln, n as un, o as dn, r as fn, t as q, u as pn } from "./CollectionBuilder.mMqKSd6C.js";
import { a as mn, i as hn, l as gn, o as _n, t as er } from "./useLoadMoreSentinel.BjxyiktT.js";
import { t as tr } from "./useControlledState.CEBVubR6.js";
import { n as nr } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { r as rr } from "./useOverlayTriggerState.WnjWp6S5.js";
import { i as ir, r as ar } from "./useGridListItem.CJYvIurN.js";
import { t as or } from "./useHasTabbableChild.Yx6JUUg3.js";
import { t as sr } from "./useUpdateEffect.ENjwACy3.js";
import { a as cr, r as lr } from "./GridList.WnqZ7Zdt.js";
import { t as ur } from "./useMove.Di13k7fz.js";
import { n as dr } from "./VisuallyHidden.BbnccEVX.js";
import { a as fr, i as pr, n as mr, o as hr, r as gr, s as _r, t as ei } from "./internal.BtWNXSQ-.js";
import { n as ti, r as ni, t as ri } from "./Table.BIKVYGaU.js";
import { t as ii } from "./Pagination.BOuKULu8.js";
import { a as ai, t as oi } from "./MenuItem.BBC23uUC.js";
import { t as si } from "./MenuCheckItem.BnSY-CnW.js";
import { t as ci } from "./Popover.Cd0-QLcO.js";
import { r as li } from "./useFormValidation.Op5tptm0.js";
import { n as ui, t as di } from "./ToggleButton.D_Ym4VsN.js";
import { t as fi } from "./TextField.DSMwerz7.js";
import { n as pi, t as mi } from "./List.ykyXE96L.js";
import { t as hi } from "./NudgeButtons.CTS6804_.js";
import { t as gi } from "./TreeView.gKzn2cne.js";
for (var J = he(F(), 1), _i = class {
	constructor(e) {
		this.keyMap = new Map(), this.keyMap = new Map(), this.columnCount = e?.columnCount, this.rows = [];
		let t = ((r) => {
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
		}), n = ((e) => {
			this.keyMap.delete(e.key);
			for (let t of e.childNodes) this.keyMap.get(t.key) === t && n(t);
		}), r = null;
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
}, ea = `row-header-column-` + Math.random().toString(36).slice(2), ta = `row-header-column-` + Math.random().toString(36).slice(2); ea === ta;) ta = `row-header-column-` + Math.random().toString(36).slice(2);
function na(e, t) {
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
var ra = class extends _i {
	constructor(e, t, n) {
		let r = new Set(), i = null, a = [];
		if (n?.showSelectionCheckboxes) {
			let e = {
				type: `column`,
				key: ea,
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
				key: ta,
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
		let l = na(s, a);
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
		return ut(this.body.childNodes)?.key ?? null;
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
function ia(e, t) {
	if (typeof e == `string`) {
		let n = e.match(/^(\d+)(?=%$)/);
		if (!n) throw Error(`Only percentages or numbers are supported for static column widths`);
		return t * (parseFloat(n[0]) / 100);
	}
	return e;
}
function aa(e, t) {
	return e == null ? 2 ** 53 - 1 : ia(e, t);
}
function oa(e, t) {
	return e == null ? 0 : ia(e, t);
}
var sa = class {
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
		return this.columnWidths = new Map(), this.columnMinWidths = new Map(), this.columnMaxWidths = new Map(), function(e, t, n, r, i) {
			let a = e, o = Math.floor(e), s = e - o > 0;
			e = o;
			let c = !1, l = t.map((t, a) => {
				let o = n.get(t.key) == null ? t.width ?? t.defaultWidth ?? r?.(a) ?? `1fr` : n.get(t.key) ?? `1fr`, s = !1, l = 0, u = 0, d = 0;
				(function(e) {
					return e != null && (!isNaN(e) || String(e).match(/^(\d+)(?=%$)/) !== null);
				})(o) ? (l = ia(o, e), s = !0) : (u = function(e) {
					if (!e || typeof e == `number`) return 1;
					let t = e.match(/^(.+)(?=fr$)/);
					return t ? parseFloat(t[0]) : 1;
				}(o)) <= 0 && (s = !0);
				let f = oa(t.minWidth ?? i?.(a) ?? 0, e), p = aa(t.maxWidth, e), m = Math.max(f, Math.min(l, p));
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
			let u = function(e) {
				let t = 0, n = 0, r = [];
				return e.forEach(function(e) {
					let i = e.targetMainSize, a = Math.round(i + t) - n;
					t += i, n += a, r.push(a);
				}), r;
			}(l);
			if (s && u.length > 0) {
				let e = a.toString().split(`.`)[1], t = u[u.length - 1].toString();
				u[u.length - 1] = Number(t + `.` + e);
			}
			return u;
		}(e, t.columns.map((e) => ({
			...e.props,
			key: e.key
		})), n, (e) => this.getDefaultWidth(t.columns[e]), (e) => this.getDefaultMinWidth(t.columns[e])).forEach((n, r) => {
			let i = t.columns[r].key, a = t.columns[r];
			this.columnWidths.set(i, n), this.columnMinWidths.set(i, oa(a.props.minWidth ?? this.getDefaultMinWidth(a), e)), this.columnMaxWidths.set(i, aa(a.props.maxWidth, e));
		}), this.columnWidths;
	}
};
function ca(e, t) {
	let { getDefaultWidth: n, getDefaultMinWidth: r, tableWidth: i = 0 } = e, [a, o] = J.useState(null), s = J.useMemo(() => new sa({
		getDefaultWidth: n,
		getDefaultMinWidth: r
	}), [n, r]), [c, l] = J.useMemo(() => s.splitColumnsIntoControlledAndUncontrolled(t.collection.columns), [t.collection.columns, s]), [u, d] = J.useState(() => s.getInitialUncontrolledWidths(l)), [f, p] = J.useState(t.collection.columns);
	t.collection.columns !== f && ((t.collection.columns.length !== f.length || t.collection.columns.some((e, t) => e.key !== f[t].key)) && d(s.getInitialUncontrolledWidths(l)), p(t.collection.columns));
	let m = J.useMemo(() => s.recombineColumns(t.collection.columns, u, l, c), [
		t.collection.columns,
		u,
		l,
		c,
		s
	]), h = J.useCallback((e) => {
		o(e);
	}, [o]), g = J.useCallback((e, n) => {
		let r = s.resizeColumnWidth(t.collection, u, e, n), i = new Map(Array.from(l).map(([e]) => [e, r.get(e)]));
		return i.set(e, n), d(i), r;
	}, [
		l,
		d,
		s,
		t.collection,
		u
	]), _ = J.useCallback(() => {
		o(null);
	}, [o]), v = J.useMemo(() => s.buildColumnWidths(i, t.collection, m), [
		i,
		t.collection,
		m,
		s
	]);
	return J.useMemo(() => ({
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
var la = {
	ascending: `descending`,
	descending: `ascending`
}, ua = class {
	constructor(e) {
		if (this.collection = e.collection, this.disabledKeys = e.disabledKeys, this.disabledBehavior = e.disabledBehavior || `all`, this.direction = e.direction, this.collator = e.collator, !e.layout && !e.ref) throw Error(`Either a layout or a ref must be specified.`);
		this.layoutDelegate = e.layoutDelegate || (e.layout ? new da(e.layout) : new _n(e.ref)), this.focusMode = e.focusMode ?? `row`;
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
			if ((r = this.collection.getKeyAfter(r)) == null) return null;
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
		if ((n = this.findNextKey(n, (e) => e.type === `item`, t?.includeDisabled)) != null) {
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
		if ((n = this.findPreviousKey(n, (e) => e.type === `item`, t?.includeDisabled)) != null) {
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
			return (this.direction === `rtl` ? ut(e)?.key : W(e)?.key) ?? null;
		}
		if (this.isCell(t) && t.parentKey != null) {
			let n = this.collection.getItem(t.parentKey);
			if (!n) return null;
			let r = U(n, this.collection), i = (this.direction === `rtl` ? ct(r, t.index - 1) : ct(r, t.index + 1)) ?? null;
			return i ? i.key ?? null : this.focusMode === `row` ? t.parentKey ?? null : (this.direction === `rtl` ? this.getFirstKey(e) : this.getLastKey(e)) ?? null;
		}
		return null;
	}
	getKeyLeftOf(e) {
		let t = this.collection.getItem(e);
		if (!t) return null;
		if (this.isRow(t)) {
			let e = U(t, this.collection);
			return (this.direction === `rtl` ? W(e)?.key : ut(e)?.key) ?? null;
		}
		if (this.isCell(t) && t.parentKey != null) {
			let n = this.collection.getItem(t.parentKey);
			if (!n) return null;
			let r = U(n, this.collection), i = (this.direction === `rtl` ? ct(r, t.index + 1) : ct(r, t.index - 1)) ?? null;
			return i ? i.key ?? null : this.focusMode === `row` ? t.parentKey ?? null : (this.direction === `rtl` ? this.getLastKey(e) : this.getFirstKey(e)) ?? null;
		}
		return null;
	}
	getFirstKey(e, t) {
		let n = e ?? null, r;
		if (n != null) {
			if (!(r = this.collection.getItem(n))) return null;
			if (this.isCell(r) && !t && r.parentKey != null) {
				let e = this.collection.getItem(r.parentKey);
				return e ? W(U(e, this.collection))?.key ?? null : null;
			}
		}
		if ((n = this.findNextKey(void 0, (e) => e.type === `item`)) != null && (r && this.isCell(r) && t || this.focusMode === `cell`)) {
			let e = this.collection.getItem(n);
			if (!e) return null;
			n = W(U(e, this.collection))?.key ?? null;
		}
		return n;
	}
	getLastKey(e, t) {
		let n = e ?? null, r;
		if (n != null) {
			if (!(r = this.collection.getItem(n))) return null;
			if (this.isCell(r) && !t && r.parentKey != null) {
				let e = this.collection.getItem(r.parentKey);
				if (!e) return null;
				let t = U(e, this.collection);
				return ut(t)?.key ?? null;
			}
		}
		if ((n = this.findPreviousKey(void 0, (e) => e.type === `item`)) != null && (r && this.isCell(r) && t || this.focusMode === `cell`)) {
			let e = this.collection.getItem(n);
			if (!e) return null;
			let t = U(e, this.collection);
			n = ut(t)?.key ?? null;
		}
		return n;
	}
	getKeyPageAbove(e) {
		let t = e, n = this.layoutDelegate.getItemRect(t);
		if (!n) return null;
		let r = Math.max(0, n.y + n.height - this.layoutDelegate.getVisibleRect().height);
		for (; n && n.y > r && t != null && (t = this.getKeyAbove(t) ?? null) != null;) n = this.layoutDelegate.getItemRect(t);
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
		if ((n = t ?? this.getFirstKey()) == null) return null;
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
			(n = this.findNextKey(n, (e) => e.type === `item`)) == null && !a && (n = this.getFirstKey(), a = !0);
		}
		return null;
	}
}, da = class {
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
}, fa = new WeakMap(), pa = new WeakMap();
function ma(e) {
	return typeof e == `string` ? e.replace(/\s*/g, ``) : `` + e;
}
function ha(e, t) {
	let n = pa.get(e);
	if (!n) throw Error(`Unknown grid`);
	return `${n}-${ma(t)}`;
}
function ga(e, t, n) {
	let r = pa.get(e);
	if (!r) throw Error(`Unknown grid`);
	return `${r}-${ma(t)}-${ma(n)}`;
}
function _a(e, t) {
	return [...e.collection.rowHeaderColumnKeys].map((n) => ga(e, t, n)).join(` `);
}
var eo = {};
eo = {
	ascending: `تصاعدي`,
	ascendingSort: (e) => `ترتيب حسب العمود ${e.columnName} بترتيب تصاعدي`,
	collapse: `طي`,
	columnSize: (e) => `${e.value} بالبكسل`,
	descending: `تنازلي`,
	descendingSort: (e) => `ترتيب حسب العمود ${e.columnName} بترتيب تنازلي`,
	expand: `تمديد`,
	resizerDescription: `اضغط على مفتاح Enter لبدء تغيير الحجم`,
	select: `تحديد`,
	selectAll: `تحديد الكل`,
	sortable: `عمود قابل للترتيب`
};
var to = {};
to = {
	ascending: `възходящ`,
	ascendingSort: (e) => `сортирано по колона ${e.columnName} във възходящ ред`,
	collapse: `Свиване`,
	columnSize: (e) => `${e.value} пиксела`,
	descending: `низходящ`,
	descendingSort: (e) => `сортирано по колона ${e.columnName} в низходящ ред`,
	expand: `Разширяване`,
	resizerDescription: `Натиснете „Enter“, за да започнете да преоразмерявате`,
	select: `Изберете`,
	selectAll: `Изберете всичко`,
	sortable: `сортираща колона`
};
var no = {};
no = {
	ascending: `vzestupně`,
	ascendingSort: (e) => `řazeno vzestupně podle sloupce ${e.columnName}`,
	collapse: `Sbalit`,
	columnSize: (e) => `${e.value} pixelů`,
	descending: `sestupně`,
	descendingSort: (e) => `řazeno sestupně podle sloupce ${e.columnName}`,
	expand: `Roztáhnout`,
	resizerDescription: `Stisknutím klávesy Enter začnete měnit velikost`,
	select: `Vybrat`,
	selectAll: `Vybrat vše`,
	sortable: `sloupec s možností řazení`
};
var ro = {};
ro = {
	ascending: `stigende`,
	ascendingSort: (e) => `sorteret efter kolonne ${e.columnName} i stigende rækkefølge`,
	collapse: `Skjul`,
	columnSize: (e) => `${e.value} pixels`,
	descending: `faldende`,
	descendingSort: (e) => `sorteret efter kolonne ${e.columnName} i faldende rækkefølge`,
	expand: `Udvid`,
	resizerDescription: `Tryk på Enter for at ændre størrelse`,
	select: `Vælg`,
	selectAll: `Vælg alle`,
	sortable: `sorterbar kolonne`
};
var io = {};
io = {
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
var ao = {};
ao = {
	ascending: `αύξουσα`,
	ascendingSort: (e) => `διαλογή ανά στήλη ${e.columnName} σε αύξουσα σειρά`,
	collapse: `Σύμπτυξη`,
	columnSize: (e) => `${e.value} pixel`,
	descending: `φθίνουσα`,
	descendingSort: (e) => `διαλογή ανά στήλη ${e.columnName} σε φθίνουσα σειρά`,
	expand: `Ανάπτυξη`,
	resizerDescription: `Πατήστε Enter για έναρξη της αλλαγής μεγέθους`,
	select: `Επιλογή`,
	selectAll: `Επιλογή όλων`,
	sortable: `Στήλη διαλογής`
};
var oo = {};
oo = {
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
var so = {};
so = {
	ascending: `ascendente`,
	ascendingSort: (e) => `ordenado por columna ${e.columnName} en sentido ascendente`,
	collapse: `Contraer`,
	columnSize: (e) => `${e.value} píxeles`,
	descending: `descendente`,
	descendingSort: (e) => `ordenado por columna ${e.columnName} en orden descendente`,
	expand: `Ampliar`,
	resizerDescription: `Pulse Intro para empezar a redimensionar`,
	select: `Seleccionar`,
	selectAll: `Seleccionar todos`,
	sortable: `columna ordenable`
};
var co = {};
co = {
	ascending: `tõusev järjestus`,
	ascendingSort: (e) => `sorditud veeru järgi ${e.columnName} tõusvas järjestuses`,
	collapse: `Ahenda`,
	columnSize: (e) => `${e.value} pikslit`,
	descending: `laskuv järjestus`,
	descendingSort: (e) => `sorditud veeru järgi ${e.columnName} laskuvas järjestuses`,
	expand: `Laienda`,
	resizerDescription: `Suuruse muutmise alustamiseks vajutage klahvi Enter`,
	select: `Vali`,
	selectAll: `Vali kõik`,
	sortable: `sorditav veerg`
};
var lo = {};
lo = {
	ascending: `nouseva`,
	ascendingSort: (e) => `lajiteltu sarakkeen ${e.columnName} mukaan nousevassa järjestyksessä`,
	collapse: `Pienennä`,
	columnSize: (e) => `${e.value} pikseliä`,
	descending: `laskeva`,
	descendingSort: (e) => `lajiteltu sarakkeen ${e.columnName} mukaan laskevassa järjestyksessä`,
	expand: `Laajenna`,
	resizerDescription: `Aloita koon muutos painamalla Enter-näppäintä`,
	select: `Valitse`,
	selectAll: `Valitse kaikki`,
	sortable: `lajiteltava sarake`
};
var uo = {};
uo = {
	ascending: `croissant`,
	ascendingSort: (e) => `trié en fonction de la colonne\xA0${e.columnName} par ordre croissant`,
	collapse: `Réduire`,
	columnSize: (e) => `${e.value}\xa0pixels`,
	descending: `décroissant`,
	descendingSort: (e) => `trié en fonction de la colonne\xA0${e.columnName} par ordre décroissant`,
	expand: `Développer`,
	resizerDescription: `Appuyez sur Entrée pour commencer le redimensionnement.`,
	select: `Sélectionner`,
	selectAll: `Sélectionner tout`,
	sortable: `colonne triable`
};
var fo = {};
fo = {
	ascending: `עולה`,
	ascendingSort: (e) => `מוין לפי עמודה ${e.columnName} בסדר עולה`,
	collapse: `כווץ`,
	columnSize: (e) => `${e.value} פיקסלים`,
	descending: `יורד`,
	descendingSort: (e) => `מוין לפי עמודה ${e.columnName} בסדר יורד`,
	expand: `הרחב`,
	resizerDescription: `הקש Enter כדי לשנות את הגודל`,
	select: `בחר`,
	selectAll: `בחר הכול`,
	sortable: `עמודה שניתן למיין`
};
var po = {};
po = {
	ascending: `rastući`,
	ascendingSort: (e) => `razvrstano po stupcima ${e.columnName} rastućem redoslijedom`,
	collapse: `Sažmi`,
	columnSize: (e) => `${e.value} piksela`,
	descending: `padajući`,
	descendingSort: (e) => `razvrstano po stupcima ${e.columnName} padajućim redoslijedom`,
	expand: `Proširi`,
	resizerDescription: `Pritisnite Enter da biste započeli promenu veličine`,
	select: `Odaberite`,
	selectAll: `Odaberite sve`,
	sortable: `stupac koji se može razvrstati`
};
var mo = {};
mo = {
	ascending: `növekvő`,
	ascendingSort: (e) => `rendezve a(z) ${e.columnName} oszlop szerint, növekvő sorrendben`,
	collapse: `Összecsukás`,
	columnSize: (e) => `${e.value} képpont`,
	descending: `csökkenő`,
	descendingSort: (e) => `rendezve a(z) ${e.columnName} oszlop szerint, csökkenő sorrendben`,
	expand: `Kibontás`,
	resizerDescription: `Nyomja le az Enter billentyűt az átméretezés megkezdéséhez`,
	select: `Kijelölés`,
	selectAll: `Összes kijelölése`,
	sortable: `rendezendő oszlop`
};
var ho = {};
ho = {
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
var go = {};
go = {
	ascending: `昇順`,
	ascendingSort: (e) => `列 ${e.columnName} を昇順で並べ替え`,
	collapse: `折りたたむ`,
	columnSize: (e) => `${e.value} ピクセル`,
	descending: `降順`,
	descendingSort: (e) => `列 ${e.columnName} を降順で並べ替え`,
	expand: `展開`,
	resizerDescription: `Enter キーを押してサイズ変更を開始`,
	select: `選択`,
	selectAll: `すべて選択`,
	sortable: `並べ替え可能な列`
};
var _o = {};
_o = {
	ascending: `오름차순`,
	ascendingSort: (e) => `${e.columnName} 열을 기준으로 오름차순으로 정렬됨`,
	collapse: `접기`,
	columnSize: (e) => `${e.value} 픽셀`,
	descending: `내림차순`,
	descendingSort: (e) => `${e.columnName} 열을 기준으로 내림차순으로 정렬됨`,
	expand: `펼치기`,
	resizerDescription: `크기 조정을 시작하려면 Enter를 누르세요.`,
	select: `선택`,
	selectAll: `모두 선택`,
	sortable: `정렬 가능한 열`
};
var es = {};
es = {
	ascending: `didėjančia tvarka`,
	ascendingSort: (e) => `surikiuota pagal stulpelį ${e.columnName} didėjančia tvarka`,
	collapse: `Sutraukti`,
	columnSize: (e) => `${e.value} piks.`,
	descending: `mažėjančia tvarka`,
	descendingSort: (e) => `surikiuota pagal stulpelį ${e.columnName} mažėjančia tvarka`,
	expand: `Išskleisti`,
	resizerDescription: `Paspauskite „Enter“, kad pradėtumėte keisti dydį`,
	select: `Pasirinkti`,
	selectAll: `Pasirinkti viską`,
	sortable: `rikiuojamas stulpelis`
};
var ts = {};
ts = {
	ascending: `augošā secībā`,
	ascendingSort: (e) => `kārtots pēc kolonnas ${e.columnName} augošā secībā`,
	collapse: `Sakļaut`,
	columnSize: (e) => `${e.value} pikseļi`,
	descending: `dilstošā secībā`,
	descendingSort: (e) => `kārtots pēc kolonnas ${e.columnName} dilstošā secībā`,
	expand: `Izvērst`,
	resizerDescription: `Nospiediet Enter, lai sāktu izmēru mainīšanu`,
	select: `Atlasīt`,
	selectAll: `Atlasīt visu`,
	sortable: `kārtojamā kolonna`
};
var ns = {};
ns = {
	ascending: `stigende`,
	ascendingSort: (e) => `sortert etter kolonne ${e.columnName} i stigende rekkefølge`,
	collapse: `Skjul`,
	columnSize: (e) => `${e.value} piksler`,
	descending: `synkende`,
	descendingSort: (e) => `sortert etter kolonne ${e.columnName} i synkende rekkefølge`,
	expand: `Utvid`,
	resizerDescription: `Trykk på Enter for å starte størrelsesendring`,
	select: `Velg`,
	selectAll: `Velg alle`,
	sortable: `kolonne som kan sorteres`
};
var rs = {};
rs = {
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
var is = {};
is = {
	ascending: `rosnąco`,
	ascendingSort: (e) => `posortowano według kolumny ${e.columnName} w porządku rosnącym`,
	collapse: `Zwiń`,
	columnSize: (e) => `Liczba pikseli: ${e.value}`,
	descending: `malejąco`,
	descendingSort: (e) => `posortowano według kolumny ${e.columnName} w porządku malejącym`,
	expand: `Rozwiń`,
	resizerDescription: `Naciśnij Enter, aby rozpocząć zmienianie rozmiaru`,
	select: `Zaznacz`,
	selectAll: `Zaznacz wszystko`,
	sortable: `kolumna z możliwością sortowania`
};
var as = {};
as = {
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
var os = {};
os = {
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
var ss = {};
ss = {
	ascending: `crescătoare`,
	ascendingSort: (e) => `sortate după coloana ${e.columnName} în ordine crescătoare`,
	collapse: `Restrângeți`,
	columnSize: (e) => `${e.value} pixeli`,
	descending: `descrescătoare`,
	descendingSort: (e) => `sortate după coloana ${e.columnName} în ordine descrescătoare`,
	expand: `Extindeți`,
	resizerDescription: `Apăsați pe Enter pentru a începe redimensionarea`,
	select: `Selectare`,
	selectAll: `Selectare totală`,
	sortable: `coloană sortabilă`
};
var cs = {};
cs = {
	ascending: `возрастание`,
	ascendingSort: (e) => `сортировать столбец ${e.columnName} в порядке возрастания`,
	collapse: `Свернуть`,
	columnSize: (e) => `${e.value} пикс.`,
	descending: `убывание`,
	descendingSort: (e) => `сортировать столбец ${e.columnName} в порядке убывания`,
	expand: `Развернуть`,
	resizerDescription: `Нажмите клавишу Enter для начала изменения размеров`,
	select: `Выбрать`,
	selectAll: `Выбрать все`,
	sortable: `сортируемый столбец`
};
var ls = {};
ls = {
	ascending: `vzostupne`,
	ascendingSort: (e) => `zoradené zostupne podľa stĺpca ${e.columnName}`,
	collapse: `Zbaliť`,
	columnSize: (e) => `Počet pixelov: ${e.value}`,
	descending: `zostupne`,
	descendingSort: (e) => `zoradené zostupne podľa stĺpca ${e.columnName}`,
	expand: `Rozbaliť`,
	resizerDescription: `Stlačením klávesu Enter začnete zmenu veľkosti`,
	select: `Vybrať`,
	selectAll: `Vybrať všetko`,
	sortable: `zoraditeľný stĺpec`
};
var us = {};
us = {
	ascending: `naraščajoče`,
	ascendingSort: (e) => `razvrščeno po stolpcu ${e.columnName} v naraščajočem vrstnem redu`,
	collapse: `Strni`,
	columnSize: (e) => `${e.value} slikovnih pik`,
	descending: `padajoče`,
	descendingSort: (e) => `razvrščeno po stolpcu ${e.columnName} v padajočem vrstnem redu`,
	expand: `Razširi`,
	resizerDescription: `Pritisnite tipko Enter da začnete spreminjati velikost`,
	select: `Izberite`,
	selectAll: `Izberite vse`,
	sortable: `razvrstljivi stolpec`
};
var ds = {};
ds = {
	ascending: `rastući`,
	ascendingSort: (e) => `sortirano po kolonama ${e.columnName} rastućim redosledom`,
	collapse: `Skupi`,
	columnSize: (e) => `${e.value} piksela`,
	descending: `padajući`,
	descendingSort: (e) => `sortirano po kolonama ${e.columnName} padajućim redosledom`,
	expand: `Proširi`,
	resizerDescription: `Pritisnite Enter da biste započeli promenu veličine`,
	select: `Izaberite`,
	selectAll: `Izaberite sve`,
	sortable: `kolona koja se može sortirati`
};
var fs = {};
fs = {
	ascending: `stigande`,
	ascendingSort: (e) => `sorterat på kolumn ${e.columnName} i stigande ordning`,
	collapse: `Dölj`,
	columnSize: (e) => `${e.value} pixlar`,
	descending: `fallande`,
	descendingSort: (e) => `sorterat på kolumn ${e.columnName} i fallande ordning`,
	expand: `Expandera`,
	resizerDescription: `Tryck på Retur för att börja ändra storlek`,
	select: `Markera`,
	selectAll: `Markera allt`,
	sortable: `sorterbar kolumn`
};
var ps = {};
ps = {
	ascending: `artan sırada`,
	ascendingSort: (e) => `${e.columnName} sütuna göre artan düzende sırala`,
	collapse: `Daralt`,
	columnSize: (e) => `${e.value} piksel`,
	descending: `azalan sırada`,
	descendingSort: (e) => `${e.columnName} sütuna göre azalan düzende sırala`,
	expand: `Genişlet`,
	resizerDescription: `Yeniden boyutlandırmak için Enter'a basın`,
	select: `Seç`,
	selectAll: `Tümünü Seç`,
	sortable: `Sıralanabilir sütun`
};
var ms = {};
ms = {
	ascending: `висхідний`,
	ascendingSort: (e) => `відсортовано за стовпцем ${e.columnName} у висхідному порядку`,
	collapse: `Згорнути`,
	columnSize: (e) => `${e.value} пікс.`,
	descending: `низхідний`,
	descendingSort: (e) => `відсортовано за стовпцем ${e.columnName} у низхідному порядку`,
	expand: `Розгорнути`,
	resizerDescription: `Натисніть Enter, щоб почати зміну розміру`,
	select: `Вибрати`,
	selectAll: `Вибрати все`,
	sortable: `сортувальний стовпець`
};
var hs = {};
hs = {
	ascending: `升序`,
	ascendingSort: (e) => `按列 ${e.columnName} 升序排序`,
	collapse: `折叠`,
	columnSize: (e) => `${e.value} 像素`,
	descending: `降序`,
	descendingSort: (e) => `按列 ${e.columnName} 降序排序`,
	expand: `扩展`,
	resizerDescription: `按 Enter 开始调整大小。`,
	select: `选择`,
	selectAll: `全选`,
	sortable: `可排序的列`
};
var gs = {};
gs = {
	ascending: `遞增`,
	ascendingSort: (e) => `已依據「${e.columnName}」欄遞增排序`,
	collapse: `收合`,
	columnSize: (e) => `${e.value} 像素`,
	descending: `遞減`,
	descendingSort: (e) => `已依據「${e.columnName}」欄遞減排序`,
	expand: `展開`,
	resizerDescription: `按 Enter 鍵以開始調整大小`,
	select: `選取`,
	selectAll: `全選`,
	sortable: `可排序的欄`
};
var _s = {};
_s = {
	"ar-AE": eo,
	"bg-BG": to,
	"cs-CZ": no,
	"da-DK": ro,
	"de-DE": io,
	"el-GR": ao,
	"en-US": oo,
	"es-ES": so,
	"et-EE": co,
	"fi-FI": lo,
	"fr-FR": uo,
	"he-IL": fo,
	"hr-HR": po,
	"hu-HU": mo,
	"it-IT": ho,
	"ja-JP": go,
	"ko-KR": _o,
	"lt-LT": es,
	"lv-LV": ts,
	"nb-NO": ns,
	"nl-NL": rs,
	"pl-PL": is,
	"pt-BR": as,
	"pt-PT": os,
	"ro-RO": ss,
	"ru-RU": cs,
	"sk-SK": ls,
	"sl-SI": us,
	"sr-SP": ds,
	"sv-SE": fs,
	"tr-TR": ps,
	"uk-UA": ms,
	"zh-CN": hs,
	"zh-TW": gs
};
var ec = class extends ua {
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
			(r = this.getKeyBelow(r)) == null && !a && (r = this.getFirstKey(), a = !0);
		}
		return null;
	}
};
function tc(e, t, n) {
	let { node: r, isVirtualized: i, focusMode: a, allowsArrowNavigation: o, shouldSelectOnPressUp: s, onAction: c } = e, { direction: d } = l(), { keyboardDelegate: f, actions: { onCellAction: p }, keyboardNavigationBehavior: m } = fa.get(t), h = a ?? (m === `tab` ? `cell` : `child`), g = J.useRef(null), v = J.useRef(null), y = () => {
		if (n.current) {
			let e = en(n.current);
			if (h === `child`) {
				let i = _(T(n.current));
				if (L(n.current) && n.current !== i) return;
				let a = T(n.current);
				if (!i || i === a.body || i === n.current) {
					let e = v.current;
					if (e && g.current === r.key && u(n.current, e)) {
						C(e);
						return;
					}
				}
				let o = t.selectionManager.childFocusStrategy === `last` ? nc(e) : e.firstChild();
				if (o) {
					C(o);
					return;
				}
			}
			(g.current != null && r.key !== g.current || !L(n.current)) && C(n.current);
		}
	}, { itemProps: b, isPressed: x } = at({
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
			let a = en(n.current);
			switch (a.currentNode = i, e.key) {
				case `ArrowLeft`: {
					let t = d === `rtl` ? a.nextNode() : a.previousNode();
					if (h === `child` && t === n.current && (t = null), e.preventDefault(), e.stopPropagation(), t) C(t), rt(t, { containingElement: gn(n.current) });
					else {
						if (f.getKeyLeftOf?.(r.key) !== r.key) {
							n.current.parentElement?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent));
							break;
						}
						h === `cell` && d === `rtl` ? (C(n.current), rt(n.current, { containingElement: gn(n.current) })) : (a.currentNode = n.current, (t = d === `rtl` ? a.firstChild() : nc(a)) && (C(t), rt(t, { containingElement: gn(n.current) })));
					}
					break;
				}
				case `ArrowRight`: {
					let t = d === `rtl` ? a.previousNode() : a.nextNode();
					if (h === `child` && t === n.current && (t = null), e.preventDefault(), e.stopPropagation(), t) C(t), rt(t, { containingElement: gn(n.current) });
					else {
						if (f.getKeyRightOf?.(r.key) !== r.key) {
							n.current.parentElement?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent));
							break;
						}
						h === `cell` && d === `ltr` ? (C(n.current), rt(n.current, { containingElement: gn(n.current) })) : (a.currentNode = n.current, (t = d === `rtl` ? nc(a) : a.firstChild()) && (C(t), rt(t, { containingElement: gn(n.current) })));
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
					let t = en(n.current, { tabbable: !0 });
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
function nc(e) {
	let t = null, n = null;
	do
		(n = e.lastChild()) && (t = n);
	while (n);
	return t;
}
var rc = {
	expand: {
		ltr: `ArrowRight`,
		rtl: `ArrowLeft`
	},
	collapse: {
		ltr: `ArrowLeft`,
		rtl: `ArrowRight`
	}
};
function ic(e, t) {
	return `lastChildKey` in t ? t.lastChildKey == null ? null : e.getItem(t.lastChildKey) : Array.from(t.childNodes).findLast((e) => e.parentKey === t.key);
}
function ac() {
	return { rowGroupProps: { role: `rowgroup` } };
}
var oc = he(t(), 1), sc = class extends dn {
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
		return new ul(-2);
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
		if (this.headerRows = na(t, this.columns), this.columnsDirty = !1, this.rowHeaderColumnKeys.size === 0 && this.columns.length > 0 && !e) throw Error(`A table must have at least one Column with the isRowHeader prop set to true`);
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
		return (n ??= t.parentKey) != null && this.getItem(n)?.type === `tableheader` ? null : n;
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
				if ((r = e == null ? null : n.getItem(e)) && r.parentKey === t.parentKey) break;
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
		super(...e), this.headerRows = [], this.columns = [], this.rows = [], this.rowHeaderColumnKeys = new Set(), this.head = new el(-1), this.columnsDirty = !0, this.expandedKeys = new Set();
	}
}, cc = J.createContext(null), lc = J.forwardRef(function(e, t) {
	let n = k(t), r = J.useRef(null), i = J.useRef(null), [a, o] = J.useState(0);
	R(() => {
		let e = r.current;
		for (; e && e !== n.current && !nt(e);) e = e.parentElement;
		i.current = e;
	}, [n]), rr({
		ref: i,
		box: `border-box`,
		onResize() {
			o(i.current?.clientWidth ?? 0);
		}
	}), R(() => {
		o(i.current?.clientWidth ?? 0);
	}, []);
	let s = J.useMemo(() => ({
		tableRef: r,
		scrollRef: i,
		tableWidth: a,
		useTableColumnResizeState: ca,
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
	return J.createElement(z.div, {
		render: e.render,
		...p(e, { global: !0 }),
		ref: n,
		className: e.className || `react-aria-ResizableTableContainer`,
		style: e.style,
		onScroll: e.onScroll
	}, J.createElement(cc.Provider, { value: s }, e.children));
}), uc = J.createContext(null), dc = J.createContext(null), fc = J.createContext(null), pc = J.forwardRef(function(e, t) {
	[e, t] = m(e, t, uc);
	let n = lt(e), { selectionBehavior: r, selectionMode: i, disallowEmptySelection: a } = n, o = !!e.dragAndDropHooks?.useDraggableCollectionState, s = J.useMemo(() => ({
		selectionBehavior: i === `none` ? null : r,
		selectionMode: i,
		disallowEmptySelection: a,
		allowsDragging: o
	}), [
		r,
		i,
		a,
		o
	]), c = J.createElement(_c.Provider, { value: s }, J.createElement(cn, e));
	return J.createElement(un, {
		content: c,
		createCollection: () => new sc()
	}, (r) => J.createElement(gc, {
		props: e,
		forwardedRef: t,
		selectionState: n,
		collection: r
	}));
}), mc = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.table, {
		...e,
		ref: t
	});
}), hc = {
	expand: {
		ltr: `ArrowRight`,
		rtl: `ArrowLeft`
	},
	collapse: {
		ltr: `ArrowLeft`,
		rtl: `ArrowRight`
	}
};
function gc({ props: e, forwardedRef: t, selectionState: n, collection: r }) {
	[e, t] = m(e, t, pt);
	let { shouldUseVirtualFocus: i, disallowTypeAhead: s, filter: d, ...f } = e, h = J.useContext(cc);
	t = k(J.useMemo(() => w(t, h?.tableRef), [t, h?.tableRef]));
	let [g, _] = tr(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set(), e.onExpandedChange);
	r = J.useMemo(() => r.withExpandedKeys(g), [r, g]);
	let v = function(e) {
		let [t, n] = J.useState(!1), { selectionMode: r = `none`, showSelectionCheckboxes: i, showDragButtons: a, treeColumn: o = null } = e, s = J.useMemo(() => ({
			showSelectionCheckboxes: i && r !== `none`,
			showDragButtons: a,
			selectionMode: r,
			columns: []
		}), [
			e.children,
			i,
			r,
			a
		]), c = dt(e, J.useCallback((e) => new ra(e, null, s), [s]), s), { disabledKeys: l, selectionManager: u } = function(e) {
			let { collection: t, focusMode: n } = e, r = e.UNSAFE_selectionState || lt(e), i = J.useMemo(() => e.disabledKeys ? new Set(e.disabledKeys) : new Set(), [e.disabledKeys]), a = r.setFocusedKey;
			r.setFocusedKey = (e, r) => {
				if (n === `cell` && e != null) {
					let n = t.getItem(e);
					if (n?.type === `item`) {
						let i = U(n, t);
						e = r === `last` ? ut(i)?.key ?? null : W(i)?.key ?? null;
					}
				}
				a(e, r);
			};
			let o = J.useMemo(() => new st(t, r), [t, r]), s = J.useRef(null);
			return J.useEffect(() => {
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
		}({
			...e,
			collection: c,
			disabledBehavior: e.disabledBehavior || `selection`
		}), [d, f] = tr(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set(), e.onExpandedChange);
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
					direction: n ?? (e.sortDescriptor?.column === t ? la[e.sortDescriptor.direction] : `ascending`)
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
	}({
		...f,
		collection: r,
		children: void 0,
		UNSAFE_selectionState: n,
		expandedKeys: g,
		onExpandedChange: _
	}), y = function(e, t) {
		let n = J.useMemo(() => t ? e.collection.filter(t) : e.collection, [e.collection, t]), r = e.selectionManager.withCollection(n);
		return {
			...e,
			collection: n,
			selectionManager: r
		};
	}(v, d), { isVirtualized: b, layoutDelegate: C, dropTargetDelegate: T, CollectionRoot: O } = J.useContext(K), { dragAndDropHooks: j } = e, { gridProps: M } = function(e, t, n) {
		let { keyboardDelegate: r, isVirtualized: i, layoutDelegate: a, layout: o } = e, s = hn({
			usage: `search`,
			sensitivity: `base`
		}), { direction: c } = l(), d = t.selectionManager.disabledBehavior, f = J.useMemo(() => r || new ec({
			collection: t.collection,
			disabledKeys: t.disabledKeys,
			disabledBehavior: d,
			ref: n,
			direction: c,
			collator: s,
			layoutDelegate: a,
			layout: o
		}), [
			r,
			t.collection,
			t.disabledKeys,
			d,
			n,
			c,
			s,
			a,
			o
		]), m = ee(e.id);
		pa.set(t, m);
		let { gridProps: h } = function(e, t, n) {
			let { isVirtualized: r, disallowTypeAhead: i, keyboardDelegate: a, focusMode: o, scrollRef: s, getRowText: c, onRowAction: d, onCellAction: f, escapeKeyBehavior: m = `clearSelection`, shouldSelectOnPressUp: h, keyboardNavigationBehavior: g = `arrow` } = e, { selectionManager: _ } = t;
			!e[`aria-label`] && !e[`aria-labelledby`] && console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);
			let v = hn({
				usage: `search`,
				sensitivity: `base`
			}), { direction: y } = l(), b = t.selectionManager.disabledBehavior, x = J.useMemo(() => a || new ua({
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
			]), { collectionProps: C } = G({
				ref: n,
				selectionManager: _,
				keyboardDelegate: x,
				isVirtualized: r,
				scrollRef: s,
				disallowTypeAhead: i,
				escapeKeyBehavior: m
			}), w = ee(e.id);
			fa.set(t, {
				keyboardDelegate: x,
				actions: {
					onRowAction: d,
					onCellAction: f
				},
				shouldSelectOnPressUp: h,
				keyboardNavigationBehavior: g
			});
			let T = ar({
				selectionManager: _,
				hasItemActions: !!(d || f)
			}), E = p(e, { labelable: !0 }), D = J.useCallback((e) => {
				_.isFocused ? u(e.currentTarget, S(e)) || _.setFocused(!1) : u(e.currentTarget, S(e)) && _.setFocused(!0);
			}, [_]), O = J.useMemo(() => ({
				onBlur: C.onBlur,
				onFocus: D
			}), [D, C.onBlur]), k = or(n, { isDisabled: t.collection.size !== 0 }), j = A(E, {
				role: `grid`,
				id: w,
				"aria-multiselectable": _.selectionMode === `multiple` ? `true` : void 0
			}, t.isKeyboardNavigationDisabled ? O : C, t.collection.size === 0 && { tabIndex: k ? -1 : 0 } || void 0, T);
			return r && (j[`aria-rowcount`] = t.collection.size, j[`aria-colcount`] = t.collection.columnCount), ir({ getRowText: c }, t), { gridProps: j };
		}({
			...e,
			id: m,
			keyboardDelegate: f
		}, t, n);
		i && (h[`aria-rowcount`] = t.collection.size + t.collection.headerRows.length), t.treeColumn != null && (h.role = `treegrid`);
		let { column: g, direction: _ } = t.sortDescriptor || {}, v = nr(function(e) {
			return e && e.__esModule ? e.default : e;
		}(_s), `@react-aria/table`), y = J.useMemo(() => {
			let e = t.collection.columns.find((e) => e.key === g)?.textValue ?? ``;
			return _ && g ? v.format(`${_}Sort`, { columnName: e }) : void 0;
		}, [
			_,
			g,
			t.collection.columns
		]), b = ot(y);
		return sr(() => {
			y && oe(y, `assertive`, 500);
		}, [y]), { gridProps: A(h, b, { "aria-describedby": [b[`aria-describedby`], h[`aria-describedby`]].filter(Boolean).join(` `) }) };
	}({
		...f,
		layoutDelegate: C,
		isVirtualized: b
	}, y, t), N = y.selectionManager, P = !!j?.useDraggableCollectionState, F = !!j?.useDroppableCollectionState;
	J.useRef(P), J.useRef(F), J.useEffect(() => {}, [P, F]);
	let I, L, R, te = !1, ne = null, z = J.useRef(null), { direction: re } = l(), [B] = J.useState(() => new nn());
	if (P && j) {
		I = j.useDraggableCollectionState({
			collection: y.collection,
			selectionManager: N,
			preview: j.renderDragPreview ? z : void 0
		}), j.useDraggableCollection({}, I, t);
		let e = j.DragPreview;
		ne = j.renderDragPreview ? J.createElement(e, { ref: z }, j.renderDragPreview) : null;
	}
	if (F && j) {
		L = j.useDroppableCollectionState({
			collection: y.collection,
			selectionManager: N
		});
		let e = new mn({
			collection: y.collection,
			disabledKeys: N.disabledKeys,
			disabledBehavior: N.disabledBehavior,
			ref: t,
			layoutDelegate: C
		}), n = j.dropTargetDelegate || T || new j.ListDropTargetDelegate(r.rows, t);
		B.setup(n, v, re), R = j.useDroppableCollection({
			keyboardDelegate: e,
			dropTargetDelegate: B,
			onDropActivate: (e) => {
				if (e.target.type === `item`) {
					let t = e.target.key, n = v.collection.getItem(t), r = g.has(t);
					n && n.hasChildNodes && (!r || j?.isVirtualDragging?.()) && v.toggleKey(t);
				}
			},
			onKeyDown: (e) => {
				let t = L?.target;
				if (t && t.type === `item` && t.dropPosition === `on`) {
					let n = v.collection.getItem(t.key);
					(e.key === hc.expand[re] && n?.hasChildNodes && !v.expandedKeys.has(t.key) || e.key === hc.collapse[re] && n?.hasChildNodes && v.expandedKeys.has(t.key)) && v.toggleKey(t.key);
				}
			}
		}, L, t), te = L.isDropTarget({ type: `root` });
	}
	let { focusProps: ie, isFocused: V, isFocusVisible: ae } = x(), se = E({
		...e,
		children: void 0,
		defaultClassName: `react-aria-Table`,
		values: {
			isDropTarget: te,
			isFocused: V,
			isFocusVisible: ae,
			state: y
		}
	}), ce = !(!P || I?.isDisabled), le = se.style, ue = null;
	h && (ue = h.useTableColumnResizeState({ tableWidth: h.tableWidth }, y), b || (le = {
		...le,
		tableLayout: `fixed`,
		width: `min-content`
	}));
	let H = p(e, { global: !0 });
	return J.createElement(D, { values: [
		[dc, y],
		[fc, ue],
		[c, {
			dragAndDropHooks: j,
			dragState: I,
			dropState: L
		}],
		[o, { render: nu }],
		[pt, null],
		[ft, null]
	] }, J.createElement(_t, null, J.createElement(mc, {
		...A(H, se, M, ie, R?.collectionProps),
		style: le,
		ref: t,
		slot: e.slot || void 0,
		onScroll: e.onScroll,
		"data-allows-dragging": ce || void 0,
		"data-drop-target": te || void 0,
		"data-focused": V || void 0,
		"data-focus-visible": ae || void 0
	}, J.createElement(gt, null, J.createElement(O, {
		collection: y.collection,
		scrollRef: h?.scrollRef ?? t,
		persistedKeys: a(N, j, L)
	})))), ne);
}
var _c = J.createContext(null), el = class extends sn {
	static {
		this.type = `tableheader`;
	}
}, tl = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.thead, {
		...e,
		ref: t
	});
}), nl = fn(el, (e, t) => {
	let n = J.useContext(dc).collection, r = on({
		items: n.headerRows,
		children: J.useCallback((e) => {
			if (e.type === `headerrow`) return J.createElement(il, { item: e });
			throw Error(`Unsupported node type in TableHeader: ` + e.type);
		}, [])
	}), { rowGroupProps: i } = ac(), { hoverProps: a, isHovered: o } = v({
		onHoverStart: e.onHoverStart,
		onHoverChange: e.onHoverChange,
		onHoverEnd: e.onHoverEnd
	}), s = E({
		...e,
		children: void 0,
		defaultClassName: `react-aria-TableHeader`,
		values: { isHovered: o }
	});
	return J.createElement(tl, {
		...A(p(e, { global: !0 }), i, a),
		...s,
		ref: t,
		"data-hovered": o || void 0
	}, r);
}, (e) => J.createElement(cn, {
	dependencies: e.dependencies,
	items: e.columns
}, e.children)), rl = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(`div`, {
		...e,
		ref: t
	}) : J.createElement(`tr`, {
		...e,
		ref: t
	});
});
function il({ item: e }) {
	let t = J.useRef(null), n = J.useContext(dc), { isVirtualized: r, CollectionBranch: i } = J.useContext(K), { rowProps: a } = function(e, t, n) {
		let { node: r, isVirtualized: i } = e, a = { role: `row` };
		return i && t.treeColumn == null && (a[`aria-rowindex`] = r.index + 1), { rowProps: a };
	}({
		node: e,
		isVirtualized: r
	}, n, t), { checkboxProps: o } = function(e) {
		let { isEmpty: t, isSelectAll: n, selectionMode: r } = e.selectionManager;
		return { checkboxProps: {
			"aria-label": nr(function(e) {
				return e && e.__esModule ? e.default : e;
			}(_s), `@react-aria/table`).format(r === `single` ? `select` : `selectAll`),
			isSelected: n,
			isDisabled: r !== `multiple` || e.collection.size === 0 || e.collection.rows.length === 1 && e.collection.rows[0].type === `loader`,
			isIndeterminate: !t && !n,
			onChange: () => e.selectionManager.toggleSelectAll()
		} };
	}(n);
	return J.createElement(rl, {
		...a,
		ref: t
	}, J.createElement(D, { values: [[ge, { slots: { selection: o } }], [_e, { slots: { selection: o } }]] }, J.createElement(i, {
		collection: n.collection,
		parent: e
	})));
}
var al = class extends sn {
	static {
		this.type = `column`;
	}
}, ol = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.th, {
		...e,
		ref: t
	});
}), sl = q(al, (e, t, n) => {
	let r = k(t), i = J.useContext(dc), { isVirtualized: a } = J.useContext(K), { columnHeaderProps: o, isPressed: s } = function(e, t, n) {
		let { node: r } = e, i = r.props.allowsSorting, { gridCellProps: a } = tc({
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
		let m = nr(function(e) {
			return e && e.__esModule ? e.default : e;
		}(_s), `@react-aria/table`), g;
		i && (g = `${m.format(`sortable`)}`, d && p && f() && (g = `${g}, ${m.format(p)}`));
		let _ = ot(g), v = t.collection.size === 0;
		return J.useEffect(() => {
			v && t.selectionManager.focusedKey === r.key && t.selectionManager.setFocusedKey(null);
		}, [
			v,
			t.selectionManager,
			r.key
		]), {
			columnHeaderProps: {
				...A(l, a, s, _, v ? { tabIndex: -1 } : null),
				role: `columnheader`,
				id: ha(t, r.key),
				"aria-colspan": r.colSpan && r.colSpan > 1 ? r.colSpan : void 0,
				"aria-sort": u
			},
			isPressed: c
		};
	}({
		node: n,
		isVirtualized: a,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, i, r), { isFocused: c, isFocusVisible: l, focusProps: u } = x(), d = J.useContext(fc), m = !1;
	d && (m = d.resizingColumn === n.key);
	let { hoverProps: g, isHovered: _ } = v({ isDisabled: !e.allowsSorting }), y = E({
		...e,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-Column`,
		values: {
			isHovered: _,
			isPressed: s,
			isFocused: c,
			isFocusVisible: l,
			allowsSorting: n.props.allowsSorting,
			sortDirection: i.sortDescriptor?.column === n.key ? i.sortDescriptor.direction : void 0,
			isResizing: m,
			startResize: () => {
				if (d) d.startResize(n.key), i.setKeyboardNavigationDisabled(!0);
				else throw Error(`Wrap your <Table> in a <ResizableTableContainer> to enable column resizing`);
			},
			sort: (e) => {
				i.sort(n.key, e);
			}
		}
	}), b = y.style;
	d && (b = {
		...b,
		width: d.getColumnWidth(n.key)
	});
	let S = p(e, { global: !0 });
	return delete S.id, J.createElement(ol, {
		...A(S, o, u, g),
		...y,
		style: b,
		ref: r,
		"data-hovered": _ || void 0,
		"data-pressed": s || void 0,
		"data-focused": c || void 0,
		"data-focus-visible": l || void 0,
		"data-resizing": m || void 0,
		"data-allows-sorting": n.props.allowsSorting || void 0,
		"data-sort-direction": i.sortDescriptor?.column === n.key ? i.sortDescriptor.direction : void 0
	}, J.createElement(D, { values: [[cl, {
		column: n,
		triggerRef: r
	}], [K, tt]] }, y.children));
}), cl = J.createContext(null), ll = J.forwardRef(function(e, t) {
	let n = J.useContext(fc);
	if (!n) throw Error(`Wrap your <Table> in a <ResizableTableContainer> to enable column resizing`);
	let r = nr(function(e) {
		return e && e.__esModule ? e.default : e;
	}(mt), `react-aria-components`), { onResizeStart: i, onResize: a, onResizeEnd: o } = J.useContext(cc), { column: s, triggerRef: c } = J.useContext(cl), u = J.useRef(null), { resizerProps: d, inputProps: f, isResizing: m, isMouseResizing: g } = function(e, t, n) {
		let { column: r, triggerRef: i, isDisabled: a, onResizeStart: o, onResize: s, onResizeEnd: c, "aria-label": u } = e, d = nr(function(e) {
			return e && e.__esModule ? e.default : e;
		}(_s), `@react-aria/table`), f = ee(), p = t.resizingColumn === r.key, m = J.useRef(p), g = J.useRef(null), v = J.useRef(!1), y = t.tableState.isKeyboardNavigationDisabled, [b, x] = J.useState(!1), { direction: w } = l(), T = J.useCallback((e) => {
			m.current || (g.current = t.updateResizedColumns(e.key, t.getColumnWidth(e.key)), t.startResize(e.key), t.tableState.setKeyboardNavigationDisabled(!0), o?.(g.current)), m.current = !0;
		}, [t, o]), E = J.useCallback((e, n) => {
			let r = t.updateResizedColumns(e.key, n);
			s?.(r), g.current = r;
		}, [t, s]), D = J.useCallback((e) => {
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
		} }), M = J.useRef(0), { moveProps: N } = ur({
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
		}), P = J.useCallback((e) => {
			y && N.onKeyDown?.(e);
		}, [y, N]), F = Math.floor(t.getColumnMinWidth(r.key)), I = Math.floor(t.getColumnMaxWidth(r.key));
		I === 1 / 0 && (I = 2 ** 53 - 1);
		let L = Math.floor(t.getColumnWidth(r.key)), R = B();
		R === `virtual` && typeof window < `u` && `ontouchstart` in window && (R = `touch`);
		let ne = i?.current == null && (R === `keyboard` || R === `virtual`) && !p ? d.format(`resizerDescription`) : void 0, z = ot(ne), re = {
			"aria-label": u,
			"aria-orientation": `horizontal`,
			"aria-labelledby": `${f} ${ha(t.tableState, r.key)}`,
			"aria-valuetext": d.format(`columnSize`, { value: L }),
			type: `range`,
			min: F,
			max: I,
			value: L,
			...z
		}, ie = J.useCallback(() => {
			n.current && C(n.current);
		}, [n]), V = t.resizingColumn, ae = J.useRef(null), oe = te(T);
		J.useEffect(() => {
			if (ae.current !== V && V != null && V === r.key) {
				v.current = _() === n.current, oe(r);
				let e = setTimeout(() => ie(), 0), t = setTimeout(ie, 400);
				return () => {
					clearTimeout(e), clearTimeout(t);
				};
			}
			ae.current = V;
		}, [
			V,
			r,
			ie,
			n
		]);
		let se = (e) => {
			let n = t.getColumnWidth(r.key), i = parseFloat(S(e).value);
			i = i > n ? n + 10 : n - 10, E(r, i);
		}, { pressProps: ce } = h({
			preventFocusOnPress: !0,
			onPressStart: (e) => {
				e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.pointerType === `keyboard` || (e.pointerType === `virtual` && t.resizingColumn != null ? D(r) : (ie(), e.pointerType !== `virtual` && T(r)));
			},
			onPress: (e) => {
				(e.pointerType === `touch` && v.current || e.pointerType === `mouse`) && t.resizingColumn != null && D(r);
			}
		}), { visuallyHiddenProps: le } = dr();
		return {
			resizerProps: A(j, {
				...N,
				onKeyDown: P
			}, ce, { style: { touchAction: `none` } }),
			inputProps: A(le, {
				id: f,
				onBlur: () => {
					D(r);
				},
				onChange: se,
				disabled: a
			}, re),
			isResizing: p,
			isMouseResizing: b
		};
	}({
		column: s,
		"aria-label": e[`aria-label`] || r.format(`tableResizer`),
		onResizeStart: i,
		onResize: a,
		onResizeEnd: o,
		triggerRef: c
	}, n, u), { focusProps: y, isFocused: b, isFocusVisible: w } = x(), { hoverProps: T, isHovered: D } = v(e), j = n.getColumnMinWidth(s.key) >= n.getColumnWidth(s.key), M = n.getColumnMaxWidth(s.key) <= n.getColumnWidth(s.key), { direction: N } = l(), P = `both`;
	P = j ? N === `rtl` ? `right` : `left` : M ? N === `rtl` ? `left` : `right` : `both`;
	let F = k(t), [I, L] = J.useState(``);
	J.useEffect(() => {
		if (!F.current) return;
		let e = window.getComputedStyle(F.current);
		L(e.cursor);
	}, [F, P]);
	let R = E({
		...e,
		defaultClassName: `react-aria-ColumnResizer`,
		values: {
			isFocused: b,
			isFocusVisible: w,
			isResizing: m,
			isHovered: D,
			resizableDirection: P
		}
	}), ne = p(e, { global: !0 });
	return J.createElement(z.div, {
		ref: F,
		role: `presentation`,
		...A(ne, R, d, T),
		"data-hovered": D || void 0,
		"data-focused": b || void 0,
		"data-focus-visible": w || void 0,
		"data-resizing": m || void 0,
		"data-resizable-direction": P
	}, R.children, J.createElement(`input`, {
		ref: u,
		...A(f, y)
	}), m && g && oc.createPortal(J.createElement(`div`, {
		style: {
			position: `fixed`,
			top: 0,
			left: 0,
			bottom: 0,
			right: 0,
			cursor: I
		},
		"data-testid": `cursor-overlay`
	}), document.body));
}), ul = class extends pn {
	static {
		this.type = `tablebody`;
	}
}, dl = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.tbody, {
		...e,
		ref: t
	});
}), fl = fn(ul, (e, t, n) => {
	let r = J.useContext(dc), { isVirtualized: i } = J.useContext(K), a = r.collection, { CollectionBranch: o } = J.useContext(K), { dragAndDropHooks: l, dropState: u } = J.useContext(c), d = !!l?.useDroppableCollectionState && !u?.isDisabled, f = d && !!u && (u.isDropTarget({ type: `root` }) ?? !1), m = a.size === 0, h = {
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
		i ? (n[`aria-colspan`] = v, r = { display: `contents` }) : n.colSpan = v, _ = J.createElement(hl, {
			role: `row`,
			...t,
			style: r
		}, J.createElement(eu, {
			role: `rowheader`,
			...n,
			style: r
		}, e.renderEmptyState(h)));
	}
	let { rowGroupProps: y } = ac(), b = p(e, { global: !0 });
	return J.createElement(dl, {
		...A(b, g, y),
		ref: t,
		"data-empty": m || void 0
	}, d && J.createElement(ou, null), J.createElement(o, {
		collection: a,
		parent: n,
		renderDropIndicator: s(l, u)
	}), _);
});
(class extends pn {
	static {
		this.type = `tablefooter`;
	}
});
var pl = J.createContext({ isFocusVisibleWithinRow: !1 }), ml = class extends sn {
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
}, hl = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.tr, {
		...e,
		ref: t
	});
}), gl = fn(ml, (e, t, n) => {
	let r = k(t), i = J.useContext(dc), { dragAndDropHooks: a, dragState: o, dropState: s } = J.useContext(c), { isVirtualized: u, CollectionBranch: d } = J.useContext(K), f = o && !(o.isDisabled || o.selectionManager.isDisabled(n.key)), { rowProps: m, expandButtonProps: h, ..._ } = function(e, t, n) {
		let { node: r, isVirtualized: i } = e, { rowProps: a, ...o } = function(e, t, n) {
			let { node: r, isVirtualized: i, shouldSelectOnPressUp: a, onAction: o } = e, { actions: s, shouldSelectOnPressUp: c } = fa.get(t), l = s.onRowAction ? () => s.onRowAction?.(r.key) : o, { itemProps: u, ...d } = at({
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
		}(e, t, n), { direction: s } = l();
		i && t.treeColumn == null ? a[`aria-rowindex`] = r.index + 1 + t.collection.headerRows.length : delete a[`aria-rowindex`];
		let c = t.treeColumn != null && (t.expandedKeys === `all` || t.expandedKeys.has(r.key)), u = nr(function(e) {
			return e && e.__esModule ? e.default : e;
		}(_s), `@react-aria/table`), d = V({
			"aria-label": c ? u.format(`collapse`) : u.format(`expand`),
			"aria-labelledby": _a(t, r.key)
		}), f = {}, p = {};
		if (t.treeColumn != null) {
			let e = t.collection.getItem(r.key);
			if (e != null) {
				let n = ic(t.collection, r), i = e.props?.hasChildRows || e.props?.UNSTABLE_childItems || n?.type !== `cell`, a = t.collection.getItem(r.parentKey), c = a.type === `tablebody` || a.type === `body`, l = ic(t.collection, a);
				for (; l && l.type !== `item` && l.prevKey != null;) l = t.collection.getItem(l.prevKey);
				f = {
					onKeyDown: (n) => {
						n.key === rc.expand[s] && t.selectionManager.focusedKey === e.key && i && t.expandedKeys !== `all` && !t.expandedKeys.has(e.key) ? (t.toggleKey(e.key), n.stopPropagation()) : n.key === rc.collapse[s] && t.selectionManager.focusedKey === e.key && (t.expandedKeys === `all` ? t.expandedKeys === `all` && (t.toggleKey(e.key), n.stopPropagation()) : i && t.expandedKeys.has(e.key) ? (t.toggleKey(e.key), n.stopPropagation()) : !t.expandedKeys.has(e.key) && e.parentKey != null && e.level > 0 && (t.selectionManager.setFocusedKey(e.parentKey), n.stopPropagation()));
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
		let m = I(r.props), h = o.hasAction ? m : {};
		return {
			rowProps: {
				...A(a, f, h),
				"aria-labelledby": _a(t, r.key)
			},
			expandButtonProps: p,
			...o
		};
	}({
		node: n,
		shouldSelectOnPressUp: !!o,
		isVirtualized: u
	}, i, r), { isFocused: y, isFocusVisible: b, focusProps: S } = x(), { isFocusVisible: C, focusProps: w } = x({ within: !0 }), { hoverProps: T, isHovered: O } = v({
		isDisabled: !_.allowsSelection && !_.hasAction && !f,
		onHoverStart: e.onHoverStart,
		onHoverChange: e.onHoverChange,
		onHoverEnd: e.onHoverEnd
	}), { checkboxProps: j } = function(e, t) {
		let { key: n } = e, { checkboxProps: r } = cr(e, t);
		return { checkboxProps: {
			...r,
			"aria-labelledby": `${r.id} ${_a(t, n)}`
		} };
	}({ key: n.key }, i), M;
	o && a && (M = a.useDraggableItem({
		key: n.key,
		hasDragButton: !0
	}, o));
	let N, ee = J.useRef(null), { visuallyHiddenProps: P } = dr();
	s && a && (N = a.useDropIndicator({ target: {
		type: `item`,
		key: n.key,
		dropPosition: `on`
	} }, s, ee));
	let F = J.useRef(null);
	J.useEffect(() => {
		o && F.current;
	}, []);
	let L = o && o.isDragging(n.key), { children: R, ...te } = e, ne = e.hasChildItems || i.collection.getItem(n.lastChildKey)?.type !== `cell`, z = ne && i.expandedKeys.has(n.key), B = E({
		...te,
		id: void 0,
		defaultClassName: `react-aria-Row`,
		defaultStyle: { "--table-row-level": n.level + 1 },
		values: {
			..._,
			state: i,
			isHovered: O,
			isFocused: y,
			isFocusVisible: b,
			selectionMode: i.selectionManager.selectionMode,
			selectionBehavior: i.selectionManager.selectionBehavior,
			isDragging: L,
			isDropTarget: N?.isDropTarget,
			isFocusVisibleWithin: C,
			id: n.key,
			hasChildItems: ne,
			isExpanded: z,
			level: n.level + 1
		}
	}), ie = p(e, { global: !0 });
	return delete ie.id, delete ie.onClick, J.createElement(J.Fragment, null, N && !N.isHidden && J.createElement(hl, {
		role: `row`,
		style: { height: 0 }
	}, J.createElement(eu, {
		role: `gridcell`,
		colSpan: i.collection.columnCount,
		style: { padding: 0 }
	}, J.createElement(`div`, {
		role: `button`,
		...P,
		...N.dropIndicatorProps,
		ref: ee
	}))), J.createElement(hl, {
		...A(ie, B, m, S, T, M?.dragProps, w),
		ref: r,
		"data-disabled": _.isDisabled || void 0,
		"data-selected": _.isSelected || void 0,
		"data-hovered": O || void 0,
		"data-focused": _.isFocused || void 0,
		"data-focus-visible": b || void 0,
		"data-pressed": _.isPressed || void 0,
		"data-dragging": L || void 0,
		"data-drop-target": N?.isDropTarget || void 0,
		"data-selection-mode": i.selectionManager.selectionMode === `none` ? void 0 : i.selectionManager.selectionMode,
		"data-focus-visible-within": C || void 0,
		"data-expanded": z || void 0,
		"data-has-child-items": ne || void 0,
		"data-level": n.level + 1
	}, J.createElement(D, { values: [
		[ge, { slots: {
			[g]: {},
			selection: j
		} }],
		[_e, { slots: {
			[g]: {},
			selection: j
		} }],
		[ae, { slots: {
			[g]: {},
			chevron: h,
			drag: {
				...M?.dragButtonProps,
				ref: F,
				style: { pointerEvents: `none` }
			}
		} }],
		[tn, { isSelected: _.isSelected }],
		[pl, { isFocusVisibleWithinRow: C }]
	] }, J.createElement(d, {
		collection: i.collection,
		parent: n
	}))));
}, (e) => {
	if (e.id == null && typeof e.children == `function`) throw Error(`No id detected for the Row element. The Row element requires a id to be provided to it when the cells are rendered dynamically.`);
	let t = [e.value].concat(e.dependencies);
	return J.createElement(cn, {
		dependencies: t,
		items: e.columns,
		idScope: e.id
	}, e.children);
}), _l = class extends sn {
	static {
		this.type = `cell`;
	}
}, eu = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.td, {
		...e,
		ref: t
	});
}), tu = q(_l, (e, t, n) => {
	let r = k(t), i = J.useContext(dc), { dragState: a } = J.useContext(c), { isVirtualized: o } = J.useContext(K);
	n.column = i.collection.columns[n.index];
	let { gridCellProps: s, isPressed: l } = function(e, t, n) {
		let { gridCellProps: r, isPressed: i } = tc(e, t, n), a = e.node.column?.key;
		return a != null && t.collection.rowHeaderColumnKeys.has(a) && (r.role = `rowheader`, r.id = ga(t, e.node.parentKey, a)), {
			gridCellProps: r,
			isPressed: i
		};
	}({
		node: n,
		shouldSelectOnPressUp: !!a,
		isVirtualized: o,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, i, r), { isFocused: u, isFocusVisible: d, focusProps: f } = x(), { hoverProps: m, isHovered: h } = v({}), { isFocusVisibleWithinRow: g } = J.useContext(pl), _ = n.parentKey != null && i.selectionManager.isSelected(n.parentKey), y = n.colIndex || n.index, b = i.collection.getItem(n.parentKey), S = b.props.hasChildItems || i.collection.getItem(b.lastChildKey)?.type !== `cell`, C = S && i.expandedKeys.has(n.parentKey), w = i.selectionManager.isDisabled(n.parentKey), T = E({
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
	return delete D.id, J.createElement(eu, {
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
	}, J.createElement(K.Provider, { value: tt }, T.children));
});
function nu(e, t) {
	t = k(t);
	let { dragAndDropHooks: n, dropState: r } = J.useContext(c), i = J.useRef(null), { dropIndicatorProps: a, isHidden: o, isDropTarget: s } = n.useDropIndicator(e, r, i);
	if (o) return null;
	let l = r && e.target.type === `item` ? (r.collection.getItem(e.target.key)?.level || 0) + 1 : 1;
	return J.createElement(au, {
		...e,
		dropIndicatorProps: a,
		isDropTarget: s,
		buttonRef: i,
		level: l,
		ref: t
	});
}
var ru = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.tr, {
		...e,
		ref: t
	});
}), iu = J.forwardRef(function(e, t) {
	let { isVirtualized: n } = J.useContext(K);
	return n ? J.createElement(z.div, {
		...e,
		ref: t
	}) : J.createElement(z.td, {
		...e,
		ref: t
	});
}), au = J.forwardRef(function(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, buttonRef: i, level: a, ...o } = e, s = J.useContext(dc), { visuallyHiddenProps: c } = dr(), l = E({
		...o,
		defaultClassName: `react-aria-DropIndicator`,
		defaultStyle: { "--table-row-level": a + 1 },
		values: { isDropTarget: r }
	});
	return J.createElement(ru, {
		...p(e, { global: !0 }),
		...l,
		role: `row`,
		ref: t,
		"data-drop-target": r || void 0,
		"aria-level": a
	}, J.createElement(iu, {
		role: `gridcell`,
		colSpan: s.collection.columnCount,
		style: { padding: 0 }
	}, J.createElement(`div`, {
		...c,
		role: `button`,
		...n,
		ref: i
	}), l.children));
});
function ou() {
	let e = J.useContext(dc), { dragAndDropHooks: t, dropState: n } = J.useContext(c), r = J.useRef(null), { dropIndicatorProps: i } = t.useDropIndicator({ target: { type: `root` } }, n, r), a = n.isDropTarget({ type: `root` }), { visuallyHiddenProps: o } = dr();
	return !a && i[`aria-hidden`] ? null : J.createElement(hl, {
		role: `row`,
		"aria-hidden": i[`aria-hidden`],
		style: { height: 0 }
	}, J.createElement(eu, {
		role: `gridcell`,
		colSpan: e.collection.columnCount,
		style: { padding: 0 }
	}, J.createElement(`div`, {
		role: `button`,
		...o,
		...i,
		ref: r
	})));
}
var su = q(ln, function(e, t, n) {
	let r = J.useContext(dc), { isVirtualized: i } = J.useContext(K), { isLoading: a, onLoadMore: o, scrollOffset: s, ...c } = e, l = r.collection.columns.length, u = J.useRef(null), d = J.useMemo(() => ({
		onLoadMore: o,
		collection: r?.collection,
		sentinelRef: u,
		scrollOffset: s
	}), [
		o,
		s,
		r?.collection
	]);
	er(d, u);
	let f = E({
		...c,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-TableLoadingIndicator`,
		defaultStyle: { "--table-row-level": n.level + 1 },
		values: void 0
	}), m = {}, h = {}, g = {};
	return i ? (h[`aria-colspan`] = l, g = { display: `contents` }) : h.colSpan = l, J.createElement(J.Fragment, null, J.createElement(hl, {
		style: { height: 0 },
		inert: it(!0)
	}, J.createElement(eu, { style: {
		padding: 0,
		border: 0
	} }, J.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: u,
		style: {
			position: `relative`,
			height: 1,
			width: 1
		}
	}))), a && f.children && J.createElement(hl, {
		...A(p(e, { global: !0 }), m),
		...f,
		role: `row`,
		ref: t,
		"aria-level": n.level + 1,
		"data-level": n.level + 1
	}, J.createElement(eu, {
		role: `rowheader`,
		...h,
		style: g
	}, f.children)));
}), cu = class e {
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
}, Y = class e {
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
		return new cu(this.x, this.y);
	}
	get topRight() {
		return new cu(this.maxX, this.y);
	}
	get bottomLeft() {
		return new cu(this.x, this.maxY);
	}
	get bottomRight() {
		return new cu(this.maxX, this.maxY);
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
}, X = class e {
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
}, lu = 0, uu = class {
	constructor(e, t) {
		this.virtualizer = e, this.key = ++lu, this.viewType = t, this.children = new Set(), this.reusableViews = new Map(), this.layoutInfo = null, this.content = null, this.rendered = null;
	}
	prepareForReuse() {
		this.content = null, this.rendered = null, this.layoutInfo = null;
	}
	getReusableView(e) {
		let t = this.reusableViews.get(e);
		return t && t.length > 0 ? t.shift() : new fu(this.virtualizer, this, e);
	}
	reuseChild(e) {
		e.prepareForReuse();
		let t = this.reusableViews.get(e.viewType);
		t || (t = [], this.reusableViews.set(e.viewType, t)), t.push(e);
	}
}, du = class extends uu {
	constructor(e) {
		super(e, `root`);
	}
}, fu = class extends uu {
	constructor(e, t, n) {
		super(e, n), this.parent = t;
	}
}, pu = class {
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
		this.startTime = 0, this.velocity = new cu(0, 0), this.visibleRect = new Y();
	}
}, mu = 4;
function hu(e) {
	return e === `x` ? `width` : `height`;
}
function gu(e, t, n, r, i = () => !0) {
	let a = hu(t), o = null;
	for (let [s, c] of r) {
		if (!c || !i(c)) continue;
		let r = c.rect.intersection(n)[a];
		if (c.rect.area > 0 && r >= mu) {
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
function _u(e, t, n, r, i) {
	if (n === `start`) return e[r] <= i;
	let a = hu(r);
	return t[a] - (e[r] + e[a]) <= i;
}
var ed = class {
	reset() {
		this.hasSnappedToEdge = !1, this.hadEstimatedVisibleItems = !1, this.wasNearAnchorEdge = !1;
	}
	captureBeforeLayout(e, t, n) {
		return e ? gu(e.edge, e.axis, n, t, e.isAnchorable) : null;
	}
	resolveAfterLayout(e) {
		let { anchorInfo: t, anchor: n, postLayoutInfos: r, previousVisibleRect: i, previousContentSize: a, contentSize: o, itemSizeChanged: s, isScrolling: c, getLayoutInfo: l } = e;
		if (!t) return null;
		let u = this.hadEstimatedVisibleItems, d = this.wasNearAnchorEdge, f = !1;
		for (let e of r.values()) if (e.estimatedSize) {
			f = !0;
			break;
		}
		if (this.hadEstimatedVisibleItems = f, u || (this.wasNearAnchorEdge = _u(i, a, t.edge, t.axis, t.threshold)), i.area === 0) return null;
		let p = t.axis === `x` ? `width` : `height`, m = o[p] - a[p], h = !this.hasSnappedToEdge;
		if (this.hasSnappedToEdge = !0, !(h || m !== 0 || s)) return null;
		let g = h || u && d || _u(i, a, t.edge, t.axis, t.threshold);
		u || (this.wasNearAnchorEdge = g);
		let _ = h || u && d ? null : n;
		return function(e, t, n, r, i, a, o, s, c, l) {
			let u = (e) => t === `x` ? new Y(e, c.y, c.width, c.height) : new Y(c.x, e, c.width, c.height);
			if (n) {
				let e = function(e, t, n, r, i) {
					let a = n(e.key);
					if (!a) return null;
					let o = a.rect[e.corner][t] - r[t] - e.offset;
					if (o === 0) return null;
					let s = r[t] + o, c = hu(t), l = Math.max(0, i[c] - r[c]), u = Math.max(0, Math.min(l, s));
					return u === r[t] ? null : u;
				}(n, t, s, c, l);
				if (e != null) return u(e);
			}
			if (r && !i && (!a || o > 0)) {
				let n = u(function(e, t, n, r) {
					if (e === `start`) return 0;
					let i = hu(t);
					return Math.max(0, n[i] - r[i]);
				}(e, t, l, c));
				return n.equals(c) ? null : n;
			}
			return null;
		}(t.edge, t.axis, _, g, c, s, m, l, i, o);
	}
	constructor() {
		this.hasSnappedToEdge = !1, this.hadEstimatedVisibleItems = !1, this.wasNearAnchorEdge = !1;
	}
}, td = class {
	constructor(e) {
		this.delegate = e.delegate, this.collection = e.collection, this.layout = e.layout, this.contentSize = new X(), this.visibleRect = new Y(), this.size = new X(), this.persistedKeys = new Set(), this._visibleViews = new Map(), this._renderedContent = new WeakMap(), this._rootView = new du(this), this._isScrolling = !1, this._invalidationContext = {}, this._overscanManager = new pu(), this._scrollAnchor = new ed();
	}
	isPersistedKey(e) {
		if (this.persistedKeys.has(e)) return !0;
		for (let t of this.persistedKeys) for (; t != null;) {
			let n = this.layout.getLayoutInfo(t);
			if (!n || n.parentKey == null) break;
			if ((t = n.parentKey) === e) return !0;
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
		let t = new Y(e.x, e.y, 1, 1), n = t.area === 0 ? [] : this.layout.getVisibleLayoutInfos(t);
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
		this.contentSize = new X(a.width, a.height);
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
			let e = new Y(c, l, s.width, s.height);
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
		if (e.collection !== this.collection && (t.collection = e.collection, n = !0), (e.layout !== this.layout || this.layout.virtualizer !== this) && (this.layout && (this.layout.virtualizer = null), e.layout.virtualizer = this, t.layout = e.layout, this._scrollAnchor.reset(), n = !0), e.persistedKeys && !function(e, t) {
			if (e === t) return !0;
			if (e.size !== t.size) return !1;
			for (let n of e) if (!t.has(n)) return !1;
			return !0;
		}(e.persistedKeys, this.persistedKeys) && (t.persistedKeys = e.persistedKeys, l = !0), !this.visibleRect.equals(e.visibleRect) || !this.size.equals(e.size)) {
			this._overscanManager.setVisibleRect(e.visibleRect);
			let s = new Y(this.visibleRect.x, this.visibleRect.y, this.size.width, this.size.height), c = new Y(e.visibleRect.x, e.visibleRect.y, e.size.width, e.size.height);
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
}, nd = typeof document < `u` ? J.useLayoutEffect : () => {}, rd = class {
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
}, id = class e {
	constructor(e, t, n) {
		this.type = e, this.key = t, this.parentKey = null, this.content = null, this.rect = n, this.estimatedSize = !1, this.isSticky = !1, this.opacity = 1, this.transform = null, this.zIndex = 0, this.allowOverflow = !1;
	}
	copy() {
		let t = new e(this.type, this.key, this.rect.copy());
		return t.estimatedSize = this.estimatedSize, t.opacity = this.opacity, t.transform = this.transform, t.parentKey = this.parentKey, t.content = this.content, t.isSticky = this.isSticky, t.zIndex = this.zIndex, t.allowOverflow = this.allowOverflow, t;
	}
}, ad = 48, od = class extends rd {
	constructor(e = {}) {
		super(), this.rowSize = e?.rowSize ?? e?.rowHeight ?? null, this.orientation = e.orientation ?? `vertical`, this.estimatedRowSize = e?.estimatedRowSize ?? e?.estimatedRowHeight ?? null, this.headingSize = e?.headingSize ?? e?.headingHeight ?? null, this.estimatedHeadingSize = e?.estimatedHeadingSize ?? e?.estimatedHeadingHeight ?? null, this.loaderSize = e?.loaderSize ?? e?.loaderHeight ?? null, this.dropIndicatorThickness = e.dropIndicatorThickness || 2, this.gap = e.gap || 0, this.padding = e.padding || 0, this.layoutNodes = new Map(), this.rootNodes = [], this.lastCollection = null, this.invalidateEverything = !1, this.validRect = new Y(), this.requestedRect = new Y(), this.contentSize = new X();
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
			let r = (this.rowSize ?? this.estimatedRowSize ?? ad) + this.gap;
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
		return !this.layoutNodes.has(e) && this.requestedRect.area < this.contentSize.area && this.lastCollection ? (this.requestedRect = new Y(0, 0, 1 / 0, 1 / 0), this.rootNodes = this.buildCollection(), this.requestedRect = new Y(0, 0, this.contentSize.width, this.contentSize.height), !0) : !1;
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
		let t = this.virtualizer.collection, n = this.orientation === `horizontal` ? `x` : `y`, r = this.orientation === `horizontal` ? `maxX` : `maxY`, i = function(e, t) {
			let n = [];
			for (let r of e) t(r) && n.push(r);
			return n;
		}(t, (e) => e.type !== `content`), a = i.filter((e) => e.type === `loader`), o = [], s = t?.size === 0;
		s && (e = 0);
		for (let t of i) {
			let s = (this.rowSize ?? this.estimatedRowSize ?? ad) + this.gap;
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
		return e = Math.max(e - this.gap, 0), e += s ? 0 : this.padding, this.contentSize = this.orientation === `horizontal` ? new X(e, this.virtualizer.size.height) : new X(this.virtualizer.size.width, e), o;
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
		let r = new Y(t, n, this.padding, 0), i = new id(e.type, e.key, r);
		return this.orientation === `horizontal` ? (r.height = this.virtualizer.contentSize.height - this.padding - n, r.width = e.props.isLoading ? this.loaderSize ?? this.rowSize ?? this.estimatedRowSize ?? ad : 0) : (r.width = this.virtualizer.contentSize.width - this.padding - t, r.height = e.props.isLoading ? this.loaderSize ?? this.rowSize ?? this.estimatedRowSize ?? ad : 0), {
			layoutInfo: i,
			validRect: r.intersection(this.requestedRect)
		};
	}
	buildSection(e, t, n) {
		let r = this.virtualizer.collection, i = this.virtualizer.size.width - this.padding - t, a = this.virtualizer.size.height - this.padding - n, o = this.orientation === `horizontal` ? new Y(t, n, 0, a) : new Y(t, n, i, 0), s = new id(e.type, e.key, o), c = this.orientation === `horizontal` ? t : n, l = this.orientation === `horizontal` ? `x` : `y`, u = this.orientation === `horizontal` ? `maxX` : `maxY`, d = this.orientation === `horizontal` ? `width` : `height`, f = 0, p = [];
		for (let i of U(e, r)) {
			if (i.type === `content`) continue;
			let a = (this.rowSize ?? this.estimatedRowSize ?? ad) + this.gap;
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
		o ??= ad;
		let c = this.orientation === `horizontal` ? new Y(t, n, o, a - n) : new Y(t, n, a - t, o), l = new id(`header`, e.key, c);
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
		o ??= ad;
		let c = this.orientation === `horizontal` ? new Y(t, n, o, a) : new Y(t, n, a, o), l = new id(e.type, e.key, c);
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
		let r = new Y(e, Math.max(0, t - this.gap), 1, Math.max(1, this.gap * 2)), i = this.getVisibleLayoutInfos(r), a = null, o = 1 / 0;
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
		if (e.dropPosition === `before`) n = this.orientation === `horizontal` ? new Y(Math.max(0, t.rect.x - this.dropIndicatorThickness / 2), t.rect.y, this.dropIndicatorThickness, t.rect.height) : new Y(t.rect.x, Math.max(0, t.rect.y - this.dropIndicatorThickness / 2), t.rect.width, this.dropIndicatorThickness);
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
			n = this.orientation === `horizontal` ? new Y(t.rect.maxX - this.dropIndicatorThickness / 2, t.rect.y, this.dropIndicatorThickness, t.rect.height) : new Y(t.rect.x, t.rect.maxY - this.dropIndicatorThickness / 2, t.rect.width, this.dropIndicatorThickness);
		} else n = t.rect;
		return new id(`dropIndicator`, e.key + `:` + e.dropPosition, n);
	}
}, sd = 48, cd = class extends od {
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
			let n = new sa({});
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
		return this.lastPersistedKeys = null, this.contentSize = new X(r + this.padding * 2, n + this.padding), t;
	}
	buildTableHeader() {
		let e = this.virtualizer.collection, t = new Y(this.padding, this.padding, 0, 0), n = new id(`header`, e.head?.key ?? `header`, t);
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
		let r = new Y(t, n, 0, 0), i = new id(`headerrow`, e.key, r), a = 0, o = [];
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
			a ? (n = a.layoutInfo.rect.height, i = e !== a.node || t !== a.layoutInfo.rect.width || a.layoutInfo.estimatedSize) : (n = r ?? sd, i = !0);
		}
		return {
			height: n,
			isEstimated: i
		};
	}
	getEstimatedRowHeight() {
		return this.rowHeight ?? this.estimatedRowHeight ?? sd;
	}
	buildColumn(e, t, n) {
		let r = this.getRenderedColumnWidth(e), { height: i, isEstimated: a } = this.getEstimatedHeight(e, r, this.headingHeight ?? this.rowHeight, this.estimatedHeadingHeight ?? this.estimatedRowHeight), o = new Y(t, n, r, i), s = new id(e.type, e.key, o);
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
		let n = this.virtualizer.collection, r = new Y(this.padding, e, 0, 0), i = new id(`rowgroup`, t.key, r), a = e, o = 0, s = [], c = this.getEstimatedRowHeight() + this.gap, l = U(t, n);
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
		let r = this.virtualizer.collection, i = new Y(t, n, 0, 0), a = new id(`row`, e.key, i), o = [], s = 0;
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
		let r = this.getRenderedColumnWidth(e), { height: i, isEstimated: a } = this.getEstimatedHeight(e, r, this.rowHeight, this.estimatedRowHeight), o = new Y(t, n, r, i), s = new id(e.type, e.key, o);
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
		let r = new Y(e, Math.max(0, t - this.gap), 1, Math.max(1, this.gap * 2)), i = this.getVisibleLayoutInfos(r), a = null, o = 1 / 0;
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
}, ld = class extends cd {
	useLayoutOptions() {
		let e = J.useContext(fc);
		return J.useMemo(() => ({ columnWidths: e?.columnWidths }), [e?.columnWidths]);
	}
}, ud = null;
function dd(e = !1) {
	if (ud === null || e) {
		let e = document.createElement(`div`), t = e.style;
		t.width = `50px`, t.height = `50px`, t.overflow = `scroll`, t.direction = `rtl`;
		let n = document.createElement(`div`), r = n.style;
		return r.width = `100px`, r.height = `100px`, e.appendChild(n), document.body.appendChild(e), e.scrollLeft > 0 ? ud = `positive-descending` : (e.scrollLeft = 1, ud = e.scrollLeft === 0 ? `negative` : `positive-ascending`), document.body.removeChild(e), ud;
	}
	return ud;
}
function fd(e) {
	let { style: t, className: n, layoutInfo: r, virtualizer: i, parent: a, children: o, shouldObserveItemSize: s } = e, { direction: c } = l(), u = J.useRef(null);
	return function(e) {
		let { layoutInfo: t, virtualizer: n, ref: r, shouldObserveItemSize: i } = e, a = t?.key, o = J.useCallback(() => {
			if (a != null && r.current) {
				if (!b(r.current)) return;
				let e = function(e) {
					let t = e.style.height;
					e.style.height = ``;
					let n = new X(e.scrollWidth, e.scrollHeight);
					return e.style.height = t, n;
				}(r.current);
				n.updateItemSize(a, e);
			}
		}, [
			n,
			a,
			r
		]), s = te(o);
		return R(() => {
			t?.estimatedSize && s();
		}), J.useEffect(() => {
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
	}({
		layoutInfo: r,
		virtualizer: i,
		ref: u,
		shouldObserveItemSize: s
	}), J.createElement(`div`, {
		role: `presentation`,
		ref: u,
		className: n,
		style: {
			...function(e, t, n) {
				let r = t === `rtl` ? `right` : `left`, i = pd.get(e);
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
				return pd.set(e, o), o;
			}(r, c, a),
			...t
		}
	}, o);
}
var pd = new WeakMap(), md = J.createContext(null), hd = J.createContext(null);
function gd(e) {
	let { children: t, layout: n, layoutOptions: r, shouldObserveItemSize: i } = e, a = J.useMemo(() => typeof n == `function` ? new n() : n, [n]), o = J.useMemo(() => ({
		isVirtualized: !0,
		layoutDelegate: a,
		dropTargetDelegate: a.getDropTargetFromPoint ? a : void 0,
		CollectionRoot: _d,
		CollectionBranch: ef
	}), [a]);
	return J.createElement(K.Provider, { value: o }, J.createElement(hd.Provider, { value: {
		layout: a,
		layoutOptions: r,
		shouldObserveItemSize: i
	} }, t));
}
function _d({ collection: e, persistedKeys: t, scrollRef: n, renderDropIndicator: r }) {
	let { layout: i, layoutOptions: a, shouldObserveItemSize: o } = J.useContext(hd), s = i.useLayoutOptions?.(), c = function(e) {
		let [t, n] = J.useState(new Y(0, 0, 0, 0)), [r, i] = J.useState(new X()), [a, o] = J.useState(!1), [s, c] = J.useState({}), l = J.useRef(!1), [u] = J.useState(() => new td({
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
		nd(() => {
			l.current && (l.current = !1, e.onVisibleRectChange(t));
		});
		let d = J.useMemo(() => e.layoutOptions == null ? s : {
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
		}), p = u.contentSize, m = J.useCallback(() => {
			o(!0);
		}, []), h = J.useCallback(() => {
			o(!1);
		}, []);
		return J.useMemo(() => ({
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
	}({
		allowsWindowScrolling: !0,
		layout: i,
		collection: e,
		renderView: (e, t) => t?.render?.(t),
		onVisibleRectChange(e) {
			let t = n?.current;
			t && (t.scrollLeft = e.x, t.scrollTop = e.y);
		},
		persistedKeys: t,
		layoutOptions: J.useMemo(() => a && s ? {
			...a,
			...s
		} : a || s, [a, s])
	}), { contentProps: f } = function(e, t) {
		let { contentSize: n, onVisibleRectChange: r, onSizeChange: i, innerStyle: a, onScrollStart: o, onScrollEnd: s, scrollDirection: c = `both`, onScroll: f, allowsWindowScrolling: p, ...m } = e, h = J.useRef({
			scrollPosition: new cu(),
			size: new X(),
			viewportOffset: new cu(),
			viewportSize: new X(),
			scrollEndTime: 0,
			scrollTimeout: null,
			isScrolling: !1,
			lastVisibleRect: new Y()
		}).current, { direction: g } = l(), _ = J.useCallback(() => {
			let e = p ? new Y(h.viewportOffset.x + h.scrollPosition.x, h.viewportOffset.y + h.scrollPosition.y, Math.max(0, Math.min(h.size.width - h.viewportOffset.x, h.viewportSize.width)), Math.max(0, Math.min(h.size.height - h.viewportOffset.y, h.viewportSize.height))) : new Y(h.scrollPosition.x, h.scrollPosition.y, h.size.width, h.size.height);
			(e.area > 0 || h.lastVisibleRect.area > 0) && (r(e), h.lastVisibleRect = e);
		}, [
			h,
			p,
			r
		]), [v, b] = J.useState(!1), x = J.useCallback((e) => {
			let r = S(e);
			if (u(r, t.current)) {
				if (f && r === t.current && f(e), r !== t.current) {
					let e = t.current.getBoundingClientRect(), n = e.x < 0 ? -e.x : 0, r = e.y < 0 ? -e.y : 0;
					if (n === h.viewportOffset.x && r === h.viewportOffset.y) return;
					h.viewportOffset = new cu(n, r);
				} else {
					let e = r.scrollTop, t = function(e, t) {
						let { scrollLeft: n } = e;
						if (t === `rtl`) {
							let { scrollWidth: t, clientWidth: r } = e;
							switch (dd()) {
								case `negative`:
									n = -n;
									break;
								case `positive-descending`: n = t - r - n;
							}
						}
						return n;
					}(r, g);
					h.scrollPosition = new cu(Math.max(0, Math.min(t, n.width - h.size.width)), Math.max(0, Math.min(e, n.height - h.size.height)));
				}
				oc.flushSync(() => {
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
		J.useEffect(() => d(y(t.current, T(t.current)), `scroll`, x, !0), [x, t]), J.useEffect(() => () => {
			h.scrollTimeout != null && clearTimeout(h.scrollTimeout), h.isScrolling && window.dispatchEvent(new Event(`tk.connect-observer`));
		}, []);
		let C = J.useRef(!1), w = J.useCallback((e) => {
			let n = t.current;
			if (!n || C.current) return;
			C.current = !0, Object.getOwnPropertyNames(window.HTMLElement.prototype).includes(`clientWidth`), Object.getOwnPropertyNames(window.HTMLElement.prototype).includes(`clientHeight`);
			let r = n.clientWidth, a = n.clientHeight, o = r, s = a, c = window.innerWidth, l = window.innerHeight, u = h.viewportSize.width !== c || h.viewportSize.height !== l;
			u && (h.viewportSize = new X(c, l)), (h.size.width !== o || h.size.height !== s || u) && (h.size = new X(o, s), e(() => {
				_(), i?.(h.size);
			}), r !== n.clientWidth || a !== n.clientHeight) && (h.size = new X(n.clientWidth, n.clientHeight), e(() => {
				_(), i?.(h.size);
			})), C.current = !1;
		}, [
			t,
			h,
			_,
			i
		]), E = te(w);
		R(() => {
			h.viewportSize = new X(window.innerWidth, window.innerHeight);
			let e = () => {
				E(oc.flushSync);
			};
			return window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e);
		}, [h]);
		let D = J.useRef(null), [O, k] = J.useState({});
		R(() => {
			if (!C.current && (D.current == null || !n.equals(D.current))) {
				if (typeof IS_REACT_ACT_ENVIRONMENT == `boolean` ? IS_REACT_ACT_ENVIRONMENT : typeof jest < `u`) {
					k({}), D.current = n;
					return;
				}
				queueMicrotask(() => E(oc.flushSync));
			}
			D.current = n;
		}), R(() => {
			E((e) => e());
		}, [O]);
		let A = J.useCallback(() => {
			w(oc.flushSync);
		}, [w]);
		rr({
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
	}({
		onVisibleRectChange: c.setVisibleRect,
		onSizeChange: c.setSize,
		contentSize: c.contentSize,
		onScrollStart: c.startScrolling,
		onScrollEnd: c.endScrolling,
		allowsWindowScrolling: !0
	}, n);
	return J.createElement(`div`, f, J.createElement(md.Provider, { value: c }, tf(null, c.visibleViews, r, o)));
}
function ef({ parent: e, renderDropIndicator: t }) {
	let n = J.useContext(md).virtualizer.getVisibleView(e.key), { shouldObserveItemSize: r } = J.useContext(hd);
	return tf(n, Array.from(n.children), t, r);
}
function tf(e, t, n, r) {
	return t.map((t) => function(e, t, n, r) {
		let i = J.createElement(fd, {
			key: t.key,
			layoutInfo: t.layoutInfo,
			virtualizer: t.virtualizer,
			parent: e?.layoutInfo,
			shouldObserveItemSize: r
		}, t.rendered), { collection: a, layout: o } = t.virtualizer, s = t.content;
		return s?.type === `item` && n && o.getDropTargetLayoutInfo && (i = J.createElement(J.Fragment, { key: t.key }, nf(e, t, {
			type: `item`,
			key: t.content.key,
			dropPosition: `before`
		}, n), i, et(a, s, (r) => nf(e, t, r, n)))), i;
	}(e, t, n, r));
}
function nf(e, t, n, r) {
	let i = r(n);
	if (i) {
		let r = t.virtualizer.layout.getDropTargetLayoutInfo(n);
		i = J.createElement(fd, {
			layoutInfo: r,
			virtualizer: t.virtualizer,
			parent: e?.layoutInfo
		}, i);
	}
	return i;
}
function rf(e, t) {
	return e == null ? null : function(e) {
		return function(e) {
			return typeof e == `function` && (() => {
				let t = Object.getPrototypeOf(e);
				return t.prototype && t.prototype.isReactComponent;
			})();
		}(e) || typeof e == `function` || function(e) {
			return typeof e == `object` && typeof e.$$typeof == `symbol` && [`react.memo`, `react.forward_ref`].includes(e.$$typeof.description);
		}(e);
	}(e) ? J.createElement(e, t) : e;
}
function af(e) {
	if (`cell` in e && e.cell) {
		let t = e.cell, n = t.column.columnDef, r = t, i = n;
		return r.getIsAggregated?.() ? rf(i.aggregatedCell ?? n.cell, t.getContext()) : r.getIsPlaceholder?.() ? null : rf(n.cell, t.getContext());
	}
	return `header` in e && e.header ? rf(e.header.column.columnDef.header, e.header.getContext()) : `footer` in e && e.footer ? rf(e.footer.column.columnDef.footer, e.footer.getContext()) : null;
}
var of = [], sf = 0, { link: cf, unlink: lf, propagate: uf, checkDirty: df, shallowPropagate: ff } = function({ update: e, notify: t, unwatched: n }) {
	return {
		link: function(e, t, n) {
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
		},
		unlink: function(e, t = e.sub) {
			let r = e.dep, i = e.prevDep, a = e.nextDep, o = e.nextSub, s = e.prevSub;
			return a === void 0 ? t.depsTail = i : a.prevDep = i, i === void 0 ? t.deps = a : i.nextDep = a, o === void 0 ? r.subsTail = s : o.prevSub = s, s === void 0 ? (r.subs = o) === void 0 && n(r) : s.nextSub = o, a;
		},
		propagate: function(e) {
			let n = e.nextSub, r;
			e: do {
				let a = e.sub, o = a.flags;
				if (o & 60 ? o & 12 ? o & 4 ? !(o & 48) && i(e, a) ? (a.flags = o | 40, o &= 1) : o = 0 : a.flags = o & -9 | 32 : o = 0 : a.flags = o | 32, o & 2 && t(a), o & 1) {
					let t = a.subs;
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
						continue e;
					}
					break;
				}
			} while (1);
		},
		checkDirty: function(t, n) {
			let i, a = 0, o = !1;
			e: do {
				let s = t.dep, c = s.flags;
				if (n.flags & 16) o = !0;
				else if ((c & 17) == 17) {
					if (e(s)) {
						let e = s.subs;
						e.nextSub !== void 0 && r(e), o = !0;
					}
				} else if ((c & 33) == 33) {
					(t.nextSub !== void 0 || t.prevSub !== void 0) && (i = {
						value: t,
						prev: i
					}), t = s.deps, n = s, ++a;
					continue;
				}
				if (!o) {
					let e = t.nextDep;
					if (e !== void 0) {
						t = e;
						continue;
					}
				}
				for (; a--;) {
					let a = n.subs, s = a.nextSub !== void 0;
					if (s ? (t = i.value, i = i.prev) : t = a, o) {
						if (e(n)) {
							s && r(a), n = t.sub;
							continue;
						}
						o = !1;
					} else n.flags &= -33;
					n = t.sub;
					let c = t.nextDep;
					if (c !== void 0) {
						t = c;
						continue e;
					}
				}
				return o;
			} while (1);
		},
		shallowPropagate: r
	};
	function r(e) {
		do {
			let n = e.sub, r = n.flags;
			(r & 48) == 32 && (n.flags = r | 16, (r & 6) == 2 && t(n));
		} while ((e = e.nextSub) !== void 0);
	}
	function i(e, t) {
		let n = t.depsTail;
		for (; n !== void 0;) {
			if (n === e) return !0;
			n = n.prevDep;
		}
		return !1;
	}
}({
	update(e) {
		return e._update();
	},
	notify(e) {
		of[mf++] = e, e.flags &= -3;
	},
	unwatched(e) {
		e.depsTail !== void 0 && (e.depsTail = void 0, e.flags = 17, ep(e));
	}
}), pf = 0, mf = 0, hf, gf = 0;
function _f(e) {
	try {
		++gf, e();
	} finally {
		--gf || tp();
	}
}
function ep(e) {
	let t = e.depsTail, n = t === void 0 ? e.deps : t.nextDep;
	for (; n !== void 0;) n = lf(n, e);
}
function tp() {
	if (!(gf > 0)) {
		for (; pf < mf;) {
			let e = of[pf];
			of[pf++] = void 0, e.notify();
		}
		mf = pf = 0;
	}
}
function np(e, t) {
	let n = typeof e == `function`, r = e, i = {
		_snapshot: n ? void 0 : e,
		subs: void 0,
		subsTail: void 0,
		deps: void 0,
		depsTail: void 0,
		flags: +!n,
		get() {
			return hf !== void 0 && cf(i, hf, sf), i._snapshot;
		},
		subscribe(e) {
			let t = function(e, t, n) {
				let r = typeof e == `object`, i = r ? e : void 0;
				return {
					next: (r ? e.next : e)?.bind(i),
					error: (r ? e.error : t)?.bind(i),
					complete: (r ? e.complete : n)?.bind(i)
				};
			}(e), n = { current: !1 }, r = function(e) {
				let t = () => {
					let t = hf;
					hf = n, ++sf, n.depsTail = void 0, n.flags = 6;
					try {
						return e();
					} finally {
						hf = t, n.flags &= -5, ep(n);
					}
				}, n = {
					deps: void 0,
					depsTail: void 0,
					subs: void 0,
					subsTail: void 0,
					flags: 6,
					notify() {
						let e = this.flags;
						e & 16 || e & 32 && df(this.deps, this) ? t() : this.flags = 2;
					},
					stop() {
						this.flags = 0, this.depsTail = void 0, ep(this);
					}
				};
				return t(), n;
			}(() => {
				i.get(), n.current ? (hf = void 0, t.next?.(i._snapshot)) : n.current = !0;
			});
			return { unsubscribe: () => {
				r.stop();
			} };
		},
		_update(e) {
			let a = hf, o = t?.compare ?? Object.is;
			if (n) hf = i, ++sf, i.depsTail = void 0;
			else if (e === void 0) return !1;
			n && (i.flags = 5);
			try {
				let t = i._snapshot, a = typeof e == `function` ? e(t) : e === void 0 && n ? r(t) : e;
				return t === void 0 || !o(t, a) ? (i._snapshot = a, !0) : !1;
			} finally {
				hf = a, n && (i.flags &= -5), ep(i);
			}
		}
	};
	return n ? (i.flags = 17, i.get = function() {
		let e = i.flags;
		if (e & 16 || e & 32 && df(i.deps, i)) {
			if (i._update()) {
				let e = i.subs;
				e !== void 0 && ff(e);
			}
		} else e & 32 && (i.flags = e & -33);
		return hf !== void 0 && cf(i, hf, sf), i._snapshot;
	}) : i.set = function(e) {
		if (i._update(e)) {
			let e = i.subs;
			e !== void 0 && (uf(e), ff(e), tp());
		}
	}, i;
}
function rp(e, t) {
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
	let n = ip(e);
	if (n.length !== ip(t).length) return !1;
	for (let r = 0; r < n.length; r++) if (!Object.prototype.hasOwnProperty.call(t, n[r]) || !Object.is(e[n[r]], t[n[r]])) return !1;
	return !0;
}
function ip(e) {
	return Object.keys(e).concat(Object.getOwnPropertySymbols(e));
}
var ap = r();
function op(e, t) {
	return e === t;
}
function sp(e, t = (e) => e, n) {
	let r = n?.compare ?? op, i = J.useCallback((t) => {
		let { unsubscribe: n } = e.subscribe(t);
		return n;
	}, [e]), a = J.useCallback(() => e.get(), [e]);
	return ap.useSyncExternalStoreWithSelector(i, a, a, t, r);
}
function cp(e, t = Object.is) {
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
function lp(e, t) {
	return typeof e == `function` ? e(t) : e;
}
function up(e) {
	if (Array.isArray(e)) return e.map(up);
	if (e && typeof e == `object`) {
		let t = Object.getPrototypeOf(e);
		if (t !== Object.prototype && t !== null) return e;
		let n = t === null ? Z() : {}, r = Object.keys(e);
		for (let t = 0; t < r.length; t++) {
			let i = r[t];
			Object.defineProperty(n, i, {
				configurable: !0,
				enumerable: !0,
				value: up(e[i]),
				writable: !0
			});
		}
		return n;
	}
	return e;
}
function dp(e, t) {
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
function fp(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
function pp(e, t) {
	return (n) => {
		(t.options.atoms?.[e] ?? t.baseAtoms[e]).set((e) => lp(n, e));
	};
}
function mp(e) {
	if (typeof e != `object` || !e) return !1;
	if (Array.isArray(e)) return !0;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function hp(e) {
	return Reflect.ownKeys(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
var gp = 3;
function _p(e, t) {
	return em(e, t, gp);
}
function em(e, t, n) {
	if (Object.is(e, t)) return !0;
	if (n <= 0 || !mp(e) || !mp(t) || (Array.isArray(e) || Array.isArray(t)) && (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length)) return !1;
	let r = hp(e), i = hp(t);
	if (r.length !== i.length) return !1;
	let a = e, o = t;
	for (let e = 0; e < r.length; e++) {
		let i = r[e];
		if (!Object.prototype.propertyIsEnumerable.call(t, i) || !em(a[i], o[i], n - 1)) return !1;
	}
	return !0;
}
function tm(e, t, n, r = _p) {
	let i = `on${t.charAt(0).toUpperCase()}${t.slice(1)}Change`, a = e.options[i];
	a && a((e) => {
		let t = lp(n, e);
		return r(e, t) ? e : t;
	});
}
function nm(e) {
	return e instanceof Function;
}
var rm = ({ fn: e, memoDeps: t, onAfterCompare: n, onAfterUpdate: r, onBeforeCompare: i, onBeforeUpdate: a }) => {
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
function im(e) {
	let t = !1;
	return () => {
		t ? e() : t = !0;
	};
}
function am({ feature: e, fnName: t, objectId: n, onAfterUpdate: r, table: i, ...a }) {
	let o = { onAfterUpdate: r ? () => {
		let { schedule: e, untrack: t } = i._reactivity;
		e(() => t(() => r()));
	} : void 0 };
	return rm({
		...a,
		...o
	});
}
function om(e, t = `_`) {
	let [n, r] = e.replace(t, ` `).split(` `);
	return {
		fnKey: r,
		fnName: `${n}.${r}`,
		parentName: n
	};
}
function sm(e, t, n) {
	for (let [r, { fn: i, memoDeps: a }] of Object.entries(n)) {
		let { fnKey: n, fnName: o } = om(r);
		t[n] = a ? am({
			memoDeps: a,
			fn: i,
			fnName: o,
			table: t,
			feature: e
		}) : i;
	}
}
function cm(e, t, n, r) {
	for (let [i, { fn: a, memoDeps: o }] of Object.entries(r)) {
		let { fnKey: r, fnName: s } = om(i);
		if (o) {
			let i = `_memo_${r}`;
			t[r] = function(...t) {
				if (!this[i]) {
					let t = this;
					this[i] = am({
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
var lm = { assignCellPrototype: (e, t) => {
	cm(`coreCellsFeature`, e, t, {
		cell_getValue: { fn: (e) => function(e) {
			return e.row.getValue(e.column.id);
		}(e) },
		cell_renderValue: { fn: (e) => function(e) {
			return e.getValue() ?? e.table.options.renderFallbackValue;
		}(e) },
		cell_getContext: {
			fn: (e) => function(e) {
				return {
					table: e.table,
					column: e.column,
					row: e.row,
					cell: e,
					getValue: () => e.getValue(),
					renderValue: () => e.renderValue()
				};
			}(e),
			memoDeps: (e) => [e]
		}
	});
} };
function um(e, t, n, r) {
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
	let l = function(e) {
		if (!e._columnPrototype) {
			e._columnPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignColumnPrototype?.(e._columnPrototype, e);
		}
		return e._columnPrototype;
	}(e), u = Object.create(l);
	u.accessorFn = c, u.columnDef = i, u.columns = [], u.depth = n, u.id = `${String(s)}`, u.parent = r;
	let d = e._columnInstanceInitFns;
	for (let e = 0; e < d.length; e++) d[e](u);
	return u;
}
function dm(e) {
	return e.getIsVisible?.() ?? !0;
}
function fm(e, t) {
	let n = e, r = t;
	return n.getOrderColumnsFn?.()(r) ?? n._orderGroupedColumns?.(r) ?? t;
}
function pm(e) {
	return e.getCanGlobalFilter?.() ?? !1;
}
function mm(e, t) {
	return e._expandRows?.(t) ?? t;
}
function hm(e) {
	e.autoResetPageIndex?.();
}
function gm(e, t, n, r = 0) {
	let i = Array(t.length);
	for (let a = 0; a < t.length; a++) {
		if (!(a in t)) continue;
		let o = t[a], s = um(e, o, r, n), c = o;
		s.columns = c.columns ? gm(e, c.columns, s, r + 1) : [], i[a] = s;
	}
	return i;
}
function _m(e, t) {
	return e.getAllFlatColumnsById()[t];
}
var eh = {
	assignColumnPrototype: (e, t) => {
		cm(`coreColumnsFeature`, e, t, {
			column_getFlatColumns: {
				fn: (e) => function(e) {
					return [e, ...e.columns.flatMap((e) => e.getFlatColumns())];
				}(e),
				memoDeps: (e) => [e.table.options.columns]
			},
			column_getLeafColumns: {
				fn: (e) => function(e) {
					if (e.columns.length) {
						let t = e.columns.flatMap((e) => e.getLeafColumns());
						return fm(e.table, t);
					}
					return [e];
				}(e),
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
		sm(`coreColumnsFeature`, e, {
			table_getDefaultColumnDef: {
				fn: () => function(e) {
					return {
						header: (e) => {
							let t = e.header.column.columnDef;
							return t.accessorKey ? t.accessorKey : t.accessorFn ? t.id : null;
						},
						cell: (e) => e.renderValue()?.toString?.() ?? null,
						...Object.values(e._features).reduce((e, t) => Object.assign(e, t.getDefaultColumnDef?.()), {}),
						...e.options.defaultColumn
					};
				}(e),
				memoDeps: () => [e.options.defaultColumn]
			},
			table_getAllColumns: {
				fn: () => function(e) {
					return gm(e, e.options.columns);
				}(e),
				memoDeps: () => [e.options.columns]
			},
			table_getAllFlatColumns: {
				fn: () => function(e) {
					return e.getAllColumns().flatMap((e) => e.getFlatColumns());
				}(e),
				memoDeps: () => [e.options.columns]
			},
			table_getAllFlatColumnsById: {
				fn: () => function(e) {
					let t = Z(), n = e.getAllFlatColumns();
					for (let e = 0; e < n.length; e++) {
						let r = n[e];
						t[r.id] = r;
					}
					return t;
				}(e),
				memoDeps: () => [e.options.columns]
			},
			table_getAllLeafColumns: {
				fn: () => function(e) {
					return fm(e, e.getAllColumns().flatMap((e) => e.getLeafColumns()));
				}(e),
				memoDeps: () => [
					e.atoms.columnOrder?.get(),
					e.atoms.grouping?.get(),
					e.options.columns,
					e.options.groupedColumnMode
				]
			},
			table_getAllLeafColumnsById: {
				fn: () => function(e) {
					let t = Z(), n = e.getAllLeafColumns();
					for (let e = 0; e < n.length; e++) {
						let r = n[e];
						t[r.id] = r;
					}
					return t;
				}(e),
				memoDeps: () => [e.getAllLeafColumns()]
			},
			table_getColumn: { fn: (t) => _m(e, t) }
		});
	}
};
function th(e, t, n) {
	let r = function(e) {
		if (!e._headerPrototype) {
			e._headerPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignHeaderPrototype?.(e._headerPrototype, e);
		}
		return e._headerPrototype;
	}(e), i = Object.create(r);
	i.colSpan = 0, i.column = t, i.depth = n.depth, i.headerGroup = null, i.id = n.id ?? t.id, i.index = n.index, i.isPlaceholder = !!n.isPlaceholder, i.placeholderId = n.placeholderId, i.rowSpan = 0, i.subHeaders = [];
	let a = e._headerInstanceInitFns;
	for (let e = 0; e < a.length; e++) a[e](i);
	return i;
}
function nh(e, t = 1) {
	let n = t;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		dm(i) && i.columns.length && (n = Math.max(n, nh(i.columns, t + 1)));
	}
	return n;
}
function rh(e, t, n, r) {
	let i = e ?? ``;
	return t && (i = i ? `${i}_${t}` : String(t)), n && (i = i ? `${i}_${n}` : n), r && (i = i ? `${i}_${r}` : r), i;
}
function ih(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) e[r].column === t && n++;
	return n;
}
function ah(e, t, n, r, i, a) {
	let o = {
		depth: t,
		id: function(e, t) {
			return e ? `${e}_${t}` : String(t);
		}(r, t),
		headers: []
	}, s = [];
	for (let i = 0; i < e.length; i++) {
		if (!(i in e)) continue;
		let a = e[i], c = s[s.length - 1], l = a.column.depth === o.depth, u, d = !1;
		if (l && a.column.parent ? u = a.column.parent : (u = a.column, d = !0), c && c.column === u) c.subHeaders.push(a);
		else {
			let e = th(n, u, {
				id: rh(r, t, u.id, a.id),
				isPlaceholder: d,
				placeholderId: d ? String(ih(s, u)) : void 0,
				depth: t,
				index: s.length
			});
			e.subHeaders.push(a), s.push(e);
		}
		o.headers.push(a), a.headerGroup = o;
	}
	for (let e = 0; e < a.length; e++) a[e](o);
	i.push(o), t > 0 && ah(s, t - 1, n, r, i, a);
}
function oh(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (!dm(n.column)) continue;
		let r = 0;
		if (n.subHeaders.length) {
			oh(n.subHeaders);
			for (let e = 0; e < n.subHeaders.length; e++) {
				let t = n.subHeaders[e];
				dm(t.column) && (r += t.colSpan);
			}
		} else r = 1;
		if (n.colSpan = r, n.isPlaceholder && n.subHeaders.length === 1 && n.subHeaders[0].column === n.column) {
			let e = 1, t = n.subHeaders[0];
			for (; t;) t.rowSpan = 0, e++, t = t.subHeaders.length === 1 && t.subHeaders[0].column === n.column ? t.subHeaders[0] : void 0;
			n.rowSpan = e;
		} else n.rowSpan = 1;
	}
}
function sh(e, t) {
	for (let n = 0; n < e.subHeaders.length; n++) sh(e.subHeaders[n], t);
	t.push(e);
}
var ch = {
	assignHeaderPrototype: (e, t) => {
		cm(`coreHeadersFeature`, e, t, {
			header_getLeafHeaders: {
				fn: (e) => function(e) {
					let t = [];
					return sh(e, t), t;
				}(e),
				memoDeps: (e) => [e.column.table.options.columns]
			},
			header_getContext: {
				fn: (e) => function(e) {
					return {
						column: e.column,
						header: e,
						table: e.column.table
					};
				}(e),
				memoDeps: (e) => [e.column.table.options.columns]
			}
		});
	},
	constructTableAPIs: (e) => {
		sm(`coreHeadersFeature`, e, {
			table_getHeaderGroups: {
				fn: () => function(e) {
					return function(e, t, n, r) {
						let i = nh(e), a = [], o = n._headerGroupInstanceInitFns, s = Array(t.length);
						for (let e = 0; e < t.length; e++) e in t && (s[e] = th(n, t[e], {
							depth: i,
							index: e
						}));
						return ah(s, i - 1, n, r, a, o), a.reverse(), oh(a[0]?.headers ?? []), a;
					}(e.getAllColumns(), function(e, t, n, r) {
						return e._orderByColumnPinning?.(t, n, r) ?? t;
					}(e, function(e) {
						return e.getVisibleLeafColumns?.() ?? e.getAllLeafColumns();
					}(e), (e) => e.id), e);
				}(e),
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
				fn: () => function(e) {
					return [...e.getHeaderGroups()].reverse();
				}(e),
				memoDeps: () => [e.getHeaderGroups()]
			},
			table_getFlatHeaders: {
				fn: () => function(e) {
					let t = e.getHeaderGroups(), n = [];
					for (let e = 0; e < t.length; e++) {
						let r = t[e].headers;
						for (let e = 0; e < r.length; e++) n.push(r[e]);
					}
					return n;
				}(e),
				memoDeps: () => [e.getHeaderGroups()]
			},
			table_getLeafHeaders: {
				fn: () => function(e) {
					let t = e.getHeaderGroups()[0]?.headers ?? [], n = [];
					for (let e = 0; e < t.length; e++) {
						let r = t[e].getLeafHeaders();
						for (let e = 0; e < r.length; e++) n.push(r[e]);
					}
					return n;
				}(e),
				memoDeps: () => [e.getHeaderGroups()]
			}
		});
	}
}, lh = (e, t, n, r, i, a, o) => {
	let s = function(e) {
		if (!e._rowPrototype) {
			e._rowPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignRowPrototype?.(e._rowPrototype, e);
		}
		return e._rowPrototype;
	}(e), c = Object.create(s);
	c._displayIndexCache = -1, c._uniqueValuesCache = Z(), c._valuesCache = Z(), c.depth = i, c.id = t, c.index = r, c.original = n, c.parentId = o, c.subRows = a ?? [];
	let l = e._rowInstanceInitFns;
	for (let e = 0; e < l.length; e++) l[e](c);
	return c;
};
function uh(e, t, n, r = 0, i) {
	let a = [];
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = lh(e, e.getRowId(s, o, i), s, o, r, void 0, i?.id);
		t.flatRows.push(c), t.rowsById[c.id] = c, a.push(c), e.options.getSubRows && (c.originalSubRows = e.options.getSubRows(s, o), c.originalSubRows?.length && (c.subRows = uh(e, t, c.originalSubRows, r + 1, c)));
	}
	return a;
}
function dh(e, t, n) {
	let r = function(e) {
		if (!e._cellPrototype) {
			e._cellPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignCellPrototype?.(e._cellPrototype, e);
		}
		return e._cellPrototype;
	}(n), i = Object.create(r);
	i.column = e, i.id = `${t.id}_${e.id}`, i.row = t;
	let a = n._cellInstanceInitFns;
	for (let e = 0; e < a.length; e++) a[e](i);
	return i;
}
function fh(e, t, n = (e, t) => e === t) {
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
function ph(e, t, n = (e, t) => e === t) {
	e._reactivity.batch(() => {
		fh(e, t, n), e._reactivity.commit?.();
	});
}
function mh(e, t, n) {
	let r = function(e, t) {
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
	}(e, lp(t, e.options));
	e.optionsStore ? e.optionsStore.set(() => r) : e.options = r, n?.syncExternalState !== !1 && ph(e, r.state ?? null);
}
var hh = {
	coreCellsFeature: lm,
	coreColumnsFeature: eh,
	coreHeadersFeature: ch,
	coreRowModelsFeature: { constructTableAPIs: (e) => {
		sm(`coreRowModelsFeature`, e, {
			table_getCoreRowModel: { fn: () => function(e) {
				return e._rowModels.coreRowModel || (e._rowModels.coreRowModel = e.options.features.coreRowModel?.(e) ?? ((e) => am({
					feature: `coreRowModelsFeature`,
					table: e,
					fnName: `table.getCoreRowModel`,
					memoDeps: () => [e.options.data],
					fn: () => function(e, t) {
						let n = {
							rows: [],
							flatRows: [],
							rowsById: Z()
						};
						return n.rows = uh(e, n, t), n;
					}(e, e.options.data),
					onAfterUpdate: im(() => {
						(function(e) {
							e.autoResetExpanded?.();
						})(e), hm(e), function(e) {
							e.autoResetSorting?.();
						}(e), function(e) {
							e.autoResetCellSelection?.();
						}(e);
					})
				}))(e)), e._rowModels.coreRowModel();
			}(e) },
			table_getPreFilteredRowModel: { fn: () => function(e) {
				return e.getCoreRowModel();
			}(e) },
			table_getFilteredRowModel: { fn: () => function(e) {
				return e._rowModels.filteredRowModel || (e._rowModels.filteredRowModel = e.options.features.filteredRowModel?.(e)), e.options.manualFiltering || !e._rowModels.filteredRowModel ? e.getPreFilteredRowModel() : e._rowModels.filteredRowModel();
			}(e) },
			table_getPreGroupedRowModel: { fn: () => function(e) {
				return e.getFilteredRowModel();
			}(e) },
			table_getGroupedRowModel: { fn: () => function(e) {
				return e._rowModels.groupedRowModel || (e._rowModels.groupedRowModel = e.options.features.groupedRowModel?.(e)), e.options.manualGrouping || !e._rowModels.groupedRowModel ? e.getPreGroupedRowModel() : e._rowModels.groupedRowModel();
			}(e) },
			table_getPreSortedRowModel: { fn: () => function(e) {
				return e.getGroupedRowModel();
			}(e) },
			table_getSortedRowModel: { fn: () => function(e) {
				return e._rowModels.sortedRowModel || (e._rowModels.sortedRowModel = e.options.features.sortedRowModel?.(e)), e.options.manualSorting || !e._rowModels.sortedRowModel ? e.getPreSortedRowModel() : e._rowModels.sortedRowModel();
			}(e) },
			table_getPreExpandedRowModel: { fn: () => function(e) {
				return e.getSortedRowModel();
			}(e) },
			table_getExpandedRowModel: { fn: () => function(e) {
				return e._rowModels.expandedRowModel || (e._rowModels.expandedRowModel = e.options.features.expandedRowModel?.(e)), e.options.manualExpanding || !e._rowModels.expandedRowModel ? e.getPreExpandedRowModel() : e._rowModels.expandedRowModel();
			}(e) },
			table_getPrePaginatedRowModel: { fn: () => function(e) {
				return e.getExpandedRowModel();
			}(e) },
			table_getPaginatedRowModel: { fn: () => function(e) {
				return e._rowModels.paginatedRowModel || (e._rowModels.paginatedRowModel = e.options.features.paginatedRowModel?.(e)), e.options.manualPagination || !e._rowModels.paginatedRowModel ? e.getPrePaginatedRowModel() : e._rowModels.paginatedRowModel();
			}(e) },
			table_getRowModel: { fn: () => function(e) {
				return e.getPaginatedRowModel();
			}(e) }
		});
	} },
	coreRowsFeature: {
		assignRowPrototype: (e, t) => {
			cm(`coreRowsFeature`, e, t, {
				row_getDisplayIndex: { fn: (e) => function(e) {
					let t = e.table.getRowsInDisplayOrder(), n = e._displayIndexCache;
					return t[n] === e ? n : -1;
				}(e) },
				row_getAllCellsByColumnId: {
					fn: (e) => function(e) {
						let t = Z(), n = e.getAllCells();
						for (let e = 0; e < n.length; e++) {
							let r = n[e];
							t[r.column.id] = r;
						}
						return t;
					}(e),
					memoDeps: (e) => [e.getAllCells()]
				},
				row_getAllCells: {
					fn: (e) => function(e) {
						let t = e.table.getAllLeafColumns(), n = e._cellsCache;
						n ||= e._cellsCache = new WeakMap();
						let r = Array(t.length);
						for (let i = 0; i < t.length; i++) {
							let a = t[i], o = n.get(a);
							o || (o = dh(a, e, e.table), n.set(a, o)), r[i] = o;
						}
						return r;
					}(e),
					memoDeps: (e) => [e.table.getAllLeafColumns()]
				},
				row_getLeafRows: {
					fn: (e) => function(e) {
						return function(e, t) {
							let n = [], r = (e) => {
								e.forEach((e) => {
									n.push(e);
									let i = t(e);
									i.length && r(i);
								});
							};
							return r(e), n;
						}(e.subRows, (e) => e.subRows);
					}(e),
					memoDeps: (e) => [e.subRows]
				},
				row_getParentRow: { fn: (e) => function(e) {
					if (e.parentId) return e.table.getCoreRowModel().rowsById[e.parentId] ?? e.table.getRow(e.parentId, !0);
				}(e) },
				row_getParentRows: { fn: (e) => function(e) {
					let t = [], n = e;
					for (;;) {
						let e = n.getParentRow();
						if (!e) break;
						t.push(e), n = e;
					}
					return t.reverse();
				}(e) },
				row_getUniqueValues: { fn: (e, t) => function(e, t) {
					if (fp(e._uniqueValuesCache, t)) return e._uniqueValuesCache[t];
					let n = e.table.getColumn(t);
					if (n?.accessorFn) return n.columnDef.getUniqueValues ? e._uniqueValuesCache[t] = n.columnDef.getUniqueValues(e.original, e.index) : e._uniqueValuesCache[t] = [e.getValue(t)], e._uniqueValuesCache[t];
				}(e, t) },
				row_getValue: { fn: (e, t) => function(e, t) {
					if (fp(e._valuesCache, t)) return e._valuesCache[t];
					let n = e.table.getColumn(t);
					if (n?.accessorFn) return e._valuesCache[t] = n.accessorFn(e.original, e.index), e._valuesCache[t];
				}(e, t) },
				row_renderValue: { fn: (e, t) => function(e, t) {
					return e.getValue(t) ?? e.table.options.renderFallbackValue;
				}(e, t) }
			});
		},
		constructTableAPIs: (e) => {
			sm(`coreRowsFeature`, e, {
				table_getRowsInDisplayOrder: {
					fn: () => function(e) {
						let t = e.getPrePaginatedRowModel(), n = e.options.paginateExpandedRows === !1 ? mm(e, t).rows : t.rows;
						for (let e = 0; e < n.length; e++) n[e]._displayIndexCache = e;
						return n;
					}(e),
					memoDeps: () => [
						e.getPrePaginatedRowModel().rows,
						e.options.paginateExpandedRows,
						e.options.paginateExpandedRows === !1 ? e.atoms.expanded?.get() : void 0
					]
				},
				table_getRowId: { fn: (t, n, r) => function(e, t, n, r) {
					return t.options.getRowId?.(e, n, r) ?? (r ? `${r.id}.${n}` : String(n));
				}(t, e, n, r) },
				table_getRow: { fn: (t, n) => function(e, t, n) {
					let r = (n ? e.getPrePaginatedRowModel() : e.getRowModel()).rowsById[t];
					if (!r && !(r = e.getCoreRowModel().rowsById[t])) throw Error();
					return r;
				}(e, t, n) },
				table_getMaxSubRowDepth: {
					fn: () => function(e) {
						let t = e.getCoreRowModel().flatRows, n = 0;
						for (let e = 0; e < t.length; e++) n = Math.max(n, t[e].depth);
						return n;
					}(e),
					memoDeps: () => [e.getCoreRowModel()]
				}
			});
		}
	},
	coreTablesFeature: { constructTableAPIs: (e) => {
		sm(`coreTablesFeature`, e, {
			table_reset: { fn: () => function(e) {
				let t = up(e.initialState);
				e._reactivity.batch(() => {
					let n = Object.keys(t);
					for (let r = 0; r < n.length; r++) {
						let i = n[r];
						e.baseAtoms[i].set(t[i]);
					}
				});
				let n = Object.values(e._features);
				for (let t = 0; t < n.length; t++) n[t].resetTableInstanceData?.(e);
			}(e) },
			table_setOptions: { fn: (t) => mh(e, t) }
		});
	} }
};
function gh(e, t = {}) {
	return Object.values(e).forEach((e) => {
		t = e.getInitialState?.(t) ?? t;
	}), up(t);
}
function _h(e) {
	let t = e.table._rowModelFns.filterFns, n = e.table.getCoreRowModel().flatRows, r, i;
	for (let t = 0; t < n.length; t++) {
		let i = n[t].getValue(e.id);
		if (i != null) {
			r = i;
			break;
		}
	}
	return i = typeof r == `string` ? `includesString` : typeof r == `number` ? `inNumberRange` : typeof r == `boolean` ? `equals` : Array.isArray(r) ? `arrIncludes` : Object.prototype.toString.call(r) === `[object Date]` ? `inDateRange` : typeof r == `object` && r ? `equals` : `weakEquals`, t?.[i];
}
function eg(e) {
	let t = e.table._rowModelFns.filterFns;
	return (nm(e.columnDef.filterFn) ? e.columnDef.filterFn : e.columnDef.filterFn === `auto` ? _h(e) : t?.[e.columnDef.filterFn]) ?? void 0;
}
function tg(e) {
	return e.table.atoms.columnFilters?.get()?.findIndex((t) => t.id === e.id) ?? -1;
}
function ng(e, t) {
	let n = e.getAllLeafColumnsById();
	tm(e, `columnFilters`, (e) => lp(t, e).filter((e) => {
		let t = n[e.id];
		return !(t && rg(eg(t), e.value, t));
	}));
}
function rg(e, t, n) {
	return t === void 0 ? !0 : e?.autoRemove ? !!e.autoRemove(t, n) : typeof t == `string` && !t;
}
var ig = {
	getInitialState: (e) => ({
		columnFilters: [],
		...e
	}),
	getDefaultColumnDef: () => ({ filterFn: `auto` }),
	getDefaultTableOptions: (e) => ({
		onColumnFiltersChange: pp(`columnFilters`, e),
		filterFromLeafRows: !1,
		maxLeafRowFilterDepth: 100
	}),
	assignColumnPrototype: (e, t) => {
		cm(`columnFilteringFeature`, e, t, {
			column_getAutoFilterFn: { fn: (e) => _h(e) },
			column_getFilterFn: { fn: (e) => eg(e) },
			column_getCanFilter: { fn: (e) => function(e) {
				return (e.columnDef.enableColumnFilter ?? !0) && (e.table.options.enableColumnFilters ?? !0) && (e.table.options.enableFilters ?? !0) && !!e.accessorFn;
			}(e) },
			column_getIsFiltered: { fn: (e) => function(e) {
				return tg(e) > -1;
			}(e) },
			column_getFilterValue: { fn: (e) => function(e) {
				return e.table.atoms.columnFilters?.get()?.find((t) => t.id === e.id)?.value;
			}(e) },
			column_getFilterIndex: { fn: (e) => tg(e) },
			column_setFilterValue: { fn: (e, t) => function(e, t) {
				ng(e.table, (n) => {
					let r = eg(e), i = n.find((t) => t.id === e.id), a = lp(t, i ? i.value : void 0);
					if (rg(r, a, e)) return n.filter((t) => t.id !== e.id);
					let o = {
						id: e.id,
						value: a
					};
					return i ? n.map((t) => t.id === e.id ? o : t) : n.length ? [...n, o] : [o];
				});
			}(e, t) }
		});
	},
	initRowInstanceData: (e) => {
		e.columnFilters = Z(), e.columnFiltersMeta = Z();
	},
	constructTableAPIs: (e) => {
		sm(`columnFilteringFeature`, e, {
			table_setColumnFilters: { fn: (t) => ng(e, t) },
			table_resetColumnFilters: { fn: (t) => function(e, t) {
				ng(e, t ? [] : up(e.initialState.columnFilters ?? []));
			}(e, t) }
		});
	}
}, ag = function(e) {
	let t = Object.assign((e, n, r, i) => {
		let a = e.getValue(n), o = t.resolveDataValue ? t.resolveDataValue(a) : a;
		return t.filter(o, r, e, n, i);
	}, e);
	return t;
}({
	filter: (e, t) => !!e?.includes(t),
	autoRemove: (e) => function(e) {
		return e == null || e === ``;
	}(e),
	resolveFilterValue: (e) => String(e).toLowerCase(),
	resolveDataValue: (e) => e == null ? void 0 : String(e).toLowerCase()
});
function og() {
	return ag;
}
function sg(e, t) {
	e.options.onGlobalFilterChange?.(t);
}
var cg = {
	getInitialState: (e) => ({
		globalFilter: void 0,
		...e
	}),
	getDefaultTableOptions: (e) => ({
		onGlobalFilterChange: pp(`globalFilter`, e),
		globalFilterFn: `auto`,
		getColumnCanGlobalFilter: (t) => {
			if (`enableGlobalFilter` in t.columnDef && t.columnDef.enableGlobalFilter === !0) return !0;
			let n = e.getCoreRowModel().flatRows.find((e) => e.getAllCellsByColumnId()[t.id]?.getValue() != null)?.getAllCellsByColumnId()[t.id]?.getValue();
			return typeof n == `string` || typeof n == `number`;
		}
	}),
	assignColumnPrototype: (e, t) => {
		cm(`globalFilteringFeature`, e, t, { column_getCanGlobalFilter: { fn: (e) => function(e) {
			return (e.columnDef.enableGlobalFilter ?? !0) && (e.table.options.enableGlobalFilter ?? !0) && (e.table.options.enableFilters ?? !0) && (e.table.options.getColumnCanGlobalFilter?.(e) ?? !0) && !!e.accessorFn;
		}(e) } });
	},
	constructTableAPIs: (e) => {
		sm(`globalFilteringFeature`, e, {
			table_getGlobalAutoFilterFn: { fn: () => og() },
			table_getGlobalFilterFn: { fn: () => function(e) {
				let { globalFilterFn: t } = e.options, n = e._rowModelFns.filterFns;
				return nm(t) ? t : t === `auto` ? og() : n?.[t];
			}(e) },
			table_setGlobalFilter: { fn: (t) => sg(e, t) },
			table_resetGlobalFilter: { fn: (t) => function(e, t) {
				sg(e, t ? void 0 : up(e.initialState.globalFilter));
			}(e, t) }
		});
	}
}, lg = 0, ug = 10;
function dg() {
	return {
		pageIndex: lg,
		pageSize: ug
	};
}
function fg(e, t) {
	tm(e, `pagination`, t);
}
function pg(e, t) {
	fg(e, (n) => {
		let r = lp(t, n.pageIndex), i = e.options.pageCount === void 0 || e.options.pageCount === -1 ? 2 ** 53 - 1 : e.options.pageCount - 1;
		return r = Math.max(0, Math.min(r, i)), {
			...n,
			pageIndex: r
		};
	});
}
function mg(e, t) {
	pg(e, t ? lg : e.initialState.pagination?.pageIndex ?? lg);
}
function hg(e, t) {
	fg(e, (e) => {
		let n = Math.max(1, lp(t, e.pageSize)), r = e.pageSize === 1 / 0 ? 0 : e.pageSize * e.pageIndex, i = n === 1 / 0 ? 0 : Math.floor(r / n);
		return {
			...e,
			pageIndex: i,
			pageSize: n
		};
	});
}
function gg(e) {
	let t = e.options.pageCount;
	if (t != null) return t;
	let n = _g(e), r = e.atoms.pagination?.get()?.pageSize ?? ug;
	return r === 1 / 0 && Number.isFinite(n) && n > 0 ? 1 : Math.ceil(n / r);
}
function _g(e) {
	return e.options.rowCount ?? e.getPrePaginatedRowModel().rows.length;
}
var e_ = {
	getInitialState: (e) => ({
		...e,
		pagination: {
			...dg(),
			...e.pagination
		}
	}),
	getDefaultTableOptions: (e) => ({ onPaginationChange: pp(`pagination`, e) }),
	constructTableAPIs: (e) => {
		sm(`rowPaginationFeature`, e, {
			table_autoResetPageIndex: { fn: () => function(e) {
				if (e.options.autoResetAll ?? e.options.autoResetPageIndex ?? !e.options.manualPagination) {
					if ((e.atoms.pagination?.get()?.pageIndex ?? lg) === lg) return;
					mg(e, !0);
				}
			}(e) },
			table_setPagination: { fn: (t) => fg(e, t) },
			table_resetPagination: { fn: (t) => function(e, t) {
				fg(e, t ? dg() : up(e.initialState.pagination ?? dg()));
			}(e, t) },
			table_setPageIndex: { fn: (t) => pg(e, t) },
			table_resetPageIndex: { fn: (t) => mg(e, t) },
			table_setPageSize: { fn: (t) => hg(e, t) },
			table_getPageCount: { fn: () => gg(e) },
			table_resetPageSize: { fn: (t) => function(e, t) {
				hg(e, t ? ug : e.initialState.pagination?.pageSize ?? ug);
			}(e, t) },
			table_getPageOptions: { fn: () => function(e) {
				let t = gg(e), n = [];
				return t && t > 0 && (n = [...Array(t)].fill(null).map((e, t) => t)), n;
			}(e) },
			table_getCanPreviousPage: { fn: () => function(e) {
				return (e.atoms.pagination?.get()?.pageIndex ?? 0) > 0;
			}(e) },
			table_getCanNextPage: { fn: () => function(e) {
				let t = e.atoms.pagination?.get()?.pageIndex ?? lg, n = gg(e);
				return n === -1 || n !== 0 && t < n - 1;
			}(e) },
			table_getCanLastPage: { fn: () => function(e) {
				let t = e.atoms.pagination?.get()?.pageIndex ?? lg, n = gg(e);
				return Number.isFinite(n) && n > 0 && t < n - 1;
			}(e) },
			table_previousPage: { fn: () => function(e) {
				return pg(e, (e) => e - 1);
			}(e) },
			table_nextPage: { fn: () => function(e) {
				return pg(e, (e) => e + 1);
			}(e) },
			table_firstPage: { fn: () => function(e) {
				return pg(e, 0);
			}(e) },
			table_lastPage: { fn: () => function(e) {
				let t = gg(e);
				if (!(!Number.isFinite(t) || t <= 0)) return pg(e, t - 1);
			}(e) },
			table_getRowCount: { fn: () => _g(e) }
		});
	}
}, t_ = /([0-9]+)/gm;
function n_(e) {
	let t = Object.assign((e, n, r) => {
		let i = e.getValue(r), a = n.getValue(r), o = t.resolveDataValue;
		return o && (i = o(i), a = o(a)), t.sort(i, a, e, n, r);
	}, e);
	return t;
}
var r_ = n_({
	resolveDataValue: (e) => function(e) {
		return typeof e == `number` ? isNaN(e) || e === 1 / 0 || e === -1 / 0 ? `` : String(e) : typeof e == `string` ? e : ``;
	}(e).toLowerCase(),
	sort: (e, t) => function(e, t) {
		let n = 0, r = 0, i = e.length, a = t.length;
		for (; n < i && r < a;) {
			let i = o_(e.charCodeAt(n)), a = o_(t.charCodeAt(r)), o = s_(e, n, i), s = s_(t, r, a);
			if (!i && !a) {
				let i = c_(e, n, o, t, r, s);
				if (i) return i;
				n = o, r = s;
				continue;
			}
			if (i !== a) return i ? 1 : -1;
			let c = l_(e, n, o, t, r, s);
			if (c) return c;
			n = o, r = s;
		}
		return d_(e, n) - d_(t, r);
	}(e, t)
}), i_ = n_({
	resolveDataValue: (e) => function(e) {
		return e instanceof Date ? e.getTime() : e;
	}(e),
	sort: (e, t) => e > t ? 1 : e < t ? -1 : 0
}), a_ = n_({ sort: (e, t) => function(e, t) {
	return e === t ? 0 : e > t ? 1 : -1;
}(e, t) });
function o_(e) {
	return e >= 48 && e <= 57;
}
function s_(e, t, n) {
	let r = t + 1;
	for (; r < e.length && o_(e.charCodeAt(r)) === n;) r++;
	return r;
}
function c_(e, t, n, r, i, a) {
	let o = n - t, s = a - i, c = o < s ? o : s;
	for (let n = 0; n < c; n++) {
		let a = e.charCodeAt(t + n), o = r.charCodeAt(i + n);
		if (a > o) return 1;
		if (o > a) return -1;
	}
	return o > s ? 1 : s > o ? -1 : 0;
}
function l_(e, t, n, r, i, a) {
	let o = t;
	for (; o < n && e.charCodeAt(o) === 48;) o++;
	let s = i;
	for (; s < a && r.charCodeAt(s) === 48;) s++;
	let c = n - o, l = a - s;
	if (c === 0 && l === 0) return 0;
	if (c <= 15 && l <= 15) {
		let t = u_(e, o, n), i = u_(r, s, a);
		return t > i ? 1 : i > t ? -1 : 0;
	}
	let u = parseInt(e.slice(t, n), 10), d = parseInt(r.slice(i, a), 10);
	return u > d ? 1 : d > u ? -1 : 0;
}
function u_(e, t, n) {
	let r = 0;
	for (let i = t; i < n; i++) r = r * 10 + e.charCodeAt(i) - 48;
	return r;
}
function d_(e, t) {
	let n = 0, r = t;
	for (; r < e.length;) n++, r = s_(e, r, o_(e.charCodeAt(r)));
	return n;
}
function f_(e, t) {
	tm(e, `sorting`, t);
}
function p_(e, t) {
	f_(e, t ? [] : up(e.initialState.sorting ?? []));
}
function m_(e) {
	let t = e.table._rowModelFns.sortFns, n = e.table.getFilteredRowModel().flatRows.slice(0, 10), r, i = !1;
	for (let t = 0; t < n.length; t++) {
		let a = n[t].getValue(e.id);
		if (Object.prototype.toString.call(a) === `[object Date]`) {
			r = `datetime`;
			break;
		}
		if (typeof a == `string` && (i = !0, a.split(t_).length > 1)) {
			r = `alphanumeric`;
			break;
		}
	}
	if (!r && i && (r = `text`), r) {
		let e = t?.[r];
		if (e || r === `alphanumeric` && (e = t?.text), e) return e;
	}
	return a_;
}
function h_(e) {
	let t = e.table.getFilteredRowModel().flatRows.slice(0, 10);
	for (let n = 0; n < t.length; n++) {
		let r = t[n].getValue(e.id);
		if (r != null) return typeof r == `string` ? `asc` : `desc`;
	}
	return `desc`;
}
function g_(e) {
	let t = e.table._rowModelFns.sortFns;
	return nm(e.columnDef.sortFn) ? e.columnDef.sortFn : e.columnDef.sortFn === `auto` ? m_(e) : t?.[e.columnDef.sortFn] ?? a_;
}
function __(e, t, n) {
	let r = t1(e, n && r1(e)), i = t !== void 0;
	f_(e.table, (a) => {
		let o = a.findIndex((t) => t.id === e.id), s = o === -1 ? void 0 : a[o], c = [], l, u = i ? t : r === `desc`, d = !!(a.length && r1(e) && n);
		return (l = d ? s ? `toggle` : `add` : s ? `toggle` : `replace`) == `toggle` && (i || r || (l = `remove`)), l === `add` ? (c = [...a, {
			id: e.id,
			desc: u
		}]).splice(0, c.length - (e.table.options.maxMultiSortColCount ?? 2 ** 53 - 1)) : c = l === `toggle` ? d ? a.map((t) => t.id === e.id ? {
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
function e1(e) {
	return e.columnDef.sortDescFirst ?? e.table.options.sortDescFirst ?? h_(e) === `desc` ? `desc` : `asc`;
}
function t1(e, t) {
	let n = e1(e), r = i1(e);
	return r ? r !== n && (e.table.options.enableSortingRemoval ?? !0) && (!t || (e.table.options.enableMultiRemove ?? !0)) ? !1 : r === `desc` ? `asc` : `desc` : n;
}
function n1(e) {
	return (e.columnDef.enableSorting ?? !0) && (e.table.options.enableSorting ?? !0) && !!e.accessorFn;
}
function r1(e) {
	return e.columnDef.enableMultiSort ?? e.table.options.enableMultiSort ?? !!e.accessorFn;
}
function i1(e) {
	let t = e.table.atoms.sorting?.get()?.find((t) => t.id === e.id);
	return t ? t.desc ? `desc` : `asc` : !1;
}
var a1 = {
	getInitialState(e) {
		return {
			sorting: [],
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
			onSortingChange: pp(`sorting`, e),
			isMultiSortEvent: (e) => e.shiftKey
		};
	},
	assignColumnPrototype(e, t) {
		cm(`rowSortingFeature`, e, t, {
			column_getAutoSortFn: { fn: (e) => m_(e) },
			column_getAutoSortDir: { fn: (e) => h_(e) },
			column_getSortFn: { fn: (e) => g_(e) },
			column_toggleSorting: { fn: (e, t, n) => __(e, t, n) },
			column_getFirstSortDir: { fn: (e) => e1(e) },
			column_getNextSortingOrder: { fn: (e, t) => t1(e, t) },
			column_getCanSort: { fn: (e) => n1(e) },
			column_getCanMultiSort: { fn: (e) => r1(e) },
			column_getIsSorted: { fn: (e) => i1(e) },
			column_getSortIndex: { fn: (e) => function(e) {
				return e.table.atoms.sorting?.get()?.findIndex((t) => t.id === e.id) ?? -1;
			}(e) },
			column_clearSorting: { fn: (e) => function(e) {
				f_(e.table, (t) => t.length ? t.filter((t) => t.id !== e.id) : []);
			}(e) },
			column_getToggleSortingHandler: { fn: (e) => function(e) {
				let t = n1(e);
				return (n) => {
					t && __(e, void 0, r1(e) ? e.table.options.isMultiSortEvent?.(n) : !1);
				};
			}(e) }
		});
	},
	constructTableAPIs(e) {
		sm(`rowSortingFeature`, e, {
			table_autoResetSorting: { fn: () => function(e) {
				e.atoms.sorting && (e.options.autoResetAll ?? e.options.autoResetSorting ?? !1) && p_(e);
			}(e) },
			table_setSorting: { fn: (t) => f_(e, t) },
			table_resetSorting: { fn: (t) => p_(e, t) }
		});
	}
};
function o1(e, t, n) {
	for (let r of e) t.push(r), n[r.id] = r, r.subRows.length && o1(r.subRows, t, n);
}
var s1 = typeof window > `u` ? J.useEffect : J.useLayoutEffect, c1 = /^-?\d+([.,]\d+)?$/;
function l1(e) {
	let t = function(e) {
		return e == null ? `` : e instanceof Date ? Number.isNaN(e.getTime()) ? `` : e.toISOString() : String(e);
	}(e);
	return /^[=+\-@\t\r]/.test(t) && !c1.test(t) && (t = `'${t}`), t = t.replace(/([;\t])([=+\-@][^;\t]*)/g, (e, t, n) => c1.test(n) ? e : `${t}'${n}`), `"${t.replaceAll(`"`, `""`)}"`;
}
var Q = n(), u1 = {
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
function d1({ name: e, className: t }) {
	return Q.jsx(N, {
		name: u1[e],
		"aria-hidden": `true`,
		className: j(`size-4 shrink-0`, t)
	});
}
var f1 = [];
function p1({ facet: e, selected: t, label: n, onChange: r, container: i }) {
	let a = J.useMemo(() => new Set(t), [t]), o = J.useCallback((t) => r(e.id, t === `all` ? e.options.map((e) => e.value) : [...t].map(String)), [e, r]), s = J.useMemo(() => Q.jsxs(H, {
		variant: `outline`,
		size: `sm`,
		className: j(t.length > 0 && `border-accent bg-accent-soft`),
		children: [
			Q.jsx(d1, { name: `filter` }),
			n,
			t.length > 0 ? Q.jsx(`span`, {
				className: `rounded-full bg-accent px-1.5 text-label font-semibold text-accent-fg tabular-nums`,
				children: t.length
			}) : null
		]
	}), [n, t.length]);
	return Q.jsx(ai, {
		trigger: s,
		selectionMode: `multiple`,
		selectedKeys: a,
		onSelectionChange: o,
		placement: `bottom start`,
		container: i ?? null,
		children: e.options.map((e) => Q.jsx(si, {
			id: e.value,
			textValue: e.label,
			children: Q.jsxs(`span`, {
				className: `flex w-full items-center justify-between gap-4`,
				children: [Q.jsx(`span`, { children: e.label }), e.count === void 0 ? null : Q.jsx(`span`, {
					className: `text-caption text-muted tabular-nums`,
					children: e.count
				})]
			})
		}, e.value))
	});
}
function m1({ column: e, value: t, label: n, removeLabel: r, onRemove: i }) {
	let a = J.useCallback(() => i(e, t), [
		e,
		t,
		i
	]);
	return Q.jsxs(`li`, {
		className: `inline-flex h-control-sm items-center gap-1 rounded-full border border-accent bg-accent-soft ps-2.5 pe-0.5 text-caption font-medium text-fg`,
		children: [n, Q.jsx(se, {
			"aria-label": r,
			onPress: a,
			className: `inline-grid size-6 cursor-pointer place-items-center rounded-full text-muted outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-hovered:bg-hover data-hovered:text-fg`,
			children: Q.jsx(d1, {
				name: `close`,
				className: `size-3.5`
			})
		})]
	});
}
function h1({ column: e, index: t, count: n, isHidden: r, labels: i, onToggle: a, onMove: o }) {
	let s = J.useCallback(() => a(e.id), [e.id, a]), c = J.useCallback(() => o(e.id, -1), [e.id, o]), l = J.useCallback(() => o(e.id, 1), [e.id, o]), u = `inline-grid size-8 cursor-pointer place-items-center rounded-md text-muted outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-hovered:bg-hover data-hovered:text-fg data-disabled:cursor-not-allowed data-disabled:opacity-40`;
	return Q.jsxs(`li`, {
		className: `flex items-center gap-1`,
		children: [
			Q.jsxs(`label`, {
				className: `flex min-h-8 flex-1 cursor-pointer items-center gap-2 rounded-md px-1 text-body has-[input:disabled]:cursor-not-allowed has-[input:disabled]:text-muted has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid`,
				children: [Q.jsx(`input`, {
					type: `checkbox`,
					checked: !r,
					disabled: !e.canHide,
					onChange: s,
					className: `size-4 accent-(--sk-accent)`
				}), e.header]
			}),
			i.moveColumnUp ? Q.jsx(se, {
				"aria-label": i.moveColumnUp(e.header),
				isDisabled: t === 0,
				onPress: c,
				className: u,
				children: Q.jsx(d1, { name: `up` })
			}) : null,
			i.moveColumnDown ? Q.jsx(se, {
				"aria-label": i.moveColumnDown(e.header),
				isDisabled: t === n - 1,
				onPress: l,
				className: u,
				children: Q.jsx(d1, { name: `down` })
			}) : null
		]
	});
}
var g1 = (e) => [{
	value: `comfortable`,
	label: e.comfortable ?? ``
}, {
	value: `compact`,
	label: e.compact ?? ``
}];
function _1({ labels: e, state: t, facets: n, columns: r, onState: i, onExport: a, container: o }) {
	let s = J.useCallback((e) => i({
		search: e,
		page: 0
	}), [i]), c = J.useCallback((e, n) => {
		let r = { ...t.filters };
		n.length > 0 ? r[e] = n : delete r[e], i({
			filters: r,
			page: 0
		});
	}, [i, t.filters]), l = J.useCallback((e, n) => c(e, (t.filters[e] ?? []).filter((e) => e !== n)), [c, t.filters]), u = J.useCallback(() => i({
		filters: {},
		search: ``,
		page: 0
	}), [i]), d = J.useCallback((e) => i({ hidden: t.hidden.includes(e) ? t.hidden.filter((t) => t !== e) : [...t.hidden, e] }), [i, t.hidden]), f = J.useCallback((e, t) => {
		let n = r.map((e) => e.id), a = n.indexOf(e), o = a + t;
		a < 0 || o < 0 || o >= n.length || (n.splice(a, 1), n.splice(o, 0, e), i({ order: n }));
	}, [r, i]), p = J.useCallback((e) => i({ density: e }), [i]), m = J.useMemo(() => g1(e), [e]), h = J.useMemo(() => Q.jsxs(H, {
		variant: `outline`,
		size: `sm`,
		children: [Q.jsx(d1, { name: `columns` }), e.columns]
	}), [e.columns]), g = n.flatMap((e) => (t.filters[e.id] ?? []).map((t) => ({
		facet: e,
		value: t,
		label: e.options.find((e) => e.value === t)?.label ?? t
	})));
	return e.search || e.facet && n.length > 0 || e.columns || e.density || e.exportCsv && a ? Q.jsxs(`div`, {
		className: `flex flex-col gap-2`,
		children: [Q.jsxs(`div`, {
			className: `flex flex-wrap items-center gap-2`,
			children: [
				e.search ? Q.jsx(ht, {
					"aria-label": e.search,
					value: t.search,
					onChange: s,
					...e.searchPlaceholder ? { placeholder: e.searchPlaceholder } : {},
					className: `w-full min-w-0 sm:w-64`
				}) : null,
				e.facet ? n.map((n) => Q.jsx(p1, {
					facet: n,
					selected: t.filters[n.id] ?? f1,
					label: e.facet?.(n.header) ?? n.header,
					onChange: c,
					container: o ?? null
				}, n.id)) : null,
				Q.jsx(`span`, { className: `flex-1` }),
				e.density ? Q.jsx(pe, {
					label: e.density,
					options: m,
					value: t.density,
					onChange: p,
					size: `sm`
				}) : null,
				e.columns ? Q.jsx(ci, {
					trigger: h,
					label: e.columns,
					container: o ?? null,
					children: Q.jsx(`ul`, {
						className: `flex min-w-56 flex-col gap-0.5`,
						children: r.map((n, i) => Q.jsx(h1, {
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
				e.exportCsv && a ? Q.jsxs(H, {
					variant: `outline`,
					size: `sm`,
					onPress: a,
					children: [Q.jsx(d1, { name: `download` }), e.exportCsv]
				}) : null
			]
		}), g.length > 0 ? Q.jsxs(`div`, {
			className: `flex flex-wrap items-center gap-2`,
			children: [Q.jsx(`ul`, {
				className: `flex flex-wrap items-center gap-1.5`,
				children: g.map((t) => Q.jsx(m1, {
					column: t.facet.id,
					value: t.value,
					label: `${t.facet.header}: ${t.label}`,
					removeLabel: e.removeFilter?.(t.facet.header, t.label) ?? `${t.facet.header}: ${t.label}`,
					onRemove: l
				}, `${t.facet.id}:${t.value}`))
			}), e.clearFilters ? Q.jsx(H, {
				variant: `ghost`,
				size: `sm`,
				onPress: u,
				children: e.clearFilters
			}) : null]
		}) : null]
	}) : null;
}
function e0({ label: e, sizes: t, value: n, optionLabel: r, onChange: i, container: a }) {
	let o = J.useMemo(() => new Set([String(n)]), [n]), s = J.useCallback((e) => {
		let t = e === `all` ? void 0 : [...e][0];
		t !== void 0 && i(Number(t));
	}, [i]), c = J.useMemo(() => Q.jsxs(H, {
		variant: `ghost`,
		size: `sm`,
		"aria-label": `${e}: ${r(n)}`,
		children: [r(n), Q.jsx(d1, {
			name: `down`,
			className: `size-3.5`
		})]
	}), [
		e,
		r,
		n
	]);
	return Q.jsxs(`span`, {
		className: `inline-flex items-center gap-1 text-caption text-muted`,
		children: [Q.jsx(`span`, {
			"aria-hidden": !0,
			children: e
		}), Q.jsx(ai, {
			trigger: c,
			selectionMode: `single`,
			selectedKeys: o,
			onSelectionChange: s,
			placement: `top start`,
			container: a ?? null,
			children: t.map((e) => Q.jsx(si, {
				id: String(e),
				children: r(e)
			}, e))
		})]
	});
}
function t0({ labels: e, page: t, pageSize: n, total: r, sizes: i, onState: a, container: o }) {
	let s = Math.max(1, Math.ceil(r / n)), c = r === 0 ? 0 : t * n + 1, l = Math.min(r, (t + 1) * n), u = J.useCallback((e) => a({ page: e - 1 }), [a]), d = J.useCallback((e) => a({
		pageSize: e,
		page: 0
	}), [a]), f = J.useCallback((t) => e.pageSizeOption?.(t) ?? String(t), [e]);
	return Q.jsxs(`div`, {
		className: `flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-caption text-muted`,
		children: [Q.jsxs(`div`, {
			className: `flex flex-wrap items-center gap-x-4 gap-y-1`,
			children: [e.range ? Q.jsx(`span`, {
				className: `tabular-nums`,
				children: e.range(c, l, r)
			}) : null, e.pageSize && i.length > 1 ? Q.jsx(e0, {
				label: e.pageSize,
				sizes: i,
				value: n,
				optionLabel: f,
				onChange: d,
				container: o ?? null
			}) : null]
		}), e.pagination && e.previous && e.next && e.page && e.pageStatus && s > 1 ? Q.jsx(`div`, {
			className: `ms-auto min-w-0 grow basis-72 [&>nav]:justify-end`,
			children: Q.jsx(ii, {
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
function n0({ columns: e, rows: t, label: n }) {
	let r = Array.from({ length: t }, (e, t) => t), i = Array.from({ length: Math.max(1, e) }, (e, t) => t);
	return Q.jsxs(`div`, {
		className: `flex flex-col`,
		children: [Q.jsx(`output`, {
			className: `sr-only`,
			children: n
		}), Q.jsx(`div`, {
			"aria-hidden": !0,
			className: `flex flex-col`,
			children: r.map((e) => Q.jsx(`div`, {
				className: `flex items-center gap-4 border-b border-border px-4 py-3 last:border-b-0`,
				children: i.map((e) => Q.jsx(`span`, { className: j(`h-3 rounded-full bg-sunken motion-safe:animate-pulse [.a11y-reduce-motion_&]:animate-none`, e === 0 ? `w-40` : `flex-1`) }, e))
			}, e))
		})]
	});
}
function r0({ src: e, alt: t = `` }) {
	return Q.jsx(`img`, {
		src: e,
		alt: t,
		loading: `lazy`,
		decoding: `async`,
		className: `size-10 shrink-0 rounded-md border border-border bg-sunken object-cover`
	});
}
function i0({ label: e, tone: t, icon: n }) {
	return Q.jsx(fe, {
		tone: t ?? `neutral`,
		...n ? { icon: n } : {},
		children: e
	});
}
function a0({ actions: e, label: t, container: n }) {
	let r = J.useCallback((t) => e.find((e) => e.id === t)?.onAction(), [e]), i = J.useMemo(() => e.filter((e) => e.isDisabled).map((e) => e.id), [e]), a = J.useMemo(() => Q.jsx(se, {
		"aria-label": t,
		className: `inline-grid size-8 cursor-pointer place-items-center rounded-md text-muted outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus data-focus-visible:outline-solid data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`,
		children: Q.jsx(d1, {
			name: `more`,
			className: `size-5`
		})
	}), [t]);
	return Q.jsx(ai, {
		trigger: a,
		onAction: r,
		disabledKeys: i,
		container: n ?? null,
		children: e.map((e) => Q.jsx(oi, {
			id: e.id,
			textValue: e.label,
			...e.icon ? { icon: e.icon } : {},
			...e.tone === `danger` ? { tone: `danger` } : {},
			children: e.label
		}, e.id))
	});
}
var o0 = {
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
function s0(...e) {
	return Object.assign({}, o0, ...e.filter(Boolean));
}
var c0 = (e) => e ? e.split(`,`).filter(Boolean) : [], l0 = (e) => Object.entries(e).map(([e, t]) => `${e}.${Math.round(t)}`).join(`,`);
function u0(e, t = ``, n) {
	let r = new URLSearchParams(e), i = (e) => `${t}${e}`, a = s0(n), o = {};
	for (let [e, t] of r) e.startsWith(i(`f.`)) && (o[e.slice(i(`f.`).length)] = c0(t));
	let s = r.get(i(`sort`)), c = Number(r.get(i(`page`))), l = Number(r.get(i(`size`))), u = r.get(i(`density`));
	return {
		...a,
		sorting: s === null ? a.sorting : c0(s).map((e) => {
			let [t = ``, n] = e.split(`.`);
			return {
				id: t,
				desc: n === `desc`
			};
		}),
		search: r.get(i(`q`)) ?? a.search,
		filters: Object.keys(o).length > 0 ? o : a.filters,
		hidden: r.has(i(`hide`)) ? c0(r.get(i(`hide`))) : a.hidden,
		order: r.has(i(`order`)) ? c0(r.get(i(`order`))) : a.order,
		widths: r.has(i(`w`)) ? function(e) {
			let t = {};
			for (let n of c0(e)) {
				let e = n.lastIndexOf(`.`), r = Number(n.slice(e + 1));
				e > 0 && Number.isFinite(r) && r > 0 && (t[n.slice(0, e)] = Math.round(r));
			}
			return t;
		}(r.get(i(`w`)) ?? ``) : a.widths,
		page: Number.isInteger(c) && c > 0 ? c - 1 : a.page,
		pageSize: Number.isInteger(l) && l > 0 ? l : a.pageSize,
		density: u === `compact` || u === `comfortable` ? u : a.density
	};
}
var d0 = (e) => e.map((e) => `${e.id}.${e.desc ? `desc` : `asc`}`).join(`,`);
function f0(e, t, n = ``, r) {
	let i = new URLSearchParams(t), a = (e) => `${n}${e}`, o = s0(r), s = Array.from(i.keys()).filter((e) => e.startsWith(a(`f.`)));
	for (let e of s) i.delete(e);
	let c = (e, t, n) => {
		t === n ? i.delete(a(e)) : i.set(a(e), t);
	};
	c(`q`, e.search, o.search), c(`sort`, d0(e.sorting), d0(o.sorting)), c(`page`, String(e.page + 1), String(o.page + 1)), c(`size`, String(e.pageSize), String(o.pageSize)), c(`hide`, e.hidden.join(`,`), o.hidden.join(`,`)), c(`order`, e.order.join(`,`), o.order.join(`,`)), c(`w`, l0(e.widths), l0(o.widths)), c(`density`, e.density, o.density);
	for (let [t, n] of Object.entries(e.filters)) n.length > 0 && i.set(a(`f.${t}`), n.join(`,`));
	let l = i.toString();
	return l ? `?${l}` : ``;
}
var p0 = `sk-table-url`;
function m0(e) {
	return window.addEventListener(`popstate`, e), window.addEventListener(p0, e), () => {
		window.removeEventListener(`popstate`, e), window.removeEventListener(p0, e);
	};
}
var h0 = () => window.location.search, g0 = () => ``;
function _0({ prefix: e = ``, defaults: t, history: n = `replace` } = {}) {
	let r = J.useSyncExternalStore(m0, h0, g0);
	return {
		state: J.useMemo(() => u0(r, e, t), [
			r,
			e,
			t
		]),
		onStateChange: J.useCallback((r) => {
			let i = f0(r, window.location.search, e, t), a = `${window.location.pathname}${i}${window.location.hash}`;
			n === `push` ? window.history.pushState(window.history.state, ``, a) : window.history.replaceState(window.history.state, ``, a), window.dispatchEvent(new Event(p0));
		}, [
			e,
			t,
			n
		])
	};
}
var ev = {
	rowSortingFeature: a1,
	sortedRowModel: (e) => {
		let t = e;
		return am({
			feature: `rowSortingFeature`,
			table: t,
			fnName: `table.getSortedRowModel`,
			memoDeps: () => [t.atoms.sorting?.get(), t.getPreSortedRowModel()],
			fn: () => function(e) {
				let t = e.getPreSortedRowModel(), n = e.atoms.sorting?.get();
				if (!t.rows.length || !n?.length) return t;
				let r = [], i = n.filter((t) => {
					let n = e.getColumn(t.id);
					return n ? n1(n) : !1;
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
						sortFn: g_(r)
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
								dp(s, a), s.subRows = e.rows, t[i] = s, r[o] = s, n = !0;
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
			}(t),
			onAfterUpdate: im(() => hm(t))
		});
	},
	sortFns: {
		alphanumeric: r_,
		basic: a_,
		datetime: i_
	},
	columnFilteringFeature: ig,
	globalFilteringFeature: cg,
	filteredRowModel: (e) => {
		let t = e;
		return am({
			feature: `columnFilteringFeature`,
			table: t,
			fnName: `table.getFilteredRowModel`,
			memoDeps: () => [
				t.getPreFilteredRowModel(),
				t.atoms.columnFilters?.get(),
				t.atoms.globalFilter?.get()
			],
			fn: () => function(e) {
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
					let n = _m(e, t.id);
					if (!n) return;
					let r = eg(n);
					r && a.push({
						id: t.id,
						filterFn: r,
						resolvedValue: r.resolveFilterValue?.(t.value) ?? t.value
					});
				});
				let s = n?.map((e) => e.id) ?? [];
				if (i) {
					let t = function(e) {
						return e.getGlobalFilterFn?.();
					}(e), n = t ? e.getAllLeafColumns().filter(pm) : [];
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
				return function(e, t, n) {
					return n.options.filterFromLeafRows ? function(e, t, n) {
						let r = [], i = Z(), a = n.options.maxLeafRowFilterDepth ?? 100, o = (e, r = 0) => {
							let i = [];
							for (let s of e) {
								let e = lh(n, s.id, s.original, s.index, s.depth, void 0, s.parentId);
								e.columnFilters = s.columnFilters, e.columnFiltersMeta = s.columnFiltersMeta, s.subRows.length && r < a ? (e.subRows = o(s.subRows, r + 1), (e.subRows.length || t(e)) && i.push(e)) : t(e) && (e.subRows = s.subRows, i.push(e));
							}
							return i;
						}, s = o(e);
						return o1(s, r, i), {
							rows: s,
							flatRows: r,
							rowsById: i
						};
					}(e, t, n) : function(e, t, n) {
						let r = [], i = Z(), a = n.options.maxLeafRowFilterDepth ?? 100, o = (e, s = 0) => {
							let c = [];
							for (let l of e) if (t(l)) {
								if (l.subRows.length && s < a) {
									let e = lh(n, l.id, l.original, l.index, l.depth, void 0, l.parentId), t = l;
									e.columnFilters = t.columnFilters, e.columnFiltersMeta = t.columnFiltersMeta, c.push(e), r.push(e), i[e.id] = e, e.subRows = o(l.subRows, s + 1);
								} else c.push(l), r.push(l), i[l.id] = l, l.subRows.length && s >= a && o1(l.subRows, r, i);
							}
							return c;
						};
						return {
							rows: o(e),
							flatRows: r,
							rowsById: i
						};
					}(e, t, n);
				}(t.rows, (e) => {
					for (let t = 0; t < s.length; t++) if (e.columnFilters[s[t]] === !1) return !1;
					return !0;
				}, e);
			}(t),
			onAfterUpdate: im(() => hm(t))
		});
	},
	rowPaginationFeature: e_,
	paginatedRowModel: (e) => {
		let t = e;
		return am({
			feature: `rowPaginationFeature`,
			table: t,
			fnName: `table.getPaginatedRowModel`,
			memoDeps: () => [
				t.getPrePaginatedRowModel(),
				t.atoms.pagination?.get(),
				t.options.paginateExpandedRows ? void 0 : t.atoms.expanded?.get()
			],
			fn: () => function(e) {
				let t = e.getPrePaginatedRowModel(), n = e.atoms.pagination?.get();
				if (!t.rows.length) return t;
				let { pageSize: r, pageIndex: i } = n ?? dg(), { rows: a, flatRows: o, rowsById: s } = t, c = a;
				if (r !== 1 / 0 || i !== 0) {
					let e = r * i, t = e + r;
					c = a.slice(e, t);
				}
				let l;
				l = e.options.paginateExpandedRows ? {
					rows: c,
					flatRows: o,
					rowsById: s
				} : mm(e, {
					rows: c,
					flatRows: o,
					rowsById: s
				}), l.flatRows = [];
				let u = new Set(), d = (e) => {
					u.has(e.id) || (u.add(e.id), l.flatRows.push(e), e.subRows.length && e.subRows.forEach(d));
				};
				return l.rows.forEach(d), l;
			}(t)
		});
	}
};
function tv(e) {
	return e.normalize(`NFD`).replace(/\p{Diacritic}/gu, ``).replaceAll(`ł`, `l`).toLowerCase();
}
var nv = (e, t, n) => tv(String(e.getValue(t) ?? ``)).includes(tv(n)), rv = (e, t, n) => n.length === 0 || n.includes(String(e.getValue(t) ?? ``));
rv.autoRemove = (e) => !Array.isArray(e) || e.length === 0;
function iv(e) {
	return e.columnDef.enableGlobalFilter !== !1;
}
var av = {
	text: `text-start`,
	numeric: `text-end tabular-nums`,
	actions: `w-px whitespace-nowrap text-end`
}, ov = [], sv = {}, cv = [], lv = j(`border-b border-border bg-sunken px-4 align-bottom text-label font-semibold whitespace-nowrap text-muted uppercase`, `data-allows-sorting:cursor-default data-hovered:data-allows-sorting:text-fg`, pr), uv = j(`cursor-default bg-surface transition-colors data-hovered:not-data-selected:bg-hover data-disabled:cursor-not-allowed data-disabled:opacity-50 [&:last-child>*]:border-b-0`, pr, hr), dv = j(uv, `h-full`), fv = j(`border-b border-border px-4 align-middle [overflow-wrap:break-word]`, pr), pv = {
	comfortable: {
		head: `py-2.5`,
		cell: `py-3`
	},
	compact: {
		head: `py-1.5`,
		cell: `py-1.5`
	}
};
function mv(e) {
	return e.kind ?? (e.type === `number` ? `numeric` : `text`);
}
function hv(e, t) {
	if (e.cell) return e.cell(t);
	let n = e.thumbnail?.(t);
	if (n) return Q.jsx(r0, {
		src: n.src,
		alt: n.alt
	});
	let r = e.badge?.(t);
	return r ? Q.jsx(i0, {
		label: r.label,
		tone: r.tone,
		icon: r.icon
	}) : function(e) {
		return e == null ? null : e instanceof Date ? Number.isNaN(e.getTime()) ? null : e.toLocaleDateString() : typeof e == `number` ? e.toLocaleString() : String(e);
	}(e.value?.(t));
}
function gv(e) {
	let t = {};
	for (let [n, r] of e) typeof r == `number` && (t[String(n)] = Math.round(r));
	return t;
}
function _v({ columns: e, items: t, rowKey: n, rowTextValue: r, selectAllLabel: i, selectLabel: a, emptyState: o, isLoading: s, loadingLabel: c, error: l, onLoadMore: u, isLoadingMore: d = !1, loadingMoreLabel: f, labels: p = sv, state: m, defaultState: h, onStateChange: g, manual: _ = !1, total: v, pageSizes: y = cv, rowActions: b, bulkActions: x, resizable: S = !1, stickyFirstColumn: C = !0, phone: w = `scroll`, phoneLabels: T, zebra: E = !1, maxHeight: D, virtualized: O = !1, rowHeight: k, exportFileName: A = `table`, onExport: M, container: ee, className: P, tableClassName: F, ...I }) {
	let L = I.sortDescriptor !== void 0 || I.onSortChange !== void 0, R = y.length > 0, te = S && !O, ne = S || O, [z, re] = J.useState(() => s0(h)), B = J.useMemo(() => s0(z, m), [z, m]), V = J.useCallback((e) => {
		let t = {
			...B,
			...e
		};
		re(t), g?.(t);
	}, [B, g]), [ae, oe] = J.useState(null), se = ae ?? B.widths, ce = J.useMemo(() => ({
		onResize: (e) => oe(gv(e)),
		onResizeEnd: (e) => {
			oe(null), V({ widths: {
				...B.widths,
				...gv(e)
			} });
		}
	}), [B.widths, V]), le = J.useMemo(() => e.map((e) => ({
		id: e.id,
		accessorFn: (t) => {
			let n = e.value?.(t);
			return n instanceof Date ? n : n === void 0 ? null : n;
		},
		sortFn: e.type === `date` ? `datetime` : e.type === `number` ? `basic` : `alphanumeric`,
		sortUndefined: `last`,
		enableSorting: e.value !== void 0,
		enableGlobalFilter: e.value !== void 0 && e.type !== `date`,
		filterFn: rv
	})), [e]), ue = t, H = J.useMemo(() => L ? [] : B.sorting, [L, B.sorting]), de = J.useMemo(() => Object.entries(B.filters).map(([e, t]) => ({
		id: e,
		value: t
	})), [B.filters]), fe = J.useMemo(() => ({
		pageIndex: R ? B.page : 0,
		pageSize: R ? B.pageSize : Math.max(1, ue.length)
	}), [
		R,
		B.page,
		B.pageSize,
		ue.length
	]), pe = J.useCallback((e) => String(n(e)), [n]), he = function(e, t) {
		let [{ table: n, rootSource: r }] = J.useState(() => {
			let t = function(e) {
				let t = e.features.coreReactivityFeature, { aggregationFns: n, columnMeta: r, coreRowModel: i, expandedRowModel: a, facetedMinMaxValues: o, facetedRowModel: s, facetedUniqueValues: c, filterFns: l, filterMeta: u, filteredRowModel: d, groupedRowModel: f, paginatedRowModel: p, sortFns: m, sortedRowModel: h, tableMeta: g, ..._ } = e.features, v = {
					_cellInstanceInitFns: [],
					_columnInstanceInitFns: [],
					_features: {
						...hh,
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
				})) : v.options = b, v.initialState = gh(v._features, v.options.initialState);
				let x = Object.keys(v.initialState);
				for (let e = 0; e < x.length; e++) {
					let n = x[e];
					v.baseAtoms[n] = t.createWritableAtom(v.initialState[n], { debugName: `table/baseAtoms/${n}` }), v.atoms[n] = t.createReadonlyAtom(() => {
						let e = v.options, t = e.atoms?.[n], r = t ? t.get() : v.baseAtoms[n].get();
						if (t) return r;
						let i = e.state;
						if (i && fp(i, n)) {
							let e = i[n];
							return e === void 0 ? v.initialState[n] : e;
						}
						return r;
					}, { debugName: `table/atoms/${n}` });
				}
				fh(v), v.store = function(e) {
					let t = e;
					return Object.defineProperty(e, "state", { get() {
						return e.get();
					} }), `set` in e && (t.setState = e.set.bind(e)), t;
				}(t.createReadonlyAtom(() => {
					let e = {};
					for (let t = 0; t < x.length; t++) {
						let n = x[t];
						e[n] = v.atoms[n].get();
					}
					return e;
				}, {
					compare: rp,
					debugName: `table/store`
				}));
				for (let e = 0; e < y.length; e++) {
					let t = y[e];
					t.initTableInstanceData?.(v), t.initCellInstanceData && v._cellInstanceInitFns.push(t.initCellInstanceData.bind(t)), t.initColumnInstanceData && v._columnInstanceInitFns.push(t.initColumnInstanceData.bind(t)), t.initHeaderGroupInstanceData && v._headerGroupInstanceInitFns.push(t.initHeaderGroupInstanceData.bind(t)), t.initHeaderInstanceData && v._headerInstanceInitFns.push(t.initHeaderInstanceData.bind(t)), t.initRowInstanceData && v._rowInstanceInitFns.push(t.initRowInstanceData.bind(t)), t.constructTableAPIs?.(v);
				}
				return v;
			}({
				...e,
				features: {
					coreReactivityFeature: function(e) {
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
					}({
						createAtom: np,
						batch: _f
					}),
					...e.features
				}
			});
			return t.Subscribe = ((e) => function(e) {
				let t = sp(e.source, e.selector, { compare: rp });
				return typeof e.children == `function` ? e.children(t) : e.children;
			}({
				...e,
				source: e.source ?? t.store
			})), t.FlexRender = af, {
				table: t,
				rootSource: cp(t.store, rp)
			};
		}), i = n;
		mh(i, (t) => ({
			...t,
			...e
		}), { syncExternalState: !1 });
		let a = i.options.state, o = r.get(), s = sp(r, t, { compare: rp });
		return s1(() => {
			r.markCommitted(o), ph(i, a ?? null, rp);
		}), J.useMemo(() => ({
			...n,
			options: e,
			state: s
		}), [
			n,
			e,
			s
		]);
	}(J.useMemo(() => ({
		features: ev,
		columns: le,
		data: ue,
		getRowId: pe,
		state: {
			sorting: H,
			globalFilter: B.search,
			columnFilters: de,
			pagination: fe
		},
		manualSorting: _ || L,
		manualFiltering: _,
		manualPagination: _ || !R,
		..._ && v !== void 0 ? { rowCount: v } : {},
		globalFilterFn: nv,
		getColumnCanGlobalFilter: iv,
		enableMultiSort: !0,
		autoResetPageIndex: !1
	}), [
		le,
		ue,
		pe,
		H,
		B.search,
		de,
		fe,
		_,
		L,
		R,
		v
	])), ge = he.getRowModel().rows.map((e) => e.original), _e = _ ? v ?? t.length : he.getFilteredRowModel().rows.length, et = Math.max(1, Math.ceil(_e / B.pageSize)), U = R ? Math.min(B.page, et - 1) : 0, tt = J.useMemo(() => {
		let t = new Map(e.map((e) => [e.id, e]));
		return [...B.order.map((e) => t.get(e)).filter((e) => e !== void 0), ...e.filter((e) => !B.order.includes(e.id))];
	}, [e, B.order]), W = e.find((e) => e.isRowHeader)?.id ?? e.find((e) => mv(e) !== `actions`)?.id, G = J.useMemo(() => tt.filter((e) => e.id === W || !B.hidden.includes(e.id)), [
		tt,
		W,
		B.hidden
	]), nt = J.useMemo(() => tt.map((e) => ({
		id: e.id,
		header: e.header,
		canHide: e.id !== W && e.canHide !== !1
	})), [tt, W]), rt = J.useMemo(() => {
		let n = tv(B.search.trim()), r = e.filter((e) => e.value && e.type !== `date`), i = (t, i) => (!n || r.some((e) => tv(String(e.value?.(t) ?? ``)).includes(n))) && Object.entries(B.filters).every(([n, r]) => n === i || r.length === 0 || r.includes(String(e.find((e) => e.id === n)?.value?.(t) ?? ``)));
		return e.filter((e) => e.facet).map((e) => {
			let n = function(e) {
				return typeof e.facet == `object` ? e.facet : {};
			}(e);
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
		B.filters,
		B.search
	]), it = I.selectionMode === `multiple` && I.selectionBehavior !== `replace`, [at, ot] = J.useState(() => new Set()), st = I.selectedKeys ?? at, { onSelectionChange: ct } = I, lt = J.useCallback((e) => {
		ot(e), ct?.(e);
	}, [ct]), ut = J.useCallback(() => lt(new Set()), [lt]), dt = st === `all` ? _e : st.size, K = J.useMemo(() => st === `all` ? `all` : t.filter((e) => st.has(n(e))), [
		st,
		t,
		n
	]), ft = w === `priority` && T !== void 0, [pt, mt] = J.useState(() => new Set()), ht = J.useCallback((e) => mt((t) => {
		let n = new Set(t);
		return n.delete(e) || n.add(e), n;
	}), []), gt = J.useMemo(() => G.filter((e) => e.priority === `low` && e.id !== W), [G, W]), _t = (e) => ft && e.priority === `low` && e.id !== W ? {
		"data-sk-priority": `low`,
		...pt.has(e.id) ? { "data-sk-shown": `` } : {}
	} : {}, en = J.useRef(!1), tn = J.useRef(null), { attachBox: nn, frameProps: rn, hintProps: an } = ie();
	J.useEffect(() => {
		let e = tn.current;
		if (!e) return;
		let t = (e) => {
			en.current = e.shiftKey;
		};
		return e.addEventListener(`pointerdown`, t, !0), e.addEventListener(`keydown`, t, !0), () => {
			e.removeEventListener(`pointerdown`, t, !0), e.removeEventListener(`keydown`, t, !0);
		};
	}, []);
	let { onSortChange: on } = I, sn = J.useCallback((e) => {
		if (L) {
			on?.(e);
			return;
		}
		let t = String(e.column), n = B.sorting.find((e) => e.id === t), r = en.current ? n ? B.sorting.map((e) => e.id === t ? {
			id: t,
			desc: !e.desc
		} : e) : [...B.sorting, {
			id: t,
			desc: !1
		}] : [{
			id: t,
			desc: e.direction === `descending`
		}];
		V({
			sorting: r,
			page: 0
		});
	}, [
		L,
		on,
		B.sorting,
		V
	]), ln = B.sorting[0], un = I.sortDescriptor ?? (ln && !L ? {
		column: ln.id,
		direction: ln.desc ? `descending` : `ascending`
	} : void 0), dn = J.useCallback(() => {
		let e = _ ? [...t] : he.getPrePaginatedRowModel().rows.map((e) => e.original);
		M ? M(e) : function(e, t) {
			if (typeof document > `u` || typeof URL.createObjectURL != `function`) return;
			let n = URL.createObjectURL(new Blob([t], { type: `text/csv;charset=utf-8` })), r = document.createElement(`a`);
			r.href = n, r.download = e.endsWith(`.csv`) ? e : `${e}.csv`, r.hidden = !0, document.body.append(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 0);
		}(A, function(e, t) {
			let n = [t.map((e) => l1(e.header)).join(`,`)];
			for (let r of e) n.push(t.map((e) => l1(e.value(r))).join(`,`));
			return `﻿${n.join(`\r
`)}\r
`;
		}(e, G.filter((e) => e.value || e.csv).map((e) => ({
			header: e.header,
			value: (t) => (e.csv ?? e.value)?.(t)
		}))));
	}, [
		_,
		t,
		he,
		M,
		G,
		A
	]), fn = !!(s && _ && t.length > 0), q = J.useMemo(() => fr({
		emptyState: o,
		isLoading: s && !fn,
		loadingLabel: c,
		error: l
	}), [
		o,
		s,
		fn,
		c,
		l
	]), pn = !q || q.kind === `empty`, mn = pn ? ge : ov, hn = pv[B.density], gn = C && !O, _n = p.rowActions, er = !!(b && _n), tr = J.useMemo(() => [
		G,
		it,
		a,
		W,
		hn,
		er,
		gn,
		O,
		B.sorting
	], [
		G,
		it,
		a,
		W,
		hn,
		er,
		gn,
		O,
		B.sorting
	]), nr = J.useCallback(() => q ? q.kind === `loading` ? Q.jsx(n0, {
		columns: G.length,
		rows: Math.min(R ? B.pageSize : 8, 8),
		label: q.content
	}) : Q.jsx(ei, {
		kind: q.kind,
		children: q.content
	}) : null, [
		q,
		G.length,
		R,
		B.pageSize
	]), rr = J.useMemo(() => ({
		rowHeight: k ?? (B.density === `compact` ? 40 : 52),
		headingHeight: 40
	}), [k, B.density]), ir = (e, t) => gn ? j(`sticky`, t, e === `checkbox` || !it ? `start-0` : `start-12`) : void 0, ar = Q.jsxs(pc, {
		...I,
		...un ? { sortDescriptor: un } : {},
		onSortChange: sn,
		...I.selectionMode ? {
			selectedKeys: st,
			onSelectionChange: lt
		} : {},
		"aria-busy": fn || void 0,
		...ft ? { "data-sk-phone": `priority` } : {},
		...E ? { "data-sk-zebra": `` } : {},
		...D && !O ? { "data-sk-table-sticky-head": `` } : {},
		className: j(`w-full border-separate border-spacing-0 text-start text-body text-fg`, fn && `opacity-60`, O && `block h-full overflow-auto`, F),
		children: [Q.jsxs(nl, {
			className: `sticky top-0 z-(--sk-z-sticky)`,
			children: [
				it ? Q.jsx(sl, {
					width: 48,
					minWidth: 48,
					className: j(lv, hn.head, `w-12 px-3`, ir(`checkbox`, `z-2 bg-sunken`)),
					children: Q.jsx(gr, { label: i })
				}) : null,
				G.map((e) => {
					let t = mv(e), n = B.sorting.findIndex((t) => t.id === e.id), r = n >= 0 ? B.sorting[n] : void 0, i = L ? e.allowsSorting ?? !1 : e.allowsSorting ?? e.value !== void 0, a = e.id === W;
					return Q.jsx(sl, {
						id: e.id,
						textValue: e.header,
						isRowHeader: a,
						allowsSorting: i,
						...te && se[e.id] !== void 0 ? { width: se[e.id] ?? null } : ne && e.width ? { defaultWidth: e.width } : {},
						...ne ? { minWidth: e.minWidth ?? 80 } : {},
						..._t(e),
						className: j(lv, hn.head, av[t], a && ir(`first`, `z-2 bg-sunken`)),
						...a && gn ? { "data-sk-pinned": `` } : {},
						children: ({ sortDirection: a }) => Q.jsxs(`span`, {
							className: `flex items-center gap-1`,
							children: [e.hideHeader ? Q.jsx(`span`, {
								className: `sr-only`,
								children: e.header
							}) : i ? Q.jsxs(ti, {
								direction: a ?? (r && !L ? r.desc ? `descending` : `ascending` : void 0),
								align: t === `numeric` ? `end` : `start`,
								className: `min-w-0 flex-1`,
								children: [e.header, n >= 0 && B.sorting.length > 1 && r ? Q.jsxs(Q.Fragment, { children: [Q.jsx(`sup`, {
									"aria-hidden": !0,
									className: `ms-0.5 text-[0.625rem] text-accent-text tabular-nums`,
									children: n + 1
								}), n > 0 && p.sortPosition ? Q.jsxs(`span`, {
									className: `sr-only`,
									children: [`, `, p.sortPosition(n + 1, r.desc ? `descending` : `ascending`)]
								}) : null] }) : null]
							}) : Q.jsx(`span`, {
								className: `min-w-0 flex-1`,
								children: e.header
							}), te ? Q.jsx(ll, {
								...p.resizeColumn ? { "aria-label": p.resizeColumn(e.header) } : {},
								className: `-me-3 ms-auto h-5 w-1.5 shrink-0 cursor-col-resize rounded-full bg-border outline-none data-focus-visible:bg-focus data-hovered:bg-border-strong data-resizing:bg-accent`
							}) : null]
						})
					}, e.id);
				}),
				er ? Q.jsx(sl, {
					width: 56,
					minWidth: 56,
					className: j(lv, hn.head, `w-14 px-2 text-end`),
					children: Q.jsx(`span`, {
						className: `sr-only`,
						children: p.actionsColumn
					})
				}) : null
			]
		}), Q.jsxs(fl, {
			renderEmptyState: nr,
			dependencies: tr,
			children: [Q.jsx(cn, {
				items: mn,
				dependencies: tr,
				children: (e) => {
					let t = r?.(e);
					return Q.jsxs(gl, {
						id: n(e),
						...t ? { textValue: t } : {},
						className: O ? dv : uv,
						children: [
							it ? Q.jsx(tu, {
								className: j(fv, hn.cell, `w-12 px-3`, ir(`checkbox`, `z-1 bg-inherit`)),
								children: Q.jsx(gr, { label: a })
							}) : null,
							G.map((t) => Q.jsx(tu, {
								..._t(t),
								...t.id === W && gn ? { "data-sk-pinned": `` } : {},
								className: j(fv, hn.cell, av[mv(t)], t.id === W && `font-medium`, t.id === W && ir(`first`, `z-1 bg-inherit`), O && `truncate`),
								children: t.truncate ? Q.jsx(`span`, {
									className: `sk-table__truncate`,
									title: String(t.value?.(e) ?? ``),
									children: hv(t, e)
								}) : hv(t, e)
							}, t.id)),
							er && b && _n ? Q.jsx(tu, {
								className: j(fv, `w-14 px-2 py-0 text-end`),
								children: Q.jsx(a0, {
									actions: b(e),
									label: _n(t ?? String(n(e))),
									container: ee
								})
							}) : null
						]
					});
				}
			}), u && pn ? Q.jsx(su, {
				onLoadMore: u,
				isLoading: d,
				className: `[&>td]:border-t [&>td]:border-border`,
				children: Q.jsxs(`output`, {
					className: `flex items-center justify-center gap-2 py-3 text-caption text-muted`,
					children: [Q.jsx(N, {
						name: `status.loading`,
						"aria-hidden": `true`,
						className: j(`size-4`, _r)
					}), Q.jsx(`span`, { children: f })]
				})
			}) : null]
		})]
	}), or = j(O ? `relative max-w-full overscroll-contain rounded-lg border border-border bg-surface flex flex-col overflow-hidden` : `sk-table-scroll__box`, P), sr = O ? Q.jsx(gd, {
		layout: ld,
		layoutOptions: rr,
		children: ar
	}) : ar;
	return Q.jsxs(`div`, {
		ref: tn,
		"data-density": B.density,
		className: `flex min-w-0 flex-col gap-3`,
		children: [
			ft && T ? Q.jsx(ni, {
				options: gt,
				total: G.length,
				shown: pt,
				onToggle: ht,
				labels: T
			}) : null,
			Q.jsx(_1, {
				labels: p,
				state: B,
				facets: rt,
				columns: nt,
				onState: V,
				onExport: p.exportCsv ? dn : void 0,
				container: ee
			}),
			x && it && p.selected && p.bulkActions ? Q.jsx(me, {
				count: dt,
				countLabel: p.selected,
				"aria-label": p.bulkActions,
				...p.clearSelection ? {
					onClear: ut,
					clearLabel: p.clearSelection
				} : {},
				children: x(K)
			}) : null,
			p.results && (B.search || Object.keys(B.filters).length > 0) ? Q.jsx(`span`, {
				className: `sr-only`,
				"aria-live": `polite`,
				children: p.results(_e)
			}) : null,
			!O && p.scrollHint && an ? Q.jsx(`p`, {
				...an,
				children: p.scrollHint
			}) : null,
			O ? te ? Q.jsx(lc, {
				...ce,
				className: or,
				children: sr
			}) : Q.jsx(`div`, {
				className: or,
				children: sr
			}) : Q.jsx(`div`, {
				className: `sk-table-scroll`,
				...rn,
				children: te ? Q.jsx(lc, {
					ref: nn,
					...ce,
					className: or,
					...D ? { style: { "--sk-table-height": D } } : {},
					children: sr
				}) : Q.jsx(`div`, {
					ref: nn,
					className: or,
					...D ? { style: { "--sk-table-height": D } } : {},
					children: sr
				})
			}),
			R ? Q.jsx(t0, {
				labels: p,
				page: U,
				pageSize: B.pageSize,
				total: _e,
				sizes: y,
				onState: V,
				container: ee
			}) : null
		]
	});
}
var ey = {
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
function ty({ items: e, layout: t = `inline`, emptyValue: n, divided: r = !1, className: i, ...a }) {
	return Q.jsx(`dl`, {
		...a,
		className: j(`@container min-w-0 text-body`, ey[t].list, r && t !== `columns` && `divide-y divide-border`, i),
		children: e.map((e, r) => Q.jsxs(`div`, {
			className: j(`min-w-0`, ey[t].group),
			children: [Q.jsx(`dt`, {
				className: `text-caption font-medium text-muted [overflow-wrap:anywhere]`,
				children: e.label
			}), Q.jsxs(`dd`, {
				className: `min-w-0 text-fg [overflow-wrap:anywhere]`,
				children: [function(e) {
					return e == null || e === ``;
				}(e.value) ? Q.jsx(`span`, {
					className: `text-muted`,
					children: n ?? `—`
				}) : e.value, e.hint ? Q.jsx(`span`, {
					className: `mt-0.5 block text-caption text-muted`,
					children: e.hint
				}) : null]
			})]
		}, e.id ?? r))
	});
}
var ny = j(`group/item flex min-w-0 cursor-default items-center gap-3 rounded-md px-3 py-2 transition-colors`, `data-hovered:not-data-selected:bg-hover data-pressed:not-data-selected:bg-hover data-[href]:cursor-pointer`, `data-disabled:cursor-not-allowed data-disabled:opacity-50 data-dragging:opacity-60`, pr, hr);
function ry({ title: e, textValue: t, description: n, icon: r, meta: i, actions: a, truncate: o = !1, selectLabel: s, dragLabel: c, className: l, ...u }) {
	let d = t ?? (typeof e == `string` ? e : void 0);
	return Q.jsx(lr, {
		...u,
		...d === void 0 ? {} : { textValue: d },
		className: j(ny, l),
		children: ({ selectionMode: t, selectionBehavior: l, allowsDragging: u }) => Q.jsxs(Q.Fragment, { children: [
			u ? Q.jsx(mr, { label: c }) : null,
			t !== `none` && l === `toggle` ? Q.jsx(gr, { label: s }) : null,
			r ? Q.jsx(`span`, {
				className: `flex size-6 shrink-0 items-center justify-center text-muted [&_svg]:size-4`,
				children: r
			}) : null,
			Q.jsxs(`span`, {
				className: `flex min-w-0 flex-1 flex-col`,
				children: [Q.jsx(`span`, {
					className: j(`font-medium`, o ? `truncate` : `[overflow-wrap:anywhere]`),
					children: e
				}), n ? Q.jsx(`span`, {
					className: j(`text-caption text-muted`, o ? `truncate` : `[overflow-wrap:anywhere]`),
					children: n
				}) : null]
			}),
			i ? Q.jsx(`span`, {
				className: `flex shrink-0 items-center gap-2 text-caption text-muted`,
				children: i
			}) : null,
			a ? Q.jsx(`span`, {
				className: `flex shrink-0 items-center gap-1`,
				children: a
			}) : null
		] })
	});
}
function iy(e) {
	let { page: t, ...n } = s0(e), r = Object.fromEntries(Object.entries(n.filters).filter(([, e]) => e.length > 0).map(([e, t]) => [e, t.toSorted()]).toSorted(([e], [t]) => String(e).localeCompare(String(t)))), i = Object.fromEntries(Object.entries(n.widths).toSorted(([e], [t]) => e.localeCompare(t)));
	return JSON.stringify({
		...n,
		filters: r,
		widths: i
	});
}
var ay = j(`inline-flex h-control-sm cursor-pointer items-center gap-1.5 rounded-md border border-transparent px-2.5 text-caption font-medium text-muted transition-colors duration-(--sk-duration-fast)`, `data-hovered:bg-hover data-hovered:text-fg data-selected:border-border data-selected:bg-surface data-selected:text-fg data-selected:shadow-sm`, `forced-colors:data-selected:border-[Highlight]`);
function oy({ nameLabel: e, confirmLabel: t, cancelLabel: n, onSave: r, close: i }) {
	let [a, o] = J.useState(``), s = J.useCallback((e) => {
		e.preventDefault();
		let t = a.trim();
		t && (r(t), i());
	}, [
		a,
		r,
		i
	]);
	return Q.jsxs(li, {
		onSubmit: s,
		className: `flex w-64 max-w-full flex-col gap-3`,
		children: [Q.jsx(fi, {
			label: e,
			value: a,
			onChange: o,
			isRequired: !0,
			autoFocus: !0
		}), Q.jsxs(`div`, {
			className: `flex justify-end gap-2`,
			children: [n ? Q.jsx(H, {
				variant: `ghost`,
				size: `sm`,
				onPress: i,
				children: n
			}) : null, Q.jsx(H, {
				type: `submit`,
				size: `sm`,
				isDisabled: !a.trim(),
				children: t
			})]
		})]
	});
}
function sy({ label: e, views: t, state: n, onApply: r, onSave: i, onRemove: a, saveLabel: o, nameLabel: s, confirmLabel: c, cancelLabel: l, removeLabel: u, container: d, className: f }) {
	let p = J.useMemo(() => iy(n), [n]), m = J.useMemo(() => t.find((e) => iy(e.state) === p), [t, p]), h = J.useMemo(() => m ? [m.id] : [], [m]), g = J.useCallback((e) => {
		let [n] = e === `all` ? [] : [...e], i = t.find((e) => e.id === String(n ?? m?.id));
		i && r(s0(i.state));
	}, [
		t,
		m,
		r
	]), _ = J.useCallback(() => {
		m && a?.(m.id);
	}, [m, a]), v = J.useMemo(() => Q.jsxs(H, {
		variant: `outline`,
		size: `sm`,
		children: [Q.jsx(N, {
			name: `action.save`,
			"aria-hidden": `true`,
			className: `size-4`
		}), o]
	}), [o]), y = !!(m?.removable && a && u);
	return Q.jsxs(`div`, {
		className: j(`flex min-w-0 flex-wrap items-center gap-2`, f),
		children: [
			Q.jsx(ui, {
				"aria-label": e,
				selectionMode: `single`,
				selectedKeys: h,
				onSelectionChange: g,
				className: `inline-flex max-w-full flex-wrap gap-0.5 rounded-lg border border-border bg-sunken p-0.5`,
				children: t.map((e) => Q.jsx(di, {
					id: e.id,
					className: ay,
					children: e.name
				}, e.id))
			}),
			y && m && u ? Q.jsx(de, {
				label: u(m.name),
				variant: `ghost`,
				size: `sm`,
				tooltip: !1,
				onPress: _,
				children: Q.jsx(N, {
					name: `action.delete`,
					"aria-hidden": `true`,
					className: `size-4`
				})
			}) : null,
			i && o && s ? Q.jsx(ci, {
				label: o,
				placement: `bottom start`,
				container: d ?? null,
				trigger: v,
				children: (e) => Q.jsx(oy, {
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
var cy = `sk-saved-views`, ly = [];
function uy(e) {
	return window.addEventListener(`storage`, e), window.addEventListener(cy, e), () => {
		window.removeEventListener(`storage`, e), window.removeEventListener(cy, e);
	};
}
function dy({ storageKey: e, defaults: t = ly } = {}) {
	let [n, r] = J.useState(ly), i = J.useSyncExternalStore(uy, () => function(e) {
		if (!e || typeof window > `u`) return `[]`;
		try {
			return window.localStorage.getItem(e) ?? `[]`;
		} catch {
			return `[]`;
		}
	}(e), () => `[]`), a = J.useMemo(() => e ? function(e) {
		try {
			let t = JSON.parse(e);
			return Array.isArray(t) ? t.filter((e) => typeof e == `object` && !!e && typeof e.id == `string` && typeof e.name == `string` && typeof e.state == `object`) : ly;
		} catch {
			return ly;
		}
	}(i) : n, [
		e,
		i,
		n
	]), o = J.useCallback((t) => {
		if (!e) r(t);
		else {
			try {
				window.localStorage.setItem(e, JSON.stringify(t));
			} catch {
				r(t);
			}
			window.dispatchEvent(new Event(cy));
		}
	}, [e]), s = J.useCallback((e, t) => {
		let { page: n, ...r } = t, i = {
			id: `view-${Date.now().toString(36)}`,
			name: e,
			state: r,
			removable: !0
		};
		return o([...a, i]), i;
	}, [a, o]), c = J.useCallback((e) => o(a.filter((t) => t.id !== e)), [a, o]);
	return {
		views: J.useMemo(() => [...t, ...a], [t, a]),
		save: s,
		remove: c
	};
}
function fy(e, t, n = null, r = 1) {
	for (let [i, a] of e.entries()) {
		if (a.id === t) return {
			parent: n,
			siblings: e,
			index: i,
			depth: r
		};
		let o = a.children ? fy(a.children, t, a, r + 1) : null;
		if (o) return o;
	}
	return null;
}
function py(e, t) {
	let n = fy(e, t);
	return n ? n.siblings[n.index] ?? null : null;
}
function my(e, t, n) {
	let r = py(e, t);
	return r ? r.id === n || py(r.children ?? [], n) !== null : !1;
}
function hy(e, t) {
	return {
		...e,
		children: t
	};
}
function gy(e, t, n) {
	let r = [];
	for (let i of e) t.has(i.id) ? n.push(i) : r.push(i.children ? hy(i, gy(i.children, t, n)) : i);
	return r;
}
function _y(e, t, n, r) {
	let i = [], a = !1;
	for (let o of e) if (!a && o.id === n) a = !0, r === `before` ? i.push(...t, o) : r === `after` ? i.push(o, ...t) : i.push(hy(o, [...o.children ?? [], ...t]));
	else {
		if (!a && o.children) {
			let e = _y(o.children, t, n, r);
			if (e.done) {
				a = !0, i.push(hy(o, e.tree));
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
function e2(e, t, n, r) {
	let i = new Set(t);
	if ([...i].some((t) => my(e, t, n))) return [...e];
	let a = [], o = gy(e, i, a);
	if (a.length === 0) return [...e];
	let s = _y(o, a, n, r);
	return s.done ? s.tree : [...e];
}
function t2({ item: e, itemKey: t, text: n, index: r, total: i, labels: a, nudges: o, isDisabled: s, onNudge: c, selectLabel: l, description: u, icon: d, meta: f, actions: p }) {
	let m = J.useCallback((t) => c(e, t), [c, e]), h = J.useMemo(() => o || p ? Q.jsxs(Q.Fragment, { children: [p?.(e), o && a.moveUp && a.moveDown ? Q.jsx(hi, {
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
	return Q.jsx(ry, {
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
var n2 = `mx-2 h-0.5 rounded-full outline-hidden data-drop-target:bg-accent forced-colors:data-drop-target:bg-[Highlight]`;
function r2({ label: e, items: t, getKey: n, getText: r, onReorder: a, labels: o, description: s, icon: c, meta: l, actions: u, selectionMode: d = `none`, selectedKeys: f, onSelectionChange: p, selectLabel: m, isDisabled: h = !1, bordered: g = !0, emptyState: _, isLoading: v, loadingLabel: y, error: b, className: x }) {
	let [S, C] = J.useState(``), w = J.useMemo(() => new Map(t.map((e) => [n(e), e])), [t, n]), T = J.useMemo(() => ({
		getItems: (e) => [...e].map((e) => {
			let t = w.get(e);
			return { "text/plain": t ? r(t) : String(e) };
		}),
		onReorder: (e) => {
			e.target.dropPosition !== `on` && a(function(e, t, n, r, i) {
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
			}(t, e.keys, e.target.key, e.target.dropPosition, n));
		},
		renderDropIndicator: (e) => Q.jsx(i, {
			target: e,
			className: n2
		}),
		isDisabled: h
	}), [
		w,
		r,
		a,
		t,
		n,
		h
	]), { dragAndDropHooks: E } = ce(T), D = J.useCallback((e, i) => {
		let s = n(e), c = function(e, t, n, r) {
			let i = e.findIndex((e) => r(e) === t), a = n === `up` ? i - 1 : i + 1;
			if (i < 0 || a < 0 || a >= e.length) return [...e];
			let o = [...e], s = o[i];
			return o[i] = o[a], o[a] = s, o;
		}(t, s, i === `previous` ? `up` : `down`, n);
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
	]), O = !!(o.moveUp && o.moveDown), k = J.useMemo(() => [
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
	return Q.jsxs(`div`, {
		className: `flex min-w-0 flex-col`,
		children: [Q.jsx(mi, {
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
			children: (e) => Q.jsx(t2, {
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
		}), Q.jsx(`span`, {
			className: `sr-only`,
			"aria-live": `polite`,
			children: S
		})]
	});
}
var i2 = j(`group/row cursor-default rounded-md transition-colors`, `data-hovered:not-data-selected:bg-hover data-pressed:not-data-selected:bg-hover data-[href]:cursor-pointer`, `data-disabled:cursor-not-allowed data-disabled:opacity-50 data-dragging:opacity-60`, pr, hr);
function $({ title: e, textValue: t, icon: n, expandedIcon: r, meta: i, actions: a, children: o, truncate: s = !0, selectLabel: c, dragLabel: l, className: u, ...d }) {
	let f = t ?? (typeof e == `string` ? e : ``);
	return Q.jsxs(rn, {
		...d,
		textValue: f,
		className: j(i2, u),
		children: [Q.jsx(an, { children: ({ hasChildItems: t, isExpanded: o, selectionMode: u, selectionBehavior: d, allowsDragging: f }) => Q.jsxs(`div`, {
			className: `flex min-h-control-sm min-w-0 items-center gap-1 py-0.5 ps-[calc(min(var(--tree-item-level,1)_-_1,8)*1.25rem)] pe-1`,
			children: [
				f ? Q.jsx(mr, { label: l }) : null,
				t ? Q.jsx(se, {
					slot: `chevron`,
					className: `inline-grid size-6 shrink-0 cursor-default place-items-center rounded-sm text-muted outline-hidden data-hovered:bg-hover data-hovered:text-fg`,
					children: Q.jsx(N, {
						name: `chevron.right`,
						"aria-hidden": `true`,
						className: j(`size-4 transition-transform duration-(--sk-duration-fast) motion-reduce:transition-none rtl:-scale-x-100`, o && `rotate-90`)
					})
				}) : Q.jsx(`span`, {
					"aria-hidden": `true`,
					className: `size-6 shrink-0`
				}),
				u !== `none` && d === `toggle` ? Q.jsx(gr, { label: c }) : null,
				n ? Q.jsx(`span`, {
					className: `flex size-5 shrink-0 items-center justify-center text-muted [&_svg]:size-4`,
					children: o && r ? r : n
				}) : null,
				Q.jsx(`span`, {
					className: j(`min-w-0 flex-1`, s ? `truncate` : `[overflow-wrap:anywhere]`),
					children: e
				}),
				i ? Q.jsx(`span`, {
					className: `flex shrink-0 items-center gap-1.5 text-caption text-muted`,
					children: i
				}) : null,
				a ? Q.jsx(`span`, {
					className: `flex shrink-0 items-center gap-1`,
					children: a
				}) : null
			]
		}) }), o]
	});
}
var a2 = [
	`up`,
	`down`,
	`indent`,
	`outdent`
], o2 = {
	up: Q.jsx(N, {
		name: `arrow.up`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	down: Q.jsx(N, {
		name: `arrow.down`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	indent: Q.jsx(N, {
		name: `chevron.right`,
		"aria-hidden": `true`,
		className: `size-4 rtl:-scale-x-100`
	}),
	outdent: Q.jsx(N, {
		name: `chevron.left`,
		"aria-hidden": `true`,
		className: `size-4 rtl:-scale-x-100`
	})
}, s2 = {
	up: `moveUp`,
	down: `moveDown`,
	indent: `indent`,
	outdent: `outdent`
}, c2 = `inline-grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm text-muted outline-hidden data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50`;
function l2({ label: e, usable: t, available: n, labels: r, onStep: i, isDisabled: a, container: o }) {
	let s = J.useMemo(() => t.filter((e) => !n.includes(e)), [t, n]), c = J.useCallback((e) => i(String(e)), [i]), l = J.useMemo(() => Q.jsx(se, {
		"aria-label": e,
		isDisabled: a || n.length === 0,
		className: c2,
		children: Q.jsx(N, {
			name: `action.more`,
			"aria-hidden": `true`,
			className: `size-4`
		})
	}), [
		e,
		a,
		n.length
	]);
	return Q.jsx(ai, {
		trigger: l,
		onAction: c,
		disabledKeys: s,
		container: o ?? null,
		children: t.map((e) => Q.jsx(oi, {
			id: e,
			textValue: r[s2[e]] ?? e,
			icon: o2[e],
			children: r[s2[e]]
		}, e))
	});
}
function u2({ node: e, row: t }) {
	let { items: n, getText: r, labels: i, icon: a, expandedIcon: o, meta: s, usable: c, hasMenu: l, isDisabled: u, container: d, step: f } = t, p = r(e), m = J.useMemo(() => c.filter((t) => function(e, t, n) {
		let r = fy(e, t);
		return r ? n === `up` || n === `indent` ? r.index > 0 : n === `down` ? r.index < r.siblings.length - 1 : r.parent !== null : !1;
	}(n, e.id, t)), [
		c,
		n,
		e.id
	]), h = J.useCallback((t) => f(e, t), [f, e]), g = J.useMemo(() => l && i.move ? Q.jsx(l2, {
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
	return Q.jsx($, {
		id: e.id,
		title: p,
		textValue: p,
		dragLabel: i.drag(p),
		...a ? { icon: a(e) } : {},
		...o ? { expandedIcon: o(e) } : {},
		...s ? { meta: s(e) } : {},
		...g ? { actions: g } : {},
		children: e.children?.map((e) => Q.jsx(u2, {
			node: e,
			row: t
		}, e.id))
	});
}
function d2({ label: e, items: t, getText: n, onChange: r, labels: a, icon: o, expandedIcon: s, meta: c, allowNesting: l = !0, expandedKeys: u, defaultExpandedKeys: d, onExpandedChange: f, selectionMode: p = `none`, selectedKeys: m, onSelectionChange: h, isDisabled: g = !1, bordered: _ = !0, container: v, emptyState: y, isLoading: b, loadingLabel: x, error: S, className: C }) {
	let [w, T] = J.useState(``), [E, D] = J.useState(() => new Set(d ?? [])), O = J.useMemo(() => u === void 0 ? E : new Set(u), [u, E]), k = J.useCallback((e) => {
		D(e), f?.(e);
	}, [f]), A = J.useCallback((e) => {
		O.has(e) || k(new Set([...O, e]));
	}, [O, k]), j = J.useCallback((e, t) => {
		if (!a.moved) return;
		let r = fy(e, t), i = r?.siblings[r.index];
		r && i && T(a.moved(n(i), {
			parent: r.parent ? n(r.parent) : null,
			position: r.index + 1,
			total: r.siblings.length
		}));
	}, [a, n]), M = J.useRef(new Set()), N = J.useMemo(() => ({
		getItems: (e) => [...e].map((e) => {
			let r = py(t, e);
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
			for (let n of M.current) if (my(t, n, e.key)) return `cancel`;
			return `move`;
		},
		onMove: (e) => {
			let { key: n, dropPosition: i } = e.target;
			if (i === `on` && !l || [...e.keys].some((e) => my(t, e, n))) return;
			let a = e2(t, e.keys, n, i);
			e.target.dropPosition === `on` && A(e.target.key), r(a);
		},
		renderDropIndicator: (e) => Q.jsx(i, {
			target: e,
			className: n2
		}),
		isDisabled: g
	}), [
		t,
		n,
		l,
		A,
		r,
		g
	]), { dragAndDropHooks: ee } = ce(N), P = J.useCallback((e, n) => {
		let i = function(e, t, n) {
			let r = fy(e, t);
			if (!r) return [...e];
			let { siblings: i, index: a, parent: o } = r;
			if (n === `up` || n === `down`) {
				let r = i[n === `up` ? a - 1 : a + 1];
				return r ? e2(e, [t], r.id, n === `up` ? `before` : `after`) : [...e];
			}
			if (n === `indent`) {
				let n = i[a - 1];
				return n ? e2(e, [t], n.id, `on`) : [...e];
			}
			return o ? e2(e, [t], o.id, `after`) : [...e];
		}(t, e.id, n);
		if (n === `indent`) {
			let t = fy(i, e.id)?.parent;
			t && A(t.id);
		}
		r(i), j(i, e.id);
	}, [
		t,
		A,
		r,
		j
	]), F = J.useMemo(() => a2.filter((e) => a[s2[e]] && (l || e === `up` || e === `down`)), [a, l]), I = !!a.move && F.length > 0, L = J.useMemo(() => ({
		items: t,
		getText: n,
		labels: a,
		icon: o,
		expandedIcon: s,
		meta: c,
		usable: F,
		hasMenu: I,
		isDisabled: g,
		container: v,
		step: P
	}), [
		t,
		n,
		a,
		o,
		s,
		c,
		F,
		I,
		g,
		v,
		P
	]), R = J.useCallback((e) => k(new Set(e)), [k]);
	return Q.jsxs(`div`, {
		className: `flex min-w-0 flex-col`,
		children: [Q.jsx(gi, {
			"aria-label": e,
			dragAndDropHooks: ee,
			expandedKeys: O,
			onExpandedChange: R,
			selectionMode: p,
			...m === void 0 ? {} : { selectedKeys: m },
			...h ? { onSelectionChange: h } : {},
			bordered: _,
			...y === void 0 ? {} : { emptyState: y },
			...b === void 0 ? {} : { isLoading: b },
			...x === void 0 ? {} : { loadingLabel: x },
			...S === void 0 ? {} : { error: S },
			...C === void 0 ? {} : { className: C },
			children: t.map((e) => Q.jsx(u2, {
				node: e,
				row: L
			}, e.id))
		}), Q.jsx(`span`, {
			className: `sr-only`,
			"aria-live": `polite`,
			children: w
		})]
	});
}
function f2({ children: e, emptyState: t, isLoading: n, loadingLabel: r, error: i, className: a, ...o }) {
	let s = J.Children.toArray(e).length === 0, c = fr({
		emptyState: s ? t : void 0,
		isLoading: n,
		loadingLabel: r,
		error: i
	});
	return c ? Q.jsx(ei, {
		kind: c.kind,
		className: a,
		children: c.content
	}) : Q.jsx(`ol`, {
		...o,
		className: j(`flex min-w-0 flex-col text-body text-fg`, a),
		children: e
	});
}
var p2 = {
	neutral: `border-border-strong bg-surface text-muted`,
	accent: `border-accent bg-accent-soft text-accent-text`,
	ok: `border-ok bg-ok-soft text-ok`,
	warn: `border-warn bg-warn-soft text-warn`,
	danger: `border-danger bg-danger-soft text-danger`,
	info: `border-info bg-info-soft text-info`
}, m2 = {
	neutral: Q.jsx(N, {
		name: `status.todo`,
		"aria-hidden": `true`,
		className: `size-2 fill-current`
	}),
	accent: Q.jsx(N, {
		name: `ai.spark`,
		"aria-hidden": `true`,
		className: `size-3.5`
	}),
	ok: Q.jsx(N, {
		name: `status.ok`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	warn: Q.jsx(N, {
		name: `status.warning`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	danger: Q.jsx(N, {
		name: `status.failed`,
		"aria-hidden": `true`,
		className: `size-4`
	}),
	info: Q.jsx(N, {
		name: `status.info`,
		"aria-hidden": `true`,
		className: `size-4`
	})
};
function h2({ title: e, dateTime: t, time: n, actor: r, tone: i = `neutral`, toneLabel: a, icon: o, actions: s, children: c, className: l, ...u }) {
	return Q.jsxs(`li`, {
		...u,
		className: j(`relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 pb-5 last:pb-0`, `before:absolute before:start-[calc(0.875rem-0.5px)] before:top-8 before:bottom-1 before:border-s before:border-border last:before:hidden`, l),
		children: [Q.jsx(`span`, {
			className: j(`relative grid size-7 place-items-center rounded-full border [&_svg]:shrink-0`, p2[i]),
			children: o ?? m2[i]
		}), Q.jsxs(`div`, {
			className: `min-w-0 pt-0.5`,
			children: [
				Q.jsxs(`div`, {
					className: `flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1`,
					children: [Q.jsxs(`p`, {
						className: `flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-medium [overflow-wrap:anywhere]`,
						children: [Q.jsx(`span`, {
							className: `min-w-0`,
							children: e
						}), a ? Q.jsx(fe, {
							tone: i,
							children: a
						}) : null]
					}), n ? Q.jsx(`time`, {
						...t === void 0 ? {} : { dateTime: t },
						className: `shrink-0 text-caption text-muted tabular-nums`,
						children: n
					}) : null]
				}),
				r ? Q.jsx(`p`, {
					className: `text-caption text-muted [overflow-wrap:anywhere]`,
					children: r
				}) : null,
				c ? Q.jsx(`div`, {
					className: `mt-1.5 text-body text-muted [overflow-wrap:anywhere]`,
					children: c
				}) : null,
				s ? Q.jsx(`div`, {
					className: `mt-2 flex flex-wrap items-center gap-2`,
					children: s
				}) : null
			]
		})]
	});
}
function g2({ estimatedRowHeight: e = 44, className: t, ...n }) {
	let r = J.useMemo(() => ({
		estimatedRowHeight: e,
		gap: 2,
		padding: 4
	}), [e]);
	return Q.jsx(gd, {
		layout: od,
		layoutOptions: r,
		children: Q.jsx(pi, {
			...n,
			virtual: !0,
			...t === void 0 ? {} : { className: t }
		})
	});
}
var _2 = e({ default: () => i6 }), e4 = [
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
], t4 = new Intl.NumberFormat(`en-GB`), n4 = {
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
function r4({ status: e }) {
	let { tone: t, label: n } = n4[e];
	return Q.jsx(fe, {
		tone: t,
		children: n
	});
}
var i4 = [
	{
		id: 1,
		name: `Ada Lovelace`,
		role: `Owner`,
		seats: 12,
		email: `ada.lovelace@analytical.example`,
		region: `Europe`,
		joined: `2024-02-11`
	},
	{
		id: 2,
		name: `Grace Hopper`,
		role: `Editor`,
		seats: 4,
		email: `grace.hopper@compiler.example`,
		region: `North America`,
		joined: `2024-06-30`
	},
	{
		id: 3,
		name: `Alan Turing`,
		role: `Viewer`,
		seats: 1,
		email: `alan.turing@machines.example`,
		region: `Europe`,
		joined: `2025-01-09`
	},
	{
		id: 4,
		name: `Margaret Hamilton`,
		role: `Editor`,
		seats: 7,
		email: `margaret.hamilton@apollo.example`,
		region: `North America`,
		joined: `2025-04-22`
	}
], a4 = [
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
		id: `email`,
		header: `E-mail`,
		priority: `low`,
		truncate: (e) => e.email,
		cell: (e) => e.email
	},
	{
		id: `region`,
		header: `Region`,
		priority: `low`,
		cell: (e) => e.region
	},
	{
		id: `joined`,
		header: `Joined`,
		priority: `low`,
		cell: (e) => Q.jsx(`time`, {
			dateTime: e.joined,
			children: e.joined
		})
	},
	{
		id: `actions`,
		header: `Actions`,
		kind: `actions`,
		hideHeader: !0,
		cell: (e) => Q.jsx(H, {
			variant: `outline`,
			size: `sm`,
			"aria-label": `Edit ${e.name}`,
			children: `Edit`
		})
	}
];
function o4(e, t, n) {
	return e.toSorted((e, r) => {
		let i = n(e, t.column), a = n(r, t.column), o = typeof i == `number` && typeof a == `number` ? i - a : String(i).localeCompare(String(a));
		return t.direction === `descending` ? -o : o;
	});
}
function s4() {
	let [e, t] = J.useState({
		column: `name`,
		direction: `ascending`
	}), n = J.useMemo(() => o4(i4, e, (e, t) => e[t]), [e]), r = {
		columns: `Columns`,
		count: (e, t) => `${e} of ${t}`
	}, i = {
		columns: a4,
		rows: n,
		rowKey: (e) => e.id,
		sort: e,
		onSortChange: t
	};
	return Q.jsxs(`div`, {
		className: `flex flex-col gap-6`,
		children: [
			Q.jsx(ri, {
				caption: `Scroll in a box (the default)`,
				scrollHint: `Swipe to see more`,
				...i
			}),
			Q.jsx(ri, {
				caption: `Cards on a phone`,
				layout: `cards`,
				...i
			}),
			Q.jsx(ri, {
				caption: `Column priority on a phone`,
				layout: `priority`,
				phoneLabels: r,
				...i
			}),
			Q.jsx(ri, {
				caption: `Sticky header, zebra and compact rows`,
				stickyHeader: !0,
				maxHeight: `11rem`,
				zebra: !0,
				density: `compact`,
				scrollHint: `Swipe to see more`,
				...i
			}),
			Q.jsxs(`div`, {
				className: `grid gap-4 md:grid-cols-3`,
				children: [
					Q.jsx(ri, {
						caption: `Empty`,
						columns: a4.slice(0, 2),
						rows: [],
						rowKey: (e) => e.id,
						emptyState: `Nobody has joined yet.`
					}),
					Q.jsx(ri, {
						caption: `Loading`,
						columns: a4.slice(0, 2),
						rows: [],
						rowKey: (e) => e.id,
						isLoading: !0,
						loadingLabel: `Loading members`
					}),
					Q.jsx(ri, {
						caption: `Error`,
						columns: a4.slice(0, 2),
						rows: [],
						rowKey: (e) => e.id,
						error: `Could not load members. Try again.`
					})
				]
			})
		]
	});
}
var c4 = [
	{
		id: `version`,
		header: `Version`,
		isRowHeader: !0,
		allowsSorting: !0,
		cell: (e) => Q.jsx(`span`, {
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
		cell: (e) => Q.jsx(r4, { status: e.status })
	},
	{
		id: `downloads`,
		header: `Downloads`,
		kind: `numeric`,
		allowsSorting: !0,
		cell: (e) => t4.format(e.downloads)
	},
	{
		id: `actions`,
		header: `Actions`,
		kind: `actions`,
		hideHeader: !0,
		cell: (e) => Q.jsx(H, {
			variant: `ghost`,
			size: `sm`,
			"aria-label": `Download ${e.version}`,
			children: `Download`
		})
	}
];
function l4() {
	let [e, t] = J.useState({
		column: `number`,
		direction: `ascending`
	}), [n, r] = J.useState(e4), [i, a] = J.useState(new Set([`inv-1044`])), o = J.useMemo(() => o4(n, {
		column: String(e.column),
		direction: e.direction
	}, (e, t) => e[t]), [n, e]), s = i === `all` ? n.length : i.size, c = i === `all` ? new Set(n.map((e) => e.id)) : i;
	return Q.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [Q.jsxs(me, {
			"aria-label": `Actions for selected releases`,
			count: s,
			countLabel: (e) => e === 0 ? `No releases selected` : e === 1 ? `1 release selected` : `${e} releases selected`,
			onClear: () => a(new Set()),
			clearLabel: `Clear selection`,
			children: [Q.jsx(H, {
				variant: `outline`,
				size: `sm`,
				children: `Send reminder`
			}), Q.jsx(H, {
				variant: `danger`,
				size: `sm`,
				onPress: () => {
					r((e) => e.filter((e) => !c.has(e.id))), a(new Set());
				},
				children: `Delete`
			})]
		}), Q.jsx(_v, {
			"aria-label": `Releases`,
			className: `max-h-72`,
			tableClassName: `min-w-[640px]`,
			columns: c4,
			items: o,
			rowKey: (e) => e.id,
			rowTextValue: (e) => `${e.version} ${e.project}`,
			selectionMode: `multiple`,
			selectedKeys: i,
			onSelectionChange: a,
			sortDescriptor: e,
			onSortChange: t,
			emptyState: Q.jsxs(Q.Fragment, { children: [Q.jsx(`p`, {
				className: `font-medium text-fg`,
				children: `No releases left`
			}), Q.jsx(H, {
				variant: `outline`,
				size: `sm`,
				className: `mt-2`,
				onPress: () => r(e4),
				children: `Restore the examples`
			})] })
		})]
	});
}
var u4 = {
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
}, d4 = [
	`Ada Lovelace`,
	`Grace Hopper`,
	`Alan Turing`,
	`Zofia Kowalczyk`,
	`Łukasz Żółkiewski`,
	`Hedy Lamarr`,
	`Małgorzata Ślęzak`,
	`Katherine Johnson`
], f4 = [
	`/media/ui-dialog-poster.webp`,
	`/media/ui-themes-poster.webp`,
	`/media/ui-toasts-poster.webp`,
	`/media/ui-command-palette-poster.webp`,
	`/media/ui-form-validation-poster.webp`
], p4 = [
	`news`,
	`guides`,
	`product`,
	`community`
], m4 = [
	`published`,
	`draft`,
	`scheduled`,
	`archived`
], h4 = {
	published: `ok`,
	draft: `neutral`,
	scheduled: `info`,
	archived: `warn`
};
function g4(e, t = 2e3) {
	let n = u4[e], r = 42, i = () => (r = (r * 0x41c64e6d + 12345) % 0x80000000) / 0x80000000, a = (e) => e[Math.floor(i() * e.length)], o = Date.UTC(2026, 10, 14);
	return Array.from({ length: t }, (e, t) => {
		let r = a(m4);
		return {
			id: `post-${10001 + t}`,
			title: `${a(n.topics)}: ${a(n.subjects)} #${10001 + t}`,
			image: a(f4),
			author: a(d4),
			section: a(p4),
			status: r,
			words: 300 + Math.floor(i() * 2700),
			views: r === `draft` ? 0 : Math.floor(i() * i() * 48e3),
			updated: new Date(o - Math.floor(i() * 400) * 864e5)
		};
	});
}
var _4 = {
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
}, e3 = [
	25,
	50,
	100,
	2e3
];
function t3() {
	let e = J.useContext(ue) === `pl` ? `pl` : `en`, t = _4[e], n = u4[e], r = J.useMemo(() => g4(e), [e]), [i, a] = J.useState(`client`), [o, s] = J.useState(`rows`), [c, l] = J.useState(new Set()), [u, d] = J.useState(null), f = _0({
		prefix: `posts.`,
		defaults: { pageSize: 25 }
	}), [p, m] = J.useState(() => s0({ pageSize: 25 })), h = i === `client` ? f.state : p, g = i === `client` ? f.onStateChange : m, _ = function(e, t, n) {
		let [r, i] = J.useState(null);
		return J.useEffect(() => {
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
	}(r, p, i === `server`), v = dy({
		storageKey: `sk-gallery-post-views`,
		defaults: J.useMemo(() => [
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
	}), y = J.useMemo(() => [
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
				options: p4.map((e) => ({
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
				tone: h4[e.status]
			}),
			csv: (e) => n.statuses[e.status],
			facet: {
				label: (e) => n.statuses[e] ?? e,
				options: m4.map((e) => ({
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
	], [t, n]), b = J.useMemo(() => function(e) {
		return function() {
			return Q.jsxs(Q.Fragment, { children: [
				Q.jsx(H, {
					size: `sm`,
					variant: `outline`,
					children: e.publish
				}),
				Q.jsx(H, {
					size: `sm`,
					variant: `outline`,
					children: e.archive
				}),
				Q.jsx(H, {
					size: `sm`,
					variant: `danger`,
					children: e.remove
				})
			] });
		};
	}(t), [t]), x = () => g({
		...h,
		search: ``,
		filters: {},
		page: 0
	}), S = o === `rows` ? i === `client` ? r : _.page?.rows ?? [] : [], C = o === `loading` || i === `server` && o === `rows` && _.isLoading, w = h.pageSize >= 2e3;
	return Q.jsxs(`div`, {
		ref: d,
		className: `flex min-w-0 flex-col gap-3`,
		children: [
			Q.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-3`,
				children: [Q.jsx(pe, {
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
				}), Q.jsx(pe, {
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
			Q.jsx(sy, {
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
			Q.jsx(_v, {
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
				pageSizes: e3,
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
				error: o === `error` ? Q.jsxs(`span`, {
					className: `flex flex-wrap items-center justify-center gap-3`,
					children: [t.errorText, Q.jsx(H, {
						size: `sm`,
						variant: `outline`,
						onPress: () => s(`rows`),
						children: t.retry
					})]
				}) : void 0,
				emptyState: Q.jsxs(`span`, {
					className: `flex flex-col items-center gap-2`,
					children: [t.emptyTitle, Q.jsx(H, {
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
function n3() {
	let e = c4.slice(0, 2);
	return Q.jsxs(`div`, {
		className: `grid gap-4 md:grid-cols-3`,
		children: [
			Q.jsx(_v, {
				"aria-label": `Releases, empty`,
				columns: e,
				items: [],
				rowKey: (e) => e.id,
				emptyState: `No releases match these filters.`
			}),
			Q.jsx(_v, {
				"aria-label": `Releases, loading`,
				columns: e,
				items: [],
				rowKey: (e) => e.id,
				isLoading: !0,
				loadingLabel: `Loading releases`
			}),
			Q.jsx(_v, {
				"aria-label": `Releases, failed`,
				columns: e,
				items: [],
				rowKey: (e) => e.id,
				error: `Could not load releases. Check the connection and try again.`
			})
		]
	});
}
var r3 = [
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
function i3() {
	let [e, t] = J.useState(new Set([`atlas`]));
	return Q.jsx(mi, {
		"aria-label": `Projects`,
		items: r3,
		selectionMode: `multiple`,
		selectedKeys: e,
		onSelectionChange: t,
		className: `max-w-2xl`,
		children: (e) => Q.jsx(ry, {
			id: e.id,
			title: e.name,
			description: e.description,
			icon: Q.jsx(N, {
				name: `vcs.repository`,
				"aria-hidden": `true`
			}),
			meta: Q.jsxs(Q.Fragment, { children: [Q.jsx(fe, {
				tone: e.status.tone,
				children: e.status.label
			}), Q.jsx(`span`, {
				className: `hidden sm:inline`,
				children: e.updated
			})] }),
			actions: Q.jsx(de, {
				label: `Deploy ${e.name}`,
				size: `sm`,
				children: Q.jsx(N, {
					name: `ops.deploy`,
					"aria-hidden": `true`,
					className: `size-4`
				})
			}),
			selectLabel: `Select`
		})
	});
}
function a3() {
	let e = le({ initialItems: r3.map(({ id: e, name: t }) => ({
		id: e,
		name: t
	})) }), { dragAndDropHooks: t } = ce({
		getItems: (t) => [...t].map((t) => ({ "text/plain": e.getItem(t)?.name ?? `` })),
		onReorder: (t) => {
			t.target.dropPosition === `before` ? e.moveBefore(t.target.key, t.keys) : t.target.dropPosition === `after` && e.moveAfter(t.target.key, t.keys);
		},
		renderDropIndicator: (e) => Q.jsx(i, {
			target: e,
			className: `mx-2 h-0.5 rounded-full outline-hidden data-drop-target:bg-accent forced-colors:data-drop-target:bg-[Highlight]`
		})
	});
	return Q.jsx(mi, {
		"aria-label": `Release order`,
		items: e.items,
		dragAndDropHooks: t,
		className: `max-w-md`,
		children: (e) => Q.jsx(ry, {
			id: e.id,
			title: e.name,
			truncate: !0
		})
	});
}
function o3() {
	return Q.jsxs(`div`, {
		className: `grid gap-4 md:grid-cols-3`,
		children: [
			Q.jsx(mi, {
				"aria-label": `Projects, empty`,
				items: [],
				emptyState: `No projects yet.`,
				children: (e) => Q.jsx(ry, {
					id: e.id,
					title: e.name
				})
			}),
			Q.jsx(mi, {
				"aria-label": `Projects, loading`,
				items: r3,
				isLoading: !0,
				loadingLabel: `Loading projects`,
				children: (e) => Q.jsx(ry, {
					id: e.id,
					title: e.name
				})
			}),
			Q.jsx(mi, {
				"aria-label": `Projects, failed`,
				items: r3,
				error: `Could not load projects.`,
				children: (e) => Q.jsx(ry, {
					id: e.id,
					title: e.name
				})
			})
		]
	});
}
var s3 = 1e4, c3 = Array.from({ length: s3 }, (e, t) => ({
	id: t,
	name: `src/modules/module-${String(t).padStart(5, `0`)}.ts`,
	size: `${(t * 37 % 900 + 12) / 10} KB`
}));
function l3() {
	return Q.jsx(g2, {
		"aria-label": `Search results, ${s3.toLocaleString(`en-GB`)} files`,
		items: c3,
		selectionMode: `single`,
		className: `h-72 max-w-xl`,
		children: (e) => Q.jsx(ry, {
			id: e.id,
			title: e.name,
			meta: e.size,
			icon: Q.jsx(N, {
				name: `file.source`,
				"aria-hidden": `true`
			}),
			truncate: !0
		})
	});
}
var u3 = {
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
}, d3 = {
	en: `en-US`,
	pl: `pl-PL`
}, f3 = (e) => e.id;
function p3() {
	let e = J.useContext(ue) === `pl` ? `pl` : `en`, t = u3[e], [n, r] = J.useState(() => [
		`freeze`,
		`changelog`,
		`tag`,
		`publish`,
		`announce`
	].map((e, t) => ({
		id: e,
		index: t
	}))), i = J.useCallback((e) => t.steps[e.index] ?? e.id, [t]), a = J.useCallback((e) => t.hints[e.index], [t]);
	return Q.jsx(P, {
		locale: d3[e],
		children: Q.jsx(r2, {
			label: t.list,
			items: n,
			getKey: f3,
			getText: i,
			description: a,
			labels: t.listLabels,
			onReorder: r,
			className: `max-w-md`
		})
	});
}
var m3 = [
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
], h3 = (e) => e.children?.length ? Q.jsx(N, {
	name: `folder.closed`,
	"aria-hidden": `true`
}) : Q.jsx(N, {
	name: `file.document`,
	"aria-hidden": `true`
}), g3 = () => Q.jsx(N, {
	name: `folder.open`,
	"aria-hidden": `true`
}), _3 = [`guides`];
function e6() {
	let e = J.useContext(ue) === `pl` ? `pl` : `en`, t = u3[e], [n, r] = J.useState(m3), [i, a] = J.useState(null), o = J.useCallback((e) => t.pages[e.id], [t]);
	return Q.jsx(P, {
		locale: d3[e],
		children: Q.jsx(`div`, {
			ref: a,
			className: `max-w-md`,
			children: Q.jsx(d2, {
				label: t.tree,
				items: n,
				getText: o,
				icon: h3,
				expandedIcon: g3,
				labels: t.treeLabels,
				onChange: r,
				defaultExpandedKeys: _3,
				container: i
			})
		})
	});
}
function t6() {
	return Q.jsxs(`div`, {
		className: `grid gap-6 md:grid-cols-2`,
		children: [Q.jsxs(gi, {
			"aria-label": `Repository files`,
			selectionMode: `single`,
			defaultSelectedKeys: [`button`],
			defaultExpandedKeys: [`src`, `actions`],
			className: `max-h-80`,
			children: [
				Q.jsxs($, {
					id: `src`,
					title: `src`,
					icon: Q.jsx(N, {
						name: `folder.closed`,
						"aria-hidden": `true`
					}),
					expandedIcon: Q.jsx(N, {
						name: `folder.open`,
						"aria-hidden": `true`
					}),
					children: [Q.jsxs($, {
						id: `actions`,
						title: `actions`,
						icon: Q.jsx(N, {
							name: `folder.closed`,
							"aria-hidden": `true`
						}),
						expandedIcon: Q.jsx(N, {
							name: `folder.open`,
							"aria-hidden": `true`
						}),
						children: [Q.jsx($, {
							id: `button`,
							title: `Button.tsx`,
							icon: Q.jsx(N, {
								name: `file.source`,
								"aria-hidden": `true`
							}),
							meta: Q.jsx(fe, {
								tone: `warn`,
								children: `Modified`
							})
						}), Q.jsx($, {
							id: `icon-button`,
							title: `IconButton.tsx`,
							icon: Q.jsx(N, {
								name: `file.source`,
								"aria-hidden": `true`
							})
						})]
					}), Q.jsx($, {
						id: `data`,
						title: `data`,
						icon: Q.jsx(N, {
							name: `folder.closed`,
							"aria-hidden": `true`
						}),
						expandedIcon: Q.jsx(N, {
							name: `folder.open`,
							"aria-hidden": `true`
						}),
						children: Q.jsx($, {
							id: `table`,
							title: `Table.tsx`,
							icon: Q.jsx(N, {
								name: `file.source`,
								"aria-hidden": `true`
							}),
							meta: Q.jsx(fe, {
								tone: `ok`,
								children: `Added`
							})
						})
					})]
				}),
				Q.jsx($, {
					id: `readme`,
					title: `README.md`,
					icon: Q.jsx(N, {
						name: `file.document`,
						"aria-hidden": `true`
					})
				}),
				Q.jsx($, {
					id: `long`,
					title: `a-file-with-a-very-long-name-that-is-cut-to-one-line.config.ts`,
					icon: Q.jsx(N, {
						name: `file.source`,
						"aria-hidden": `true`
					})
				})
			]
		}), Q.jsxs(gi, {
			"aria-label": `Site sections`,
			selectionMode: `multiple`,
			defaultExpandedKeys: [`guides`],
			children: [Q.jsxs($, {
				id: `guides`,
				title: `Guides`,
				selectLabel: `Select`,
				actions: Q.jsx(H, {
					variant: `ghost`,
					size: `sm`,
					"aria-label": `Edit Guides`,
					children: `Edit`
				}),
				children: [Q.jsx($, {
					id: `start`,
					title: `Getting started`,
					selectLabel: `Select`,
					actions: Q.jsx(H, {
						variant: `ghost`,
						size: `sm`,
						"aria-label": `Edit Getting started`,
						children: `Edit`
					})
				}), Q.jsx($, {
					id: `deploy`,
					title: `Deploying`,
					selectLabel: `Select`,
					meta: Q.jsx(fe, {
						tone: `warn`,
						children: `Draft`
					})
				})]
			}), Q.jsx($, {
				id: `changelog`,
				title: `Changelog`,
				selectLabel: `Select`
			})]
		})]
	});
}
function n6() {
	return Q.jsxs(`div`, {
		className: `grid gap-8 md:grid-cols-2`,
		children: [Q.jsxs(f2, {
			"aria-label": `Deploy history`,
			className: `max-w-md`,
			children: [
				Q.jsx(h2, {
					title: `Deployed to production`,
					tone: `ok`,
					toneLabel: `Succeeded`,
					time: `5 min ago`,
					dateTime: `2026-11-08T14:05:00Z`,
					actor: `Ada Lovelace`
				}),
				Q.jsx(h2, {
					title: `Health check slow`,
					tone: `warn`,
					toneLabel: `Warning`,
					time: `12 min ago`,
					dateTime: `2026-11-08T13:58:00Z`,
					actor: `Monitor`,
					children: `Response time reached 1.8 s for two minutes.`
				}),
				Q.jsx(h2, {
					title: `Build failed`,
					tone: `danger`,
					toneLabel: `Failed`,
					time: `1 h ago`,
					dateTime: `2026-11-08T13:04:00Z`,
					actor: `Grace Hopper`,
					actions: Q.jsx(H, {
						variant: `outline`,
						size: `sm`,
						children: `View log`
					}),
					children: `Type error in src/data/Table.tsx, line 42.`
				}),
				Q.jsx(h2, {
					title: `Branch created`,
					tone: `info`,
					toneLabel: `Info`,
					time: `Yesterday`,
					dateTime: `2026-11-07`,
					actor: `Alan Turing`
				}),
				Q.jsx(h2, {
					title: `Project started`,
					time: `1 November`,
					dateTime: `2026-11-01`
				})
			]
		}), Q.jsx(f2, {
			"aria-label": `Empty history`,
			emptyState: `Nothing has happened here yet.`
		})]
	});
}
function r6() {
	return Q.jsxs(`div`, {
		className: `grid gap-8 lg:grid-cols-2`,
		children: [Q.jsx(ty, {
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
					value: Q.jsx(fe, {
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
		}), Q.jsx(ty, {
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
					value: Q.jsx(`code`, { children: `2.4.1` })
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
var i6 = {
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
			description: `A read-only table on native table markup with a caption, row headers and optional sorting. Pick it for reports and summaries. Choose the phone layout for each table: scroll in its own box (the default), stacked cards with a label on every cell, or column priority, where less important columns hide behind a Columns button with a count. Density, zebra stripes, a sticky header and truncation with a title are opt-in.`,
			usage: `<Table
  caption="Team members"
  columns={[
    { id: 'name', header: 'Name', isRowHeader: true, allowsSorting: true, cell: (m) => m.name },
    { id: 'seats', header: 'Seats', kind: 'numeric', cell: (m) => m.seats },
    { id: 'email', header: 'E-mail', priority: 'low', cell: (m) => m.email }
  ]}
  rows={members}
  rowKey={(m) => m.id}
  layout="priority"
  phoneLabels={{ columns: 'Columns', count: (shown, total) => shown + ' of ' + total }}
  sort={sort}
  onSortChange={setSort}
  emptyState="Nobody has joined yet."
/>`,
			accessibility: `Native table semantics: the caption names it, sortable headers carry aria-sort and hold a real button, and row headers are read while moving down a column. The cards layout keeps explicit table roles and shows each column name next to its value. Column priority is a real control: a button with aria-expanded and a group of checkboxes, 44 px high, with the count of visible columns in its name. A box that overflows becomes a focusable, named region so it scrolls from the keyboard. Loading is a polite status with aria-busy on the table; an error is an assertive alert.`,
			pl: {
				description: `Tabela tylko do odczytu na natywnym znaczniku tabeli, z podpisem, nagłówkami wierszy i opcjonalnym sortowaniem. Wybierz ją dla raportów i podsumowań. Układ na telefonie wybierasz dla każdej tabeli: przewijanie we własnym polu (domyślnie), karty z etykietą przy każdej komórce albo priorytet kolumn, gdzie mniej ważne kolumny chowają się za przyciskiem „Kolumny” z licznikiem. Gęstość, pasy zebry, przyklejony nagłówek i skracanie z podpowiedzią są opcjonalne.`,
				accessibility: `Natywna semantyka tabeli: podpis ją nazywa, sortowalne nagłówki mają aria-sort i zawierają prawdziwy przycisk, a nagłówki wierszy są odczytywane podczas schodzenia w dół kolumny. Układ kart zachowuje jawne role tabeli i pokazuje nazwę każdej kolumny obok jej wartości. Priorytet kolumn to prawdziwa kontrolka: przycisk z aria-expanded i grupa pól wyboru o wysokości 44 px, z liczbą widocznych kolumn w nazwie. Pole, które się przepełnia, staje się nazwanym regionem z fokusem, więc przewija się z klawiatury. Ładowanie jest statusem typu polite z aria-busy na tabeli; błąd jest komunikatem typu assertive.`
			},
			render: () => Q.jsx(s4, {})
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
			render: () => Q.jsx(t3, {})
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
			render: () => Q.jsx(l4, {})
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
			render: () => Q.jsx(n3, {})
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
			render: () => Q.jsxs(`div`, {
				className: `flex flex-wrap gap-6 text-label font-semibold text-muted uppercase`,
				children: [
					Q.jsx(ti, { children: `Unsorted` }),
					Q.jsx(ti, {
						direction: `ascending`,
						children: `Ascending`
					}),
					Q.jsx(ti, {
						direction: `descending`,
						children: `Descending`
					}),
					Q.jsx(ti, {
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
			render: () => Q.jsx(i3, {})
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
			render: () => Q.jsx(a3, {})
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
			render: () => Q.jsx(o3, {})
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
			render: () => Q.jsx(l3, {})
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
			render: () => Q.jsx(p3, {})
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
			render: () => Q.jsx(e6, {})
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
			render: () => Q.jsx(t6, {})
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
			render: () => Q.jsx(n6, {})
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
			render: () => Q.jsx(r6, {})
		}
	]
};
export { _2 as t };
