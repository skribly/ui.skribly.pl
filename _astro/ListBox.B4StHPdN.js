import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, $t as n, A as r, F as i, H as a, Ht as o, Kt as s, N as c, P as l, Ut as u, Vt as d, Wt as f, X as p, Xt as m, Z as h, Zt as g, ct as _, en as v, ft as y, qt as b, rn as x } from "./useOverflow.7j_41BBS.js";
import { i as S, l as C, v as w, x as T } from "./useCollection.Bt84NdY_.js";
import { n as E } from "./react-dom.B9zIfLd2.js";
import { a as D, c as O, i as k, n as A, r as j, t as M } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { r as N } from "./Autocomplete.CNndoq1L.js";
import { c as ee, n as te, s as P } from "./FocusScope.B2Y9HiZ4.js";
import { n as ne } from "./Separator.9jSqmTVG.js";
import { n as F } from "./Text.diwsWZcL.js";
import { f as I, i as L, l as R, n as z, r as B, s as V, t as H } from "./CollectionBuilder.DeELan4F.js";
import { n as re, t as U } from "./useListState.BwBvl_vl.js";
var W = e(E(), 1), G = (0, W.createContext)({}), K = (0, W.createContext)(null), q = (0, W.forwardRef)(function(e, t) {
	let { render: n } = (0, W.useContext)(K);
	return W.createElement(W.Fragment, null, n(e, t));
});
function J(e, t) {
	let n = e?.renderDropIndicator, r = e?.isVirtualDragging?.(), i = (0, W.useCallback)((e) => {
		if (r || t?.isDropTarget(e)) return n ? n(e) : W.createElement(q, { target: e });
	}, [
		t?.target,
		r,
		n
	]);
	return e?.useDropIndicator ? i : void 0;
}
function Y(e, t, n) {
	let r = e.focusedKey, i = null;
	if (t?.isVirtualDragging?.() && n?.target?.type === `item` && (i = n.target.key, n.target.dropPosition === `after`)) {
		let e = n.collection.getKeyAfter(i), t = null;
		if (e != null) {
			let r = n.collection.getItem(i)?.level ?? 0;
			for (; e != null;) {
				let i = n.collection.getItem(e);
				if (!i) break;
				if (i.type !== `item`) e = n.collection.getKeyAfter(e);
				else {
					if ((i.level ?? 0) <= r) break;
					t = e, e = n.collection.getKeyAfter(e);
				}
			}
		}
		i = e ?? t ?? i;
	}
	return (0, W.useMemo)(() => new Set([r, i].filter((e) => e != null)), [r, i]);
}
var X = new WeakMap();
function ie(e) {
	return typeof e == `string` ? e.replace(/\s*/g, ``) : `` + e;
}
function Z(e, t) {
	let n = X.get(e);
	if (!n) throw Error(`Unknown list`);
	return `${n.id}-option-${ie(t)}`;
}
function ae(e, t, n) {
	let o = a(e, { labelable: !0 }), s = e.selectionBehavior || `toggle`, c = e.orientation || `vertical`, l = e.linkBehavior || (s === `replace` ? `action` : `override`);
	s === `toggle` && l === `action` && (l = `override`);
	let { listProps: u } = j({
		...e,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		linkBehavior: l
	}), { focusWithinProps: d } = i({
		onFocusWithin: e.onFocus,
		onBlurWithin: e.onBlur,
		onFocusWithinChange: e.onFocusChange
	}), f = v(e.id);
	X.set(t, {
		id: f,
		shouldUseVirtualFocus: e.shouldUseVirtualFocus,
		shouldSelectOnPressUp: e.shouldSelectOnPressUp,
		shouldFocusOnHover: e.shouldFocusOnHover,
		isVirtualized: e.isVirtualized,
		onAction: e.onAction,
		linkBehavior: l,
		UNSTABLE_itemBehavior: e.UNSTABLE_itemBehavior
	});
	let { labelProps: p, fieldProps: m } = r({
		...e,
		id: f,
		labelElementType: `span`
	});
	return {
		labelProps: p,
		listBoxProps: g(o, d, t.selectionManager.selectionMode === `multiple` ? { "aria-multiselectable": `true` } : {}, {
			role: `listbox`,
			"aria-orientation": c,
			...g(m, u)
		})
	};
}
function oe(e, t, r) {
	let { key: i } = e, o = X.get(t), s = e.isDisabled ?? t.selectionManager.isDisabled(i), l = e.isSelected ?? t.selectionManager.isSelected(i), u = e.shouldSelectOnPressUp ?? o?.shouldSelectOnPressUp, d = e.shouldFocusOnHover ?? o?.shouldFocusOnHover, f = e.shouldUseVirtualFocus ?? o?.shouldUseVirtualFocus, p = e.isVirtualized ?? o?.isVirtualized, m = n(), h = n(), v = {
		role: `option`,
		"aria-disabled": s || void 0,
		"aria-selected": t.selectionManager.selectionMode === `none` ? void 0 : l,
		"aria-label": e[`aria-label`],
		"aria-labelledby": m,
		"aria-describedby": h
	}, b = t.collection.getItem(i);
	if (p) {
		let e = Number(b?.index);
		v[`aria-posinset`] = Number.isNaN(e) ? void 0 : e + 1, v[`aria-setsize`] = A(t.collection);
	}
	let S = o?.onAction ? () => o?.onAction?.(i) : void 0, w = Z(t, i), { itemProps: T, isPressed: E, isFocused: D, hasAction: O, allowsSelection: k } = C({
		selectionManager: t.selectionManager,
		key: i,
		ref: r,
		shouldSelectOnPressUp: u,
		allowsDifferentPressOrigin: u && d,
		isVirtualized: p,
		shouldUseVirtualFocus: f,
		isDisabled: s,
		onAction: S || b?.props?.onAction ? x(b?.props?.onAction, S) : void 0,
		linkBehavior: o?.linkBehavior,
		UNSTABLE_itemBehavior: o?.UNSTABLE_itemBehavior,
		id: w
	}), { hoverProps: j } = c({
		isDisabled: s || !d,
		onHoverStart() {
			_() || (t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(i));
		}
	}), M = a(b?.props);
	delete M.id;
	let N = y(b?.props);
	return {
		optionProps: {
			...v,
			...g(M, T, j, N),
			id: w
		},
		labelProps: { id: m },
		descriptionProps: { id: h },
		isFocused: D,
		isFocusVisible: D && t.selectionManager.isFocused && _(),
		isSelected: l,
		isDisabled: s,
		isPressed: E,
		allowsSelection: k,
		hasAction: O
	};
}
function se(e) {
	let { heading: t, "aria-label": n } = e, r = v();
	return {
		itemProps: { role: `presentation` },
		headingProps: t ? {
			id: r,
			role: `presentation`,
			onMouseDown: (e) => {
				e.preventDefault();
			}
		} : {},
		groupProps: {
			role: `group`,
			"aria-label": n,
			"aria-labelledby": t ? r : void 0
		}
	};
}
var Q = (0, W.createContext)(null), $ = (0, W.createContext)(null), ce = (0, W.forwardRef)(function(e, t) {
	[e, t] = o(e, t, Q);
	let n = (0, W.useContext)($);
	return n ? W.createElement(ue, {
		state: n,
		props: e,
		listBoxRef: t
	}) : W.createElement(z, { content: W.createElement(L, e) }, (n) => W.createElement(le, {
		props: e,
		listBoxRef: t,
		collection: n
	}));
});
function le({ props: e, listBoxRef: t, collection: n }) {
	e = {
		...e,
		collection: n,
		children: null,
		items: null
	};
	let { layoutDelegate: r } = (0, W.useContext)(w), i = U({
		...e,
		layoutDelegate: r
	});
	return W.createElement(ue, {
		state: i,
		props: e,
		listBoxRef: t
	});
}
function ue({ state: e, props: n, listBoxRef: r }) {
	[n, r] = o(n, r, N);
	let { dragAndDropHooks: i, layout: s = `stack`, orientation: c = `vertical`, filter: f } = n, p = re(e, f), { collection: m, selectionManager: h } = p, _ = !!i?.useDraggableCollectionState, v = !!i?.useDroppableCollectionState, { direction: y } = t(), { disabledBehavior: x, disabledKeys: S } = h, C = k({
		usage: `search`,
		sensitivity: `base`
	}), { isVirtualized: E, layoutDelegate: O, dropTargetDelegate: A, CollectionRoot: j } = (0, W.useContext)(w), M = (0, W.useMemo)(() => n.keyboardDelegate || new D({
		collection: m,
		collator: C,
		ref: r,
		disabledKeys: S,
		disabledBehavior: x,
		layout: s,
		orientation: c,
		direction: y,
		layoutDelegate: O
	}), [
		m,
		C,
		r,
		x,
		S,
		c,
		y,
		n.keyboardDelegate,
		s,
		O
	]), { listBoxProps: P } = ae({
		...n,
		shouldSelectOnPressUp: _ || n.shouldSelectOnPressUp,
		keyboardDelegate: M,
		isVirtualized: E
	}, p, r);
	(0, W.useRef)(_), (0, W.useRef)(v), (0, W.useEffect)(() => {}, [_, v]);
	let F, I, L, R = !1, z = null, B = (0, W.useRef)(null);
	if (_ && i) {
		F = i.useDraggableCollectionState({
			collection: m,
			selectionManager: h,
			preview: i.renderDragPreview ? B : void 0
		}), i.useDraggableCollection({}, F, r);
		let e = i.DragPreview;
		z = i.renderDragPreview ? W.createElement(e, { ref: B }, i.renderDragPreview) : null;
	}
	if (v && i) {
		I = i.useDroppableCollectionState({
			collection: m,
			selectionManager: h
		});
		let e = i.dropTargetDelegate || A || new i.ListDropTargetDelegate(m, r, {
			orientation: c,
			layout: s,
			direction: y
		});
		L = i.useDroppableCollection({
			keyboardDelegate: M,
			dropTargetDelegate: e
		}, I, r), R = I.isDropTarget({ type: `root` });
	}
	let { focusProps: V, isFocused: H, isFocusVisible: U } = l(), q = p.collection.size === 0, X = {
		isDropTarget: R,
		isEmpty: q,
		isFocused: H,
		isFocusVisible: U,
		layout: n.layout || `stack`,
		orientation: c,
		state: p
	}, ie = u({
		...n,
		children: void 0,
		defaultClassName: `react-aria-ListBox`,
		values: X
	}), Z = null;
	q && n.renderEmptyState && (Z = W.createElement(`div`, {
		role: `option`,
		style: { display: `contents` }
	}, n.renderEmptyState(X)));
	let oe = a(n, { global: !0 });
	return W.createElement(te, null, W.createElement(b.div, {
		...g(oe, ie, P, V, L?.collectionProps),
		ref: r,
		slot: n.slot || void 0,
		onScroll: n.onScroll,
		"data-drop-target": R || void 0,
		"data-empty": q || void 0,
		"data-focused": H || void 0,
		"data-focus-visible": U || void 0,
		"data-layout": n.layout || `stack`,
		"data-orientation": c
	}, W.createElement(d, { values: [
		[Q, n],
		[$, p],
		[G, {
			dragAndDropHooks: i,
			dragState: F,
			dropState: I
		}],
		[ne, { elementType: `div` }],
		[K, { render: me }],
		[T, {
			name: `ListBoxSection`,
			render: de
		}]
	] }, W.createElement(ee, null, W.createElement(j, {
		collection: m,
		scrollRef: r,
		persistedKeys: Y(h, i, I),
		renderDropIndicator: J(i, I)
	}))), Z, z));
}
function de(e, t, n, r = `react-aria-ListBoxSection`) {
	let i = (0, W.useContext)($), { dragAndDropHooks: o, dropState: s } = (0, W.useContext)(G), { CollectionBranch: c } = (0, W.useContext)(w), [l, d] = f(), { headingProps: p, groupProps: m } = se({
		heading: d,
		"aria-label": e[`aria-label`] ?? void 0
	}), h = u({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		values: void 0
	}), _ = a(e, { global: !0 });
	return delete _.id, W.createElement(b.section, {
		...g(_, h, m),
		ref: t
	}, W.createElement(O.Provider, { value: {
		...p,
		ref: l
	} }, W.createElement(c, {
		collection: i.collection,
		parent: n,
		renderDropIndicator: J(o, s)
	})));
}
var fe = B(V, de), pe = H(I, function(e, t, n) {
	let r = m(t), i = (0, W.useContext)($), { dragAndDropHooks: o, dragState: l, dropState: f } = (0, W.useContext)(G), _ = l && !(l.isDisabled || l.selectionManager.isDisabled(n.key)), { optionProps: v, labelProps: y, descriptionProps: x, ...S } = oe({
		key: n.key,
		"aria-label": e?.[`aria-label`]
	}, i, r), { hoverProps: C, isHovered: w } = c({
		isDisabled: !S.allowsSelection && !S.hasAction && !_,
		onHoverStart: n.props.onHoverStart,
		onHoverChange: n.props.onHoverChange,
		onHoverEnd: n.props.onHoverEnd
	}), { keyboardProps: T } = p(e), { focusProps: E } = h(e), D = null;
	l && o && (D = o.useDraggableItem({
		key: n.key,
		hasAction: S.hasAction
	}, l));
	let O = null;
	f && o && (O = o.useDroppableItem({ target: {
		type: `item`,
		key: n.key,
		dropPosition: `on`
	} }, f, r));
	let k = l && l.isDragging(n.key), A = u({
		...e,
		id: void 0,
		children: e.children,
		defaultClassName: `react-aria-ListBoxItem`,
		values: {
			...S,
			isHovered: w,
			selectionMode: i.selectionManager.selectionMode,
			selectionBehavior: i.selectionManager.selectionBehavior,
			allowsDragging: !!l,
			isDragging: k,
			isDropTarget: O?.isDropTarget
		}
	});
	(0, W.useEffect)(() => {
		n.textValue;
	}, [n.textValue]);
	let j = e.href ? b.a : b.div, M = a(e, { global: !0 });
	return delete M.id, delete M.onClick, e.href && v.tabIndex == null && (v.tabIndex = -1), W.createElement(j, {
		...g(M, A, v, C, T, E, D?.dragProps, O?.dropProps),
		ref: r,
		"data-allows-dragging": !!l || void 0,
		"data-selected": S.isSelected || void 0,
		"data-disabled": S.isDisabled || void 0,
		"data-hovered": w || void 0,
		"data-focused": S.isFocused || void 0,
		"data-focus-visible": S.isFocusVisible || void 0,
		"data-pressed": S.isPressed || void 0,
		"data-dragging": k || void 0,
		"data-drop-target": O?.isDropTarget || void 0,
		"data-selection-mode": i.selectionManager.selectionMode === `none` ? void 0 : i.selectionManager.selectionMode
	}, W.createElement(d, { values: [[F, { slots: {
		[s]: y,
		label: y,
		description: x
	} }], [P, { isSelected: S.isSelected }]] }, A.children));
});
function me(e, t) {
	t = m(t);
	let { dragAndDropHooks: n, dropState: r } = (0, W.useContext)(G), { dropIndicatorProps: i, isHidden: a, isDropTarget: o } = n.useDropIndicator(e, r, t);
	return a ? null : W.createElement(ge, {
		...e,
		dropIndicatorProps: i,
		isDropTarget: o,
		ref: t
	});
}
function he(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, ...i } = e, a = u({
		...i,
		defaultClassName: `react-aria-DropIndicator`,
		values: { isDropTarget: r }
	});
	return W.createElement(W.Fragment, null, W.createElement(b.div, {
		...n,
		...a,
		role: `option`,
		ref: t,
		"data-drop-target": r || void 0
	}));
}
var ge = (0, W.forwardRef)(he);
H(R, function(e, t, n) {
	let r = (0, W.useContext)($), { isLoading: i, onLoadMore: o, scrollOffset: s, ...c } = e, l = (0, W.useRef)(null), d = (0, W.useMemo)(() => ({
		onLoadMore: o,
		collection: r?.collection,
		sentinelRef: l,
		scrollOffset: s
	}), [
		o,
		s,
		r?.collection
	]);
	M(d, l);
	let f = u({
		...c,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-ListBoxLoadingIndicator`,
		values: void 0
	});
	return W.createElement(W.Fragment, null, W.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: S(!0)
	}, W.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: l,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), i && f.children && W.createElement(W.Fragment, null, W.createElement(b.div, {
		...g(a(e, { global: !0 }), { tabIndex: -1 }),
		...f,
		role: `option`,
		ref: t
	}, f.children)));
});
export { fe as a, q as c, Y as d, K as f, pe as i, J as l, $ as n, X as o, Q as r, Z as s, ce as t, G as u };
