import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, H as n, Ht as r, Kt as i, N as a, P as o, Ut as s, Vt as c, Xt as l, Zt as u, en as d, qt as f, v as p } from "./useOverflow.7j_41BBS.js";
import { a as m, o as h } from "./Checkbox.2tVSRwZE.js";
import { b as g, i as _, v } from "./useCollection.Bt84NdY_.js";
import { d as y, f as b, l as x, n as S, u as C } from "./ListBox.B4StHPdN.js";
import { n as w, r as ee } from "./Autocomplete.CNndoq1L.js";
import { c as te, n as T, s as E } from "./FocusScope.B2Y9HiZ4.js";
import { n as ne } from "./Text.diwsWZcL.js";
import { a as D, n as re, o as O, t as k } from "./useGridListItem.DjiLz4MN.js";
import { n as A } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { f as j, i as M, l as N, n as P, t as F } from "./CollectionBuilder.DeELan4F.js";
import { a as ie, i as I, t as L } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { n as R, t as z } from "./useListState.BwBvl_vl.js";
import { n as B } from "./react-dom.B9zIfLd2.js";
import { n as V } from "./VisuallyHidden.CyBsnN3z.js";
function H(e) {
	return e && e.__esModule ? e.default : e;
}
function U(e, t) {
	let { key: n } = e, r = t.selectionManager, i = d(), a = !t.selectionManager.canSelectItem(n), o = t.selectionManager.isSelected(n);
	return { checkboxProps: {
		id: i,
		"aria-label": A(H(D), `@react-aria/grid`).format(`select`),
		isSelected: o,
		isDisabled: a,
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
var G = e(B(), 1), K = (0, G.createContext)(null), q = (0, G.forwardRef)(function(e, t) {
	return [e, t] = r(e, t, K), G.createElement(P, { content: G.createElement(M, e) }, (n) => G.createElement(J, {
		props: e,
		collection: n,
		gridListRef: t
	}));
});
function J({ props: e, collection: i, gridListRef: a }) {
	[e, a] = r(e, a, ee);
	let { shouldUseVirtualFocus: l, filter: d, disallowTypeAhead: p, UNSTABLE_focusOnEntry: m, ...h } = e, { dragAndDropHooks: g, keyboardNavigationBehavior: _ = `arrow`, layout: w = `stack`, orientation: E = `vertical` } = e, { CollectionRoot: ne, isVirtualized: D, layoutDelegate: O, dropTargetDelegate: k } = (0, G.useContext)(v), A = z({
		...h,
		collection: i,
		children: void 0,
		layoutDelegate: O
	}), j = R(A, d), M = I({
		usage: `search`,
		sensitivity: `base`
	}), { disabledBehavior: N, disabledKeys: P } = j.selectionManager, { direction: F } = t(), L = (0, G.useMemo)(() => new ie({
		collection: j.collection,
		collator: M,
		ref: a,
		disabledKeys: P,
		disabledBehavior: N,
		layoutDelegate: O,
		layout: w,
		orientation: E,
		direction: F
	}), [
		j.collection,
		a,
		w,
		E,
		P,
		N,
		O,
		M,
		F
	]), { gridProps: B } = re({
		...h,
		keyboardDelegate: L,
		keyboardNavigationBehavior: w === `grid` ? `tab` : _,
		isVirtualized: D,
		shouldSelectOnPressUp: e.shouldSelectOnPressUp,
		disallowTypeAhead: p,
		UNSTABLE_focusOnEntry: m
	}, j, a), V = j.selectionManager, H = !!g?.useDraggableCollectionState, U = !!g?.useDroppableCollectionState;
	(0, G.useRef)(H), (0, G.useRef)(U), (0, G.useEffect)(() => {}, [H, U]);
	let W, K, q, J = !1, Y = null, X = (0, G.useRef)(null);
	if (H && g) {
		W = g.useDraggableCollectionState({
			collection: j.collection,
			selectionManager: V,
			preview: g.renderDragPreview ? X : void 0
		}), g.useDraggableCollection({}, W, a);
		let e = g.DragPreview;
		Y = g.renderDragPreview ? G.createElement(e, { ref: X }, g.renderDragPreview) : null;
	}
	if (U && g) {
		K = g.useDroppableCollectionState({
			collection: j.collection,
			selectionManager: V
		});
		let e = g.dropTargetDelegate || k || new g.ListDropTargetDelegate(i, a, {
			layout: w,
			direction: F,
			orientation: E
		});
		q = g.useDroppableCollection({
			keyboardDelegate: L,
			dropTargetDelegate: e
		}, K, a), J = K.isDropTarget({ type: `root` });
	}
	let { focusProps: oe, isFocused: Z, isFocusVisible: Q } = o(), $ = j.collection.size === 0, ce = {
		isDropTarget: J,
		orientation: E,
		isEmpty: $,
		isFocused: Z,
		isFocusVisible: Q,
		layout: w,
		state: j
	}, le = s({
		...e,
		children: void 0,
		defaultClassName: `react-aria-GridList`,
		values: ce
	}), ue = null;
	if ($ && e.renderEmptyState) {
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
	let de = n(e, { global: !0 });
	return G.createElement(T, null, G.createElement(f.div, {
		...u(de, le, B, oe, q?.collectionProps, null),
		ref: a,
		slot: e.slot || void 0,
		onScroll: e.onScroll,
		"data-drop-target": J || void 0,
		"data-empty": $ || void 0,
		"data-focused": Z || void 0,
		"data-focus-visible": Q || void 0,
		"data-layout": w,
		"data-orientation": E
	}, G.createElement(c, { values: [
		[S, j],
		[C, {
			dragAndDropHooks: g,
			dragState: W,
			dropState: K
		}],
		[b, { render: ae }]
	] }, U && G.createElement(se, null), G.createElement(te, null, G.createElement(ne, {
		collection: j.collection,
		scrollRef: a,
		persistedKeys: y(V, g, K),
		renderDropIndicator: x(g, K)
	}))), ue, Y));
}
var Y = F(j, function(e, t, r) {
	let d = (0, G.useContext)(S), { dragAndDropHooks: _, dragState: y, dropState: b } = (0, G.useContext)(C), x = l(t), { isVirtualized: te } = (0, G.useContext)(v), T = y && !(y.isDisabled || y.selectionManager.isDisabled(r.key)), { rowProps: D, gridCellProps: re, descriptionProps: O, ...A } = k({
		node: r,
		shouldSelectOnPressUp: !!y,
		isVirtualized: te,
		focusMode: e.focusMode,
		allowsArrowNavigation: e.allowsArrowNavigation
	}, d, x), { hoverProps: j, isHovered: M } = a({
		isDisabled: !A.allowsSelection && !A.hasAction && !T,
		onHoverStart: r.props.onHoverStart,
		onHoverChange: r.props.onHoverChange,
		onHoverEnd: r.props.onHoverEnd
	}), { isFocusVisible: N, focusProps: P } = o(), { isFocusVisible: F, focusProps: ie } = o({ within: !0 }), { checkboxProps: I } = W({ key: r.key }, d), L = d.selectionManager.disabledBehavior === `all` && A.isDisabled ? { isDisabled: !0 } : {}, R = null;
	y && _ && (R = _.useDraggableItem({
		key: r.key,
		hasDragButton: !0
	}, y));
	let z = null, B = (0, G.useRef)(null), { visuallyHiddenProps: H } = V();
	b && _ && (z = _.useDropIndicator({ target: {
		type: `item`,
		key: r.key,
		dropPosition: `on`
	} }, b, B));
	let U = y && y.isDragging(r.key), K = s({
		...e,
		id: void 0,
		children: r.rendered,
		defaultClassName: `react-aria-GridListItem`,
		values: {
			...A,
			isHovered: M,
			isFocusVisible: N,
			isFocusVisibleWithin: F,
			selectionMode: d.selectionManager.selectionMode,
			selectionBehavior: d.selectionManager.selectionBehavior,
			allowsDragging: !!y,
			isDragging: U,
			isDropTarget: z?.isDropTarget,
			id: r.key,
			state: d
		}
	}), q = (0, G.useRef)(null);
	(0, G.useEffect)(() => {
		y && !q.current && console.warn(`Draggable items in a GridList must contain a <Button slot="drag"> element so that keyboard and screen reader users can drag them.`);
	}, []), (0, G.useEffect)(() => {
		r.textValue;
	}, [r.textValue]);
	let J = n(e, { global: !0 });
	return delete J.id, delete J.onClick, G.createElement(G.Fragment, null, z && !z.isHidden && G.createElement(`div`, {
		role: `row`,
		style: { position: `absolute` }
	}, G.createElement(`div`, { role: `gridcell` }, G.createElement(`div`, {
		role: `button`,
		...H,
		...z?.dropIndicatorProps,
		ref: B
	}))), G.createElement(f.div, {
		...u(J, K, D, P, ie, j, R?.dragProps),
		ref: x,
		"data-selected": A.isSelected || void 0,
		"data-disabled": A.isDisabled || void 0,
		"data-hovered": M || void 0,
		"data-focused": A.isFocused || void 0,
		"data-focus-visible": N || void 0,
		"data-focus-visible-within": F || void 0,
		"data-pressed": A.isPressed || void 0,
		"data-allows-dragging": !!y || void 0,
		"data-dragging": U || void 0,
		"data-drop-target": z?.isDropTarget || void 0,
		"data-selection-mode": d.selectionManager.selectionMode === `none` ? void 0 : d.selectionManager.selectionMode
	}, G.createElement(`div`, {
		...re,
		style: { display: `contents` }
	}, G.createElement(c, { values: [
		[m, { slots: {
			[i]: {},
			selection: I
		} }],
		[h, { slots: {
			[i]: {},
			selection: I
		} }],
		[p, { slots: {
			[i]: L,
			drag: {
				...R?.dragButtonProps,
				ref: q,
				style: { pointerEvents: `none` }
			}
		} }],
		[ne, { slots: {
			[i]: {},
			description: O
		} }],
		[v, g],
		[S, null],
		[ee, null],
		[w, null],
		[E, { isSelected: A.isSelected }]
	] }, K.children))));
});
function ae(e, t) {
	t = l(t);
	let { dragAndDropHooks: n, dropState: r } = (0, G.useContext)(C), i = (0, G.useRef)(null), { dropIndicatorProps: a, isHidden: o, isDropTarget: s } = n.useDropIndicator(e, r, i);
	return o ? null : G.createElement(oe, {
		...e,
		dropIndicatorProps: a,
		isDropTarget: s,
		buttonRef: i,
		ref: t
	});
}
function X(e, t) {
	let { dropIndicatorProps: n, isDropTarget: r, buttonRef: i, ...a } = e, { visuallyHiddenProps: o } = V(), c = s({
		...a,
		defaultClassName: `react-aria-DropIndicator`,
		values: { isDropTarget: r }
	});
	return G.createElement(f.div, {
		...c,
		role: `row`,
		ref: t,
		"data-drop-target": r || void 0
	}, G.createElement(`div`, { role: `gridcell` }, G.createElement(`div`, {
		...o,
		role: `button`,
		...n,
		ref: i
	}), c.children));
}
var oe = (0, G.forwardRef)(X);
function se() {
	let { dragAndDropHooks: e, dropState: t } = (0, G.useContext)(C), n = (0, G.useRef)(null), { dropIndicatorProps: r } = e.useDropIndicator({ target: { type: `root` } }, t, n), i = t.isDropTarget({ type: `root` }), { visuallyHiddenProps: a } = V();
	return !i && r[`aria-hidden`] ? null : G.createElement(`div`, {
		role: `row`,
		"aria-hidden": r[`aria-hidden`],
		style: { position: `absolute` }
	}, G.createElement(`div`, { role: `gridcell` }, G.createElement(`div`, {
		role: `button`,
		...a,
		...r,
		ref: n
	})));
}
var Z = F(N, function(e, t, r) {
	let i = (0, G.useContext)(S), { isVirtualized: a } = (0, G.useContext)(v), { isLoading: o, onLoadMore: c, scrollOffset: l, ...u } = e, d = (0, G.useRef)(null), p = (0, G.useMemo)(() => ({
		onLoadMore: c,
		collection: i?.collection,
		sentinelRef: d,
		scrollOffset: l
	}), [
		c,
		l,
		d,
		i?.collection
	]);
	L(p, d);
	let m = s({
		...u,
		id: void 0,
		children: r.rendered,
		defaultClassName: `react-aria-GridListLoadingIndicator`,
		values: void 0
	});
	return G.createElement(G.Fragment, null, G.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: _(!0)
	}, G.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: d,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), o && m.children && G.createElement(f.div, {
		...m,
		...n(e, { global: !0 }),
		role: `row`,
		ref: t
	}, G.createElement(`div`, {
		"aria-colindex": a ? 1 : void 0,
		role: `gridcell`
	}, m.children)));
});
export { U as a, W as i, q as n, Y as r, Z as t };
