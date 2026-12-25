import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as t, H as n, Ht as r, N as i, P, U as o, Ut as w, Vt as C, Xt as _, Yt as u, Zt as x, en as f, ft as p, q, qt as h, tt as g } from "./useOverflow.B66oVrUV.js";
import { b, d, i as S, l, v, y } from "./useCollection.B72urF6F.js";
import { c, s } from "./FocusScope.DUyiifMt.js";
import { n as T } from "./react-dom.D67QX-DD.js";
import { t as E } from "./useHasTabbableChild.Yx6JUUg3.js";
import { d as D, i as O, n as k, t as A } from "./CollectionBuilder.mMqKSd6C.js";
import { t as j } from "./useListState.BlvwJQnC.js";
import { t as M } from "./useControlledState.CEBVubR6.js";
import { n as N, t as a } from "./animation.CIN5H_Sv.js";
var F = new WeakMap();
function I(e, t, n) {
	return e ? (typeof t == `string` && (t = t.replace(/\s+/g, ``)), `${F.get(e)}-${n}-${t}`) : ``;
}
var L = class {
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
}, R = e(T(), 1);
function z(e, t) {
	let n = null;
	if (e) {
		for (n = e.getFirstKey(); n != null && (t.has(n) || e.getItem(n)?.props?.isDisabled) && n !== e.getLastKey();) n = e.getKeyAfter(n);
		n != null && (t.has(n) || e.getItem(n)?.props?.isDisabled) && n === e.getLastKey() && (n = e.getFirstKey());
	}
	return n;
}
var B = R.createContext(null), V = R.createContext(null), H = R.forwardRef(function(e, t) {
	[e, t] = r(e, t, B);
	let { children: n, orientation: i = `horizontal` } = e;
	return n = R.useMemo(() => typeof n == `function` ? n({
		orientation: i,
		defaultChildren: null
	}) : n, [n, i]), R.createElement(k, { content: n }, (n) => R.createElement(U, {
		props: e,
		collection: n,
		tabsRef: t
	}));
});
function U({ props: e, tabsRef: t, collection: r }) {
	let { orientation: i = `horizontal` } = e, o = function(e) {
		let t = function(e) {
			let [t, n] = M(e.selectedKey, e.defaultSelectedKey ?? null, e.onSelectionChange), r = R.useMemo(() => t == null ? [] : [t], [t]), { collection: i, disabledKeys: P, selectionManager: o } = j({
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
				disabledKeys: P,
				selectionManager: o,
				selectedKey: t,
				setSelectedKey: n,
				selectedItem: t == null ? null : i.getItem(t)
			};
		}({
			...e,
			onSelectionChange: e.onSelectionChange ? (t) => {
				t != null && e.onSelectionChange?.(t);
			} : void 0,
			suppressTextValueWarning: !0,
			defaultSelectedKey: e.defaultSelectedKey ?? z(e.collection, e.disabledKeys ? new Set(e.disabledKeys) : new Set()) ?? void 0
		}), { selectionManager: n, collection: r, selectedKey: i } = t, P = R.useRef(i);
		return R.useEffect(() => {
			let o = i;
			e.selectedKey == null && (n.isEmpty || o == null || !r.getItem(o)) && (o = z(r, t.disabledKeys)) != null && n.setSelectedKeys([o]), (o != null && n.focusedKey == null || !n.isFocused && o !== P.current) && n.setFocusedKey(o), P.current = o;
		}), {
			...t,
			isDisabled: e.isDisabled || !1
		};
	}({
		...e,
		collection: r,
		children: void 0
	}), { focusProps: _, isFocused: u, isFocusVisible: f } = P({ within: !0 }), p = R.useMemo(() => ({
		orientation: i,
		isFocusWithin: u,
		isFocusVisible: f
	}), [
		i,
		u,
		f
	]), q = w({
		...e,
		defaultClassName: `react-aria-Tabs`,
		values: p
	}), g = n(e, { global: !0 });
	return R.createElement(h.div, {
		...x(g, q, _),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": u || void 0,
		"data-orientation": i,
		"data-focus-visible": f || void 0,
		"data-disabled": o.isDisabled || void 0
	}, R.createElement(C, { values: [[B, e], [V, o]] }, q.children));
}
var W = R.forwardRef(function(e, t) {
	return R.useContext(V) ? R.createElement(G, {
		props: e,
		forwardedRef: t
	}) : R.createElement(O, e);
});
function G({ props: e, forwardedRef: r }) {
	let i = R.useContext(V), { CollectionRoot: P } = R.useContext(v), { orientation: o = `horizontal`, keyboardActivation: C = `automatic` } = u(B), p = _(r), { tabListProps: q } = function(e, n, r) {
		let { orientation: i = `horizontal`, keyboardActivation: P = `automatic` } = e, { collection: o, selectionManager: w, disabledKeys: C } = n, { direction: _ } = t(), u = R.useMemo(() => new L(o, _, i, C), [
			o,
			C,
			i,
			_
		]), { collectionProps: p } = d({
			ref: r,
			selectionManager: w,
			keyboardDelegate: u,
			selectOnFocus: P === `automatic`,
			disallowEmptySelection: !0,
			scrollRef: r,
			linkBehavior: `selection`
		}), q = f();
		F.set(n, q);
		let h = g({
			...e,
			id: q
		});
		return { tabListProps: {
			...x(p, h),
			role: `tablist`,
			"aria-orientation": i,
			tabIndex: void 0
		} };
	}({
		...e,
		orientation: o,
		keyboardActivation: C
	}, i, p), b = w({
		...e,
		children: null,
		defaultClassName: `react-aria-TabList`,
		values: {
			orientation: o,
			state: i
		}
	}), S = n(e, { global: !0 });
	return delete S.id, R.createElement(h.div, {
		...x(S, b, q),
		ref: p,
		"data-orientation": o || void 0
	}, R.createElement(c, null, R.createElement(P, {
		collection: i.collection,
		persistedKeys: y(i.selectionManager.focusedKey)
	})));
}
var K = class extends D {
	static {
		this.type = `item`;
	}
}, m = A(K, (e, t, r) => {
	let o = R.useContext(V), C = _(t), { tabProps: u, isSelected: f, isDisabled: g, isPressed: b } = function(e, t, r) {
		let { key: i, isDisabled: P, shouldSelectOnPressUp: o } = e, { selectionManager: w, selectedKey: C } = t, _ = i === C, u = P || t.isDisabled || t.selectionManager.isDisabled(i), f = t.collection.getItem(i), { itemProps: h, isPressed: g } = l({
			selectionManager: w,
			key: i,
			ref: r,
			isDisabled: u,
			shouldSelectOnPressUp: o ?? f?.props.href != null,
			linkBehavior: `selection`
		}), b = I(t, i, `tab`), d = I(t, i, `tabpanel`), { tabIndex: S } = h, v = n(f?.props, { labelable: !0 });
		delete v.id;
		let y = p(f?.props), { focusableProps: c } = q({
			...f?.props,
			isDisabled: u
		}, r);
		return {
			tabProps: x(v, c, y, h, {
				id: b,
				"aria-selected": _,
				"aria-disabled": u || void 0,
				"aria-controls": _ ? d : void 0,
				tabIndex: u ? void 0 : S,
				role: `tab`
			}),
			isSelected: _,
			isDisabled: u,
			isPressed: g
		};
	}({
		key: r.key,
		...e
	}, o, C), { focusProps: d, isFocused: S, isFocusVisible: v } = P(), { hoverProps: y, isHovered: c } = i({
		isDisabled: g,
		onHoverStart: e.onHoverStart,
		onHoverEnd: e.onHoverEnd,
		onHoverChange: e.onHoverChange
	}), T = w({
		...e,
		id: void 0,
		children: r.rendered,
		defaultClassName: `react-aria-Tab`,
		values: {
			isSelected: f,
			isDisabled: g,
			isFocused: S,
			isFocusVisible: v,
			isPressed: b,
			isHovered: c
		}
	}), E = r.props.href ? h.a : h.div, D = n(e, { global: !0 });
	return delete D.id, delete D.onClick, R.createElement(E, {
		...x(D, T, u, d, y),
		ref: C,
		"data-selected": f || void 0,
		"data-disabled": g || void 0,
		"data-focused": S || void 0,
		"data-focus-visible": v || void 0,
		"data-pressed": b || void 0,
		"data-hovered": c || void 0
	}, R.createElement(s.Provider, { value: { isSelected: f } }, T.children));
}), J = o(function(e, t) {
	let n = R.useContext(V), r = _(t), i = n.selectedKey === e.id, [P, o] = R.useState(n.selectedKey == null ? null : i);
	P == null && n.selectedKey != null ? o(i) : !i && P && o(!1);
	let w = a(r, i);
	return !i && !e.shouldForceMount && !w ? null : R.createElement(Y, {
		...e,
		tabPanelRef: r,
		isInitiallySelected: P || !1,
		isExiting: w
	});
});
function Y(e) {
	let t = R.useContext(V), { id: r, tabPanelRef: i, isInitiallySelected: o, isExiting: _, ...u } = e, { tabPanelProps: f } = function(e, t, n) {
		let r = E(n) ? void 0 : 0, i = I(t, e.id ?? t?.selectedKey, `tabpanel`), P = g({
			...e,
			id: i,
			"aria-labelledby": I(t, t?.selectedKey, `tab`)
		});
		return { tabPanelProps: x(P, {
			tabIndex: r,
			role: `tabpanel`,
			"aria-describedby": e[`aria-describedby`],
			"aria-details": e[`aria-details`]
		}) };
	}(e, t, i), { focusProps: p, isFocused: q, isFocusVisible: d } = P(), l = t.selectedKey === e.id, y = N(i) && !o, c = w({
		...e,
		defaultClassName: `react-aria-TabPanel`,
		values: {
			isFocused: q,
			isFocusVisible: d,
			isInert: S(!l),
			isEntering: y,
			isExiting: _,
			state: t
		}
	}), s = n(u, { global: !0 });
	delete s.id;
	let T = l ? x(s, f, p, c) : x(s, c);
	return R.createElement(h.div, {
		...T,
		ref: i,
		"data-focused": q || void 0,
		"data-focus-visible": d || void 0,
		inert: S(!l || e.inert),
		"data-inert": l ? void 0 : `true`,
		"data-entering": y || void 0,
		"data-exiting": _ || void 0
	}, R.createElement(C, { values: [[B, null], [V, null]] }, R.createElement(v.Provider, { value: b }, c.children)));
}
export { W as i, m as n, H as r, J as t };
