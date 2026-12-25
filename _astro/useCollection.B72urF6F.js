import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t, t as n } from "./react-dom.D67QX-DD.js";
import { $, At as i, Dt as a, I as o, L, Mt as T, Pt as l, Q as u, Rt as E, St as f, Tt as p, X, Zt as h, bt as g, en as _, it as v, jt as y, kt as b, mt as ee, nn as x, pt as te, rn as S, wt as C, zt as w } from "./useOverflow.B66oVrUV.js";
import { c, d, i as D, l as ne, u as O } from "./Autocomplete.CTpFc7fG.js";
import { t as k } from "./useEvent.CgKw39Dc.js";
import { t as A } from "./useControlledState.CEBVubR6.js";
import { a as j } from "./CollectionBuilder.mMqKSd6C.js";
import { r as M } from "./FocusScope.DUyiifMt.js";
var N = e(t(), 1), r = N.createContext(null), F = {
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
			}), r, s(e, t, n));
		}
	});
}
function s(e, t, n) {
	let r = t.key, i = e.getKeyAfter(r), a = i == null ? null : e.getItem(i);
	for (; a != null && a.type !== `item`;) i = e.getKeyAfter(a.key), a = i == null ? null : e.getItem(i);
	let o = t.nextKey == null ? null : e.getItem(t.nextKey);
	for (; o != null && o.type !== `item`;) o = o.nextKey == null ? null : e.getItem(o.nextKey);
	let L = [];
	if (o == null) {
		let r = t;
		for (; r?.type === `item` && (!a || r.parentKey !== a.parentKey && a.level < r.level);) {
			let t = n({
				type: `item`,
				key: r.key,
				dropPosition: `after`
			});
			N.isValidElement(t) && L.push(N.cloneElement(t, { key: `${r.key}-after` })), r = r.parentKey == null ? null : e.getItem(r.parentKey);
		}
	}
	return L;
}
var R = N.createContext(F);
function z(e) {
	return N.useMemo(() => e == null ? null : new Set([e]), [e]);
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
	let { block: i = `nearest`, inline: a = `nearest` } = r, o = e.scrollTop, L = e.scrollLeft, T = e.getBoundingClientRect(), l = window.getComputedStyle(t), u = window.getComputedStyle(e), E = document.scrollingElement || document.documentElement, f = e === E, X = e === E ? 0 : T.top, h = e === E ? e.clientHeight : T.bottom, _ = e === E ? 0 : T.left, v = e === E ? e.clientWidth : T.right, y = parseFloat(l.scrollMarginTop) || 0, b = parseFloat(l.scrollMarginBottom) || 0, ee = parseFloat(l.scrollMarginLeft) || 0, x = parseFloat(l.scrollMarginRight) || 0, te = parseFloat(u.scrollPaddingTop) || 0, S = parseFloat(u.scrollPaddingBottom) || 0, C = parseFloat(u.scrollPaddingLeft) || 0, w = parseFloat(u.scrollPaddingRight) || 0, c = parseFloat(u.borderTopWidth) || 0, d = parseFloat(u.borderBottomWidth) || 0, D = parseFloat(u.borderLeftWidth) || 0, ne = parseFloat(u.borderRightWidth) || 0, O = n.top - y, k = n.bottom + b, A = n.left - ee, j = n.right + x, M = e === E ? 0 : D + ne, N = e === E ? 0 : c + d, $ = e === E ? 0 : e.offsetWidth - e.clientWidth - M, F = e === E ? 0 : e.offsetHeight - e.clientHeight - N, I = X + (f ? 0 : c) + te, s = h - (f ? 0 : d) - S - F, R = _ + (f ? 0 : D) + C, z = v - (f ? 0 : ne) - w;
	p() && g() || u.direction === `ltr` ? z -= $ : u.direction === `rtl` && (R += $);
	let B = O < I || k > s, V = A < R || j > z;
	if (B && i === `start`) o += O - I;
	else if (B && i === `center`) o += (O + k) / 2 - (I + s) / 2;
	else if (B && i === `end`) o += k - s;
	else if (B && i === `nearest`) {
		let e = O - I, t = k - s;
		o += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	if (V && a === `start`) L += A - R;
	else if (V && a === `center`) L += (A + j) / 2 - (R + z) / 2;
	else if (V && a === `end`) L += j - z;
	else if (V && a === `nearest`) {
		let e = A - R, t = j - z;
		L += Math.abs(e) <= Math.abs(t) ? e : t;
	}
	e.scrollTo({
		left: L,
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
	let [t, n] = N.useState();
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
var ce = new WeakMap(), le = 1e3;
function ue(e) {
	let { keyboardDelegate: t, selectionManager: n, onTypeSelect: r } = e, a = N.useRef({
		search: ``,
		timeout: void 0
	});
	return N.useEffect(() => {
		let e = a.current.timeout;
		return () => {
			clearTimeout(e);
		};
	}, [a]), { typeSelectProps: {
		onKeyDownCapture: t.getKeyForSearch ? (e) => {
			if (a.current.search.length > 0 && e.key === ` `) {
				if (e.preventDefault(), (!(`continuePropagation` in e) || `continuePropagation` in e && !e.isPropagationStopped()) && e.stopPropagation(), a.current.search += ` `, t.getKeyForSearch != null) {
					let e = t.getKeyForSearch(a.current.search, n.focusedKey);
					(e ??= t.getKeyForSearch(a.current.search)) != null && (n.setFocusedKey(e), r && r(e));
				}
				clearTimeout(a.current.timeout), a.current.timeout = setTimeout(() => {
					a.current.search = ``;
				}, le);
			}
		} : void 0,
		onKeyDown: t.getKeyForSearch ? (e) => {
			let o = function(e) {
				return e.length === 1 || !/^[A-Z]/i.test(e) ? e : ``;
			}(e.key);
			if (!(!o || e.ctrlKey || e.metaKey || e.altKey || !i(e.currentTarget, l(e)) || a.current.search.length === 0 && o === ` `)) {
				if (a.current.search += o, t.getKeyForSearch != null) {
					let i = t.getKeyForSearch(a.current.search, n.focusedKey);
					if ((i ??= t.getKeyForSearch(a.current.search)) != null) n.setFocusedKey(i), r && r(i), e.preventDefault(), `continuePropagation` in e || e.stopPropagation();
					else {
						a.current.search = ``, clearTimeout(a.current.timeout), a.current.timeout = void 0;
						return;
					}
				}
				clearTimeout(a.current.timeout), a.current.timeout = setTimeout(() => {
					a.current.search = ``;
				}, le);
			}
		} : void 0
	} };
}
function de(e, t) {
	let n = N.useRef(!0), r = N.useRef(null);
	x(() => (n.current = !0, () => {
		n.current = !1;
	}), []), x(() => {
		n.current ? n.current = !1 : (!r.current || t.some((e, t) => !Object.is(e, r[t]))) && e(), r.current = t;
	}, t);
}
function et(e) {
	let { selectionManager: t, keyboardDelegate: n, ref: r, autoFocus: o = !1, shouldFocusWrap: L = !1, disallowEmptySelection: E = !1, disallowSelectAll: p = !1, escapeKeyBehavior: g = `clearSelection`, selectOnFocus: x = t.selectionBehavior === `replace`, disallowTypeAhead: te = !1, shouldUseVirtualFocus: S, allowsTabNavigation: C = !1, scrollRef: w = r, linkBehavior: A = `action`, UNSTABLE_focusOnEntry: j } = e, { direction: F } = $(), I = ee(), s = (e, n, i) => {
		if (n != null) {
			if (t.isLink(n) && A === `selection` && x && !se(e)) {
				ae.flushSync(() => {
					t.setFocusedKey(n, i);
				});
				let a = G(r, n), o = t.getItemProps(n);
				if (a) {
					I.open(a, e, o.href, o.routerOptions);
					return;
				}
				return !1;
			}
			if (t.setFocusedKey(n, i), t.isLink(n) && A === `override`) return !1;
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
	}, R = (e) => {
		if (n.getKeyBelow) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyBelow?.(t.focusedKey);
			if (r == null && L && (r = n.getFirstKey?.(t.focusedKey)), r != null) {
				s(e, r);
				return;
			}
		}
		return !1;
	}, z = (e) => {
		if (n.getKeyAbove) {
			let r = t.focusedKey == null ? n.getLastKey?.() : n.getKeyAbove?.(t.focusedKey);
			if (r == null && L && (r = n.getLastKey?.(t.focusedKey)), r != null) {
				s(e, r);
				return;
			}
		}
		return !1;
	}, B = (e) => {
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
	}, V = (e) => {
		if (n.getKeyLeftOf) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyLeftOf?.(t.focusedKey);
			if (r == null && L && (r = F === `rtl` ? n.getFirstKey?.(t.focusedKey) : n.getLastKey?.(t.focusedKey)), r != null) {
				s(e, r, F === `rtl` ? `first` : `last`);
				return;
			}
		}
		return !1;
	}, re = (e) => {
		if (n.getKeyRightOf) {
			let r = t.focusedKey == null ? n.getFirstKey?.() : n.getKeyRightOf?.(t.focusedKey);
			if (r == null && L && (r = F === `rtl` ? n.getLastKey?.(t.focusedKey) : n.getFirstKey?.(t.focusedKey)), r != null) {
				s(e, r, F === `rtl` ? `last` : `first`);
				return;
			}
		}
		return !1;
	}, oe = (e) => {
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
	}, U = (e) => {
		if (n.getKeyPageBelow && t.focusedKey != null) {
			let r = n.getKeyPageBelow(t.focusedKey);
			if (r != null) return s(e, r);
		}
		return !1;
	}, W = (e) => {
		if (n.getKeyPageAbove && t.focusedKey != null) {
			let r = n.getKeyPageAbove(t.focusedKey);
			if (r != null) return s(e, r);
		}
		return !1;
	}, le = () => {
		if (t.selectionMode === `multiple` && p !== !0) t.selectAll();
		else return !1;
	}, et = () => {
		if (g === `clearSelection` && !E && t.selectedKeys.size !== 0) t.clearSelection();
		else return !1;
	}, tt = () => {
		if (!C && r.current) {
			let e = M(r.current, { tabbable: !0 }), t, n;
			do
				(n = e.lastChild()) && (t = n);
			while (n);
			let i = T();
			t && (!y(t) || i && !a(i)) && b(t);
		}
		return {
			shouldContinuePropagation: !0,
			shouldPreventDefault: !1
		};
	}, nt = () => (!C && r.current && r.current.focus(), {
		shouldContinuePropagation: !0,
		shouldPreventDefault: !1
	}), K = (e, t) => ({
		[f() ? e + `+Shift+Alt` : e + `+Shift+Control`]: t,
		[e + `+Shift`]: t,
		[f() ? e + `+Alt` : e + `+Control`]: t,
		[e]: t
	}), { keyboardProps: rt } = X({
		shortcuts: {
			...K(`ArrowDown`, R),
			...K(`ArrowUp`, z),
			...K(`ArrowLeft`, V),
			...K(`ArrowRight`, re),
			...K(`PageDown`, U),
			...K(`PageUp`, W)
		},
		allowRepeats: !0
	}), { keyboardProps: it } = X({ shortcuts: {
		...K(`Home`, B),
		...K(`End`, oe),
		"Mod+A": le,
		Escape: et,
		Tab: tt,
		"Tab+Shift": nt
	} }), q = N.useRef({
		top: 0,
		left: 0
	});
	k(w, `scroll`, () => {
		q.current = {
			top: w.current?.scrollTop ?? 0,
			left: w.current?.scrollLeft ?? 0
		};
	});
	let at = (e) => {
		if (t.isFocused) {
			i(e.currentTarget, l(e)) || t.setFocused(!1);
			return;
		}
		if (!i(e.currentTarget, l(e))) return;
		let a = v();
		t.setFocused(!0);
		let o = (e) => {
			e != null && (t.setFocusedKey(e), x && !t.isSelected(e) && t.replaceSelection(e));
		};
		if (j && (a === `keyboard` || a === `virtual`)) o(j === `first` ? n.getFirstKey?.() : n.getLastKey?.());
		else if (t.focusedKey == null) {
			let r = e.relatedTarget;
			r && e.currentTarget.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING ? o(t.lastSelectedKey ?? n.getLastKey?.()) : o(t.firstSelectedKey ?? n.getFirstKey?.());
		} else w.current && (w.current.scrollTop = q.current.top, w.current.scrollLeft = q.current.left);
		if (t.focusedKey != null && w.current) {
			let e = G(r, t.focusedKey);
			e instanceof HTMLElement && (!y(e) && !S && b(e), a === `keyboard` || j && a === `virtual`) && ie(e, { containingElement: r.current });
		}
	}, ot = (e) => {
		i(e.currentTarget, e.relatedTarget) || t.setFocused(!1);
	}, J = N.useRef(!1);
	k(r, d, S ? (e) => {
		let { detail: n } = e;
		e.stopPropagation(), t.setFocused(!0), n?.focusStrategy === `first` && (J.current = !0);
	} : void 0);
	let Y = n.getFirstKey?.() ?? null;
	de(() => {
		if (J.current) {
			if (Y == null) {
				let e = T();
				ne(r.current), c(e, null), t.collection.size > 0 && (J.current = !1);
			} else t.setFocusedKey(Y), J.current = !1;
		}
	}, [Y, t.collection.size]), de(() => {
		t.collection.size > 0 && (J.current = !1);
	}, [t.focusedKey]), k(r, O, S ? (e) => {
		e.stopPropagation(), t.setFocused(!1), e.detail?.clearFocusKey && t.setFocusedKey(null);
	} : void 0);
	let st = N.useRef(o), m = N.useRef(!1);
	N.useEffect(() => {
		if (st.current) {
			let e = null;
			o === `first` && (e = n.getFirstKey?.() ?? null), o === `last` && (e = n.getLastKey?.() ?? null);
			let i = t.selectedKeys;
			if (i.size) {
				for (let n of i) if (t.canSelectItem(n)) {
					e = n;
					break;
				}
			}
			t.setFocused(!0), t.setFocusedKey(e), e != null && x && !i.size && t.canSelectItem(e) && t.replaceSelection(e), e == null && !S && r.current && u(r.current), t.collection.size > 0 && (st.current = !1, m.current = !0);
		}
	});
	let Z = N.useRef(t.focusedKey), Q = N.useRef(null);
	N.useEffect(() => {
		if (t.isFocused && t.focusedKey != null && (t.focusedKey !== Z.current || m.current) && w.current && r.current) {
			let e = v(), n = G(r, t.focusedKey);
			if (!(n instanceof HTMLElement)) return;
			(e === `keyboard` || m.current) && (Q.current && cancelAnimationFrame(Q.current), Q.current = requestAnimationFrame(() => {
				w.current && (H(w.current, n), e !== `virtual` && ie(n, { containingElement: r.current }));
			}));
		}
		!S && t.isFocused && t.focusedKey == null && Z.current != null && r.current && u(r.current), Z.current = t.focusedKey, m.current = !1;
	}), N.useEffect(() => () => {
		Q.current && cancelAnimationFrame(Q.current);
	}, []), k(r, `react-aria-focus-scope-restore`, (e) => {
		e.preventDefault(), t.setFocused(!0);
	});
	let P = {
		...h(it, rt),
		onFocus: at,
		onBlur: ot,
		onMouseDown(e) {
			w.current === l(e) && e.preventDefault();
		}
	}, { typeSelectProps: ct } = ue({
		keyboardDelegate: n,
		selectionManager: t
	}), lt;
	te || (P = h(ct, P)), S || (lt = t.focusedKey == null ? 0 : -1);
	let ut = function(e) {
		let t = _();
		return ce.set(e, t), t;
	}(t.collection);
	return { collectionProps: h(P, {
		tabIndex: lt,
		"data-collection": ut
	}) };
}
var tt = 500;
function nt(e) {
	let { isDisabled: t, pointerType: n, onLongPressStart: r, onLongPressEnd: i, onLongPress: a, threshold: T = tt, accessibilityDescription: l } = e, u = N.useRef(void 0), { addGlobalListener: f, removeAllGlobalListeners: p } = L(), X = (e) => n ? e.pointerType === n : e.pointerType === `mouse` || e.pointerType === `touch`, { pressProps: g } = o({
		isDisabled: t,
		onPressStart(e) {
			if (e.continuePropagation(), X(e)) {
				r && r({
					...e,
					type: `longpressstart`
				}), u.current = setTimeout(() => {
					e.target.dispatchEvent(new PointerEvent(`pointercancel`, { bubbles: !0 })), f(e.target, `click`, (e) => e.preventDefault(), { once: !0 }), E(e.target).activeElement !== e.target && b(e.target), a && a({
						...e,
						type: `longpress`
					}), u.current = void 0;
				}, T), e.pointerType === `touch` && f(e.target, `contextmenu`, (e) => e.preventDefault(), { once: !0 });
				let t = w(e.target);
				f(t, `pointerup`, () => {
					setTimeout(() => {
						p();
					}, 100);
				}, { once: !0 });
			}
		},
		onPressEnd(e) {
			u.current && clearTimeout(u.current), i && X(e) && i({
				...e,
				type: `longpressend`
			});
		}
	}), _ = W(a && !t ? l : void 0);
	return { longPressProps: h(g, _) };
}
function K(e) {
	let { id: t, selectionManager: n, key: r, ref: i, shouldSelectOnPressUp: L, shouldUseVirtualFocus: E, focus: f, isDisabled: p, onAction: X, allowsDifferentPressOrigin: g, linkBehavior: v = `action` } = e, y = ee();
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
	N.useEffect(() => {
		r === n.focusedKey && n.isFocused && (E ? ne(i.current) : f ? f() : T() !== i.current && i.current && u(i.current));
	}, [
		i,
		r,
		n.focusedKey,
		n.childFocusStrategy,
		n.isFocused,
		E
	]), p ||= n.isDisabled(r);
	let x = {};
	!E && !p ? x = {
		tabIndex: r === n.focusedKey ? 0 : -1,
		onFocus(e) {
			l(e) === i.current && n.setFocusedKey(r);
		}
	} : p && (x.onMouseDown = (e) => {
		e.preventDefault();
	}), N.useEffect(() => {
		p && n.focusedKey === r && n.setFocusedKey(null);
	}, [
		n,
		p,
		r
	]);
	let C = n.isLink(r) && v === `override`, w = X && e.UNSTABLE_itemBehavior === `action`, c = n.isLink(r) && v !== `selection` && v !== `none`, d = !p && n.canSelectItem(r) && !C && !w, O = (X || c) && !p, k = O && (n.selectionBehavior === `replace` ? !d : !d || n.isEmpty), A = O && d && n.selectionBehavior === `replace`, j = k || A, M = N.useRef(null), $ = j && d, F = N.useRef(!1), I = N.useRef(!1), s = n.getItemProps(r), R = (e) => {
		X && (X(), i.current?.dispatchEvent(new CustomEvent(`react-aria-item-action`, { bubbles: !0 }))), c && i.current && y.open(i.current, e, s.href, s.routerOptions);
	}, z = { ref: i };
	L ? (z.onPressStart = (e) => {
		M.current = e.pointerType, F.current = $, e.pointerType === `keyboard` && (!j || it(e.key)) && b(e);
	}, g ? (z.onPressUp = k ? void 0 : (e) => {
		e.pointerType === `mouse` && d && b(e);
	}, z.onPress = k ? R : (e) => {
		e.pointerType !== `keyboard` && e.pointerType !== `mouse` && d && b(e);
	}) : z.onPress = (e) => {
		if (k || A && e.pointerType !== `mouse`) {
			if (e.pointerType === `keyboard` && !rt(e.key)) return;
			R(e);
		} else e.pointerType !== `keyboard` && d && b(e);
	}) : (z.onPressStart = (e) => {
		M.current = e.pointerType, F.current = $, I.current = k, d && (e.pointerType === `mouse` && !k || e.pointerType === `keyboard` && (!O || it(e.key))) && b(e);
	}, z.onPress = (e) => {
		(e.pointerType === `touch` || e.pointerType === `pen` || e.pointerType === `virtual` || e.pointerType === `keyboard` && j && rt(e.key) || e.pointerType === `mouse` && I.current) && (j ? R(e) : d && b(e));
	});
	let B = function(e) {
		return ce.get(e);
	}(n.collection);
	if (x[`data-collection`] = B, x[`data-key`] = r, z.preventFocusOnPress = E, E && (z = h(z, {
		onPressStart(e) {
			e.pointerType !== `touch` && (n.setFocused(!0), n.setFocusedKey(r));
		},
		onPress(e) {
			e.pointerType === `touch` && (n.setFocused(!0), n.setFocusedKey(r));
		}
	})), s) for (let e of [
		`onPressStart`,
		`onPressEnd`,
		`onPressChange`,
		`onPress`,
		`onPressUp`,
		`onClick`
	]) s[e] && (z[e] = S(z[e], s[e]));
	let { pressProps: V, isPressed: H } = o(z), re = A ? (e) => {
		M.current === `mouse` && (e.stopPropagation(), e.preventDefault(), R(e));
	} : void 0, { longPressProps: ie } = nt({
		isDisabled: !$,
		onLongPress(e) {
			e.pointerType === `touch` && (b(e), n.setSelectionBehavior(`toggle`));
		}
	}), ae = (e) => {
		M.current === `touch` && F.current && e.preventDefault();
	}, oe = v !== `none` && n.isLink(r) ? (e) => {
		te.isOpening || e.preventDefault();
	} : void 0, U = h(x, d || k || E && !p ? V : {}, $ ? ie : {}, {
		onDoubleClick: re,
		onDragStartCapture: ae,
		onClick: oe,
		id: t
	}, E ? { onMouseDown: (e) => e.preventDefault() } : void 0), W = (e) => {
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
	let le = U.onMouseDown;
	return U.onMouseDown = (e) => {
		let t = l(e);
		t && t !== i.current && W(t) ? e.stopPropagation() : le?.(e);
	}, {
		itemProps: U,
		isPressed: H,
		isSelected: n.isSelected(r),
		isFocused: n.isFocused && n.focusedKey === r,
		isDisabled: p,
		allowsSelection: d,
		hasAction: j
	};
}
function rt(e) {
	return e === `Enter`;
}
function it(e) {
	return e === ` `;
}
function q(e, t) {
	return typeof t.getChildren == `function` ? t.getChildren(e.key) : e.childNodes;
}
function at(e) {
	return ot(e, 0);
}
function ot(e, t) {
	if (t < 0) return;
	let n = 0;
	for (let r of e) {
		if (n === t) return r;
		n++;
	}
}
function J(e) {
	let t;
	for (let n of e) t = n;
	return t;
}
function Y(e, t, n) {
	if (t.parentKey === n.parentKey) return t.index - n.index;
	let r = [...st(e, t), t], i = [...st(e, n), n], a = r.slice(0, i.length).findIndex((e, t) => e !== i[t]);
	return a === -1 ? r.findIndex((e) => e === n) >= 0 ? 1 : (i.findIndex((e) => e === t), -1) : (t = r[a], n = i[a], t.index - n.index);
}
function st(e, t) {
	let n = [], r = t;
	for (; r?.parentKey != null;) (r = e.getItem(r.parentKey)) && n.unshift(r);
	return n;
}
function m(e) {
	let t = N.version.split(`.`);
	return parseInt(t[0], 10) >= 19 ? e : e ? `true` : void 0;
}
var Z = class e extends Set {
	constructor(t, n, r) {
		super(t), t instanceof e ? (this.anchorKey = n ?? t.anchorKey, this.currentKey = r ?? t.currentKey) : (this.anchorKey = n ?? null, this.currentKey = r ?? null);
	}
};
function Q(e) {
	let { selectionMode: t = `none`, disallowEmptySelection: n = !1, allowDuplicateSelectionEvents: r, selectionBehavior: i = `toggle`, disabledBehavior: a = `all` } = e, o = N.useRef(!1), [, L] = N.useState(!1), T = N.useRef(null), l = N.useRef(null), [, u] = N.useState(null), E = N.useMemo(() => P(e.selectedKeys), [e.selectedKeys]), f = N.useMemo(() => P(e.defaultSelectedKeys, new Z()), [e.defaultSelectedKeys]), [p, X] = A(E, f, e.onSelectionChange), h = N.useMemo(() => e.disabledKeys ? new Set(e.disabledKeys) : new Set(), [e.disabledKeys]), [g, _] = N.useState(i);
	i === `replace` && g === `toggle` && typeof p == `object` && p.size === 0 && _(`replace`);
	let v = N.useRef(i);
	return N.useEffect(() => {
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
			o.current = e, L(e);
		},
		get focusedKey() {
			return T.current;
		},
		get childFocusStrategy() {
			return l.current;
		},
		setFocusedKey(e, t = `first`) {
			T.current = e, l.current = t, u(e);
		},
		selectedKeys: p,
		setSelectedKeys(e) {
			(r || !function(e, t) {
				if (e.size !== t.size) return !1;
				for (let n of e) if (!t.has(n)) return !1;
				return !0;
			}(e, p)) && X(e);
		},
		disabledKeys: h,
		disabledBehavior: a
	};
}
function P(e, t) {
	return e ? e === `all` ? `all` : new Z(e) : t;
}
var ct = class e {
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
			(!e || n && Y(this.collection, n, e) < 0) && (e = n);
		}
		return e?.key ?? null;
	}
	get lastSelectedKey() {
		let e = null;
		for (let t of this.state.selectedKeys) {
			let n = this.collection.getItem(t);
			(!e || n && Y(this.collection, n, e) > 0) && (e = n);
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
		let t = this.getKey(e), n;
		if (t != null) {
			if (this.state.selectedKeys === `all`) n = new Z([t], t, t);
			else {
				let e = this.state.selectedKeys, r = e.anchorKey ?? t;
				n = new Z(e, r, t);
				for (let i of this.getKeyRange(r, e.currentKey ?? t)) n.delete(i);
				for (let e of this.getKeyRange(t, r)) this.canSelectItem(e) && n.add(e);
			}
			this.state.setSelectedKeys(n);
		}
	}
	getKeyRange(e, t) {
		let n = this.collection.getItem(e), r = this.collection.getItem(t);
		return n && r ? Y(this.collection, n, r) <= 0 ? this.getKeyRangeInternal(e, t) : this.getKeyRangeInternal(t, e) : [];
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
		let n = new Z(this.state.selectedKeys === `all` ? this.getSelectAllKeys() : this.state.selectedKeys);
		n.has(t) ? n.delete(t) : this.canSelectItem(t) && (n.add(t), n.anchorKey = t, n.currentKey = t), this.disallowEmptySelection && n.size === 0 || this.state.setSelectedKeys(n);
	}
	replaceSelection(e) {
		if (this.selectionMode === `none`) return;
		let t = this.getKey(e);
		if (t == null) return;
		let n = this.canSelectItem(t) ? new Z([t], t, t) : new Z();
		this.state.setSelectedKeys(n);
	}
	setSelectedKeys(e) {
		if (this.selectionMode === `none`) return;
		let t = new Z();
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
					i?.type === `item` && t.push(r), i?.hasChildNodes && (this.allowsCellSelection || i.type !== `item`) && n(at(q(i, e))?.key ?? null);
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
		!this.disallowEmptySelection && (this.state.selectedKeys === `all` || this.state.selectedKeys.size > 0) && this.state.setSelectedKeys(new Z());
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
}, lt = class {
	build(e, t) {
		return this.context = t, ut(() => this.iterateCollection(e));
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
			let o = a.getCollectionNode(i.props, this.context), L = e.index ?? 0, T = o.next();
			for (; !T.done && T.value;) {
				let a = T.value;
				e.index = L;
				let l = a.key ?? null;
				l ??= a.element ? null : this.getKey(i, e, t, n);
				let u = [...this.getFullNode({
					...a,
					key: l,
					index: L,
					wrapper: dt(e.wrapper, a.wrapper)
				}, this.getChildState(t, a), n ? `${n}${i.key}` : i.key, r)];
				for (let t of u) {
					if (t.value = a.value ?? e.value ?? null, t.value && this.cache.set(t.value, t), e.type && t.type !== e.type) throw Error(`Unsupported type <${en(t.type)}> in <${en(r?.type ?? `unknown parent type`)}>. Only <${en(e.type)}> is supported.`);
					L++, yield t;
				}
				T = o.next(u);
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
			childNodes: ut(function* () {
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
function ut(e) {
	let t = [], n = null;
	return { *[Symbol.iterator]() {
		for (let e of t) yield e;
		n ||= e();
		for (let e of n) t.push(e), yield e;
	} };
}
function dt(e, t) {
	if (e && t) return (n) => e(t(n));
	if (e) return e;
	if (t) return t;
}
function en(e) {
	return e[0].toUpperCase() + e.slice(1);
}
function tn(e, t, n) {
	let r = N.useMemo(() => new lt(), []), { children: i, items: a, collection: o } = e;
	return N.useMemo(() => o || t(r.build({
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
export { s as _, q as a, F as b, at as c, et as d, ue as f, B as g, ie as h, m as i, K as l, W as m, ct as n, ot as o, G as p, Q as r, J as s, tn as t, nt as u, R as v, r as x, z as y };
