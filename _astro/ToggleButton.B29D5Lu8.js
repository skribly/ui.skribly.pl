import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, At as n, H as r, Ht as i, Mt as a, N as o, P as s, Pt as c, Ut as l, Zt as u, b as d, nn as f, qt as p, rn as m } from "./useOverflow.7j_41BBS.js";
import { c as h, i as g, s as _ } from "./FocusScope.B2Y9HiZ4.js";
import { n as v } from "./react-dom.B9zIfLd2.js";
import { t as y } from "./useControlledState.DijOhE0s.js";
var b = e(v(), 1);
function x(e = {}) {
	let { isReadOnly: t } = e, [n, r] = y(e.isSelected, e.defaultSelected || !1, e.onChange), [i] = (0, b.useState)(n);
	function a(e) {
		t || r(e);
	}
	function o() {
		t || r(!n);
	}
	return {
		isSelected: n,
		defaultSelected: e.defaultSelected ?? i,
		setSelected: a,
		toggle: o
	};
}
function S(e, t, n) {
	let { isSelected: r } = t, { isPressed: i, buttonProps: a } = d({
		...e,
		onPress: m(t.toggle, e.onPress)
	}, n);
	return {
		isPressed: i,
		isSelected: r,
		isDisabled: e.isDisabled || !1,
		buttonProps: u(a, { "aria-pressed": r })
	};
}
function C(e, i) {
	let { "aria-label": o, "aria-labelledby": s, orientation: l = `horizontal` } = e, [u, d] = (0, b.useState)(!1);
	f(() => {
		d(!!(i.current && i.current.parentElement?.closest(`[role="toolbar"]`)));
	});
	let { direction: p } = t(), m = p === `rtl` && l === `horizontal`, h = g(i), _ = (e) => {
		if (n(e.currentTarget, c(e))) {
			if (l === `horizontal` && e.key === `ArrowRight` || l === `vertical` && e.key === `ArrowDown`) m ? h.focusPrevious() : h.focusNext();
			else if (l === `horizontal` && e.key === `ArrowLeft` || l === `vertical` && e.key === `ArrowUp`) m ? h.focusNext() : h.focusPrevious();
			else if (e.key === `Tab`) {
				v.current = a(), e.shiftKey ? h.focusFirst() : h.focusLast();
				return;
			} else return;
			e.stopPropagation(), e.preventDefault();
		}
	}, v = (0, b.useRef)(null), y = (e) => {
		!n(e.currentTarget, e.relatedTarget) && !v.current && (v.current = c(e));
	}, x = (e) => {
		v.current && !n(e.currentTarget, e.relatedTarget) && n(i.current, c(e)) && (v.current?.focus(), v.current = null);
	};
	return { toolbarProps: {
		...r(e, { labelable: !0 }),
		role: u ? `group` : `toolbar`,
		"aria-orientation": l,
		"aria-label": o,
		"aria-labelledby": o == null ? s : void 0,
		onKeyDownCapture: u ? void 0 : _,
		onFocusCapture: u ? void 0 : x,
		onBlurCapture: u ? void 0 : y
	} };
}
function w(e, t, n) {
	let { isDisabled: r } = e, { toolbarProps: i } = C(e, n);
	return { groupProps: {
		...i,
		role: t.selectionMode === `single` ? `radiogroup` : i.role,
		"aria-disabled": r
	} };
}
function T(e, t, n) {
	let r = {
		isSelected: t.selectedKeys.has(e.id),
		defaultSelected: !1,
		setSelected(n) {
			t.setSelected(e.id, n);
		},
		toggle() {
			t.toggleKey(e.id);
		}
	}, { isPressed: i, isSelected: a, isDisabled: o, buttonProps: s } = S({
		...e,
		id: void 0,
		isDisabled: e.isDisabled || t.isDisabled
	}, r, n);
	return t.selectionMode === `single` && (s.role = `radio`, s[`aria-checked`] = r.isSelected, delete s[`aria-pressed`]), {
		isPressed: i,
		isSelected: a,
		isDisabled: o,
		buttonProps: s
	};
}
function E(e) {
	let { selectionMode: t = `single`, disallowEmptySelection: n, isDisabled: r = !1 } = e, [i, a] = y((0, b.useMemo)(() => e.selectedKeys ? new Set(e.selectedKeys) : void 0, [e.selectedKeys]), (0, b.useMemo)(() => e.defaultSelectedKeys ? new Set(e.defaultSelectedKeys) : new Set(), [e.defaultSelectedKeys]), e.onSelectionChange);
	return {
		selectionMode: t,
		isDisabled: r,
		selectedKeys: i,
		setSelectedKeys: a,
		toggleKey(e) {
			let r;
			t === `multiple` ? (r = new Set(i), r.has(e) && (!n || r.size > 1) ? r.delete(e) : r.add(e)) : r = new Set(i.has(e) && !n ? [] : [e]), a(r);
		},
		setSelected(e, t) {
			t !== i.has(e) && this.toggleKey(e);
		}
	};
}
var D = (0, b.createContext)({}), O = (0, b.createContext)(null), k = (0, b.forwardRef)(function(e, t) {
	[e, t] = i(e, t, D);
	let n = E(e), { groupProps: a } = w(e, n, t), o = l({
		...e,
		values: {
			orientation: e.orientation || `horizontal`,
			isDisabled: n.isDisabled,
			state: n
		},
		defaultClassName: `react-aria-ToggleButtonGroup`
	}), s = r(e, { global: !0 });
	return b.createElement(p.div, {
		...u(s, o, a),
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": e.orientation || `horizontal`,
		"data-disabled": e.isDisabled || void 0
	}, b.createElement(O.Provider, { value: n }, b.createElement(h, null, o.children)));
}), A = (0, b.createContext)({}), j = (0, b.forwardRef)(function(e, t) {
	[e, t] = i(e, t, A);
	let n = (0, b.useContext)(O), a = x(n && e.id != null ? {
		isSelected: n.selectedKeys.has(e.id),
		onChange(t) {
			n.setSelected(e.id, t);
		}
	} : e), { buttonProps: c, isPressed: d, isSelected: f, isDisabled: m } = n && e.id != null ? T({
		...e,
		id: e.id
	}, n, t) : S({
		...e,
		id: e.id == null ? void 0 : String(e.id)
	}, a, t), { focusProps: h, isFocused: g, isFocusVisible: v } = s(e), { hoverProps: y, isHovered: C } = o({
		...e,
		isDisabled: m
	}), w = l({
		...e,
		id: void 0,
		values: {
			isHovered: C,
			isPressed: d,
			isFocused: g,
			isSelected: a.isSelected,
			isFocusVisible: v,
			isDisabled: m,
			state: a
		},
		defaultClassName: `react-aria-ToggleButton`
	}), E = r(e, { global: !0 });
	return delete E.id, delete E.onClick, b.createElement(p.button, {
		...u(E, w, c, h, y),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": g || void 0,
		"data-disabled": m || void 0,
		"data-pressed": d || void 0,
		"data-selected": f || void 0,
		"data-hovered": C || void 0,
		"data-focus-visible": v || void 0
	}, b.createElement(_.Provider, { value: { isSelected: f } }, w.children));
});
export { x as i, k as n, C as r, j as t };
