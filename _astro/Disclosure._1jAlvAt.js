import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { H as t, Ht as n, Kt as r, P as i, Qt as a, Ut as o, Vt as s, Zt as c, en as l, nn as u, qt as d, tn as f, v as p } from "./useOverflow.7j_41BBS.js";
import { t as m } from "./useEvent.DQu36jy-.js";
import { n as h, t as g } from "./react-dom.B9zIfLd2.js";
import { t as _ } from "./useControlledState.DijOhE0s.js";
var v = e(g(), 1), y = e(h(), 1);
function b(e, t, n) {
	let { isDisabled: r } = e, i = l(), a = l(), o = f(), s = (0, y.useRef)(null), c = (0, y.useCallback)(() => {
		s.current = requestAnimationFrame(() => {
			n.current && n.current.setAttribute(`hidden`, `until-found`);
		}), (0, v.flushSync)(() => {
			t.toggle();
		});
	}, [n, t]);
	m(n, `beforematch`, c);
	let d = (0, y.useRef)(null);
	return u(() => {
		if (s.current && cancelAnimationFrame(s.current), n.current && !o) {
			let e = n.current;
			d.current == null || typeof e.getAnimations != `function` ? t.isExpanded ? (e.removeAttribute(`hidden`), e.style.setProperty(`--disclosure-panel-width`, `auto`), e.style.setProperty(`--disclosure-panel-height`, `auto`)) : (e.setAttribute(`hidden`, `until-found`), e.style.setProperty(`--disclosure-panel-width`, `0px`), e.style.setProperty(`--disclosure-panel-height`, `0px`)) : t.isExpanded !== d.current && (t.isExpanded ? (e.removeAttribute(`hidden`), e.style.setProperty(`--disclosure-panel-width`, e.scrollWidth + `px`), e.style.setProperty(`--disclosure-panel-height`, e.scrollHeight + `px`), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => {
				e.style.setProperty(`--disclosure-panel-width`, `auto`), e.style.setProperty(`--disclosure-panel-height`, `auto`);
			}).catch(() => {})) : (e.style.setProperty(`--disclosure-panel-width`, e.scrollWidth + `px`), e.style.setProperty(`--disclosure-panel-height`, e.scrollHeight + `px`), window.getComputedStyle(e).height, e.style.setProperty(`--disclosure-panel-width`, `0px`), e.style.setProperty(`--disclosure-panel-height`, `0px`), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => e.setAttribute(`hidden`, `until-found`)).catch(() => {}))), d.current = t.isExpanded;
		}
	}, [
		r,
		n,
		t.isExpanded,
		o
	]), (0, y.useEffect)(() => () => {
		s.current && cancelAnimationFrame(s.current);
	}, []), {
		buttonProps: {
			id: i,
			"aria-expanded": t.isExpanded,
			"aria-controls": a,
			onPress: (e) => {
				!r && e.pointerType !== `keyboard` && t.toggle();
			},
			isDisabled: r,
			onPressStart(e) {
				e.pointerType === `keyboard` && !r && t.toggle();
			}
		},
		panelProps: {
			id: a,
			role: `group`,
			"aria-labelledby": i,
			"aria-hidden": !t.isExpanded,
			hidden: o ? !t.isExpanded : void 0
		}
	};
}
function x(e) {
	let [t, n] = _(e.isExpanded, e.defaultExpanded || !1, e.onExpandedChange);
	return {
		isExpanded: t,
		setExpanded: n,
		expand: (0, y.useCallback)(() => {
			n(!0);
		}, [n]),
		collapse: (0, y.useCallback)(() => {
			n(!1);
		}, [n]),
		toggle: (0, y.useCallback)(() => {
			n(!t);
		}, [n, t])
	};
}
var S = (0, y.createContext)(null), C = (0, y.createContext)(null), w = (0, y.createContext)(null), T = (0, y.createContext)(null), E = (0, y.forwardRef)(function(e, a) {
	[e, a] = n(e, a, C);
	let u = (0, y.useContext)(S), { id: f, ...m } = e, h = l();
	f ||= h;
	let g = u ? u.expandedKeys.has(f) : e.isExpanded, _ = x({
		...e,
		isExpanded: g,
		onExpandedChange(t) {
			u && u.toggleKey(f), e.onExpandedChange?.(t);
		}
	}), v = y.useRef(null), E = e.isDisabled || u?.isDisabled || !1, { buttonProps: D, panelProps: O } = b({
		...e,
		isExpanded: g,
		isDisabled: E
	}, _, v), { isFocusVisible: k, focusProps: A } = i({ within: !0 }), j = o({
		...e,
		id: void 0,
		defaultClassName: `react-aria-Disclosure`,
		values: {
			isExpanded: _.isExpanded,
			isDisabled: E,
			isFocusVisibleWithin: k,
			state: _
		}
	}), M = t(m, { global: !0 });
	return y.createElement(s, { values: [
		[p, { slots: {
			[r]: {},
			trigger: D
		} }],
		[T, {
			panelProps: O,
			panelRef: v
		}],
		[w, _]
	] }, y.createElement(d.div, {
		...c(M, j, A),
		ref: a,
		"data-expanded": _.isExpanded || void 0,
		"data-disabled": E || void 0,
		"data-focus-visible-within": k || void 0
	}, j.children));
}), D = (0, y.forwardRef)(function(e, n) {
	let { role: r = `group` } = e, { panelProps: l, panelRef: u } = (0, y.useContext)(T), { isFocusVisible: f, focusProps: m } = i({ within: !0 }), h = o({
		...e,
		defaultClassName: `react-aria-DisclosurePanel`,
		values: { isFocusVisibleWithin: f }
	}), g = t(e, {
		global: !0,
		labelable: !0
	});
	return y.createElement(d.div, {
		...c(g, h, l, m),
		ref: a(n, u),
		role: r,
		"data-focus-visible-within": f || void 0
	}, y.createElement(s, { values: [[p, null]] }, e.children));
});
export { D as n, E as t };
