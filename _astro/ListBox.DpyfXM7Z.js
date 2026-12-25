import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $, $t as F, A as ie, F as i, H as D, Ht as o, Kt as z, N, P, Ut as u, Vt as d, Wt as f, X, Xt as m, Z, Zt as g, ct as _, en as w, ft as y, qt as b, rn as T } from "./useOverflow.B66oVrUV.js";
import { i as S, l, v, x } from "./useCollection.B72urF6F.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { a, c, i as k, n as ee, r as A, t as j } from "./useLoadMoreSentinel.BjxyiktT.js";
import { r as M } from "./Autocomplete.CTpFc7fG.js";
import { c as O, n as C, s as te } from "./FocusScope.DUyiifMt.js";
import { n as ne } from "./Separator.CpJxPjZ4.js";
import { n as re } from "./Text.h36NFjvb.js";
import { f as n, i as I, l as r, n as L, r as R, s, t as B } from "./CollectionBuilder.mMqKSd6C.js";
import { n as ae, t as V } from "./useListState.BlvwJQnC.js";
var H = e(t(), 1), U = H.createContext({}), W = H.createContext(null), G = H.forwardRef(function(e, t) {
	let { render: n } = H.useContext(W);
	return H.createElement(H.Fragment, null, n(e, t));
});
function K(e, t) {
	let n = e?.renderDropIndicator, r = e?.isVirtualDragging?.(), i = H.useCallback((e) => {
		if (r || t?.isDropTarget(e)) return n ? n(e) : H.createElement(G, { target: e });
	}, [
		t?.target,
		r,
		n
	]);
	return e?.useDropIndicator ? i : void 0;
}
function oe(e, t, n) {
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
	return H.useMemo(() => new Set([r, i].filter((e) => e != null)), [r, i]);
}
var q = new WeakMap();
function J(e, t) {
	let n = q.get(e);
	if (!n) throw Error(`Unknown list`);
	return `${n.id}-option-${function(e) {
		return typeof e == `string` ? e.replace(/\s*/g, ``) : `` + e;
	}(t)}`;
}
var Y = H.createContext(null), p = H.createContext(null), h = H.forwardRef(function(e, t) {
	[e, t] = o(e, t, Y);
	let n = H.useContext(p);
	return n ? H.createElement(E, {
		state: n,
		props: e,
		listBoxRef: t
	}) : H.createElement(L, { content: H.createElement(I, e) }, (n) => H.createElement(Q, {
		props: e,
		listBoxRef: t,
		collection: n
	}));
});
function Q({ props: e, listBoxRef: t, collection: n }) {
	e = {
		...e,
		collection: n,
		children: null,
		items: null
	};
	let { layoutDelegate: r } = H.useContext(v), i = V({
		...e,
		layoutDelegate: r
	});
	return H.createElement(E, {
		state: i,
		props: e,
		listBoxRef: t
	});
}
function E({ state: e, props: t, listBoxRef: n }) {
	[t, n] = o(t, n, M);
	let { dragAndDropHooks: r, layout: z = `stack`, orientation: N = `vertical`, filter: f } = t, X = ae(e, f), { collection: m, selectionManager: Z } = X, _ = !!r?.useDraggableCollectionState, y = !!r?.useDroppableCollectionState, { direction: T } = $(), { disabledBehavior: S, disabledKeys: l } = Z, c = k({
		usage: `search`,
		sensitivity: `base`
	}), { isVirtualized: ee, layoutDelegate: j, dropTargetDelegate: te, CollectionRoot: re } = H.useContext(v), F = H.useMemo(() => t.keyboardDelegate || new a({
		collection: m,
		collator: c,
		ref: n,
		disabledKeys: l,
		disabledBehavior: S,
		layout: z,
		orientation: N,
		direction: T,
		layoutDelegate: j
	}), [
		m,
		c,
		n,
		S,
		l,
		N,
		T,
		t.keyboardDelegate,
		z,
		j
	]), { listBoxProps: I } = function(e, t, n) {
		let r = D(e, { labelable: !0 }), o = e.selectionBehavior || `toggle`, z = e.orientation || `vertical`, N = e.linkBehavior || (o === `replace` ? `action` : `override`);
		o === `toggle` && N === `action` && (N = `override`);
		let { listProps: P } = A({
			...e,
			ref: n,
			selectionManager: t.selectionManager,
			collection: t.collection,
			disabledKeys: t.disabledKeys,
			linkBehavior: N
		}), { focusWithinProps: u } = i({
			onFocusWithin: e.onFocus,
			onBlurWithin: e.onBlur,
			onFocusWithinChange: e.onFocusChange
		}), d = w(e.id);
		q.set(t, {
			id: d,
			shouldUseVirtualFocus: e.shouldUseVirtualFocus,
			shouldSelectOnPressUp: e.shouldSelectOnPressUp,
			shouldFocusOnHover: e.shouldFocusOnHover,
			isVirtualized: e.isVirtualized,
			onAction: e.onAction,
			linkBehavior: N,
			UNSTABLE_itemBehavior: e.UNSTABLE_itemBehavior
		});
		let { labelProps: f, fieldProps: X } = ie({
			...e,
			id: d,
			labelElementType: `span`
		});
		return {
			labelProps: f,
			listBoxProps: g(r, u, t.selectionManager.selectionMode === `multiple` ? { "aria-multiselectable": `true` } : {}, {
				role: `listbox`,
				"aria-orientation": z,
				...g(X, P)
			})
		};
	}({
		...t,
		shouldSelectOnPressUp: _ || t.shouldSelectOnPressUp,
		keyboardDelegate: F,
		isVirtualized: ee
	}, X, n);
	H.useRef(_), H.useRef(y), H.useEffect(() => {}, [_, y]);
	let L, R, s, B = !1, V = null, G = H.useRef(null);
	if (_ && r) {
		L = r.useDraggableCollectionState({
			collection: m,
			selectionManager: Z,
			preview: r.renderDragPreview ? G : void 0
		}), r.useDraggableCollection({}, L, n);
		let e = r.DragPreview;
		V = r.renderDragPreview ? H.createElement(e, { ref: G }, r.renderDragPreview) : null;
	}
	if (y && r) {
		R = r.useDroppableCollectionState({
			collection: m,
			selectionManager: Z
		});
		let e = r.dropTargetDelegate || te || new r.ListDropTargetDelegate(m, n, {
			orientation: N,
			layout: z,
			direction: T
		});
		s = r.useDroppableCollection({
			keyboardDelegate: F,
			dropTargetDelegate: e
		}, R, n), B = R.isDropTarget({ type: `root` });
	}
	let { focusProps: J, isFocused: h, isFocusVisible: Q } = P(), E = X.collection.size === 0, ce = {
		isDropTarget: B,
		isEmpty: E,
		isFocused: h,
		isFocusVisible: Q,
		layout: t.layout || `stack`,
		orientation: N,
		state: X
	}, le = u({
		...t,
		children: void 0,
		defaultClassName: `react-aria-ListBox`,
		values: ce
	}), de = null;
	E && t.renderEmptyState && (de = H.createElement(`div`, {
		role: `option`,
		style: { display: `contents` }
	}, t.renderEmptyState(ce)));
	let et = D(t, { global: !0 });
	return H.createElement(C, null, H.createElement(b.div, {
		...g(et, le, I, J, s?.collectionProps),
		ref: n,
		slot: t.slot || void 0,
		onScroll: t.onScroll,
		"data-drop-target": B || void 0,
		"data-empty": E || void 0,
		"data-focused": h || void 0,
		"data-focus-visible": Q || void 0,
		"data-layout": t.layout || `stack`,
		"data-orientation": N
	}, H.createElement(d, { values: [
		[Y, t],
		[p, X],
		[U, {
			dragAndDropHooks: r,
			dragState: L,
			dropState: R
		}],
		[ne, { elementType: `div` }],
		[W, { render: ue }],
		[x, {
			name: `ListBoxSection`,
			render: se
		}]
	] }, H.createElement(O, null, H.createElement(re, {
		collection: m,
		scrollRef: n,
		persistedKeys: oe(Z, r, R),
		renderDropIndicator: K(r, R)
	}))), de, V));
}
function se(e, t, n, r = `react-aria-ListBoxSection`) {
	let i = H.useContext(p), { dragAndDropHooks: o, dropState: z } = H.useContext(U), { CollectionBranch: N } = H.useContext(v), [P, d] = f(), { headingProps: X, groupProps: m } = function(e) {
		let { heading: t, "aria-label": n } = e, r = w();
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
	}({
		heading: d,
		"aria-label": e[`aria-label`] ?? void 0
	}), Z = u({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		values: void 0
	}), _ = D(e, { global: !0 });
	return delete _.id, H.createElement(b.section, {
		...g(_, Z, m),
		ref: t
	}, H.createElement(c.Provider, { value: {
		...X,
		ref: P
	} }, H.createElement(N, {
		collection: i.collection,
		parent: n,
		renderDropIndicator: K(o, z)
	})));
}
var ce = R(s, se), le = B(n, function(e, t, n) {
	let r = m(t), i = H.useContext(p), { dragAndDropHooks: o, dragState: P, dropState: f } = H.useContext(U), w = P && !(P.isDisabled || P.selectionManager.isDisabled(n.key)), { optionProps: S, labelProps: v, descriptionProps: x, ...$ } = function(e, t, n) {
		let { key: r } = e, i = q.get(t), o = e.isDisabled ?? t.selectionManager.isDisabled(r), z = e.isSelected ?? t.selectionManager.isSelected(r), P = e.shouldSelectOnPressUp ?? i?.shouldSelectOnPressUp, u = e.shouldFocusOnHover ?? i?.shouldFocusOnHover, d = e.shouldUseVirtualFocus ?? i?.shouldUseVirtualFocus, f = e.isVirtualized ?? i?.isVirtualized, X = F(), m = F(), Z = {
			role: `option`,
			"aria-disabled": o || void 0,
			"aria-selected": t.selectionManager.selectionMode === `none` ? void 0 : z,
			"aria-label": e[`aria-label`],
			"aria-labelledby": X,
			"aria-describedby": m
		}, w = t.collection.getItem(r);
		if (f) {
			let e = Number(w?.index);
			Z[`aria-posinset`] = Number.isNaN(e) ? void 0 : e + 1, Z[`aria-setsize`] = ee(t.collection);
		}
		let b = i?.onAction ? () => i?.onAction?.(r) : void 0, S = J(t, r), { itemProps: v, isPressed: x, isFocused: $, hasAction: a, allowsSelection: c } = l({
			selectionManager: t.selectionManager,
			key: r,
			ref: n,
			shouldSelectOnPressUp: P,
			allowsDifferentPressOrigin: P && u,
			isVirtualized: f,
			shouldUseVirtualFocus: d,
			isDisabled: o,
			onAction: b || w?.props?.onAction ? T(w?.props?.onAction, b) : void 0,
			linkBehavior: i?.linkBehavior,
			UNSTABLE_itemBehavior: i?.UNSTABLE_itemBehavior,
			id: S
		}), { hoverProps: k } = N({
			isDisabled: o || !u,
			onHoverStart() {
				_() || (t.selectionManager.setFocused(!0), t.selectionManager.setFocusedKey(r));
			}
		}), A = D(w?.props);
		delete A.id;
		let j = y(w?.props);
		return {
			optionProps: {
				...Z,
				...g(A, v, k, j),
				id: S
			},
			labelProps: { id: X },
			descriptionProps: { id: m },
			isFocused: $,
			isFocusVisible: $ && t.selectionManager.isFocused && _(),
			isSelected: z,
			isDisabled: o,
			isPressed: x,
			allowsSelection: c,
			hasAction: a
		};
	}({
		key: n.key,
		"aria-label": e?.[`aria-label`]
	}, i, r), { hoverProps: a, isHovered: c } = N({
		isDisabled: !$.allowsSelection && !$.hasAction && !w,
		onHoverStart: n.props.onHoverStart,
		onHoverChange: n.props.onHoverChange,
		onHoverEnd: n.props.onHoverEnd
	}), { keyboardProps: k } = X(e), { focusProps: A } = Z(e), j = null;
	P && o && (j = o.useDraggableItem({
		key: n.key,
		hasAction: $.hasAction
	}, P));
	let M = null;
	f && o && (M = o.useDroppableItem({ target: {
		type: `item`,
		key: n.key,
		dropPosition: `on`
	} }, f, r));
	let O = P && P.isDragging(n.key), C = u({
		...e,
		id: void 0,
		children: e.children,
		defaultClassName: `react-aria-ListBoxItem`,
		values: {
			...$,
			isHovered: c,
			selectionMode: i.selectionManager.selectionMode,
			selectionBehavior: i.selectionManager.selectionBehavior,
			allowsDragging: !!P,
			isDragging: O,
			isDropTarget: M?.isDropTarget
		}
	});
	H.useEffect(() => {
		n.textValue;
	}, [n.textValue]);
	let ne = e.href ? b.a : b.div, I = D(e, { global: !0 });
	return delete I.id, delete I.onClick, e.href && S.tabIndex == null && (S.tabIndex = -1), H.createElement(ne, {
		...g(I, C, S, a, k, A, j?.dragProps, M?.dropProps),
		ref: r,
		"data-allows-dragging": !!P || void 0,
		"data-selected": $.isSelected || void 0,
		"data-disabled": $.isDisabled || void 0,
		"data-hovered": c || void 0,
		"data-focused": $.isFocused || void 0,
		"data-focus-visible": $.isFocusVisible || void 0,
		"data-pressed": $.isPressed || void 0,
		"data-dragging": O || void 0,
		"data-drop-target": M?.isDropTarget || void 0,
		"data-selection-mode": i.selectionManager.selectionMode === `none` ? void 0 : i.selectionManager.selectionMode
	}, H.createElement(d, { values: [[re, { slots: {
		[z]: v,
		label: v,
		description: x
	} }], [te, { isSelected: $.isSelected }]] }, C.children));
});
function ue(e, t) {
	t = m(t);
	let { dragAndDropHooks: n, dropState: r } = H.useContext(U), { dropIndicatorProps: i, isHidden: D, isDropTarget: o } = n.useDropIndicator(e, r, t);
	return D ? null : H.createElement(de, {
		...e,
		dropIndicatorProps: i,
		isDropTarget: o,
		ref: t
	});
}
var de = H.forwardRef(function(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, ...i } = e, D = u({
		...i,
		defaultClassName: `react-aria-DropIndicator`,
		values: { isDropTarget: r }
	});
	return H.createElement(H.Fragment, null, H.createElement(b.div, {
		...n,
		...D,
		role: `option`,
		ref: t,
		"data-drop-target": r || void 0
	}));
});
B(r, function(e, t, n) {
	let r = H.useContext(p), { isLoading: i, onLoadMore: o, scrollOffset: z, ...N } = e, P = H.useRef(null), d = H.useMemo(() => ({
		onLoadMore: o,
		collection: r?.collection,
		sentinelRef: P,
		scrollOffset: z
	}), [
		o,
		z,
		r?.collection
	]);
	j(d, P);
	let f = u({
		...N,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-ListBoxLoadingIndicator`,
		values: void 0
	});
	return H.createElement(H.Fragment, null, H.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: S(!0)
	}, H.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: P,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), i && f.children && H.createElement(H.Fragment, null, H.createElement(b.div, {
		...g(D(e, { global: !0 }), { tabIndex: -1 }),
		...f,
		role: `option`,
		ref: t
	}, f.children)));
});
export { ce as a, G as c, oe as d, W as f, le as i, K as l, p as n, q as o, Y as r, J as s, h as t, U as u };
