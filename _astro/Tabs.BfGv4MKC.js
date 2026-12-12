import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, H as n, Ht as r, N as i, P as a, U as o, Ut as s, Vt as c, Xt as l, Yt as u, Zt as d, en as f, ft as p, q as m, qt as h, tt as g } from "./useOverflow.7j_41BBS.js";
import { b as _, d as v, i as y, l as b, v as x, y as S } from "./useCollection.Bt84NdY_.js";
import { c as C, s as w } from "./FocusScope.B2Y9HiZ4.js";
import { n as T } from "./react-dom.B9zIfLd2.js";
import { t as E } from "./useHasTabbableChild.DlfTUUCy.js";
import { d as D, i as O, n as k, t as A } from "./CollectionBuilder.DeELan4F.js";
import { t as j } from "./useListState.BwBvl_vl.js";
import { t as M } from "./useControlledState.DijOhE0s.js";
import { n as N, t as P } from "./animation.LM7Lw6Q6.js";
var F = new WeakMap();
function I(e, t, n) {
	return e ? (typeof t == `string` && (t = t.replace(/\s+/g, ``)), `${F.get(e)}-${n}-${t}`) : ``;
}
function L(e, t, r) {
	let { key: i, isDisabled: a, shouldSelectOnPressUp: o } = e, { selectionManager: s, selectedKey: c } = t, l = i === c, u = a || t.isDisabled || t.selectionManager.isDisabled(i), f = t.collection.getItem(i), { itemProps: h, isPressed: g } = b({
		selectionManager: s,
		key: i,
		ref: r,
		isDisabled: u,
		shouldSelectOnPressUp: o ?? f?.props.href != null,
		linkBehavior: `selection`
	}), _ = I(t, i, `tab`), v = I(t, i, `tabpanel`), { tabIndex: y } = h, x = n(f?.props, { labelable: !0 });
	delete x.id;
	let S = p(f?.props), { focusableProps: C } = m({
		...f?.props,
		isDisabled: u
	}, r);
	return {
		tabProps: d(x, C, S, h, {
			id: _,
			"aria-selected": l,
			"aria-disabled": u || void 0,
			"aria-controls": l ? v : void 0,
			tabIndex: u ? void 0 : y,
			role: `tab`
		}),
		isSelected: l,
		isDisabled: u,
		isPressed: g
	};
}
function R(e, t, n) {
	let r = E(n) ? void 0 : 0, i = I(t, e.id ?? t?.selectedKey, `tabpanel`), a = g({
		...e,
		id: i,
		"aria-labelledby": I(t, t?.selectedKey, `tab`)
	});
	return { tabPanelProps: d(a, {
		tabIndex: r,
		role: `tabpanel`,
		"aria-describedby": e[`aria-describedby`],
		"aria-details": e[`aria-details`]
	}) };
}
var z = class {
	constructor(e, t, n, r = new Set()) {
		this.collection = e, this.flipDirection = t === `rtl`, this.disabledKeys = r, this.tabDirection = n === `horizontal`;
	}
	getKeyLeftOf(e) {
		return this.flipDirection ? this.getNextKey(e) : this.getPreviousKey(e);
	}
	getKeyRightOf(e) {
		return this.flipDirection ? this.getPreviousKey(e) : this.getNextKey(e);
	}
	isDisabled(e) {
		return this.disabledKeys.has(e) || !!this.collection.getItem(e)?.props?.isDisabled;
	}
	getFirstKey() {
		let e = this.collection.getFirstKey();
		return e != null && this.isDisabled(e) && (e = this.getNextKey(e)), e;
	}
	getLastKey() {
		let e = this.collection.getLastKey();
		return e != null && this.isDisabled(e) && (e = this.getPreviousKey(e)), e;
	}
	getKeyAbove(e) {
		return this.tabDirection ? null : this.getPreviousKey(e);
	}
	getKeyBelow(e) {
		return this.tabDirection ? null : this.getNextKey(e);
	}
	getNextKey(e) {
		let t = e;
		do
			t = this.collection.getKeyAfter(t), t ??= this.collection.getFirstKey();
		while (t != null && this.isDisabled(t) && t !== e);
		return t;
	}
	getPreviousKey(e) {
		let t = e;
		do
			t = this.collection.getKeyBefore(t), t ??= this.collection.getLastKey();
		while (t != null && this.isDisabled(t) && t !== e);
		return t;
	}
}, B = e(T(), 1);
function V(e, n, r) {
	let { orientation: i = `horizontal`, keyboardActivation: a = `automatic` } = e, { collection: o, selectionManager: s, disabledKeys: c } = n, { direction: l } = t(), u = (0, B.useMemo)(() => new z(o, l, i, c), [
		o,
		c,
		i,
		l
	]), { collectionProps: p } = v({
		ref: r,
		selectionManager: s,
		keyboardDelegate: u,
		selectOnFocus: a === `automatic`,
		disallowEmptySelection: !0,
		scrollRef: r,
		linkBehavior: `selection`
	}), m = f();
	F.set(n, m);
	let h = g({
		...e,
		id: m
	});
	return { tabListProps: {
		...d(p, h),
		role: `tablist`,
		"aria-orientation": i,
		tabIndex: void 0
	} };
}
function H(e) {
	let [t, n] = M(e.selectedKey, e.defaultSelectedKey ?? null, e.onSelectionChange), r = (0, B.useMemo)(() => t == null ? [] : [t], [t]), { collection: i, disabledKeys: a, selectionManager: o } = j({
		...e,
		selectionMode: `single`,
		disallowEmptySelection: !0,
		allowDuplicateSelectionEvents: !0,
		selectedKeys: r,
		onSelectionChange: (r) => {
			if (r === `all`) return;
			let i = r.values().next().value ?? null;
			i === t && e.onSelectionChange && e.onSelectionChange(i), n(i);
		}
	});
	return {
		collection: i,
		disabledKeys: a,
		selectionManager: o,
		selectedKey: t,
		setSelectedKey: n,
		selectedItem: t == null ? null : i.getItem(t)
	};
}
function U(e) {
	let t = H({
		...e,
		onSelectionChange: e.onSelectionChange ? (t) => {
			t != null && e.onSelectionChange?.(t);
		} : void 0,
		suppressTextValueWarning: !0,
		defaultSelectedKey: e.defaultSelectedKey ?? W(e.collection, e.disabledKeys ? new Set(e.disabledKeys) : new Set()) ?? void 0
	}), { selectionManager: n, collection: r, selectedKey: i } = t, a = (0, B.useRef)(i);
	return (0, B.useEffect)(() => {
		let o = i;
		e.selectedKey == null && (n.isEmpty || o == null || !r.getItem(o)) && (o = W(r, t.disabledKeys), o != null && n.setSelectedKeys([o])), (o != null && n.focusedKey == null || !n.isFocused && o !== a.current) && n.setFocusedKey(o), a.current = o;
	}), {
		...t,
		isDisabled: e.isDisabled || !1
	};
}
function W(e, t) {
	let n = null;
	if (e) {
		for (n = e.getFirstKey(); n != null && (t.has(n) || e.getItem(n)?.props?.isDisabled) && n !== e.getLastKey();) n = e.getKeyAfter(n);
		n != null && (t.has(n) || e.getItem(n)?.props?.isDisabled) && n === e.getLastKey() && (n = e.getFirstKey());
	}
	return n;
}
var G = (0, B.createContext)(null), K = (0, B.createContext)(null), q = (0, B.forwardRef)(function(e, t) {
	[e, t] = r(e, t, G);
	let { children: n, orientation: i = `horizontal` } = e;
	return n = (0, B.useMemo)(() => typeof n == `function` ? n({
		orientation: i,
		defaultChildren: null
	}) : n, [n, i]), B.createElement(k, { content: n }, (n) => B.createElement(J, {
		props: e,
		collection: n,
		tabsRef: t
	}));
});
function J({ props: e, tabsRef: t, collection: r }) {
	let { orientation: i = `horizontal` } = e, o = U({
		...e,
		collection: r,
		children: void 0
	}), { focusProps: l, isFocused: u, isFocusVisible: f } = a({ within: !0 }), p = (0, B.useMemo)(() => ({
		orientation: i,
		isFocusWithin: u,
		isFocusVisible: f
	}), [
		i,
		u,
		f
	]), m = s({
		...e,
		defaultClassName: `react-aria-Tabs`,
		values: p
	}), g = n(e, { global: !0 });
	return B.createElement(h.div, {
		...d(g, m, l),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": u || void 0,
		"data-orientation": i,
		"data-focus-visible": f || void 0,
		"data-disabled": o.isDisabled || void 0
	}, B.createElement(c, { values: [[G, e], [K, o]] }, m.children));
}
var Y = (0, B.forwardRef)(function(e, t) {
	return (0, B.useContext)(K) ? B.createElement(X, {
		props: e,
		forwardedRef: t
	}) : B.createElement(O, e);
});
function X({ props: e, forwardedRef: t }) {
	let r = (0, B.useContext)(K), { CollectionRoot: i } = (0, B.useContext)(x), { orientation: a = `horizontal`, keyboardActivation: o = `automatic` } = u(G), c = l(t), { tabListProps: f } = V({
		...e,
		orientation: a,
		keyboardActivation: o
	}, r, c), p = s({
		...e,
		children: null,
		defaultClassName: `react-aria-TabList`,
		values: {
			orientation: a,
			state: r
		}
	}), m = n(e, { global: !0 });
	return delete m.id, B.createElement(h.div, {
		...d(m, p, f),
		ref: c,
		"data-orientation": a || void 0
	}, B.createElement(C, null, B.createElement(i, {
		collection: r.collection,
		persistedKeys: S(r.selectionManager.focusedKey)
	})));
}
var Z = class extends D {
	static {
		this.type = `item`;
	}
}, Q = A(Z, (e, t, r) => {
	let o = (0, B.useContext)(K), c = l(t), { tabProps: u, isSelected: f, isDisabled: p, isPressed: m } = L({
		key: r.key,
		...e
	}, o, c), { focusProps: g, isFocused: _, isFocusVisible: v } = a(), { hoverProps: y, isHovered: b } = i({
		isDisabled: p,
		onHoverStart: e.onHoverStart,
		onHoverEnd: e.onHoverEnd,
		onHoverChange: e.onHoverChange
	}), x = s({
		...e,
		id: void 0,
		children: r.rendered,
		defaultClassName: `react-aria-Tab`,
		values: {
			isSelected: f,
			isDisabled: p,
			isFocused: _,
			isFocusVisible: v,
			isPressed: m,
			isHovered: b
		}
	}), S = r.props.href ? h.a : h.div, C = n(e, { global: !0 });
	return delete C.id, delete C.onClick, B.createElement(S, {
		...d(C, x, u, g, y),
		ref: c,
		"data-selected": f || void 0,
		"data-disabled": p || void 0,
		"data-focused": _ || void 0,
		"data-focus-visible": v || void 0,
		"data-pressed": m || void 0,
		"data-hovered": b || void 0
	}, B.createElement(w.Provider, { value: { isSelected: f } }, x.children));
}), $ = o(function(e, t) {
	let n = (0, B.useContext)(K), r = l(t), i = n.selectedKey === e.id, [a, o] = (0, B.useState)(n.selectedKey == null ? null : i);
	a == null && n.selectedKey != null ? o(i) : !i && a && o(!1);
	let s = P(r, i);
	return !i && !e.shouldForceMount && !s ? null : B.createElement(ee, {
		...e,
		tabPanelRef: r,
		isInitiallySelected: a || !1,
		isExiting: s
	});
});
function ee(e) {
	let t = (0, B.useContext)(K), { id: r, tabPanelRef: i, isInitiallySelected: o, isExiting: l, ...u } = e, { tabPanelProps: f } = R(e, t, i), { focusProps: p, isFocused: m, isFocusVisible: g } = a(), v = t.selectedKey === e.id, b = N(i) && !o, S = s({
		...e,
		defaultClassName: `react-aria-TabPanel`,
		values: {
			isFocused: m,
			isFocusVisible: g,
			isInert: y(!v),
			isEntering: b,
			isExiting: l,
			state: t
		}
	}), C = n(u, { global: !0 });
	delete C.id;
	let w = v ? d(C, f, p, S) : d(C, S);
	return B.createElement(h.div, {
		...w,
		ref: i,
		"data-focused": m || void 0,
		"data-focus-visible": g || void 0,
		inert: y(!v || e.inert),
		"data-inert": v ? void 0 : `true`,
		"data-entering": b || void 0,
		"data-exiting": l || void 0
	}, B.createElement(c, { values: [[G, null], [K, null]] }, B.createElement(x.Provider, { value: _ }, S.children)));
}
export { Y as i, Q as n, q as r, $ as t };
