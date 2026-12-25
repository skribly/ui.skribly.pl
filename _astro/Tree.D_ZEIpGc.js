import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as A, H, Ht as ie, Kt as i, N as a, P as o, Ut as s, Vt as c, Xt as x, Zt as S, en as y, qt as g, tt as p, v as ee } from "./useOverflow.B66oVrUV.js";
import { a as m, o as h } from "./Checkbox.Dzyh568_.js";
import { b, i as _, v } from "./useCollection.B72urF6F.js";
import { d, f, l, u } from "./ListBox.DpyfXM7Z.js";
import { c as te, n as C, s as ne } from "./FocusScope.DUyiifMt.js";
import { n as w, t as T } from "./useGridListItem.CJYvIurN.js";
import { n as E } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { a as D, d as O, i as k, l as t, n as re, o as j, r as n, t as r } from "./CollectionBuilder.mMqKSd6C.js";
import { a as ae, i as N, t as P } from "./useLoadMoreSentinel.BjxyiktT.js";
import { n as F } from "./react-dom.D67QX-DD.js";
import { t as I } from "./useTreeState.CMjwTWVO.js";
import { t as oe } from "./useControlledState.CEBVubR6.js";
import { i as se } from "./GridList.WnqZ7Zdt.js";
import { n as L } from "./VisuallyHidden.BbnccEVX.js";
var R = 10, z = 5, B = class {
	setup(e, t, n) {
		this.delegate = e, this.state = t, this.direction = n;
	}
	getDropTargetFromPoint(e, t, n) {
		let r = this.delegate.getDropTargetFromPoint(e, t, n);
		return !r || r.type === `root` ? r : this.resolveDropTarget(r, e, t, n);
	}
	resolveDropTarget(e, t, n, r) {
		let i = this.pointerTracking, a = n - i.lastY, o = t - i.lastX, s = i.yDirection, c = i.xDirection;
		if (Math.abs(a) > z && (s = a > 0 ? `down` : `up`, i.yDirection = s, i.lastY = n), Math.abs(o) > R && (c = o > 0 ? `right` : `left`, i.xDirection = c, i.lastX = t), e.dropPosition === `before`) {
			let t = this.state.collection.getKeyBefore(e.key);
			for (; t != null;) {
				let e = this.state.collection.getItem(t);
				if (e?.type === `item`) break;
				t = e?.parentKey ?? null;
			}
			if (t != null) {
				let n = {
					type: `item`,
					key: t,
					dropPosition: `after`
				};
				r(n) && (e = n);
			}
		}
		let x = this.getPotentialTargets(e, r), S;
		return x.length === 0 ? { type: `root` } : (x.length > 1 ? S = this.selectTarget(x, e, t, n, s, c) : (S = x[0], i.boundaryContext = null), S);
	}
	getPotentialTargets(e, t) {
		if (e.dropPosition === `on`) return [e];
		let n = e, r = this.state.collection, i = r.getItem(n.key);
		for (; i && i?.type !== `item` && i.nextKey != null;) n.key = i.nextKey, i = r.getItem(i.nextKey);
		let a = [n];
		if (i && i.hasChildNodes && this.state.expandedKeys.has(i.key) && r.getChildren && n.dropPosition === `after`) {
			let e = i.firstChildKey == null ? null : r.getItem(i.firstChildKey);
			for (; e && e.type !== `item`;) e = e.nextKey == null ? null : r.getItem(e.nextKey);
			if (e?.type === `item`) {
				let n = {
					type: `item`,
					key: e.key,
					dropPosition: `before`
				};
				return t(n) ? [n] : [];
			}
		}
		if (i?.nextKey != null) return [e];
		let o = i?.parentKey, s = [];
		for (; o != null;) {
			let e = r.getItem(o), n = e?.nextKey == null ? null : r.getItem(e.nextKey);
			if (!n || n.parentKey !== o) {
				if (e?.type === `item`) {
					let e = {
						type: `item`,
						key: o,
						dropPosition: `after`
					};
					t(e) && s.push(e);
				}
				if (n) break;
			}
			o = e?.parentKey;
		}
		if (s.length > 0 && a.push(...s), a.length === 1) {
			let e = r.getKeyAfter(n.key), a = e == null ? null : r.getItem(e);
			if (e != null && a && i && a.level != null && i.level != null && a.level > i.level) {
				let n = {
					type: `item`,
					key: e,
					dropPosition: `before`
				};
				if (t(n)) return [n];
			}
		}
		return a.filter(t);
	}
	selectTarget(e, t, n, r, i, a) {
		if (e.length < 2) return e[0];
		let o = this.pointerTracking, s = this.state.collection.getItem(t.key)?.parentKey;
		if (s == null) return e[0];
		o.boundaryContext && o.boundaryContext.parentKey === s || (o.boundaryContext = {
			parentKey: s,
			preferredTargetIndex: o.yDirection === `up` ? e.length - 1 : 0,
			lastSwitchY: r,
			lastSwitchX: n
		});
		let c = o.boundaryContext, x = Math.abs(n - c.lastSwitchX);
		if (Math.abs(r - c.lastSwitchY) > z && i) {
			let t = c.preferredTargetIndex || 0;
			i === `down` && t === 0 ? c.preferredTargetIndex = e.length - 1 : i === `up` && t === e.length - 1 && (c.preferredTargetIndex = 0), o.xDirection = null;
		}
		if (x > R && a) {
			let t = c.preferredTargetIndex || 0;
			a === `left` ? this.direction === `ltr` ? t < e.length - 1 && (c.preferredTargetIndex = t + 1, c.lastSwitchX = n) : t > 0 && (c.preferredTargetIndex = t - 1, c.lastSwitchX = n) : a === `right` && (this.direction === `ltr` ? t > 0 && (c.preferredTargetIndex = t - 1, c.lastSwitchX = n) : t < e.length - 1 && (c.preferredTargetIndex = t + 1, c.lastSwitchX = n)), o.yDirection = null;
		}
		return e[Math.max(0, Math.min(c.preferredTargetIndex || 0, e.length - 1))];
	}
	constructor() {
		this.delegate = null, this.state = null, this.direction = `ltr`, this.pointerTracking = {
			lastY: 0,
			lastX: 0,
			yDirection: null,
			xDirection: null,
			boundaryContext: null
		};
	}
}, V = {};
V = {
	collapse: `طي`,
	expand: `تمديد`
};
var M = {};
M = {
	collapse: `Свиване`,
	expand: `Разширяване`
};
var U = {};
U = {
	collapse: `Sbalit`,
	expand: `Roztáhnout`
};
var W = {};
W = {
	collapse: `Skjul`,
	expand: `Udvid`
};
var G = {};
G = {
	collapse: `Reduzieren`,
	expand: `Erweitern`
};
var K = {};
K = {
	collapse: `Σύμπτυξη`,
	expand: `Ανάπτυξη`
};
var q = {};
q = {
	expand: `Expand`,
	collapse: `Collapse`
};
var J = {};
J = {
	collapse: `Contraer`,
	expand: `Expandir`
};
var ce = {};
ce = {
	collapse: `Ahenda`,
	expand: `Laienda`
};
var Y = {};
Y = {
	collapse: `Pienennä`,
	expand: `Laajenna`
};
var X = {};
X = {
	collapse: `Réduire`,
	expand: `Développer`
};
var Z = {};
Z = {
	collapse: `כווץ`,
	expand: `הרחב`
};
var le = {};
le = {
	collapse: `Sažmi`,
	expand: `Proširi`
};
var Q = {};
Q = {
	collapse: `Összecsukás`,
	expand: `Kibontás`
};
var ue = {};
ue = {
	collapse: `Comprimi`,
	expand: `Espandi`
};
var de = {};
de = {
	collapse: `折りたたむ`,
	expand: `展開`
};
var et = {};
et = {
	collapse: `접기`,
	expand: `펼치기`
};
var tt = {};
tt = {
	collapse: `Sutraukti`,
	expand: `Išskleisti`
};
var nt = {};
nt = {
	collapse: `Sakļaut`,
	expand: `Izvērst`
};
var rt = {};
rt = {
	collapse: `Skjul`,
	expand: `Utvid`
};
var it = {};
it = {
	collapse: `Samenvouwen`,
	expand: `Uitvouwen`
};
var at = {};
at = {
	collapse: `Zwiń`,
	expand: `Rozwiń`
};
var ot = {};
ot = {
	collapse: `Recolher`,
	expand: `Expandir`
};
var st = {};
st = {
	collapse: `Colapsar`,
	expand: `Expandir`
};
var ct = {};
ct = {
	collapse: `Restrângeți`,
	expand: `Extindeți`
};
var lt = {};
lt = {
	collapse: `Свернуть`,
	expand: `Развернуть`
};
var ut = {};
ut = {
	collapse: `Zbaliť`,
	expand: `Rozbaliť`
};
var dt = {};
dt = {
	collapse: `Strni`,
	expand: `Razširi`
};
var en = {};
en = {
	collapse: ` Skupi`,
	expand: `Proširi`
};
var tn = {};
tn = {
	collapse: `Dölj`,
	expand: `Expandera`
};
var nn = {};
nn = {
	collapse: `Daralt`,
	expand: `Genişlet`
};
var rn = {};
rn = {
	collapse: `Згорнути`,
	expand: `Розгорнути`
};
var an = {};
an = {
	collapse: `折叠`,
	expand: `扩展`
};
var on = {};
on = {
	collapse: `收合`,
	expand: `展開`
};
var sn = {};
sn = {
	"ar-AE": V,
	"bg-BG": M,
	"cs-CZ": U,
	"da-DK": W,
	"de-DE": G,
	"el-GR": K,
	"en-US": q,
	"es-ES": J,
	"et-EE": ce,
	"fi-FI": Y,
	"fr-FR": X,
	"he-IL": Z,
	"hr-HR": le,
	"hu-HU": Q,
	"it-IT": ue,
	"ja-JP": de,
	"ko-KR": et,
	"lt-LT": tt,
	"lv-LV": nt,
	"nb-NO": rt,
	"nl-NL": it,
	"pl-PL": at,
	"pt-BR": ot,
	"pt-PT": st,
	"ro-RO": ct,
	"ru-RU": lt,
	"sk-SK": ut,
	"sl-SI": dt,
	"sr-SP": en,
	"sv-SE": tn,
	"tr-TR": nn,
	"uk-UA": rn,
	"zh-CN": an,
	"zh-TW": on
};
function cn(e, t, n) {
	let { node: r } = e, i = T(e, t, n), a = i.rowProps[`aria-expanded`] === !0, o = E(function(e) {
		return e && e.__esModule ? e.default : e;
	}(sn), `@react-aria/tree`), s = {
		onPress: () => {
			i.isDisabled || (t.toggleKey(r.key), t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(r.key));
		},
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		"data-react-aria-prevent-focus": !0,
		...p({
			"aria-label": a ? o.format(`collapse`) : o.format(`expand`),
			"aria-labelledby": i.rowProps.id
		})
	};
	return {
		...i,
		expandButtonProps: s
	};
}
var $ = e(F(), 1), ln = class e extends j {
	withExpandedKeys(t, n) {
		let r = this.clone();
		return r.expandedKeys = n, e.cloneAncestorSections(n, t, r), e.cloneAncestorSections(t, n, r), r.frozen = this.frozen, r;
	}
	static cloneAncestorSections(e, t, n) {
		for (let r of e) if (!t.has(r)) {
			let e = r;
			for (; e != null;) {
				let t = n.getItem(e);
				if (t?.type === `section`) {
					n.keyMap.set(e, t.clone());
					break;
				}
				e = t?.parentKey ?? null;
			}
		}
	}
	*[Symbol.iterator]() {
		let e = this.getFirstKey(), t = e == null ? null : this.getItem(e);
		for (; t;) if (yield t, t.type === `section`) t = t.nextKey == null ? null : this.getItem(t.nextKey);
		else {
			let e = this.getKeyAfter(t.key);
			t = e == null ? null : this.getItem(e);
		}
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
		if (!t) return null;
		if ((this.expandedKeys.has(t.key) || t.type !== `item`) && t.firstChildKey != null) return t.firstChildKey;
		for (; t;) {
			if (t.nextKey != null) return t.nextKey;
			if (t.parentKey != null) t = this.getItem(t.parentKey);
			else return null;
		}
		return null;
	}
	getKeyBefore(e) {
		let t = this.getItem(e);
		if (!t) return null;
		if (t.prevKey != null) {
			for (t = this.getItem(t.prevKey); t && (t.type !== `item` || this.expandedKeys.has(t.key)) && t.lastChildKey != null;) t = this.getItem(t.lastChildKey);
			return t?.key ?? null;
		}
		return t.parentKey;
	}
	getChildren(e) {
		let t = this;
		return { *[Symbol.iterator]() {
			let n = t.getItem(e), r = n?.firstChildKey == null ? null : t.getItem(n.firstChildKey);
			if (n && n.type === `section` && r) for (; r && r.key !== n.nextKey;) {
				yield t.getItem(r.key);
				let e = t.getKeyAfter(r.key);
				r = e == null ? null : t.getItem(e);
			}
			else for (; r;) yield r, r = r.nextKey == null ? null : t.getItem(r.nextKey);
		} };
	}
	getTextValue(e) {
		let t = this.getItem(e);
		return t ? t.textValue : ``;
	}
	constructor(...e) {
		super(...e), this.expandedKeys = new Set();
	}
}, un = $.createContext(null), dn = $.createContext(null), er = $.forwardRef(function(e, t) {
	return [e, t] = ie(e, t, un), $.createElement(re, {
		content: $.createElement(k, e),
		createCollection: () => new ln()
	}, (n) => $.createElement(nr, {
		props: e,
		collection: n,
		treeRef: t
	}));
}), tr = {
	expand: {
		ltr: `ArrowRight`,
		rtl: `ArrowLeft`
	},
	collapse: {
		ltr: `ArrowLeft`,
		rtl: `ArrowRight`
	}
};
function nr({ props: e, collection: t, treeRef: n }) {
	let { dragAndDropHooks: r } = e, { direction: i } = A(), a = N({
		usage: `search`,
		sensitivity: `base`
	}), x = !!r?.useDraggableCollectionState, y = !!r?.useDroppableCollectionState, p = $.useRef(x), ee = $.useRef(y);
	$.useEffect(() => {
		p.current !== x && console.warn(`Drag hooks were provided during one render, but not another. This should be avoided as it may produce unexpected behavior.`), ee.current !== y && console.warn(`Drop hooks were provided during one render, but not another. This should be avoided as it may produce unexpected behavior.`);
	}, [x, y]);
	let { selectionMode: m = `none`, expandedKeys: h, defaultExpandedKeys: b, onExpandedChange: _, disabledBehavior: ne = `all` } = e, { CollectionRoot: T, isVirtualized: E, layoutDelegate: D, dropTargetDelegate: O } = $.useContext(v), [k, re] = oe(h ? new Set(h) : void 0, b ? new Set(b) : new Set(), _), [j, ie] = $.useState(t), [P, F] = $.useState(k), [se, L] = $.useState(() => t.withExpandedKeys(P, k));
	(function(e, t) {
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		return !0;
	})(P, k) && t === j || (L(t.withExpandedKeys(P, k)), ie(t), F(k));
	let R = I({
		...e,
		selectionMode: m,
		expandedKeys: k,
		onExpandedChange: re,
		collection: se,
		children: void 0,
		disabledBehavior: ne
	}), { gridProps: z } = function(e, t, n) {
		let { gridProps: r } = w(e, t, n);
		return r.role = `treegrid`, { gridProps: r };
	}({
		...e,
		isVirtualized: E,
		layoutDelegate: D
	}, R, n), V, M, U, W = !1, G = null, K = $.useRef(null);
	if (x && r) {
		V = r.useDraggableCollectionState({
			collection: R.collection,
			selectionManager: R.selectionManager,
			preview: r.renderDragPreview ? K : void 0
		}), r.useDraggableCollection({}, V, n);
		let e = r.DragPreview;
		G = r.renderDragPreview ? $.createElement(e, { ref: K }, r.renderDragPreview) : null;
	}
	let [q] = $.useState(() => new B());
	if (y && r) {
		M = r.useDroppableCollectionState({
			collection: R.collection,
			selectionManager: R.selectionManager
		});
		let e = r.dropTargetDelegate || O || new r.ListDropTargetDelegate(R.collection, n, { direction: i });
		q.setup(e, R, i);
		let t = new ae({
			collection: R.collection,
			collator: a,
			ref: n,
			disabledKeys: R.selectionManager.disabledKeys,
			disabledBehavior: R.selectionManager.disabledBehavior,
			direction: i,
			layoutDelegate: D
		});
		U = r.useDroppableCollection({
			keyboardDelegate: t,
			dropTargetDelegate: q,
			onDropActivate: (e) => {
				if (e.target.type === `item`) {
					let t = e.target.key, n = R.collection.getItem(t), i = k.has(t);
					n && n.hasChildNodes && (!i || r?.isVirtualDragging?.()) && R.toggleKey(t);
				}
			},
			onKeyDown: (e) => {
				let t = M?.target;
				if (t && t.type === `item` && t.dropPosition === `on`) {
					let n = R.collection.getItem(t.key);
					(e.key === tr.expand[i] && n?.hasChildNodes && !R.expandedKeys.has(t.key) || e.key === tr.collapse[i] && n?.hasChildNodes && R.expandedKeys.has(t.key)) && R.toggleKey(t.key);
				}
			}
		}, M, n), W = M.isDropTarget({ type: `root` });
	}
	let J = !(!x || V?.isDisabled), { focusProps: ce, isFocused: Y, isFocusVisible: X } = o(), Z = {
		isEmpty: R.collection.size === 0,
		isFocused: Y,
		isFocusVisible: X,
		isDropTarget: W,
		selectionMode: R.selectionManager.selectionMode,
		allowsDragging: !!J,
		state: R
	}, le = s({
		...e,
		children: void 0,
		defaultClassName: `react-aria-Tree`,
		values: Z
	}), Q = null;
	if (R.collection.size === 0 && e.renderEmptyState) {
		let { isEmpty: t, ...n } = Z, r = e.renderEmptyState({ ...n });
		Q = $.createElement(`div`, {
			role: `row`,
			style: { display: `contents` },
			"aria-level": 1
		}, $.createElement(`div`, {
			role: `gridcell`,
			style: { display: `contents` }
		}, r));
	}
	let ue = H(e, { global: !0 });
	return $.createElement($.Fragment, null, $.createElement(C, null, $.createElement(g.div, {
		...S(ue, le, z, ce, U?.collectionProps),
		ref: n,
		slot: e.slot || void 0,
		"data-empty": R.collection.size === 0 || void 0,
		"data-focused": Y || void 0,
		"data-drop-target": W || void 0,
		"data-focus-visible": X || void 0,
		"data-selection-mode": R.selectionManager.selectionMode === `none` ? void 0 : R.selectionManager.selectionMode,
		"data-allows-dragging": !!J || void 0
	}, $.createElement(c, { values: [
		[dn, R],
		[u, {
			dragAndDropHooks: r,
			dragState: V,
			dropState: M
		}],
		[f, { render: cr }]
	] }, y && $.createElement(ur, null), $.createElement(te, null, $.createElement(T, {
		collection: R.collection,
		persistedKeys: d(R.selectionManager, r, M),
		scrollRef: n,
		renderDropIndicator: l(r, M)
	}))), Q)), G);
}
var rr = class extends O {
	static {
		this.type = `content`;
	}
}, ir = r(rr, function(e) {
	let t = $.useContext(ar), n = s({
		children: e.children,
		values: t
	});
	return $.createElement(v.Provider, { value: b }, n.children);
}), ar = $.createContext(null), or = class extends O {
	static {
		this.type = `item`;
	}
}, sr = n(or, (e, t, n) => {
	let r = $.useContext(dn);
	t = x(t);
	let { dragAndDropHooks: p, dragState: b, dropState: _ } = $.useContext(u), v = b && !(b.isDisabled || b.selectionManager.isDisabled(n.key)), { rowProps: d, gridCellProps: f, expandButtonProps: l, descriptionProps: te, ...C } = cn({
		node: n,
		shouldSelectOnPressUp: !!b,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, r, t), w = d[`aria-expanded`] === !0, T = e.hasChildItems || [...r.collection.getChildren(n.key)].length > 1, E = d[`aria-level`] || 1, { hoverProps: O, isHovered: k } = a({
		isDisabled: !C.allowsSelection && !C.hasAction && !v,
		onHoverStart: e.onHoverStart,
		onHoverChange: e.onHoverChange,
		onHoverEnd: e.onHoverEnd
	}), { isFocusVisible: A, focusProps: re } = o(), { isFocusVisible: j, focusProps: ie } = o({ within: !0 }), { checkboxProps: ae } = se({ key: n.key }, r), N = null;
	b && p && (N = p.useDraggableItem({
		key: n.key,
		hasDragButton: !0
	}, b));
	let P = null, F = $.useRef(null), I = $.useRef(null), oe = $.useRef(null), { visuallyHiddenProps: R } = L();
	_ && p && (P = p.useDropIndicator({
		target: {
			type: `item`,
			key: n.key,
			dropPosition: `on`
		},
		activateButtonRef: oe
	}, _, I));
	let z = b && b.isDragging(n.key), B = P?.isDropTarget, V = r.selectionManager.selectionMode, M = r.selectionManager.selectionBehavior, U = $.useMemo(() => ({
		...C,
		isHovered: k,
		isFocusVisible: A,
		isExpanded: w,
		hasChildItems: T,
		level: E,
		selectionMode: V,
		selectionBehavior: M,
		isFocusVisibleWithin: j,
		state: r,
		id: n.key,
		allowsDragging: !!b,
		isDragging: z,
		isDropTarget: B
	}), [
		C,
		k,
		A,
		w,
		T,
		E,
		j,
		r,
		n.key,
		b,
		z,
		B,
		M,
		V
	]), W = s({
		...e,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-TreeItem`,
		defaultStyle: { "--tree-item-level": E },
		values: U
	});
	$.useEffect(() => {
		n.textValue;
	}, [n.textValue]), $.useEffect(() => {
		T && F.current;
	}, []);
	let G = $.useRef(null);
	$.useEffect(() => {
		b && G.current;
	}, []);
	let K = D({
		items: r.collection.getChildren(n.key),
		children: (e) => {
			switch (e.type) {
				case `content`: return e.render(e);
				case `loader`:
				case `item`: return $.createElement($.Fragment, null);
				default: throw Error(`Unsupported element type in TreeRow: ` + e.type);
			}
		}
	}), q = y(), J = H(e, { global: !0 });
	return delete J.id, delete J.onClick, $.createElement($.Fragment, null, P && !P.isHidden && $.createElement(`div`, {
		role: `row`,
		"aria-level": d[`aria-level`],
		"aria-expanded": d[`aria-expanded`],
		"aria-label": P.dropIndicatorProps[`aria-label`]
	}, $.createElement(`div`, {
		role: `gridcell`,
		"aria-colindex": 1,
		style: { display: `contents` }
	}, $.createElement(`div`, {
		role: `button`,
		...R,
		...P.dropIndicatorProps,
		ref: I
	}), d[`aria-expanded`] == null ? null : $.createElement(`div`, {
		role: `button`,
		...R,
		id: q,
		"aria-label": l[`aria-label`],
		"aria-labelledby": `${q} ${d.id}`,
		tabIndex: -1,
		ref: oe
	}))), $.createElement(g.div, {
		...S(J, d, re, O, ie, N?.dragProps),
		...W,
		ref: t,
		"data-expanded": T && w || void 0,
		"data-has-child-items": T || void 0,
		"data-level": E,
		"data-selected": C.isSelected || void 0,
		"data-disabled": C.isDisabled || void 0,
		"data-hovered": k || void 0,
		"data-focused": C.isFocused || void 0,
		"data-focus-visible": A || void 0,
		"data-pressed": C.isPressed || void 0,
		"data-selection-mode": r.selectionManager.selectionMode === `none` ? void 0 : r.selectionManager.selectionMode,
		"data-allows-dragging": !!b || void 0,
		"data-dragging": z || void 0,
		"data-drop-target": B || void 0
	}, $.createElement(`div`, {
		...f,
		style: { display: `contents` }
	}, $.createElement(c, { values: [
		[m, { slots: {
			[i]: {},
			selection: ae
		} }],
		[h, { slots: {
			[i]: {},
			selection: ae
		} }],
		[ee, { slots: {
			[i]: {},
			chevron: {
				...l,
				ref: F
			},
			drag: {
				...N?.dragButtonProps,
				ref: G,
				style: { pointerEvents: `none` }
			}
		} }],
		[ar, { ...U }],
		[ne, { isSelected: C.isSelected }]
	] }, K))));
});
r(t, function(e, t, n) {
	let { isVirtualized: r } = $.useContext(v), i = $.useContext(dn), { isLoading: a, onLoadMore: o, scrollOffset: c, ...y } = e, p = $.useRef(null), ee = $.useMemo(() => ({
		onLoadMore: o,
		collection: i?.collection,
		sentinelRef: p,
		scrollOffset: c
	}), [
		o,
		c,
		i?.collection
	]);
	P(ee, p), t = x(t);
	let { rowProps: m, gridCellProps: h } = cn({ node: n }, i, t), b = m[`aria-level`] || 1, d = {
		role: `row`,
		"aria-level": m[`aria-level`]
	}, f = s({
		...y,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-TreeLoader`,
		values: { level: b }
	}), l = {};
	return r && (l = { display: `contents` }), $.createElement($.Fragment, null, $.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: _(!0)
	}, $.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: p,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), a && f.children && $.createElement(g.div, {
		ref: t,
		...S(H(e), d),
		...f,
		"data-level": b
	}, $.createElement(`div`, {
		...h,
		style: l
	}, f.children)));
});
function cr(e, t) {
	t = x(t);
	let { dragAndDropHooks: n, dropState: r } = $.useContext(u), i = $.useRef(null), { dropIndicatorProps: a, isHidden: o, isDropTarget: s } = n.useDropIndicator(e, r, i);
	if (o) return null;
	let c = r && e.target.type === `item` ? (r.collection.getItem(e.target.key)?.level || 0) + 1 : 1;
	return $.createElement(lr, {
		...e,
		dropIndicatorProps: a,
		isDropTarget: s,
		ref: t,
		buttonRef: i,
		level: c
	});
}
var lr = $.forwardRef(function(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, buttonRef: i, level: a, ...o } = e, { visuallyHiddenProps: c } = L(), x = s({
		...o,
		defaultClassName: `react-aria-DropIndicator`,
		defaultStyle: {
			position: `relative`,
			"--tree-item-level": a
		},
		values: { isDropTarget: r }
	});
	return $.createElement(g.div, {
		...x,
		role: `row`,
		"aria-level": a,
		ref: t,
		"data-drop-target": r || void 0
	}, $.createElement(`div`, { role: `gridcell` }, $.createElement(`div`, {
		...c,
		role: `button`,
		...n,
		ref: i
	}), x.children));
});
function ur() {
	let { dragAndDropHooks: e, dropState: t } = $.useContext(u), n = $.useRef(null), { dropIndicatorProps: r } = e.useDropIndicator({ target: { type: `root` } }, t, n), i = t.isDropTarget({ type: `root` }), { visuallyHiddenProps: a } = L();
	return !i && r[`aria-hidden`] ? null : $.createElement(`div`, {
		role: `row`,
		"aria-hidden": r[`aria-hidden`],
		style: { position: `absolute` }
	}, $.createElement(`div`, { role: `gridcell` }, $.createElement(`div`, {
		role: `button`,
		...a,
		...r,
		ref: n
	})));
}
export { B as i, sr as n, er as r, ir as t };
