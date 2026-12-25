import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as t, At as n, H as r, Ht as g, Mt as a, N as o, P as _, Pt as h, Ut as l, Zt as u, b, nn as f, qt as p, rn as m } from "./useOverflow.B66oVrUV.js";
import { c, i, s } from "./FocusScope.DUyiifMt.js";
import { n as v } from "./react-dom.D67QX-DD.js";
import { t as y } from "./useControlledState.CEBVubR6.js";
import { t as d } from "./useToggleState.BB57Oj5l.js";
function x(e, t, n) {
	let { isSelected: r } = t, { isPressed: g, buttonProps: a } = b({
		...e,
		onPress: m(t.toggle, e.onPress)
	}, n);
	return {
		isPressed: g,
		isSelected: r,
		isDisabled: e.isDisabled || !1,
		buttonProps: u(a, { "aria-pressed": r })
	};
}
var S = e(v(), 1);
function C(e, g) {
	let { "aria-label": o, "aria-labelledby": _, orientation: l = `horizontal` } = e, [u, b] = S.useState(!1);
	f(() => {
		b(!!(g.current && g.current.parentElement?.closest(`[role="toolbar"]`)));
	});
	let { direction: p } = t(), m = p === `rtl` && l === `horizontal`, c = i(g), s = (e) => {
		if (n(e.currentTarget, h(e))) {
			if (l === `horizontal` && e.key === `ArrowRight` || l === `vertical` && e.key === `ArrowDown`) m ? c.focusPrevious() : c.focusNext();
			else if (l === `horizontal` && e.key === `ArrowLeft` || l === `vertical` && e.key === `ArrowUp`) m ? c.focusNext() : c.focusPrevious();
			else if (e.key === `Tab`) {
				v.current = a(), e.shiftKey ? c.focusFirst() : c.focusLast();
				return;
			} else return;
			e.stopPropagation(), e.preventDefault();
		}
	}, v = S.useRef(null), y = (e) => {
		!n(e.currentTarget, e.relatedTarget) && !v.current && (v.current = h(e));
	}, d = (e) => {
		v.current && !n(e.currentTarget, e.relatedTarget) && n(g.current, h(e)) && (v.current?.focus(), v.current = null);
	};
	return { toolbarProps: {
		...r(e, { labelable: !0 }),
		role: u ? `group` : `toolbar`,
		"aria-orientation": l,
		"aria-label": o,
		"aria-labelledby": o == null ? _ : void 0,
		onKeyDownCapture: u ? void 0 : s,
		onFocusCapture: u ? void 0 : d,
		onBlurCapture: u ? void 0 : y
	} };
}
var w = S.createContext({}), T = S.createContext(null), E = S.forwardRef(function(e, t) {
	[e, t] = g(e, t, w);
	let n = function(e) {
		let { selectionMode: t = `single`, disallowEmptySelection: n, isDisabled: r = !1 } = e, [g, a] = y(S.useMemo(() => e.selectedKeys ? new Set(e.selectedKeys) : void 0, [e.selectedKeys]), S.useMemo(() => e.defaultSelectedKeys ? new Set(e.defaultSelectedKeys) : new Set(), [e.defaultSelectedKeys]), e.onSelectionChange);
		return {
			selectionMode: t,
			isDisabled: r,
			selectedKeys: g,
			setSelectedKeys: a,
			toggleKey(e) {
				let r;
				t === `multiple` ? (r = new Set(g)).has(e) && (!n || r.size > 1) ? r.delete(e) : r.add(e) : r = new Set(g.has(e) && !n ? [] : [e]), a(r);
			},
			setSelected(e, t) {
				t !== g.has(e) && this.toggleKey(e);
			}
		};
	}(e), { groupProps: a } = function(e, t, n) {
		let { isDisabled: r } = e, { toolbarProps: g } = C(e, n);
		return { groupProps: {
			...g,
			role: t.selectionMode === `single` ? `radiogroup` : g.role,
			"aria-disabled": r
		} };
	}(e, n, t), o = l({
		...e,
		values: {
			orientation: e.orientation || `horizontal`,
			isDisabled: n.isDisabled,
			state: n
		},
		defaultClassName: `react-aria-ToggleButtonGroup`
	}), _ = r(e, { global: !0 });
	return S.createElement(p.div, {
		...u(_, o, a),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || `horizontal`,
		"data-disabled": e.isDisabled || void 0
	}, S.createElement(T.Provider, { value: n }, S.createElement(c, null, o.children)));
}), D = S.createContext({}), O = S.forwardRef(function(e, t) {
	[e, t] = g(e, t, D);
	let n = S.useContext(T), a = d(n && e.id != null ? {
		isSelected: n.selectedKeys.has(e.id),
		onChange(t) {
			n.setSelected(e.id, t);
		}
	} : e), { buttonProps: h, isPressed: b, isSelected: f, isDisabled: m } = n && e.id != null ? function(e, t, n) {
		let r = {
			isSelected: t.selectedKeys.has(e.id),
			defaultSelected: !1,
			setSelected(n) {
				t.setSelected(e.id, n);
			},
			toggle() {
				t.toggleKey(e.id);
			}
		}, { isPressed: g, isSelected: a, isDisabled: o, buttonProps: _ } = x({
			...e,
			id: void 0,
			isDisabled: e.isDisabled || t.isDisabled
		}, r, n);
		return t.selectionMode === `single` && (_.role = `radio`, _[`aria-checked`] = r.isSelected, delete _[`aria-pressed`]), {
			isPressed: g,
			isSelected: a,
			isDisabled: o,
			buttonProps: _
		};
	}({
		...e,
		id: e.id
	}, n, t) : x({
		...e,
		id: e.id == null ? void 0 : String(e.id)
	}, a, t), { focusProps: c, isFocused: i, isFocusVisible: v } = _(e), { hoverProps: y, isHovered: C } = o({
		...e,
		isDisabled: m
	}), w = l({
		...e,
		id: void 0,
		values: {
			isHovered: C,
			isPressed: b,
			isFocused: i,
			isSelected: a.isSelected,
			isFocusVisible: v,
			isDisabled: m,
			state: a
		},
		defaultClassName: `react-aria-ToggleButton`
	}), E = r(e, { global: !0 });
	return delete E.id, delete E.onClick, S.createElement(p.button, {
		...u(E, w, h, c, y),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": i || void 0,
		"data-disabled": m || void 0,
		"data-pressed": b || void 0,
		"data-selected": f || void 0,
		"data-hovered": C || void 0,
		"data-focus-visible": v || void 0
	}, S.createElement(s.Provider, { value: { isSelected: f } }, w.children));
});
export { E as n, C as r, O as t };
