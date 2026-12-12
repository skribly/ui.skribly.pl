import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { n as t, t as n } from "./react-dom.B9zIfLd2.js";
import { $ as r, At as i, Dt as a, I as o, L as s, Mt as c, Pt as l, Q as u, Rt as d, St as f, Tt as p, X as m, Zt as h, bt as g, en as _, it as v, jt as y, kt as b, mt as ee, nn as x, pt as te, rn as S, wt as C, zt as w } from "./useOverflow.7j_41BBS.js";
import { c as T, d as E, i as D, l as ne, u as O } from "./Autocomplete.CNndoq1L.js";
import { t as k } from "./useEvent.DQu36jy-.js";
import { t as A } from "./useControlledState.DijOhE0s.js";
import { a as j } from "./CollectionBuilder.DeELan4F.js";
import { r as M } from "./FocusScope.B2Y9HiZ4.js";
var N = e(t(), 1), P = (0, N.createContext)(null), F = {
	CollectionRoot({ collection: e, renderDropIndicator: t }) {
		return I(e, null, t);
	},
	CollectionBranch({ collection: e, parent: t, renderDropIndicator: n }) {
		return I(e, t, n);
	}
};
function I(e, t, n) {
	return j({
		items: t ? e.getChildren(t.key) : e,
		dependencies: [n],
		children(t) {
			if (t.type === `content`) return N.createElement(N.Fragment, null);
			let r = t.render(t);
			return !n || t.type !== `item` ? r : N.createElement(N.Fragment, null, n({
				type: `item`,
				key: t.key,
				dropPosition: `before`
			}), r, L(e, t, n));
		}
	});
}
function L(e, t, n) {
	let r = t.key, i = e.getKeyAfter(r), a = i == null ? null : e.getItem(i);
	for (; a != null && a.type !== `item`;) i = e.getKeyAfter(a.key), a = i == null ? null : e.getItem(i);
	let o = t.nextKey == null ? null : e.getItem(t.nextKey);
	for (; o != null && o.type !== `item`;) o = o.nextKey == null ? null : e.getItem(o.nextKey);
	let s = [];
	if (o == null) {
		let r = t;
		for (; r?.type === `item` && (!a || r.parentKey !== a.parentKey && a.level < r.level);) {
			let t = n({
				type: `item`,
				key: r.key,
				dropPosition: `after`
			});
			(0, N.isValidElement)(t) && s.push((0, N.cloneElement)(t, { key: `${r.key}-after` })), r = r.parentKey == null ? null : e.getItem(r.parentKey);
		}
	}
	return s;
}
var R = (0, N.createContext)(F);
function z(e) {
	return (0, N.useMemo)(() => e == null ? null : new Set([e]), [e]);
}
function B(e, t) {
	if (!e) return !1;
	let n = window.getComputedStyle(e), r = document.scrollingElement || document.documentElement, i = /(auto|scroll)/.test(n.overflow + n.overflowX + n.overflowY);
	return e === r && n.overflow !== `hidden` && (i = !0), i && t && (i = e.scrollHeight !== e.clientHeight || e.scrollWidth !== e.clientWidth), i;
}
function V(e, t) {
	let n = [], r = document.scrollingElement || document.documentElement;
	for (; e && (B(e, t) && n.push(e), e !== r);) e = e.parentElement;
	return n;
}
function H(e, t, n = {}) {
	e !== t && re(e, t, t.getBoundingClientRect(), n);
}
function re(e, t, n, r = {}) {
	let { block: i = `nearest`, inline: a = `nearest` } = r, o = e.scrollTop, s = e.scrollLeft, c = e.getBoundingClientRect(), l = window.getComputedStyle(t), u = window.getComputedStyle(e), d = document.scrollingElement || document.documentElement, f = e === d, m = e === d ? 0 : c.top, h = e === d ? e.clientHeight : c.bottom, _ = e === d ? 0 : c.left, v = e === d ? e.clientWidth : c.right, y = parseFloat(l.scrollMarginTop) || 0, b = parseFloat(l.scrollMarginBottom) || 0, ee = parseFloat(l.scrollMarginLeft) || 0, x = parseFloat(l.scrollMarginRight) || 0, te = parseFloat(u.scrollPaddingTop) || 0, S = parseFloat(u.scrollPaddingBottom) || 0, C = parseFloat(u.scrollPaddingLeft) || 0, w = parseFloat(u.scrollPaddingRight) || 0, T = parseFloat(u.borderTopWidth) || 0, E = parseFloat(u.borderBottomWidth) || 0, D = parseFloat(u.borderLeftWidth) || 0, ne = parseFloat(u.borderRightWidth) || 0, O = n.top - y, k = n.bottom + b, A = n.left - ee, j = n.right + x, M = e === d ? 0 : D + ne, N = e === d ? 0 : T + E, P = e === d ? 0 : e.offsetWidth - e.clientWidth - M, F = e === d ? 0 : e.offsetHeight - e.clientHeight - N, I = m + (f ? 0 : T) + te, L = h - (f ? 0 : E) - S - F, R = _ + (f ? 0 : D) + C, z = v - (f ? 0 : ne) - w;
	p() && g() || u.direction === `ltr` ? z -= P : u.direction === `rtl` && (R += P);
	let B = O < I || k > L, V = A < R || j > z;
	if (B && i === `start`) o += O - I;
	else if (B && i === `center`) o += (O + k) / 2 - (I + L) / 2;
	else if (B && i === `end`) o += k - L;
	else if (B && i === `nearest`) {
		let e = O - I, t = k - L;
		o += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	if (V && a === `start`) s += A - R;
	else if (V && a === `center`) s += (A + j) / 2 - (R + z) / 2;
	else if (V && a === `end`) s += j - z;
	else if (V && a === `nearest`) {
		let e = A - R, t = j - z;
		s += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	e.scrollTo({
		left: s,
		top: o
	});
}
function ie(e, t = {}) {
	let { containingElement: n } = t;
	if (e && e.isConnected) {
		let t = document.scrollingElement || document.documentElement;
		if (window.getComputedStyle(t).overflow !== `hidden`) {
			let { left: t, top: r } = e.getBoundingClientRect();
			e?.scrollIntoView?.({ block: `nearest` });
			let { left: i, top: a } = e.getBoundingClientRect();
			(Math.abs(t - i) > 1 || Math.abs(r - a) > 1) && (n?.scrollIntoView?.({
				block: `center`,
				inline: `center`
			}), e.scrollIntoView?.({ block: `nearest` }));
		} else {
			let { left: t, top: r } = e.getBoundingClientRect(), i = V(e, !0);
			for (let t of i) H(t, e);
			let { left: a, top: o } = e.getBoundingClientRect();
			if (Math.abs(t - a) > 1 || Math.abs(r - o) > 1) {
				i = n ? V(n, !0) : [];
				for (let e of i) H(e, n, {
					block: `center`,
					inline: `center`
				});
				for (let t of V(e, !0)) H(t, e);
			}
		}
	}
}
var ae = e(n(), 1), oe = 0, U = new Map();
function W(e) {
	let [t, n] = (0, N.useState)();
	return x(() => {
		if (!e) return;
		let t = U.get(e);
		if (t) n(t.element.id);
		else {
			let r = `react-aria-description-${oe++}`;
			n(r);
			let i = document.createElement(`div`);
			i.id = r, i.style.display = `none`, i.textContent = e, document.body.appendChild(i), t = {
				refCount: 0,
				element: i
			}, U.set(e, t);
		}
		return t.refCount++, () => {
			t && --t.refCount === 0 && (t.element.remove(), U.delete(e));
		};
	}, [e]), { "aria-describedby": e ? t : void 0 };
}
function se(e) {
	return C() ? e.altKey : e.ctrlKey;
}
function G(e, t) {
	let n = `[data-key="${CSS.escape(String(t))}"]`, r = e.current?.dataset.collection;
	return r && (n = `[data-collection="${CSS.escape(r)}"]${n}`), e.current?.querySelector(n);
}
var ce = new WeakMap();
function le(e) {
	let t = _();
	return ce.set(e, t), t;
}
function ue(e) {
	return ce.get(e);
}
var de = 1e3;
function fe(e) {
	let { keyboardDelegate: t, selectionManager: n, onTypeSelect: r } = e, a = (0, N.useRef)({
		search: ``,
		timeout: void 0
	});
	return (0, N.useEffect)(() => {
		let e = a.current.timeout;
		return () => {
			clearTimeout(e);
		};
	}, [a]), { typeSelectProps: {
		onKeyDownCapture: t.getKeyForSearch ? (e) => {
			if (a.current.search.length > 0 && e.key === ` `) {
				if (e.preventDefault(), (!(`continuePropagation` in e) || `continuePropagation` in e && !e.isPropagationStopped()) && e.stopPropagation(), a.current.search += ` `, t.getKeyForSearch != null) {
					let e = t.getKeyForSearch(a.current.search, n.focusedKey);
					e ??= t.getKeyForSearch(a.current.search), e != null && (n.setFocusedKey(e), r && r(e));
				}
				clearTimeout(a.current.timeout), a.current.timeout = setTimeout(() => {
					a.current.search = ``;
				}, de);
			}
		} : void 0,
		onKeyDown: t.getKeyForSearch ? (e) => {
			let o = K(e.key);
			if (!(!o || e.ctrlKey || e.metaKey || e.altKey || !i(e.currentTarget, l(e)) || a.current.search.length === 0 && o === ` `)) {
				if (a.current.search += o, t.getKeyForSearch != null) {
					let i = t.getKeyForSearch(a.current.search, n.focusedKey);
					if (i ??= t.getKeyForSearch(a.current.search), i != null) n.setFocusedKey(i), r && r(i), e.preventDefault(), `continuePropagation` in e || e.stopPropagation();
					else {
						a.current.search = ``, clearTimeout(a.current.timeout), a.current.timeout = void 0;
						return;
					}
				}
				clearTimeout(a.current.timeout), a.current.timeout = setTimeout(() => {
					a.current.search = ``;
				}, de);
			}
		} : void 0
	} };
}
function K(e) {
	return e.length === 1 || !/^[A-Z]/i.test(e) ? e : ``;
}
function pe(e, t) {
	let n = (0, N.useRef)(!0), r = (0, N.useRef)(null);
	x(() => (n.current = !0, () => {
		n.current = !1;
	}), []), x(() => {
		n.current ? n.current = !1 : (!r.current || t.some((e, t) => !Object.is(e, r[t]))) && e(), r.current = t;
	}, t);
}
function me(e) {
	let { selectionManager: t, keyboardDelegate: n, ref: o, autoFocus: s = !1, shouldFocusWrap: d = !1, disallowEmptySelection: p = !1, disallowSelectAll: g = !1, escapeKeyBehavior: _ = `clearSelection`, selectOnFocus: x = t.selectionBehavior === `replace`, disallowTypeAhead: te = !1, shouldUseVirtualFocus: S, allowsTabNavigation: C = !1, scrollRef: w = o, linkBehavior: A = `action`, UNSTABLE_focusOnEntry: j } = e, { direction: P } = r(), F = ee(), I = (e, n, r) => {
		if (n != null) {
			if (t.isLink(n) && A === `selection` && x && !se(e)) {
				(0, ae.flushSync)(() => {
					t.setFocusedKey(n, r);
				});
				let i = G(o, n), a = t.getItemProps(n);
				if (i) {
					F.open(i, e, a.href, a.routerOptions);
					return;
				}
				return !1;
			}
			if (t.setFocusedKey(n, r), t.isLink(n) && A === `override`) return !1;
			if (e.shiftKey && t.selectionMode === `multiple`) {
				t.extendSelection(n);
				return;
			}
			if (x && !se(e)) {
				t.replaceSelection(n);
				return;
			}
		}
		return !1;
	}, L = (e) => {
		if (n.getKeyBelow) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyBelow?.(t.focusedKey);
			if (r == null && d && (r = n.getFirstKey?.(t.focusedKey)), r != null) {
				I(e, r);
				return;
			}
		}
		return !1;
	}, R = (e) => {
		if (n.getKeyAbove) {
			let r = t.focusedKey == null ? n.getLastKey?.() : n.getKeyAbove?.(t.focusedKey);
			if (r == null && d && (r = n.getLastKey?.(t.focusedKey)), r != null) {
				I(e, r);
				return;
			}
		}
		return !1;
	}, z = (e) => {
		if (n.getFirstKey) {
			if (t.focusedKey === null && e.shiftKey) return !1;
			let r = n.getFirstKey(t.focusedKey, D(e));
			if (t.setFocusedKey(r), r != null) {
				if (D(e) && e.shiftKey && t.selectionMode === `multiple`) {
					t.extendSelection(r);
					return;
				}
				if (x) {
					t.replaceSelection(r);
					return;
				}
			}
		}
		return !1;
	}, B = (e) => {
		if (n.getKeyLeftOf) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyLeftOf?.(t.focusedKey);
			if (r == null && d && (r = P === `rtl` ? n.getFirstKey?.(t.focusedKey) : n.getLastKey?.(t.focusedKey)), r != null) {
				I(e, r, P === `rtl` ? `first` : `last`);
				return;
			}
		}
		return !1;
	}, V = (e) => {
		if (n.getKeyRightOf) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyRightOf?.(t.focusedKey);
			if (r == null && d && (r = P === `rtl` ? n.getLastKey?.(t.focusedKey) : n.getFirstKey?.(t.focusedKey)), r != null) {
				I(e, r, P === `rtl` ? `last` : `first`);
				return;
			}
		}
		return !1;
	}, re = (e) => {
		if (n.getLastKey) {
			if (t.focusedKey === null && e.shiftKey) return !1;
			let r = n.getLastKey(t.focusedKey, D(e));
			if (t.setFocusedKey(r), r != null) {
				if (D(e) && e.shiftKey && t.selectionMode === `multiple`) {
					t.extendSelection(r);
					return;
				}
				if (x) {
					t.replaceSelection(r);
					return;
				}
			}
		}
		return !1;
	}, oe = (e) => {
		if (n.getKeyPageBelow && t.focusedKey != null) {
			let r = n.getKeyPageBelow(t.focusedKey);
			if (r != null) return I(e, r);
		}
		return !1;
	}, U = (e) => {
		if (n.getKeyPageAbove && t.focusedKey != null) {
			let r = n.getKeyPageAbove(t.focusedKey);
			if (r != null) return I(e, r);
		}
		return !1;
	}, W = () => {
		if (t.selectionMode === `multiple` && g !== !0) t.selectAll();
		else return !1;
	}, ce = () => {
		if (_ === `clearSelection` && !p && t.selectedKeys.size !== 0) t.clearSelection();
		else return !1;
	}, ue = () => {
		if (!C && o.current) {
			let e = M(o.current, { tabbable: !0 }), t, n;
			do
				n = e.lastChild(), n && (t = n);
			while (n);
			let r = c();
			t && (!y(t) || r && !a(r)) && b(t);
		}
		return {
			shouldContinuePropagation: !0,
			shouldPreventDefault: !1
		};
	}, de = () => (!C && o.current && o.current.focus(), {
		shouldContinuePropagation: !0,
		shouldPreventDefault: !1
	}), K = (e, t) => ({
		[f() ? e + `+Shift+Alt` : e + `+Shift+Control`]: t,
		[e + `+Shift`]: t,
		[f() ? e + `+Alt` : e + `+Control`]: t,
		[e]: t
	}), { keyboardProps: me } = m({
		shortcuts: {
			...K(`ArrowDown`, L),
			...K(`ArrowUp`, R),
			...K(`ArrowLeft`, B),
			...K(`ArrowRight`, V),
			...K(`PageDown`, oe),
			...K(`PageUp`, U)
		},
		allowRepeats: !0
	}), { keyboardProps: he } = m({ shortcuts: {
		...K(`Home`, z),
		...K(`End`, re),
		"Mod+A": W,
		Escape: ce,
		Tab: ue,
		"Tab+Shift": de
	} }), q = (0, N.useRef)({
		top: 0,
		left: 0
	});
	k(w, `scroll`, () => {
		q.current = {
			top: w.current?.scrollTop ?? 0,
			left: w.current?.scrollLeft ?? 0
		};
	});
	let ge = (e) => {
		if (t.isFocused) {
			i(e.currentTarget, l(e)) || t.setFocused(!1);
			return;
		}
		if (!i(e.currentTarget, l(e))) return;
		let r = v();
		t.setFocused(!0);
		let a = (e) => {
			e != null && (t.setFocusedKey(e), x && !t.isSelected(e) && t.replaceSelection(e));
		};
		if (j && (r === `keyboard` || r === `virtual`)) a(j === `first` ? n.getFirstKey?.() : n.getLastKey?.());
		else if (t.focusedKey == null) {
			let r = e.relatedTarget;
			r && e.currentTarget.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING ? a(t.lastSelectedKey ?? n.getLastKey?.()) : a(t.firstSelectedKey ?? n.getFirstKey?.());
		} else w.current && (w.current.scrollTop = q.current.top, w.current.scrollLeft = q.current.left);
		if (t.focusedKey != null && w.current) {
			let e = G(o, t.focusedKey);
			e instanceof HTMLElement && (!y(e) && !S && b(e), (r === `keyboard` || j && r === `virtual`) && ie(e, { containingElement: o.current }));
		}
	}, _e = (e) => {
		i(e.currentTarget, e.relatedTarget) || t.setFocused(!1);
	}, J = (0, N.useRef)(!1);
	k(o, E, S ? (e) => {
		let { detail: n } = e;
		e.stopPropagation(), t.setFocused(!0), n?.focusStrategy === `first` && (J.current = !0);
	} : void 0);
	let Y = n.getFirstKey?.() ?? null;
	pe(() => {
		if (J.current) {
			if (Y == null) {
				let e = c();
				ne(o.current), T(e, null), t.collection.size > 0 && (J.current = !1);
			} else t.setFocusedKey(Y), J.current = !1;
		}
	}, [Y, t.collection.size]), pe(() => {
		t.collection.size > 0 && (J.current = !1);
	}, [t.focusedKey]), k(o, O, S ? (e) => {
		e.stopPropagation(), t.setFocused(!1), e.detail?.clearFocusKey && t.setFocusedKey(null);
	} : void 0);
	let ve = (0, N.useRef)(s), X = (0, N.useRef)(!1);
	(0, N.useEffect)(() => {
		if (ve.current) {
			let e = null;
			s === `first` && (e = n.getFirstKey?.() ?? null), s === `last` && (e = n.getLastKey?.() ?? null);
			let r = t.selectedKeys;
			if (r.size) {
				for (let n of r) if (t.canSelectItem(n)) {
					e = n;
					break;
				}
			}
			t.setFocused(!0), t.setFocusedKey(e), e != null && x && !r.size && t.canSelectItem(e) && t.replaceSelection(e), e == null && !S && o.current && u(o.current), t.collection.size > 0 && (ve.current = !1, X.current = !0);
		}
	});
	let ye = (0, N.useRef)(t.focusedKey), Z = (0, N.useRef)(null);
	(0, N.useEffect)(() => {
		if (t.isFocused && t.focusedKey != null && (t.focusedKey !== ye.current || X.current) && w.current && o.current) {
			let e = v(), n = G(o, t.focusedKey);
			if (!(n instanceof HTMLElement)) return;
			(e === `keyboard` || X.current) && (Z.current && cancelAnimationFrame(Z.current), Z.current = requestAnimationFrame(() => {
				w.current && (H(w.current, n), e !== `virtual` && ie(n, { containingElement: o.current }));
			}));
		}
		!S && t.isFocused && t.focusedKey == null && ye.current != null && o.current && u(o.current), ye.current = t.focusedKey, X.current = !1;
	}), (0, N.useEffect)(() => () => {
		Z.current && cancelAnimationFrame(Z.current);
	}, []), k(o, `react-aria-focus-scope-restore`, (e) => {
		e.preventDefault(), t.setFocused(!0);
	});
	let Q = {
		...h(he, me),
		onFocus: ge,
		onBlur: _e,
		onMouseDown(e) {
			w.current === l(e) && e.preventDefault();
		}
	}, { typeSelectProps: be } = fe({
		keyboardDelegate: n,
		selectionManager: t
	});
	te || (Q = h(be, Q));
	let $;
	S || ($ = t.focusedKey == null ? 0 : -1);
	let xe = le(t.collection);
	return { collectionProps: h(Q, {
		tabIndex: $,
		"data-collection": xe
	}) };
}
var he = 500;
function q(e) {
	let { isDisabled: t, pointerType: n, onLongPressStart: r, onLongPressEnd: i, onLongPress: a, threshold: c = he, accessibilityDescription: l } = e, u = (0, N.useRef)(void 0), { addGlobalListener: f, removeAllGlobalListeners: p } = s(), m = (e) => n ? e.pointerType === n : e.pointerType === `mouse` || e.pointerType === `touch`, { pressProps: g } = o({
		isDisabled: t,
		onPressStart(e) {
			if (e.continuePropagation(), m(e)) {
				r && r({
					...e,
					type: `longpressstart`
				}), u.current = setTimeout(() => {
					e.target.dispatchEvent(new PointerEvent(`pointercancel`, { bubbles: !0 })), f(e.target, `click`, (e) => e.preventDefault(), { once: !0 }), d(e.target).activeElement !== e.target && b(e.target), a && a({
						...e,
						type: `longpress`
					}), u.current = void 0;
				}, c), e.pointerType === `touch` && f(e.target, `contextmenu`, (e) => e.preventDefault(), { once: !0 });
				let t = w(e.target);
				f(t, `pointerup`, () => {
					setTimeout(() => {
						p();
					}, 100);
				}, { once: !0 });
			}
		},
		onPressEnd(e) {
			u.current && clearTimeout(u.current), i && m(e) && i({
				...e,
				type: `longpressend`
			});
		}
	}), _ = W(a && !t ? l : void 0);
	return { longPressProps: h(g, _) };
}
function ge(e) {
	let { id: t, selectionManager: n, key: r, ref: i, shouldSelectOnPressUp: s, shouldUseVirtualFocus: d, focus: f, isDisabled: p, onAction: m, allowsDifferentPressOrigin: g, linkBehavior: v = `action` } = e, y = ee();
	t = _(t);
	let b = (e) => {
		if (e.pointerType === `keyboard` && se(e)) n.toggleSelection(r);
		else {
			if (n.selectionMode === `none`) return;
			if (n.isLink(r)) {
				if (v === `selection` && i.current) {
					let t = n.getItemProps(r);
					y.open(i.current, e, t.href, t.routerOptions), n.setSelectedKeys(n.selectedKeys);
					return;
				}
				if (v === `override` || v === `none`) return;
			}
			n.selectionMode === `single` ? n.isSelected(r) && !n.disallowEmptySelection ? n.toggleSelection(r) : n.replaceSelection(r) : e && e.shiftKey ? n.extendSelection(r) : n.selectionBehavior === `toggle` || e && (D(e) || e.pointerType === `touch` || e.pointerType === `virtual`) ? n.toggleSelection(r) : n.replaceSelection(r);
		}
	};
	(0, N.useEffect)(() => {
		r === n.focusedKey && n.isFocused && (d ? ne(i.current) : f ? f() : c() !== i.current && i.current && u(i.current));
	}, [
		i,
		r,
		n.focusedKey,
		n.childFocusStrategy,
		n.isFocused,
		d
	]), p ||= n.isDisabled(r);
	let x = {};
	!d && !p ? x = {
		tabIndex: r === n.focusedKey ? 0 : -1,
		onFocus(e) {
			l(e) === i.current && n.setFocusedKey(r);
		}
	} : p && (x.onMouseDown = (e) => {
		e.preventDefault();
	}), (0, N.useEffect)(() => {
		p && n.focusedKey === r && n.setFocusedKey(null);
	}, [
		n,
		p,
		r
	]);
	let C = n.isLink(r) && v === `override`, w = m && e.UNSTABLE_itemBehavior === `action`, T = n.isLink(r) && v !== `selection` && v !== `none`, E = !p && n.canSelectItem(r) && !C && !w, O = (m || T) && !p, k = O && (n.selectionBehavior === `replace` ? !E : !E || n.isEmpty), A = O && E && n.selectionBehavior === `replace`, j = k || A, M = (0, N.useRef)(null), P = j && E, F = (0, N.useRef)(!1), I = (0, N.useRef)(!1), L = n.getItemProps(r), R = (e) => {
		m && (m(), i.current?.dispatchEvent(new CustomEvent(`react-aria-item-action`, { bubbles: !0 }))), T && i.current && y.open(i.current, e, L.href, L.routerOptions);
	}, z = { ref: i };
	s ? (z.onPressStart = (e) => {
		M.current = e.pointerType, F.current = P, e.pointerType === `keyboard` && (!j || J(e.key)) && b(e);
	}, g ? (z.onPressUp = k ? void 0 : (e) => {
		e.pointerType === `mouse` && E && b(e);
	}, z.onPress = k ? R : (e) => {
		e.pointerType !== `keyboard` && e.pointerType !== `mouse` && E && b(e);
	}) : z.onPress = (e) => {
		if (k || A && e.pointerType !== `mouse`) {
			if (e.pointerType === `keyboard` && !_e(e.key)) return;
			R(e);
		} else e.pointerType !== `keyboard` && E && b(e);
	}) : (z.onPressStart = (e) => {
		M.current = e.pointerType, F.current = P, I.current = k, E && (e.pointerType === `mouse` && !k || e.pointerType === `keyboard` && (!O || J(e.key))) && b(e);
	}, z.onPress = (e) => {
		(e.pointerType === `touch` || e.pointerType === `pen` || e.pointerType === `virtual` || e.pointerType === `keyboard` && j && _e(e.key) || e.pointerType === `mouse` && I.current) && (j ? R(e) : E && b(e));
	});
	let B = ue(n.collection);
	if (x[`data-collection`] = B, x[`data-key`] = r, z.preventFocusOnPress = d, d && (z = h(z, {
		onPressStart(e) {
			e.pointerType !== `touch` && (n.setFocused(!0), n.setFocusedKey(r));
		},
		onPress(e) {
			e.pointerType === `touch` && (n.setFocused(!0), n.setFocusedKey(r));
		}
	})), L) for (let e of [
		`onPressStart`,
		`onPressEnd`,
		`onPressChange`,
		`onPress`,
		`onPressUp`,
		`onClick`
	]) L[e] && (z[e] = S(z[e], L[e]));
	let { pressProps: V, isPressed: H } = o(z), re = A ? (e) => {
		M.current === `mouse` && (e.stopPropagation(), e.preventDefault(), R(e));
	} : void 0, { longPressProps: ie } = q({
		isDisabled: !P,
		onLongPress(e) {
			e.pointerType === `touch` && (b(e), n.setSelectionBehavior(`toggle`));
		}
	}), ae = (e) => {
		M.current === `touch` && F.current && e.preventDefault();
	}, oe = v !== `none` && n.isLink(r) ? (e) => {
		te.isOpening || e.preventDefault();
	} : void 0, U = h(x, E || k || d && !p ? V : {}, P ? ie : {}, {
		onDoubleClick: re,
		onDragStartCapture: ae,
		onClick: oe,
		id: t
	}, d ? { onMouseDown: (e) => e.preventDefault() } : void 0), W = (e) => {
		let t = e;
		for (; t && t !== i.current;) {
			let e = t.getAttribute(`data-collection`);
			if (e != null) return e !== B;
			t = t.parentElement;
		}
		return a(e);
	}, G = U.onPointerDown;
	U.onPointerDown = (e) => {
		let t = l(e);
		t && t !== i.current && W(t) ? e.stopPropagation() : G?.(e);
	};
	let ce = U.onMouseDown;
	return U.onMouseDown = (e) => {
		let t = l(e);
		t && t !== i.current && W(t) ? e.stopPropagation() : ce?.(e);
	}, {
		itemProps: U,
		isPressed: H,
		isSelected: n.isSelected(r),
		isFocused: n.isFocused && n.focusedKey === r,
		isDisabled: p,
		allowsSelection: E,
		hasAction: j
	};
}
function _e(e) {
	return e === `Enter`;
}
function J(e) {
	return e === ` `;
}
function Y(e, t) {
	return typeof t.getChildren == `function` ? t.getChildren(e.key) : e.childNodes;
}
function ve(e) {
	return X(e, 0);
}
function X(e, t) {
	if (t < 0) return;
	let n = 0;
	for (let r of e) {
		if (n === t) return r;
		n++;
	}
}
function ye(e) {
	let t;
	for (let n of e) t = n;
	return t;
}
function Z(e, t, n) {
	if (t.parentKey === n.parentKey) return t.index - n.index;
	let r = [...Q(e, t), t], i = [...Q(e, n), n], a = r.slice(0, i.length).findIndex((e, t) => e !== i[t]);
	return a === -1 ? r.findIndex((e) => e === n) >= 0 ? 1 : (i.findIndex((e) => e === t), -1) : (t = r[a], n = i[a], t.index - n.index);
}
function Q(e, t) {
	let n = [], r = t;
	for (; r?.parentKey != null;) r = e.getItem(r.parentKey), r && n.unshift(r);
	return n;
}
function be(e) {
	let t = N.version.split(`.`);
	return parseInt(t[0], 10) >= 19 ? e : e ? `true` : void 0;
}
var $ = class e extends Set {
	constructor(t, n, r) {
		super(t), t instanceof e ? (this.anchorKey = n ?? t.anchorKey, this.currentKey = r ?? t.currentKey) : (this.anchorKey = n ?? null, this.currentKey = r ?? null);
	}
};
function xe(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function Se(e) {
	let { selectionMode: t = `none`, disallowEmptySelection: n = !1, allowDuplicateSelectionEvents: r, selectionBehavior: i = `toggle`, disabledBehavior: a = `all` } = e, o = (0, N.useRef)(!1), [, s] = (0, N.useState)(!1), c = (0, N.useRef)(null), l = (0, N.useRef)(null), [, u] = (0, N.useState)(null), d = (0, N.useMemo)(() => Ce(e.selectedKeys), [e.selectedKeys]), f = (0, N.useMemo)(() => Ce(e.defaultSelectedKeys, new $()), [e.defaultSelectedKeys]), [p, m] = A(d, f, e.onSelectionChange), h = (0, N.useMemo)(() => e.disabledKeys ? new Set(e.disabledKeys) : new Set(), [e.disabledKeys]), [g, _] = (0, N.useState)(i);
	i === `replace` && g === `toggle` && typeof p == `object` && p.size === 0 && _(`replace`);
	let v = (0, N.useRef)(i);
	return (0, N.useEffect)(() => {
		i !== v.current && (_(i), v.current = i);
	}, [i]), {
		selectionMode: t,
		disallowEmptySelection: n,
		selectionBehavior: g,
		setSelectionBehavior: _,
		get isFocused() {
			return o.current;
		},
		setFocused(e) {
			o.current = e, s(e);
		},
		get focusedKey() {
			return c.current;
		},
		get childFocusStrategy() {
			return l.current;
		},
		setFocusedKey(e, t = `first`) {
			c.current = e, l.current = t, u(e);
		},
		selectedKeys: p,
		setSelectedKeys(e) {
			(r || !xe(e, p)) && m(e);
		},
		disabledKeys: h,
		disabledBehavior: a
	};
}
function Ce(e, t) {
	return e ? e === `all` ? `all` : new $(e) : t;
}
var we = class e {
	constructor(e, t, n) {
		this.collection = e, this.state = t, this.allowsCellSelection = n?.allowsCellSelection ?? !1, this._isSelectAll = null, this.layoutDelegate = n?.layoutDelegate || null, this.fullCollection = n?.fullCollection || null;
	}
	get selectionMode() {
		return this.state.selectionMode;
	}
	get disallowEmptySelection() {
		return this.state.disallowEmptySelection;
	}
	get selectionBehavior() {
		return this.state.selectionBehavior;
	}
	setSelectionBehavior(e) {
		this.state.setSelectionBehavior(e);
	}
	get isFocused() {
		return this.state.isFocused;
	}
	setFocused(e) {
		this.state.setFocused(e);
	}
	get focusedKey() {
		return this.state.focusedKey;
	}
	get childFocusStrategy() {
		return this.state.childFocusStrategy;
	}
	setFocusedKey(e, t) {
		(e == null || this.collection.getItem(e)) && this.state.setFocusedKey(e, t);
	}
	get selectedKeys() {
		return this.state.selectedKeys === `all` ? new Set(this.getSelectAllKeys()) : this.state.selectedKeys;
	}
	get rawSelection() {
		return this.state.selectedKeys;
	}
	isSelected(e) {
		if (this.state.selectionMode === `none`) return !1;
		let t = this.getKey(e);
		return t == null ? !1 : this.state.selectedKeys === `all` ? this.canSelectItem(t) : this.state.selectedKeys.has(t);
	}
	get isEmpty() {
		return this.state.selectedKeys !== `all` && this.state.selectedKeys.size === 0;
	}
	get isSelectAll() {
		if (this.isEmpty) return !1;
		if (this.state.selectedKeys === `all`) return !0;
		if (this._isSelectAll != null) return this._isSelectAll;
		let e = this.getSelectAllKeys(), t = this.state.selectedKeys;
		return this._isSelectAll = e.every((e) => t.has(e)), this._isSelectAll;
	}
	get firstSelectedKey() {
		let e = null;
		for (let t of this.state.selectedKeys) {
			let n = this.collection.getItem(t);
			(!e || n && Z(this.collection, n, e) < 0) && (e = n);
		}
		return e?.key ?? null;
	}
	get lastSelectedKey() {
		let e = null;
		for (let t of this.state.selectedKeys) {
			let n = this.collection.getItem(t);
			(!e || n && Z(this.collection, n, e) > 0) && (e = n);
		}
		return e?.key ?? null;
	}
	get disabledKeys() {
		return this.state.disabledKeys;
	}
	get disabledBehavior() {
		return this.state.disabledBehavior;
	}
	extendSelection(e) {
		if (this.selectionMode === `none`) return;
		if (this.selectionMode === `single`) {
			this.replaceSelection(e);
			return;
		}
		let t = this.getKey(e);
		if (t == null) return;
		let n;
		if (this.state.selectedKeys === `all`) n = new $([t], t, t);
		else {
			let e = this.state.selectedKeys, r = e.anchorKey ?? t;
			n = new $(e, r, t);
			for (let i of this.getKeyRange(r, e.currentKey ?? t)) n.delete(i);
			for (let e of this.getKeyRange(t, r)) this.canSelectItem(e) && n.add(e);
		}
		this.state.setSelectedKeys(n);
	}
	getKeyRange(e, t) {
		let n = this.collection.getItem(e), r = this.collection.getItem(t);
		return n && r ? Z(this.collection, n, r) <= 0 ? this.getKeyRangeInternal(e, t) : this.getKeyRangeInternal(t, e) : [];
	}
	getKeyRangeInternal(e, t) {
		if (this.layoutDelegate?.getKeyRange) return this.layoutDelegate.getKeyRange(e, t);
		let n = [], r = e;
		for (; r != null;) {
			let e = this.collection.getItem(r);
			if (e && (e.type === `item` || e.type === `cell` && this.allowsCellSelection) && n.push(r), r === t) return n;
			r = this.collection.getKeyAfter(r);
		}
		return [];
	}
	getKey(e) {
		let t = this.collection.getItem(e);
		if (!t || t.type === `cell` && this.allowsCellSelection) return e;
		for (; t && t.type !== `item` && t.parentKey != null;) t = this.collection.getItem(t.parentKey);
		return !t || t.type !== `item` ? null : t.key;
	}
	toggleSelection(e) {
		if (this.selectionMode === `none`) return;
		if (this.selectionMode === `single` && !this.isSelected(e)) {
			this.replaceSelection(e);
			return;
		}
		let t = this.getKey(e);
		if (t == null) return;
		let n = new $(this.state.selectedKeys === `all` ? this.getSelectAllKeys() : this.state.selectedKeys);
		n.has(t) ? n.delete(t) : this.canSelectItem(t) && (n.add(t), n.anchorKey = t, n.currentKey = t), this.disallowEmptySelection && n.size === 0 || this.state.setSelectedKeys(n);
	}
	replaceSelection(e) {
		if (this.selectionMode === `none`) return;
		let t = this.getKey(e);
		if (t == null) return;
		let n = this.canSelectItem(t) ? new $([t], t, t) : new $();
		this.state.setSelectedKeys(n);
	}
	setSelectedKeys(e) {
		if (this.selectionMode === `none`) return;
		let t = new $();
		for (let n of e) {
			let e = this.getKey(n);
			if (e != null && (t.add(e), this.selectionMode === `single`)) break;
		}
		this.state.setSelectedKeys(t);
	}
	getSelectAllKeys() {
		let e = this.fullCollection ?? this.collection, t = [], n = (r) => {
			for (; r != null;) {
				if (this.canSelectItemIn(r, e)) {
					let i = e.getItem(r);
					i?.type === `item` && t.push(r), i?.hasChildNodes && (this.allowsCellSelection || i.type !== `item`) && n(ve(Y(i, e))?.key ?? null);
				}
				r = e.getKeyAfter(r);
			}
		};
		return n(e.getFirstKey()), t;
	}
	selectAll() {
		!this.isSelectAll && this.selectionMode === `multiple` && this.state.setSelectedKeys(`all`);
	}
	clearSelection() {
		!this.disallowEmptySelection && (this.state.selectedKeys === `all` || this.state.selectedKeys.size > 0) && this.state.setSelectedKeys(new $());
	}
	toggleSelectAll() {
		this.isSelectAll ? this.clearSelection() : this.selectAll();
	}
	select(e, t) {
		this.selectionMode !== `none` && (this.selectionMode === `single` ? this.isSelected(e) && !this.disallowEmptySelection ? this.toggleSelection(e) : this.replaceSelection(e) : this.selectionBehavior === `toggle` || t && (t.pointerType === `touch` || t.pointerType === `virtual`) ? this.toggleSelection(e) : this.replaceSelection(e));
	}
	isSelectionEqual(e) {
		if (e === this.state.selectedKeys) return !0;
		let t = this.selectedKeys;
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	canSelectItem(e) {
		return this.canSelectItemIn(e, this.collection);
	}
	canSelectItemIn(e, t) {
		if (this.state.selectionMode === `none` || this.state.disabledKeys.has(e)) return !1;
		let n = t.getItem(e);
		return !(!n || n?.props?.isDisabled || n.type === `cell` && !this.allowsCellSelection);
	}
	isDisabled(e) {
		let t = this.collection.getItem(e);
		return this.state.disabledBehavior === `all` && (this.state.disabledKeys.has(e) || !!t?.props?.isDisabled) && t?.props?.disabledBehavior !== `selection`;
	}
	isLink(e) {
		return !!this.collection.getItem(e)?.props?.href;
	}
	getItemProps(e) {
		return this.collection.getItem(e)?.props;
	}
	withCollection(t) {
		return new e(t, this.state, {
			allowsCellSelection: this.allowsCellSelection,
			layoutDelegate: this.layoutDelegate || void 0,
			fullCollection: this.fullCollection ?? this.collection
		});
	}
}, Te = class {
	build(e, t) {
		return this.context = t, Ee(() => this.iterateCollection(e));
	}
	*iterateCollection(e) {
		let { children: t, items: n } = e;
		if (N.isValidElement(t) && t.type === N.Fragment) yield* this.iterateCollection({
			children: t.props.children,
			items: n
		});
		else if (typeof t == `function`) {
			if (!n) throw Error(`props.children was a function but props.items is missing`);
			let e = 0;
			for (let r of n) yield* this.getFullNode({
				value: r,
				index: e
			}, { renderer: t }), e++;
		} else {
			let e = [];
			N.Children.forEach(t, (t) => {
				t && e.push(t);
			});
			let n = 0;
			for (let t of e) {
				let e = this.getFullNode({
					element: t,
					index: n
				}, {});
				for (let t of e) n++, yield t;
			}
		}
	}
	getKey(e, t, n, r) {
		if (e.key != null) return e.key;
		if (t.type === `cell` && t.key != null) return `${r}${t.key}`;
		let i = t.value;
		if (i != null) {
			let e = i.key ?? i.id;
			if (e == null) throw Error(`No key found for item`);
			return e;
		}
		return r ? `${r}.${t.index}` : `$.${t.index}`;
	}
	getChildState(e, t) {
		return { renderer: t.renderer || e.renderer };
	}
	*getFullNode(e, t, n, r) {
		if (N.isValidElement(e.element) && e.element.type === N.Fragment) {
			let i = [];
			N.Children.forEach(e.element.props.children, (e) => {
				i.push(e);
			});
			let a = e.index ?? 0;
			for (let e of i) yield* this.getFullNode({
				element: e,
				index: a++
			}, t, n, r);
			return;
		}
		let i = e.element;
		if (!i && e.value && t && t.renderer) {
			let n = this.cache.get(e.value);
			if (n && (!n.shouldInvalidate || !n.shouldInvalidate(this.context))) {
				n.index = e.index, n.parentKey = r ? r.key : null, yield n;
				return;
			}
			i = t.renderer(e.value);
		}
		if (N.isValidElement(i)) {
			let a = i.type;
			if (typeof a != `function` && typeof a.getCollectionNode != `function`) {
				let e = i.type;
				throw Error(`Unknown element <${e}> in collection.`);
			}
			let o = a.getCollectionNode(i.props, this.context), s = e.index ?? 0, c = o.next();
			for (; !c.done && c.value;) {
				let a = c.value;
				e.index = s;
				let l = a.key ?? null;
				l ??= a.element ? null : this.getKey(i, e, t, n);
				let u = [...this.getFullNode({
					...a,
					key: l,
					index: s,
					wrapper: De(e.wrapper, a.wrapper)
				}, this.getChildState(t, a), n ? `${n}${i.key}` : i.key, r)];
				for (let t of u) {
					if (t.value = a.value ?? e.value ?? null, t.value && this.cache.set(t.value, t), e.type && t.type !== e.type) throw Error(`Unsupported type <${Oe(t.type)}> in <${Oe(r?.type ?? `unknown parent type`)}>. Only <${Oe(e.type)}> is supported.`);
					s++, yield t;
				}
				c = o.next(u);
			}
			return;
		}
		if (e.key == null || e.type == null) return;
		let a = this, o = {
			type: e.type,
			props: e.props,
			key: e.key,
			parentKey: r ? r.key : null,
			value: e.value ?? null,
			level: (r?.level ?? 0) + +(r?.type === `item`),
			index: e.index,
			rendered: e.rendered,
			textValue: e.textValue ?? ``,
			"aria-label": e[`aria-label`],
			wrapper: e.wrapper,
			shouldInvalidate: e.shouldInvalidate,
			hasChildNodes: e.hasChildNodes || !1,
			childNodes: Ee(function* () {
				if (!e.hasChildNodes || !e.childNodes) return;
				let n = 0;
				for (let r of e.childNodes()) {
					r.key != null && (r.key = `${o.key}${r.key}`);
					let e = a.getFullNode({
						...r,
						index: n
					}, a.getChildState(t, r), o.key, o);
					for (let t of e) n++, yield t;
				}
			})
		};
		yield o;
	}
	constructor() {
		this.cache = new WeakMap();
	}
};
function Ee(e) {
	let t = [], n = null;
	return { *[Symbol.iterator]() {
		for (let e of t) yield e;
		n ||= e();
		for (let e of n) t.push(e), yield e;
	} };
}
function De(e, t) {
	if (e && t) return (n) => e(t(n));
	if (e) return e;
	if (t) return t;
}
function Oe(e) {
	return e[0].toUpperCase() + e.slice(1);
}
function ke(e, t, n) {
	let r = (0, N.useMemo)(() => new Te(), []), { children: i, items: a, collection: o } = e;
	return (0, N.useMemo)(() => o || t(r.build({
		children: i,
		items: a
	}, n)), [
		r,
		i,
		a,
		o,
		n,
		t
	]);
}
export { L as _, Y as a, F as b, ve as c, me as d, fe as f, B as g, ie as h, be as i, ge as l, W as m, we as n, X as o, G as p, Se as r, ye as s, ke as t, q as u, R as v, P as x, z as y };
