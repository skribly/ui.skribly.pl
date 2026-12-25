import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $, H, Ht as F, Kt as g, N, P, Ut as T, Vt as w, Xt as h, Zt as S, en as p, qt as y, v } from "./useOverflow.B66oVrUV.js";
import { a as ee, o } from "./Checkbox.Dzyh568_.js";
import { b, i, v as _ } from "./useCollection.B72urF6F.js";
import { d, f, l, n as x, u } from "./ListBox.DpyfXM7Z.js";
import { n as te, r as C } from "./Autocomplete.CTpFc7fG.js";
import { c, n as ne, s } from "./FocusScope.DUyiifMt.js";
import { n as E } from "./Text.h36NFjvb.js";
import { a, n as re, o as O, t as k } from "./useGridListItem.CJYvIurN.js";
import { n as A } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { f as t, i as M, l as n, n as m, t as r } from "./CollectionBuilder.mMqKSd6C.js";
import { a as I, i as L, t as R } from "./useLoadMoreSentinel.BjxyiktT.js";
import { n as z, t as B } from "./useListState.BlvwJQnC.js";
import { n as V } from "./react-dom.D67QX-DD.js";
import { n as D } from "./VisuallyHidden.BbnccEVX.js";
function U(e, t) {
	let { key: n } = e, r = t.selectionManager, g = p(), N = !t.selectionManager.canSelectItem(n), P = t.selectionManager.isSelected(n);
	return { checkboxProps: {
		id: g,
		"aria-label": A(function(e) {
			return e && e.__esModule ? e.default : e;
		}(a), `@react-aria/grid`).format(`select`),
		isSelected: P,
		isDisabled: N,
		onChange: () => r.toggleSelection(n)
	} };
}
function W(e, t) {
	let { key: n } = e, { checkboxProps: r } = U(e, t);
	return { checkboxProps: {
		...r,
		"aria-labelledby": `${r.id} ${O(t, n)}`
	} };
}
var G = e(V(), 1), K = G.createContext(null), q = G.forwardRef(function(e, t) {
	return [e, t] = F(e, t, K), G.createElement(m, { content: G.createElement(M, e) }, (n) => G.createElement(J, {
		props: e,
		collection: n,
		gridListRef: t
	}));
});
function J({ props: e, collection: t, gridListRef: n }) {
	[e, n] = F(e, n, C);
	let { shouldUseVirtualFocus: r, filter: g, disallowTypeAhead: N, UNSTABLE_focusOnEntry: h, ...p } = e, { dragAndDropHooks: v, keyboardNavigationBehavior: ee = `arrow`, layout: o = `stack`, orientation: b = `vertical` } = e, { CollectionRoot: i, isVirtualized: te, layoutDelegate: s, dropTargetDelegate: E } = G.useContext(_), a = B({
		...p,
		collection: t,
		children: void 0,
		layoutDelegate: s
	}), O = z(a, g), k = L({
		usage: `search`,
		sensitivity: `base`
	}), { disabledBehavior: A, disabledKeys: M } = O.selectionManager, { direction: m } = $(), R = G.useMemo(() => new I({
		collection: O.collection,
		collator: k,
		ref: n,
		disabledKeys: M,
		disabledBehavior: A,
		layoutDelegate: s,
		layout: o,
		orientation: b,
		direction: m
	}), [
		O.collection,
		n,
		o,
		b,
		M,
		A,
		s,
		k,
		m
	]), { gridProps: V } = re({
		...p,
		keyboardDelegate: R,
		keyboardNavigationBehavior: o === `grid` ? `tab` : ee,
		isVirtualized: te,
		shouldSelectOnPressUp: e.shouldSelectOnPressUp,
		disallowTypeAhead: N,
		UNSTABLE_focusOnEntry: h
	}, O, n), D = O.selectionManager, U = !!v?.useDraggableCollectionState, W = !!v?.useDroppableCollectionState;
	G.useRef(U), G.useRef(W), G.useEffect(() => {}, [U, W]);
	let K, q, J, Y = !1, X = null, Z = G.useRef(null);
	if (U && v) {
		K = v.useDraggableCollectionState({
			collection: O.collection,
			selectionManager: D,
			preview: v.renderDragPreview ? Z : void 0
		}), v.useDraggableCollection({}, K, n);
		let e = v.DragPreview;
		X = v.renderDragPreview ? G.createElement(e, { ref: Z }, v.renderDragPreview) : null;
	}
	if (W && v) {
		q = v.useDroppableCollectionState({
			collection: O.collection,
			selectionManager: D
		});
		let e = v.dropTargetDelegate || E || new v.ListDropTargetDelegate(t, n, {
			layout: o,
			direction: m,
			orientation: b
		});
		J = v.useDroppableCollection({
			keyboardDelegate: R,
			dropTargetDelegate: e
		}, q, n), Y = q.isDropTarget({ type: `root` });
	}
	let { focusProps: oe, isFocused: Q, isFocusVisible: se } = P(), j = O.collection.size === 0, ce = {
		isDropTarget: Y,
		orientation: b,
		isEmpty: j,
		isFocused: Q,
		isFocusVisible: se,
		layout: o,
		state: O
	}, le = T({
		...e,
		children: void 0,
		defaultClassName: `react-aria-GridList`,
		values: ce
	}), ue = null;
	if (j && e.renderEmptyState) {
		let t = e.renderEmptyState(ce);
		ue = G.createElement(`div`, {
			role: `row`,
			"aria-rowindex": 1,
			style: { display: `contents` }
		}, G.createElement(`div`, {
			role: `gridcell`,
			style: { display: `contents` }
		}, t));
	}
	let de = H(e, { global: !0 });
	return G.createElement(ne, null, G.createElement(y.div, {
		...S(de, le, V, oe, J?.collectionProps, null),
		ref: n,
		slot: e.slot || void 0,
		onScroll: e.onScroll,
		"data-drop-target": Y || void 0,
		"data-empty": j || void 0,
		"data-focused": Q || void 0,
		"data-focus-visible": se || void 0,
		"data-layout": o,
		"data-orientation": b
	}, G.createElement(w, { values: [
		[x, O],
		[u, {
			dragAndDropHooks: v,
			dragState: K,
			dropState: q
		}],
		[f, { render: ie }]
	] }, W && G.createElement(ae, null), G.createElement(c, null, G.createElement(i, {
		collection: O.collection,
		scrollRef: n,
		persistedKeys: d(D, v, q),
		renderDropIndicator: l(v, q)
	}))), ue, X));
}
var Y = r(t, function(e, t, n) {
	let r = G.useContext(x), { dragAndDropHooks: p, dragState: i, dropState: d } = G.useContext(u), f = h(t), { isVirtualized: l } = G.useContext(_), c = i && !(i.isDisabled || i.selectionManager.isDisabled(n.key)), { rowProps: ne, gridCellProps: a, descriptionProps: re, ...O } = k({
		node: n,
		shouldSelectOnPressUp: !!i,
		isVirtualized: l,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, r, f), { hoverProps: A, isHovered: $ } = N({
		isDisabled: !O.allowsSelection && !O.hasAction && !c,
		onHoverStart: n.props.onHoverStart,
		onHoverChange: n.props.onHoverChange,
		onHoverEnd: n.props.onHoverEnd
	}), { isFocusVisible: M, focusProps: m } = P(), { isFocusVisible: F, focusProps: I } = P({ within: !0 }), { checkboxProps: L } = W({ key: n.key }, r), R = r.selectionManager.disabledBehavior === `all` && O.isDisabled ? { isDisabled: !0 } : {}, z = null;
	i && p && (z = p.useDraggableItem({
		key: n.key,
		hasDragButton: !0
	}, i));
	let B = null, V = G.useRef(null), { visuallyHiddenProps: U } = D();
	d && p && (B = p.useDropIndicator({ target: {
		type: `item`,
		key: n.key,
		dropPosition: `on`
	} }, d, V));
	let K = i && i.isDragging(n.key), q = T({
		...e,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-GridListItem`,
		values: {
			...O,
			isHovered: $,
			isFocusVisible: M,
			isFocusVisibleWithin: F,
			selectionMode: r.selectionManager.selectionMode,
			selectionBehavior: r.selectionManager.selectionBehavior,
			allowsDragging: !!i,
			isDragging: K,
			isDropTarget: B?.isDropTarget,
			id: n.key,
			state: r
		}
	}), J = G.useRef(null);
	G.useEffect(() => {
		i && !J.current && console.warn(`Draggable items in a GridList must contain a <Button slot="drag"> element so that keyboard and screen reader users can drag them.`);
	}, []), G.useEffect(() => {
		n.textValue;
	}, [n.textValue]);
	let Y = H(e, { global: !0 });
	return delete Y.id, delete Y.onClick, G.createElement(G.Fragment, null, B && !B.isHidden && G.createElement(`div`, {
		role: `row`,
		style: { position: `absolute` }
	}, G.createElement(`div`, { role: `gridcell` }, G.createElement(`div`, {
		role: `button`,
		...U,
		...B?.dropIndicatorProps,
		ref: V
	}))), G.createElement(y.div, {
		...S(Y, q, ne, m, I, A, z?.dragProps),
		ref: f,
		"data-selected": O.isSelected || void 0,
		"data-disabled": O.isDisabled || void 0,
		"data-hovered": $ || void 0,
		"data-focused": O.isFocused || void 0,
		"data-focus-visible": M || void 0,
		"data-focus-visible-within": F || void 0,
		"data-pressed": O.isPressed || void 0,
		"data-allows-dragging": !!i || void 0,
		"data-dragging": K || void 0,
		"data-drop-target": B?.isDropTarget || void 0,
		"data-selection-mode": r.selectionManager.selectionMode === `none` ? void 0 : r.selectionManager.selectionMode
	}, G.createElement(`div`, {
		...a,
		style: { display: `contents` }
	}, G.createElement(w, { values: [
		[ee, { slots: {
			[g]: {},
			selection: L
		} }],
		[o, { slots: {
			[g]: {},
			selection: L
		} }],
		[v, { slots: {
			[g]: R,
			drag: {
				...z?.dragButtonProps,
				ref: J,
				style: { pointerEvents: `none` }
			}
		} }],
		[E, { slots: {
			[g]: {},
			description: re
		} }],
		[_, b],
		[x, null],
		[C, null],
		[te, null],
		[s, { isSelected: O.isSelected }]
	] }, q.children))));
});
function ie(e, t) {
	t = h(t);
	let { dragAndDropHooks: n, dropState: r } = G.useContext(u), g = G.useRef(null), { dropIndicatorProps: N, isHidden: P, isDropTarget: T } = n.useDropIndicator(e, r, g);
	return P ? null : G.createElement(X, {
		...e,
		dropIndicatorProps: N,
		isDropTarget: T,
		buttonRef: g,
		ref: t
	});
}
var X = G.forwardRef(function(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, buttonRef: g, ...N } = e, { visuallyHiddenProps: P } = D(), w = T({
		...N,
		defaultClassName: `react-aria-DropIndicator`,
		values: { isDropTarget: r }
	});
	return G.createElement(y.div, {
		...w,
		role: `row`,
		ref: t,
		"data-drop-target": r || void 0
	}, G.createElement(`div`, { role: `gridcell` }, G.createElement(`div`, {
		...P,
		role: `button`,
		...n,
		ref: g
	}), w.children));
});
function ae() {
	let { dragAndDropHooks: e, dropState: t } = G.useContext(u), n = G.useRef(null), { dropIndicatorProps: r } = e.useDropIndicator({ target: { type: `root` } }, t, n), g = t.isDropTarget({ type: `root` }), { visuallyHiddenProps: N } = D();
	return !g && r[`aria-hidden`] ? null : G.createElement(`div`, {
		role: `row`,
		"aria-hidden": r[`aria-hidden`],
		style: { position: `absolute` }
	}, G.createElement(`div`, { role: `gridcell` }, G.createElement(`div`, {
		role: `button`,
		...N,
		...r,
		ref: n
	})));
}
var Z = r(n, function(e, t, n) {
	let r = G.useContext(x), { isVirtualized: g } = G.useContext(_), { isLoading: N, onLoadMore: P, scrollOffset: w, ...h } = e, S = G.useRef(null), p = G.useMemo(() => ({
		onLoadMore: P,
		collection: r?.collection,
		sentinelRef: S,
		scrollOffset: w
	}), [
		P,
		w,
		S,
		r?.collection
	]);
	R(p, S);
	let v = T({
		...h,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-GridListLoadingIndicator`,
		values: void 0
	});
	return G.createElement(G.Fragment, null, G.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: i(!0)
	}, G.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: S,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), N && v.children && G.createElement(y.div, {
		...v,
		...H(e, { global: !0 }),
		role: `row`,
		ref: t
	}, G.createElement(`div`, {
		"aria-colindex": g ? 1 : void 0,
		role: `gridcell`
	}, v.children)));
});
export { U as a, W as i, q as n, Y as r, Z as t };
