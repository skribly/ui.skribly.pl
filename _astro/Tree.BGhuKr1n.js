import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, H as n, Ht as r, Kt as i, N as a, P as o, Ut as s, Vt as c, Xt as l, Zt as u, en as d, qt as f, tt as p, v as m } from "./useOverflow.7j_41BBS.js";
import { a as ee, o as h } from "./Checkbox.2tVSRwZE.js";
import { b as g, i as _, v } from "./useCollection.Bt84NdY_.js";
import { d as y, f as b, l as x, u as S } from "./ListBox.B4StHPdN.js";
import { c as C, n as te, s as ne } from "./FocusScope.B2Y9HiZ4.js";
import { n as w, t as T } from "./useGridListItem.DjiLz4MN.js";
import { n as E } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { a as re, d as D, i as ie, l as O, n as k, o as ae, r as A, t as j } from "./CollectionBuilder.DeELan4F.js";
import { a as oe, i as M, t as N } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { n as P } from "./react-dom.B9zIfLd2.js";
import { t as F } from "./useTreeState.BcTjqeeQ.js";
import { t as se } from "./useControlledState.DijOhE0s.js";
import { i as ce } from "./GridList.BiNGren5.js";
import { n as I } from "./VisuallyHidden.CyBsnN3z.js";
var L = 10, R = 5, z = class {
	setup(e, t, n) {
		this.delegate = e, this.state = t, this.direction = n;
	}
	getDropTargetFromPoint(e, t, n) {
		let r = this.delegate.getDropTargetFromPoint(e, t, n);
		return !r || r.type === `root` ? r : this.resolveDropTarget(r, e, t, n);
	}
	resolveDropTarget(e, t, n, r) {
		let i = this.pointerTracking, a = n - i.lastY, o = t - i.lastX, s = i.yDirection, c = i.xDirection;
		if (Math.abs(a) > R && (s = a > 0 ? `down` : `up`, i.yDirection = s, i.lastY = n), Math.abs(o) > L && (c = o > 0 ? `right` : `left`, i.xDirection = c, i.lastX = t), e.dropPosition === `before`) {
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
		let l = this.getPotentialTargets(e, r);
		if (l.length === 0) return { type: `root` };
		let u;
		return l.length > 1 ? u = this.selectTarget(l, e, t, n, s, c) : (u = l[0], i.boundaryContext = null), u;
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
		let c = o.boundaryContext, l = Math.abs(n - c.lastSwitchX);
		if (Math.abs(r - c.lastSwitchY) > R && i) {
			let t = c.preferredTargetIndex || 0;
			i === `down` && t === 0 ? c.preferredTargetIndex = e.length - 1 : i === `up` && t === e.length - 1 && (c.preferredTargetIndex = 0), o.xDirection = null;
		}
		if (l > L && a) {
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
};
function B(e, t, n) {
	let { gridProps: r } = w(e, t, n);
	return r.role = `treegrid`, { gridProps: r };
}
var V = {};
V = {
	collapse: `طي`,
	expand: `تمديد`
};
var H = {};
H = {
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
var Y = {};
Y = {
	collapse: `Ahenda`,
	expand: `Laienda`
};
var X = {};
X = {
	collapse: `Pienennä`,
	expand: `Laajenna`
};
var Z = {};
Z = {
	collapse: `Réduire`,
	expand: `Développer`
};
var le = {};
le = {
	collapse: `כווץ`,
	expand: `הרחב`
};
var Q = {};
Q = {
	collapse: `Sažmi`,
	expand: `Proširi`
};
var ue = {};
ue = {
	collapse: `Összecsukás`,
	expand: `Kibontás`
};
var de = {};
de = {
	collapse: `Comprimi`,
	expand: `Espandi`
};
var fe = {};
fe = {
	collapse: `折りたたむ`,
	expand: `展開`
};
var pe = {};
pe = {
	collapse: `접기`,
	expand: `펼치기`
};
var me = {};
me = {
	collapse: `Sutraukti`,
	expand: `Išskleisti`
};
var he = {};
he = {
	collapse: `Sakļaut`,
	expand: `Izvērst`
};
var ge = {};
ge = {
	collapse: `Skjul`,
	expand: `Utvid`
};
var _e = {};
_e = {
	collapse: `Samenvouwen`,
	expand: `Uitvouwen`
};
var ve = {};
ve = {
	collapse: `Zwiń`,
	expand: `Rozwiń`
};
var ye = {};
ye = {
	collapse: `Recolher`,
	expand: `Expandir`
};
var be = {};
be = {
	collapse: `Colapsar`,
	expand: `Expandir`
};
var xe = {};
xe = {
	collapse: `Restrângeți`,
	expand: `Extindeți`
};
var Se = {};
Se = {
	collapse: `Свернуть`,
	expand: `Развернуть`
};
var Ce = {};
Ce = {
	collapse: `Zbaliť`,
	expand: `Rozbaliť`
};
var we = {};
we = {
	collapse: `Strni`,
	expand: `Razširi`
};
var Te = {};
Te = {
	collapse: ` Skupi`,
	expand: `Proširi`
};
var Ee = {};
Ee = {
	collapse: `Dölj`,
	expand: `Expandera`
};
var De = {};
De = {
	collapse: `Daralt`,
	expand: `Genişlet`
};
var Oe = {};
Oe = {
	collapse: `Згорнути`,
	expand: `Розгорнути`
};
var ke = {};
ke = {
	collapse: `折叠`,
	expand: `扩展`
};
var Ae = {};
Ae = {
	collapse: `收合`,
	expand: `展開`
};
var je = {};
je = {
	"ar-AE": V,
	"bg-BG": H,
	"cs-CZ": U,
	"da-DK": W,
	"de-DE": G,
	"el-GR": K,
	"en-US": q,
	"es-ES": J,
	"et-EE": Y,
	"fi-FI": X,
	"fr-FR": Z,
	"he-IL": le,
	"hr-HR": Q,
	"hu-HU": ue,
	"it-IT": de,
	"ja-JP": fe,
	"ko-KR": pe,
	"lt-LT": me,
	"lv-LV": he,
	"nb-NO": ge,
	"nl-NL": _e,
	"pl-PL": ve,
	"pt-BR": ye,
	"pt-PT": be,
	"ro-RO": xe,
	"ru-RU": Se,
	"sk-SK": Ce,
	"sl-SI": we,
	"sr-SP": Te,
	"sv-SE": Ee,
	"tr-TR": De,
	"uk-UA": Oe,
	"zh-CN": ke,
	"zh-TW": Ae
};
function Me(e) {
	return e && e.__esModule ? e.default : e;
}
function Ne(e, t, n) {
	let { node: r } = e, i = T(e, t, n), a = i.rowProps[`aria-expanded`] === !0, o = E(Me(je), `@react-aria/tree`), s = {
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
var $ = e(P(), 1), Pe = class e extends ae {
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
}, Fe = (0, $.createContext)(null), Ie = (0, $.createContext)(null), Le = (0, $.forwardRef)(function(e, t) {
	return [e, t] = r(e, t, Fe), $.createElement(k, {
		content: $.createElement(ie, e),
		createCollection: () => new Pe()
	}, (n) => $.createElement(ze, {
		props: e,
		collection: n,
		treeRef: t
	}));
}), Re = {
	expand: {
		ltr: `ArrowRight`,
		rtl: `ArrowLeft`
	},
	collapse: {
		ltr: `ArrowLeft`,
		rtl: `ArrowRight`
	}
};
function ze({ props: e, collection: r, treeRef: i }) {
	let { dragAndDropHooks: a } = e, { direction: l } = t(), d = M({
		usage: `search`,
		sensitivity: `base`
	}), p = !!a?.useDraggableCollectionState, m = !!a?.useDroppableCollectionState, ee = (0, $.useRef)(p), h = (0, $.useRef)(m);
	(0, $.useEffect)(() => {
		ee.current !== p && console.warn(`Drag hooks were provided during one render, but not another. This should be avoided as it may produce unexpected behavior.`), h.current !== m && console.warn(`Drop hooks were provided during one render, but not another. This should be avoided as it may produce unexpected behavior.`);
	}, [p, m]);
	let { selectionMode: g = `none`, expandedKeys: _, defaultExpandedKeys: ne, onExpandedChange: w, disabledBehavior: T = `all` } = e, { CollectionRoot: E, isVirtualized: re, layoutDelegate: D, dropTargetDelegate: ie } = (0, $.useContext)(v), [O, k] = se(_ ? new Set(_) : void 0, ne ? new Set(ne) : new Set(), w), [ae, A] = (0, $.useState)(r), [j, N] = (0, $.useState)(O), [P, ce] = (0, $.useState)(() => r.withExpandedKeys(j, O));
	Ye(j, O) && r === ae || (ce(r.withExpandedKeys(j, O)), A(r), N(O));
	let I = F({
		...e,
		selectionMode: g,
		expandedKeys: O,
		onExpandedChange: k,
		collection: P,
		children: void 0,
		disabledBehavior: T
	}), { gridProps: L } = B({
		...e,
		isVirtualized: re,
		layoutDelegate: D
	}, I, i), R, V, H, U = !1, W = null, G = (0, $.useRef)(null);
	if (p && a) {
		R = a.useDraggableCollectionState({
			collection: I.collection,
			selectionManager: I.selectionManager,
			preview: a.renderDragPreview ? G : void 0
		}), a.useDraggableCollection({}, R, i);
		let e = a.DragPreview;
		W = a.renderDragPreview ? $.createElement(e, { ref: G }, a.renderDragPreview) : null;
	}
	let [K] = (0, $.useState)(() => new z());
	if (m && a) {
		V = a.useDroppableCollectionState({
			collection: I.collection,
			selectionManager: I.selectionManager
		});
		let e = a.dropTargetDelegate || ie || new a.ListDropTargetDelegate(I.collection, i, { direction: l });
		K.setup(e, I, l);
		let t = new oe({
			collection: I.collection,
			collator: d,
			ref: i,
			disabledKeys: I.selectionManager.disabledKeys,
			disabledBehavior: I.selectionManager.disabledBehavior,
			direction: l,
			layoutDelegate: D
		});
		H = a.useDroppableCollection({
			keyboardDelegate: t,
			dropTargetDelegate: K,
			onDropActivate: (e) => {
				if (e.target.type === `item`) {
					let t = e.target.key, n = I.collection.getItem(t), r = O.has(t);
					n && n.hasChildNodes && (!r || a?.isVirtualDragging?.()) && I.toggleKey(t);
				}
			},
			onKeyDown: (e) => {
				let t = V?.target;
				if (t && t.type === `item` && t.dropPosition === `on`) {
					let n = I.collection.getItem(t.key);
					(e.key === Re.expand[l] && n?.hasChildNodes && !I.expandedKeys.has(t.key) || e.key === Re.collapse[l] && n?.hasChildNodes && I.expandedKeys.has(t.key)) && I.toggleKey(t.key);
				}
			}
		}, V, i), U = V.isDropTarget({ type: `root` });
	}
	let q = !(!p || R?.isDisabled), { focusProps: J, isFocused: Y, isFocusVisible: X } = o(), Z = {
		isEmpty: I.collection.size === 0,
		isFocused: Y,
		isFocusVisible: X,
		isDropTarget: U,
		selectionMode: I.selectionManager.selectionMode,
		allowsDragging: !!q,
		state: I
	}, le = s({
		...e,
		children: void 0,
		defaultClassName: `react-aria-Tree`,
		values: Z
	}), Q = null;
	if (I.collection.size === 0 && e.renderEmptyState) {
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
	let ue = n(e, { global: !0 });
	return $.createElement($.Fragment, null, $.createElement(te, null, $.createElement(f.div, {
		...u(ue, le, L, J, H?.collectionProps),
		ref: i,
		slot: e.slot || void 0,
		"data-empty": I.collection.size === 0 || void 0,
		"data-focused": Y || void 0,
		"data-drop-target": U || void 0,
		"data-focus-visible": X || void 0,
		"data-selection-mode": I.selectionManager.selectionMode === `none` ? void 0 : I.selectionManager.selectionMode,
		"data-allows-dragging": !!q || void 0
	}, $.createElement(c, { values: [
		[Ie, I],
		[S, {
			dragAndDropHooks: a,
			dragState: R,
			dropState: V
		}],
		[b, { render: Ge }]
	] }, m && $.createElement(Je, null), $.createElement(C, null, $.createElement(E, {
		collection: I.collection,
		persistedKeys: y(I.selectionManager, a, V),
		scrollRef: i,
		renderDropIndicator: x(a, V)
	}))), Q)), W);
}
var Be = class extends D {
	static {
		this.type = `content`;
	}
}, Ve = j(Be, function(e) {
	let t = (0, $.useContext)(He), n = s({
		children: e.children,
		values: t
	});
	return $.createElement(v.Provider, { value: g }, n.children);
}), He = (0, $.createContext)(null), Ue = class extends D {
	static {
		this.type = `item`;
	}
}, We = A(Ue, (e, t, r) => {
	let p = (0, $.useContext)(Ie);
	t = l(t);
	let { dragAndDropHooks: g, dragState: _, dropState: v } = (0, $.useContext)(S), y = _ && !(_.isDisabled || _.selectionManager.isDisabled(r.key)), { rowProps: b, gridCellProps: x, expandButtonProps: C, descriptionProps: te, ...w } = Ne({
		node: r,
		shouldSelectOnPressUp: !!_,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, p, t), T = b[`aria-expanded`] === !0, E = e.hasChildItems || [...p.collection.getChildren(r.key)].length > 1, D = b[`aria-level`] || 1, { hoverProps: ie, isHovered: O } = a({
		isDisabled: !w.allowsSelection && !w.hasAction && !y,
		onHoverStart: e.onHoverStart,
		onHoverChange: e.onHoverChange,
		onHoverEnd: e.onHoverEnd
	}), { isFocusVisible: k, focusProps: ae } = o(), { isFocusVisible: A, focusProps: j } = o({ within: !0 }), { checkboxProps: oe } = ce({ key: r.key }, p), M = null;
	_ && g && (M = g.useDraggableItem({
		key: r.key,
		hasDragButton: !0
	}, _));
	let N = null, P = (0, $.useRef)(null), F = (0, $.useRef)(null), se = (0, $.useRef)(null), { visuallyHiddenProps: L } = I();
	v && g && (N = g.useDropIndicator({
		target: {
			type: `item`,
			key: r.key,
			dropPosition: `on`
		},
		activateButtonRef: se
	}, v, F));
	let R = _ && _.isDragging(r.key), z = N?.isDropTarget, B = p.selectionManager.selectionMode, V = p.selectionManager.selectionBehavior, H = $.useMemo(() => ({
		...w,
		isHovered: O,
		isFocusVisible: k,
		isExpanded: T,
		hasChildItems: E,
		level: D,
		selectionMode: B,
		selectionBehavior: V,
		isFocusVisibleWithin: A,
		state: p,
		id: r.key,
		allowsDragging: !!_,
		isDragging: R,
		isDropTarget: z
	}), [
		w,
		O,
		k,
		T,
		E,
		D,
		A,
		p,
		r.key,
		_,
		R,
		z,
		V,
		B
	]), U = s({
		...e,
		id: void 0,
		children: r.rendered,
		defaultClassName: `react-aria-TreeItem`,
		defaultStyle: { "--tree-item-level": D },
		values: H
	});
	(0, $.useEffect)(() => {
		r.textValue;
	}, [r.textValue]), (0, $.useEffect)(() => {
		E && P.current;
	}, []);
	let W = (0, $.useRef)(null);
	(0, $.useEffect)(() => {
		_ && W.current;
	}, []);
	let G = re({
		items: p.collection.getChildren(r.key),
		children: (e) => {
			switch (e.type) {
				case `content`: return e.render(e);
				case `loader`:
				case `item`: return $.createElement($.Fragment, null);
				default: throw Error(`Unsupported element type in TreeRow: ` + e.type);
			}
		}
	}), K = d(), q = n(e, { global: !0 });
	return delete q.id, delete q.onClick, $.createElement($.Fragment, null, N && !N.isHidden && $.createElement(`div`, {
		role: `row`,
		"aria-level": b[`aria-level`],
		"aria-expanded": b[`aria-expanded`],
		"aria-label": N.dropIndicatorProps[`aria-label`]
	}, $.createElement(`div`, {
		role: `gridcell`,
		"aria-colindex": 1,
		style: { display: `contents` }
	}, $.createElement(`div`, {
		role: `button`,
		...L,
		...N.dropIndicatorProps,
		ref: F
	}), b[`aria-expanded`] == null ? null : $.createElement(`div`, {
		role: `button`,
		...L,
		id: K,
		"aria-label": C[`aria-label`],
		"aria-labelledby": `${K} ${b.id}`,
		tabIndex: -1,
		ref: se
	}))), $.createElement(f.div, {
		...u(q, b, ae, ie, j, M?.dragProps),
		...U,
		ref: t,
		"data-expanded": E && T || void 0,
		"data-has-child-items": E || void 0,
		"data-level": D,
		"data-selected": w.isSelected || void 0,
		"data-disabled": w.isDisabled || void 0,
		"data-hovered": O || void 0,
		"data-focused": w.isFocused || void 0,
		"data-focus-visible": k || void 0,
		"data-pressed": w.isPressed || void 0,
		"data-selection-mode": p.selectionManager.selectionMode === `none` ? void 0 : p.selectionManager.selectionMode,
		"data-allows-dragging": !!_ || void 0,
		"data-dragging": R || void 0,
		"data-drop-target": z || void 0
	}, $.createElement(`div`, {
		...x,
		style: { display: `contents` }
	}, $.createElement(c, { values: [
		[ee, { slots: {
			[i]: {},
			selection: oe
		} }],
		[h, { slots: {
			[i]: {},
			selection: oe
		} }],
		[m, { slots: {
			[i]: {},
			chevron: {
				...C,
				ref: P
			},
			drag: {
				...M?.dragButtonProps,
				ref: W,
				style: { pointerEvents: `none` }
			}
		} }],
		[He, { ...H }],
		[ne, { isSelected: w.isSelected }]
	] }, G))));
});
j(O, function(e, t, r) {
	let { isVirtualized: i } = (0, $.useContext)(v), a = (0, $.useContext)(Ie), { isLoading: o, onLoadMore: c, scrollOffset: d, ...p } = e, m = (0, $.useRef)(null), ee = (0, $.useMemo)(() => ({
		onLoadMore: c,
		collection: a?.collection,
		sentinelRef: m,
		scrollOffset: d
	}), [
		c,
		d,
		a?.collection
	]);
	N(ee, m), t = l(t);
	let { rowProps: h, gridCellProps: g } = Ne({ node: r }, a, t), y = h[`aria-level`] || 1, b = {
		role: `row`,
		"aria-level": h[`aria-level`]
	}, x = s({
		...p,
		id: void 0,
		children: r.rendered,
		defaultClassName: `react-aria-TreeLoader`,
		values: { level: y }
	}), S = {};
	return i && (S = { display: `contents` }), $.createElement($.Fragment, null, $.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: _(!0)
	}, $.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: m,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), o && x.children && $.createElement(f.div, {
		ref: t,
		...u(n(e), b),
		...x,
		"data-level": y
	}, $.createElement(`div`, {
		...g,
		style: S
	}, x.children)));
});
function Ge(e, t) {
	t = l(t);
	let { dragAndDropHooks: n, dropState: r } = (0, $.useContext)(S), i = (0, $.useRef)(null), { dropIndicatorProps: a, isHidden: o, isDropTarget: s } = n.useDropIndicator(e, r, i);
	if (o) return null;
	let c = r && e.target.type === `item` ? (r.collection.getItem(e.target.key)?.level || 0) + 1 : 1;
	return $.createElement(qe, {
		...e,
		dropIndicatorProps: a,
		isDropTarget: s,
		ref: t,
		buttonRef: i,
		level: c
	});
}
function Ke(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, buttonRef: i, level: a, ...o } = e, { visuallyHiddenProps: c } = I(), l = s({
		...o,
		defaultClassName: `react-aria-DropIndicator`,
		defaultStyle: {
			position: `relative`,
			"--tree-item-level": a
		},
		values: { isDropTarget: r }
	});
	return $.createElement(f.div, {
		...l,
		role: `row`,
		"aria-level": a,
		ref: t,
		"data-drop-target": r || void 0
	}, $.createElement(`div`, { role: `gridcell` }, $.createElement(`div`, {
		...c,
		role: `button`,
		...n,
		ref: i
	}), l.children));
}
var qe = (0, $.forwardRef)(Ke);
function Je() {
	let { dragAndDropHooks: e, dropState: t } = (0, $.useContext)(S), n = (0, $.useRef)(null), { dropIndicatorProps: r } = e.useDropIndicator({ target: { type: `root` } }, t, n), i = t.isDropTarget({ type: `root` }), { visuallyHiddenProps: a } = I();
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
function Ye(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
export { z as i, We as n, Le as r, Ve as t };
