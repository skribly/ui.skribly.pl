import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as m, Ht as h, Kt as r, P, Qt as a, Ut as o, Vt as s, Zt as c, en as l, nn as u, qt as d, tn as f, v } from "./useOverflow.B66oVrUV.js";
import { t } from "./useEvent.CgKw39Dc.js";
import { n, t as g } from "./react-dom.D67QX-DD.js";
import { t as _ } from "./useControlledState.CEBVubR6.js";
var p = e(g(), 1), y = e(n(), 1), b = y.createContext(null), x = y.createContext(null), S = y.createContext(null), C = y.createContext(null), w = y.forwardRef(function(e, a) {
	[e, a] = h(e, a, x);
	let n = y.useContext(b), { id: g, ...w } = e, T = l();
	g ||= T;
	let E = n ? n.expandedKeys.has(g) : e.isExpanded, D = function(e) {
		let [m, h] = _(e.isExpanded, e.defaultExpanded || !1, e.onExpandedChange);
		return {
			isExpanded: m,
			setExpanded: h,
			expand: y.useCallback(() => {
				h(!0);
			}, [h]),
			collapse: y.useCallback(() => {
				h(!1);
			}, [h]),
			toggle: y.useCallback(() => {
				h(!m);
			}, [h, m])
		};
	}({
		...e,
		isExpanded: E,
		onExpandedChange(m) {
			n && n.toggleKey(g), e.onExpandedChange?.(m);
		}
	}), O = y.useRef(null), k = e.isDisabled || n?.isDisabled || !1, { buttonProps: A, panelProps: j } = function(e, m, h) {
		let { isDisabled: r } = e, P = l(), a = l(), o = f(), s = y.useRef(null), c = y.useCallback(() => {
			s.current = requestAnimationFrame(() => {
				h.current && h.current.setAttribute(`hidden`, `until-found`);
			}), p.flushSync(() => {
				m.toggle();
			});
		}, [h, m]);
		t(h, `beforematch`, c);
		let d = y.useRef(null);
		return u(() => {
			if (s.current && cancelAnimationFrame(s.current), h.current && !o) {
				let e = h.current;
				d.current == null || typeof e.getAnimations != `function` ? m.isExpanded ? (e.removeAttribute(`hidden`), e.style.setProperty(`--disclosure-panel-width`, `auto`), e.style.setProperty(`--disclosure-panel-height`, `auto`)) : (e.setAttribute(`hidden`, `until-found`), e.style.setProperty(`--disclosure-panel-width`, `0px`), e.style.setProperty(`--disclosure-panel-height`, `0px`)) : m.isExpanded !== d.current && (m.isExpanded ? (e.removeAttribute(`hidden`), e.style.setProperty(`--disclosure-panel-width`, e.scrollWidth + `px`), e.style.setProperty(`--disclosure-panel-height`, e.scrollHeight + `px`), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => {
					e.style.setProperty(`--disclosure-panel-width`, `auto`), e.style.setProperty(`--disclosure-panel-height`, `auto`);
				}).catch(() => {})) : (e.style.setProperty(`--disclosure-panel-width`, e.scrollWidth + `px`), e.style.setProperty(`--disclosure-panel-height`, e.scrollHeight + `px`), window.getComputedStyle(e).height, e.style.setProperty(`--disclosure-panel-width`, `0px`), e.style.setProperty(`--disclosure-panel-height`, `0px`), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => e.setAttribute(`hidden`, `until-found`)).catch(() => {}))), d.current = m.isExpanded;
			}
		}, [
			r,
			h,
			m.isExpanded,
			o
		]), y.useEffect(() => () => {
			s.current && cancelAnimationFrame(s.current);
		}, []), {
			buttonProps: {
				id: P,
				"aria-expanded": m.isExpanded,
				"aria-controls": a,
				onPress: (e) => {
					!r && e.pointerType !== `keyboard` && m.toggle();
				},
				isDisabled: r,
				onPressStart(e) {
					e.pointerType === `keyboard` && !r && m.toggle();
				}
			},
			panelProps: {
				id: a,
				role: `group`,
				"aria-labelledby": P,
				"aria-hidden": !m.isExpanded,
				hidden: o ? !m.isExpanded : void 0
			}
		};
	}({
		...e,
		isExpanded: E,
		isDisabled: k
	}, D, O), { isFocusVisible: M, focusProps: N } = P({ within: !0 }), i = o({
		...e,
		id: void 0,
		defaultClassName: `react-aria-Disclosure`,
		values: {
			isExpanded: D.isExpanded,
			isDisabled: k,
			isFocusVisibleWithin: M,
			state: D
		}
	}), F = m(w, { global: !0 });
	return y.createElement(s, { values: [
		[v, { slots: {
			[r]: {},
			trigger: A
		} }],
		[C, {
			panelProps: j,
			panelRef: O
		}],
		[S, D]
	] }, y.createElement(d.div, {
		...c(F, i, N),
		ref: a,
		"data-expanded": D.isExpanded || void 0,
		"data-disabled": k || void 0,
		"data-focus-visible-within": M || void 0
	}, i.children));
}), T = y.forwardRef(function(e, h) {
	let { role: r = `group` } = e, { panelProps: l, panelRef: u } = y.useContext(C), { isFocusVisible: f, focusProps: t } = P({ within: !0 }), n = o({
		...e,
		defaultClassName: `react-aria-DisclosurePanel`,
		values: { isFocusVisibleWithin: f }
	}), g = m(e, {
		global: !0,
		labelable: !0
	});
	return y.createElement(d.div, {
		...c(g, n, l, t),
		ref: a(h, u),
		role: r,
		"data-focus-visible-within": f || void 0
	}, y.createElement(s, { values: [[v, null]] }, e.children));
});
export { T as n, w as t };
