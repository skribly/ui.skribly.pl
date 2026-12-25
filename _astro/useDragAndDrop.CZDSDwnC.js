import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { A, C, D as ce, E as i, O as a, T as o, _ as s, a as c, b as l, c as u, d, f, g as p, h as m, i as h, k, l as _, m as E, n as y, o as b, p as x, r as S, s as V, t as D, u as T, v, w } from "./useDrop.rI9qI3Ty.js";
import { n as t, t as n } from "./react-dom.D67QX-DD.js";
import { $ as ee, L, Pt as j, Tt as M, Zt as N, _t as P, at as F, bt as I, en as O, gt as R, nn as z } from "./useOverflow.B66oVrUV.js";
import { l as B } from "./useLoadMoreSentinel.BjxyiktT.js";
import { g, m as H } from "./useCollection.B72urF6F.js";
import { n as U } from "./useLocalizedStringFormatter.AOiQPsR6.js";
function W(e, t, n, r, i = !1, a = !1) {
	switch (r) {
		case `left`: return i ? G(e, t, n, a, `left`) : K(e, t, n, a, `left`);
		case `right`: return i ? K(e, t, n, a, `right`) : G(e, t, n, a, `right`);
		case `up`: return K(e, t, n, a);
		case `down`: return G(e, t, n, a);
	}
}
function G(e, t, n, r = !1, i = null) {
	if (!n) return { type: `root` };
	if (n.type === `root`) {
		let t = e.getFirstKey?.() ?? null;
		return t == null ? null : {
			type: `item`,
			key: t,
			dropPosition: `before`
		};
	}
	if (n.type === `item`) {
		let r = null;
		r = i ? i === `right` ? e.getKeyRightOf?.(n.key, { includeDisabled: !0 }) : e.getKeyLeftOf?.(n.key, { includeDisabled: !0 }) : e.getKeyBelow?.(n.key, { includeDisabled: !0 });
		let a = J(t, n.key, (e) => t.getKeyAfter(e));
		if (r != null && r !== a) return {
			type: `item`,
			key: r,
			dropPosition: n.dropPosition
		};
		switch (n.dropPosition) {
			case `before`: return {
				type: `item`,
				key: n.key,
				dropPosition: `on`
			};
			case `on`: {
				let e = t.getItem(n.key), i = r == null ? null : t.getItem(r);
				return e && i && i.level >= e.level ? {
					type: `item`,
					key: i.key,
					dropPosition: `before`
				} : {
					type: `item`,
					key: n.key,
					dropPosition: `after`
				};
			}
			case `after`: {
				let e = t.getItem(n.key), r = e?.nextKey == null ? null : t.getItem(e.nextKey);
				for (; r != null && r.type !== `item`;) r = r.nextKey == null ? null : t.getItem(r.nextKey);
				if (e && r == null && e.parentKey != null) {
					let n = t.getItem(e.parentKey), r = n?.nextKey == null ? null : t.getItem(n.nextKey);
					if (r?.type === `item`) return {
						type: `item`,
						key: r.key,
						dropPosition: `before`
					};
					if (n?.type === `item`) return {
						type: `item`,
						key: n.key,
						dropPosition: `after`
					};
				}
				if (r) return {
					type: `item`,
					key: r.key,
					dropPosition: `on`
				};
			}
		}
	}
	return r ? { type: `root` } : null;
}
function K(e, t, n, r = !1, i = null) {
	if (!n || r && n.type === `root`) {
		let n = null, r = e.getLastKey?.();
		for (; r != null;) {
			let e = t.getItem(r);
			if (e?.type !== `item`) break;
			n = r, r = e?.parentKey;
		}
		return n == null ? null : {
			type: `item`,
			key: n,
			dropPosition: `after`
		};
	}
	if (n.type === `item`) {
		let r = null;
		r = i ? i === `left` ? e.getKeyLeftOf?.(n.key, { includeDisabled: !0 }) : e.getKeyRightOf?.(n.key, { includeDisabled: !0 }) : e.getKeyAbove?.(n.key, { includeDisabled: !0 });
		let a = J(t, n.key, (e) => t.getKeyBefore(e));
		if (r != null && r !== a) return {
			type: `item`,
			key: r,
			dropPosition: n.dropPosition
		};
		switch (n.dropPosition) {
			case `before`: {
				let e = t.getItem(n.key);
				if (e && e.prevKey != null) {
					let n = q(t, e.prevKey);
					if (n) return n;
				}
				return r == null ? { type: `root` } : {
					type: `item`,
					key: r,
					dropPosition: `on`
				};
			}
			case `on`: return {
				type: `item`,
				key: n.key,
				dropPosition: `before`
			};
			case `after`: return q(t, n.key) || {
				type: `item`,
				key: n.key,
				dropPosition: `on`
			};
		}
	}
	return n.type === `root` ? null : { type: `root` };
}
function q(e, t) {
	let n = e.getItem(t), r = J(e, t, (t) => e.getKeyAfter(t)), i = r == null ? null : e.getItem(r);
	if (n && i && i.level > n.level) {
		let t = null;
		if (`lastChildKey` in n) for (t = n.lastChildKey == null ? null : e.getItem(n.lastChildKey); t && t.type !== `item` && t.prevKey != null;) t = e.getItem(t.prevKey);
		else t = Array.from(n.childNodes).findLast((e) => e.type === `item`) || null;
		if (t) return {
			type: `item`,
			key: t.key,
			dropPosition: `after`
		};
	}
	return null;
}
function J(e, t, n) {
	let r = n(t), i = r == null ? null : e.getItem(r);
	for (; i && i.type !== `item`;) r = n(i.key), i = r == null ? null : e.getItem(r);
	return r;
}
var Y = e(t(), 1), X = 20;
function Z(e, t, n) {
	let { dropProps: r } = y(), i = s(t);
	Y.useEffect(() => {
		if (n.current) return V({
			element: n.current,
			target: e.target,
			getDropOperation(n, r) {
				let { draggingKeys: a } = x, o = p(i);
				return t.getDropOperation({
					target: e.target,
					types: n,
					allowedOperations: r,
					isInternal: o,
					draggingKeys: a
				});
			},
			activateButtonRef: e.activateButtonRef
		});
	}, [
		n,
		e.target,
		t,
		i,
		e.activateButtonRef
	]);
	let a = c(), { draggingKeys: l } = x, u = p(i), d = a && t.getDropOperation({
		target: e.target,
		types: o(a.dragTarget.items),
		allowedOperations: a.dragTarget.allowedDropOperations,
		isInternal: u,
		draggingKeys: l
	}) !== `cancel`, f = t.isDropTarget(e.target);
	return Y.useEffect(() => {
		a && f && n.current && n.current.focus();
	}, [
		f,
		a,
		n
	]), {
		dropProps: {
			...r,
			"aria-hidden": !a || d ? void 0 : `true`
		},
		isDropTarget: f
	};
}
function te(e, t, n) {
	let { target: r } = e, { collection: i } = t, a = U(function(e) {
		return e && e.__esModule ? e.default : e;
	}(S), `@react-aria/dnd`), o = c(), { dropProps: s } = Z(e, t, n), l = O(), u = (e) => e == null ? `` : i.getTextValue?.(e) ?? i.getItem(e)?.textValue ?? ``, d = ``, f;
	if (r.type === `root`) d = a.format(`dropOnRoot`), f = `${l} ${_(t)}`;
	else if (r.dropPosition === `on`) d = a.format(`dropOnItem`, { itemText: u(r.key) });
	else {
		let e, t;
		if (r.dropPosition === `before`) {
			let t = i.getItem(r.key)?.prevKey, n = t == null ? null : i.getItem(t);
			e = n?.type === `item` ? n.key : null;
		} else e = r.key;
		if (r.dropPosition === `after`) {
			let e = i.getItem(r.key)?.nextKey, n = e == null ? null : i.getItem(e);
			t = n?.type === `item` ? n.key : null;
		} else t = r.key;
		e != null && t != null ? d = a.format(`insertBetween`, {
			beforeItemText: u(e),
			afterItemText: u(t)
		}) : e == null ? t != null && (d = a.format(`insertBefore`, { itemText: u(t) })) : d = a.format(`insertAfter`, { itemText: u(e) });
	}
	let p = t.isDropTarget(r), m = o ? s[`aria-hidden`] : `true`;
	return {
		dropIndicatorProps: {
			...s,
			id: l,
			"aria-roledescription": a.format(`dropIndicator`),
			"aria-label": d,
			"aria-labelledby": f,
			"aria-hidden": m,
			tabIndex: -1
		},
		isDropTarget: p,
		isHidden: !p && !!m
	};
}
var Q = {
	keyboard: {
		start: `dragDescriptionKeyboard`,
		end: `endDragKeyboard`
	},
	touch: {
		start: `dragDescriptionTouch`,
		end: `endDragTouch`
	},
	virtual: {
		start: `dragDescriptionVirtual`,
		end: `endDragVirtual`
	}
}, ne = {
	keyboard: {
		selected: `dragSelectedKeyboard`,
		notSelected: `dragDescriptionKeyboard`
	},
	touch: {
		selected: `dragSelectedLongPress`,
		notSelected: `dragDescriptionLongPress`
	},
	virtual: {
		selected: `dragDescriptionVirtual`,
		notSelected: `dragDescriptionVirtual`
	}
};
function re(e, t) {
	let n = U(function(e) {
		return e && e.__esModule ? e.default : e;
	}(S), `@react-aria/dnd`), r = t.isDisabled || t.selectionManager.isDisabled(e.key), { dragProps: i, dragButtonProps: o } = function(e) {
		let { hasDragButton: t, isDisabled: n } = e, r = U(function(e) {
			return e && e.__esModule ? e.default : e;
		}(S), `@react-aria/dnd`), i = Y.useRef({
			options: e,
			x: 0,
			y: 0
		}).current;
		i.options = e;
		let o = Y.useRef(null), [s, c] = Y.useState(!1), l = (e) => {
			o.current = e, c(!!e);
		}, { addGlobalListener: u, removeAllGlobalListeners: p } = L(), m = Y.useRef(null), h = (t) => {
			if (t.defaultPrevented) return;
			if (t.stopPropagation(), m.current === `virtual`) {
				t.preventDefault(), x(j(t)), m.current = null;
				return;
			}
			typeof e.onDragStart == `function` && e.onDragStart({
				type: `dragstart`,
				x: t.clientX,
				y: t.clientY
			});
			let n = e.getItems();
			t.dataTransfer.clearData?.(), ce(t.dataTransfer, n);
			let r = k.all;
			if (typeof e.getAllowedDropOperations == `function`) {
				let t = e.getAllowedDropOperations();
				r = k.none;
				for (let e of t) r |= k[e] || k.none;
			}
			f(r);
			let a = A[r] || `none`;
			t.dataTransfer.effectAllowed = a === `cancel` ? `none` : a, typeof e.preview?.current == `function` && e.preview.current(n, (e, n, r) => {
				if (!e) return;
				let i = e.getBoundingClientRect(), a = t.currentTarget.getBoundingClientRect(), o = t.clientX - a.x, s = t.clientY - a.y;
				(o > i.width || s > i.height) && (o = i.width / 2, s = i.height / 2);
				let c = o, l = s;
				typeof n == `number` && typeof r == `number` && (c = n, l = r), c = Math.max(0, Math.min(c, i.width)), l = Math.max(0, Math.min(l, i.height));
				let u = 2 * Math.round(i.height / 2);
				e.style.height = `${u}px`, t.dataTransfer.setDragImage(e, c, l);
			}), u(window, `drop`, (e) => {
				e.preventDefault(), e.stopPropagation(), console.warn(`Drags initiated from the React Aria useDrag hook may only be dropped on a target created with useDrop. This ensures that a keyboard and screen reader accessible alternative is available.`);
			}, { once: !0 }), i.x = t.clientX, i.y = t.clientY;
			let o = j(t);
			requestAnimationFrame(() => {
				l(o);
			});
		}, _ = (t) => {
			t.stopPropagation(), (t.clientX !== i.x || t.clientY !== i.y) && (typeof e.onDragMove == `function` && e.onDragMove({
				type: `dragmove`,
				x: t.clientX,
				y: t.clientY
			}), i.x = t.clientX, i.y = t.clientY);
		}, E = (t) => {
			if (t.stopPropagation(), typeof e.onDragEnd == `function`) {
				let n = {
					type: `dragend`,
					x: t.clientX,
					y: t.clientY,
					dropOperation: a[t.dataTransfer.dropEffect]
				};
				v && (n.dropOperation = a[v]), e.onDragEnd(n);
			}
			l(null), p(), f(k.none), d(void 0);
		};
		Y.useEffect(() => () => {
			if (o.current && (!o.current.isConnected || parseInt(Y.version, 10) < 17)) {
				if (typeof i.options.onDragEnd == `function`) {
					let e = {
						type: `dragend`,
						x: 0,
						y: 0,
						dropOperation: a[v || `none`]
					};
					i.options.onDragEnd(e);
				}
				l(null), f(k.none), d(void 0);
			}
		}, [i]);
		let y = (e) => {
			(e.pointerType === `keyboard` || e.pointerType === `virtual`) && x(e.target);
		}, x = (e) => {
			if (typeof i.options.onDragStart == `function`) {
				let t = e.getBoundingClientRect();
				i.options.onDragStart({
					type: `dragstart`,
					x: t.x + t.width / 2,
					y: t.y + t.height / 2
				});
			}
			b({
				element: e,
				items: i.options.getItems(),
				allowedDropOperations: typeof i.options.getAllowedDropOperations == `function` ? i.options.getAllowedDropOperations() : [
					`move`,
					`copy`,
					`link`
				],
				onDragEnd(e) {
					l(null), typeof i.options.onDragEnd == `function` && i.options.onDragEnd(e);
				}
			}, r), l(e);
		}, V = T(), D = s ? Q[V].end : Q[V].start, w = H(r.format(D)), C = {};
		return t || (C = {
			...w,
			onPointerDown(e) {
				if (m.current = R(e.nativeEvent) ? `virtual` : e.pointerType, e.width < 1 && e.height < 1 && M() && I()) m.current = `virtual`;
				else {
					let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - t.x, r = e.clientY - t.y, i = t.width / 2, a = t.height / 2;
					Math.abs(n - i) <= .5 && Math.abs(r - a) <= .5 ? m.current = `virtual` : m.current = e.pointerType;
				}
			},
			onKeyDownCapture(e) {
				j(e) === e.currentTarget && e.key === `Enter` && (e.preventDefault(), e.stopPropagation());
			},
			onKeyUpCapture(e) {
				j(e) === e.currentTarget && e.key === `Enter` && (e.preventDefault(), e.stopPropagation(), x(j(e)));
			},
			onClick(e) {
				(P(e.nativeEvent) || m.current === `virtual`) && (e.preventDefault(), e.stopPropagation(), x(j(e)));
			}
		}), n ? {
			dragProps: { draggable: `false` },
			dragButtonProps: {},
			isDragging: !1
		} : {
			dragProps: {
				...C,
				draggable: `true`,
				onDragStart: h,
				onDrag: _,
				onDragEnd: E
			},
			dragButtonProps: {
				...w,
				onPress: y
			},
			isDragging: s
		};
	}({
		getItems() {
			return t.getItems(e.key);
		},
		preview: t.preview,
		getAllowedDropOperations: t.getAllowedDropOperations,
		hasDragButton: e.hasDragButton,
		onDragStart(n) {
			t.startDrag(e.key, n), m(t.draggingKeys);
		},
		onDragMove(e) {
			t.moveDrag(e);
		},
		onDragEnd(e) {
			let { dropOperation: n } = e, r = n !== `cancel` && p();
			t.endDrag({
				...e,
				keys: t.draggingKeys,
				isInternal: r
			}), E();
		}
	}), s = t.collection.getItem(e.key), c = t.getKeysForDrag(e.key).size, l = c > 1 && t.selectionManager.isSelected(e.key), u, h, _ = T();
	if (!e.hasDragButton && t.selectionManager.selectionMode !== `none`) {
		let t = ne[_][l ? `selected` : `notSelected`];
		e.hasAction && _ === `keyboard` && (t += `Alt`), h = l ? n.format(t, { count: c }) : n.format(t), delete i.onClick;
	} else if (l) u = n.format(`dragSelectedItems`, { count: c });
	else {
		let r = t.collection.getTextValue?.(e.key) ?? s?.textValue ?? ``;
		u = n.format(`dragItem`, { itemText: r });
	}
	let y = H(h);
	if (h && Object.assign(i, y), !e.hasDragButton && e.hasAction) {
		let { onKeyDownCapture: e, onKeyUpCapture: t } = i;
		_ === `touch` && delete i[`aria-describedby`], i.onKeyDownCapture = (t) => {
			t.altKey && e?.(t);
		}, i.onKeyUpCapture = (e) => {
			e.altKey && t?.(e);
		};
	}
	return {
		dragProps: r ? {} : i,
		dragButtonProps: {
			...o,
			isDisabled: r,
			"aria-label": u
		}
	};
}
function ie(e, t, n) {
	let { draggingCollectionRef: r } = x;
	t.draggingKeys.size > 0 && r?.current !== n.current && i(n);
}
var ae = e(n(), 1), oe = Y.forwardRef(function(e, t) {
	let n = e.children, [r, i] = Y.useState(null), a = Y.useRef(null), o = Y.useRef(void 0);
	return Y.useImperativeHandle(t, () => (e, t) => {
		let r = n(e), s, c, l;
		r && typeof r == `object` && `element` in r ? (s = r.element, c = r.x, l = r.y) : s = r, ae.flushSync(() => {
			i(s);
		}), t(a.current, c, l), o.current = requestAnimationFrame(() => {
			i(null);
		});
	}, [n]), Y.useEffect(() => () => {
		o.current && cancelAnimationFrame(o.current);
	}, []), r ? Y.createElement(`div`, {
		style: {
			zIndex: -100,
			position: `fixed`,
			top: 0,
			left: -1e5
		},
		ref: a
	}, r) : null;
});
function $(e, t) {
	if (!e) return !t;
	switch (e.type) {
		case `root`: return t?.type === `root`;
		case `item`: return t?.type === `item` && t?.key === e.key && t?.dropPosition === e.dropPosition;
	}
}
var se = class {
	constructor(e, t, n) {
		this.collection = e, this.ref = t, this.layout = n?.layout || `stack`, this.orientation = n?.orientation || `vertical`, this.direction = n?.direction || `ltr`;
	}
	getPrimaryStart(e) {
		return this.orientation === `horizontal` ? e.left : e.top;
	}
	getPrimaryEnd(e) {
		return this.orientation === `horizontal` ? e.right : e.bottom;
	}
	getSecondaryStart(e) {
		return this.orientation === `horizontal` ? e.top : e.left;
	}
	getSecondaryEnd(e) {
		return this.orientation === `horizontal` ? e.bottom : e.right;
	}
	getFlowStart(e) {
		return this.layout === `stack` ? this.getPrimaryStart(e) : this.getSecondaryStart(e);
	}
	getFlowEnd(e) {
		return this.layout === `stack` ? this.getPrimaryEnd(e) : this.getSecondaryEnd(e);
	}
	getFlowSize(e) {
		return this.getFlowEnd(e) - this.getFlowStart(e);
	}
	getDropTargetFromPoint(e, t, n) {
		if (this.collection[Symbol.iterator]().next().done || !this.ref.current) return { type: `root` };
		let r = this.ref.current.getBoundingClientRect(), i = this.orientation === `horizontal` ? e : t, a = this.orientation === `horizontal` ? t : e;
		i += this.getPrimaryStart(r), a += this.getSecondaryStart(r);
		let o = this.layout === `stack` ? i : a, s = this.orientation === `horizontal` && this.direction === `rtl`, c = this.layout === `grid` && this.orientation === `vertical` && this.direction === `rtl`, l = this.layout === `stack` ? s : c, u = this.ref.current?.dataset.collection, d = this.ref.current.querySelectorAll(u ? `[data-collection="${CSS.escape(u)}"]` : `[data-key]`), f = new Map();
		for (let e of d) e instanceof HTMLElement && e.dataset.key != null && f.set(e.dataset.key, e);
		let p = [...this.collection].filter((e) => e.type === `item`);
		if (p.length < 1) return { type: `root` };
		let m = 0, h = p.length;
		for (; m < h;) {
			let e = Math.floor((m + h) / 2), t = p[e], r = f.get(String(t.key));
			if (!r) break;
			let u = r.getBoundingClientRect(), d = (t) => {
				t ? m = e + 1 : h = e;
			};
			if (i < this.getPrimaryStart(u)) d(s);
			else if (i > this.getPrimaryEnd(u)) d(!s);
			else if (a < this.getSecondaryStart(u)) d(c);
			else if (a > this.getSecondaryEnd(u)) d(!c);
			else {
				let e = {
					type: `item`,
					key: t.key,
					dropPosition: `on`
				};
				if (n(e)) o <= this.getFlowStart(u) + 5 && n({
					...e,
					dropPosition: `before`
				}) ? e.dropPosition = l ? `after` : `before` : o >= this.getFlowEnd(u) - 5 && n({
					...e,
					dropPosition: `after`
				}) && (e.dropPosition = l ? `before` : `after`);
				else {
					let t = this.getFlowStart(u) + this.getFlowSize(u) / 2;
					o <= t && n({
						...e,
						dropPosition: `before`
					}) ? e.dropPosition = l ? `after` : `before` : o >= t && n({
						...e,
						dropPosition: `after`
					}) && (e.dropPosition = l ? `before` : `after`);
				}
				return e;
			}
		}
		let k = p[Math.min(m, p.length - 1)];
		return (r = f.get(String(k.key))?.getBoundingClientRect()) && (i < this.getPrimaryStart(r) || Math.abs(o - this.getFlowStart(r)) < Math.abs(o - this.getFlowEnd(r))) ? {
			type: `item`,
			key: k.key,
			dropPosition: l ? `after` : `before`
		} : {
			type: `item`,
			key: k.key,
			dropPosition: l ? `before` : `after`
		};
	}
};
function r(e) {
	return { dragAndDropHooks: Y.useMemo(() => {
		let { onDrop: t, onInsert: n, onItemDrop: r, onReorder: i, onMove: a, onRootDrop: s, getItems: c, renderDragPreview: d, renderDropIndicator: f, dropTargetDelegate: m } = e, k = !!c, _ = !!(t || n || r || i || a || s), y = {};
		return k && (y.useDraggableCollectionState = function(t) {
			return function(e) {
				let { getItems: t, isDisabled: n, collection: r, selectionManager: i, onDragStart: a, onDragMove: o, onDragEnd: s, preview: c, getAllowedDropOperations: l } = e, [, u] = Y.useState(!1), d = Y.useRef(new Set()), f = Y.useRef(null), p = (e) => {
					let t = new Set();
					if (i.isSelected(e)) for (let e of i.selectedKeys) {
						let n = r.getItem(e);
						if (n) {
							let a = !1, o = n.parentKey;
							for (; o != null;) {
								if (i.selectedKeys.has(o)) {
									a = !0;
									break;
								}
								let e = r.getItem(o);
								o = e ? e.parentKey : null;
							}
							a || t.add(e);
						}
					}
					else t.add(e);
					return t;
				};
				return {
					collection: r,
					selectionManager: i,
					get draggedKey() {
						return f.current;
					},
					get draggingKeys() {
						return d.current;
					},
					isDragging(e) {
						return d.current.has(e);
					},
					getKeysForDrag: p,
					getItems(e) {
						let n = p(e), i = [];
						for (let e of n) {
							let t = r.getItem(e)?.value;
							t != null && i.push(t);
						}
						return t(p(e), i);
					},
					isDisabled: n,
					preview: c,
					getAllowedDropOperations: l,
					startDrag(e, t) {
						let n = p(e);
						d.current = n, f.current = e, i.setFocused(!1), u(!0), typeof a == `function` && a({
							...t,
							keys: n
						});
					},
					moveDrag(e) {
						typeof o == `function` && o({
							...e,
							keys: d.current
						});
					},
					endDrag(e) {
						let { isInternal: t } = e;
						typeof s == `function` && s({
							...e,
							keys: d.current,
							isInternal: t
						}), d.current = new Set(), f.current = null, u(!1);
					}
				};
			}({
				...t,
				...e
			});
		}, y.useDraggableCollection = ie, y.useDraggableItem = re, y.DragPreview = oe, y.renderDragPreview = d, y.isVirtualDragging = h), _ && (y.useDroppableCollectionState = function(t) {
			return function(e) {
				let { acceptedDragTypes: t = `all`, isDisabled: n, onInsert: r, onRootDrop: i, onItemDrop: a, onReorder: o, onMove: s, shouldAcceptItemDrop: c, collection: l, selectionManager: u, onDropEnter: d, getDropOperation: f, onDrop: p } = e, [m, h] = Y.useState(null), k = Y.useRef(null), _ = (e) => {
					if (e.dropPosition === `before`) {
						let t = l.getItem(e.key);
						return t && t.prevKey != null ? {
							type: `item`,
							key: t.prevKey,
							dropPosition: `after`
						} : null;
					}
					if (e.dropPosition === `after`) {
						let t = l.getItem(e.key);
						return t && t.nextKey != null ? {
							type: `item`,
							key: t.nextKey,
							dropPosition: `before`
						} : null;
					}
					return null;
				}, E = Y.useCallback((e) => {
					let { target: u, types: d, allowedOperations: m, isInternal: h, draggingKeys: k } = e;
					if (n || !u) return `cancel`;
					if (t === `all` || t.some((e) => d.has(e))) {
						let e = r && u.type === `item` && !h && (u.dropPosition === `before` || u.dropPosition === `after`), t = o && u.type === `item` && h && (u.dropPosition === `before` || u.dropPosition === `after`) && function(e, t, n) {
							let r = e.getItem(t.key);
							for (let t of n) if (e.getItem(t)?.parentKey !== r?.parentKey) return !1;
							return !0;
						}(l, u, k), n = u.type !== `item` || u.dropPosition !== `on` || !c || c(u, d), _ = s && u.type === `item` && h && n, E = i && u.type === `root` && !h, y = a && u.type === `item` && u.dropPosition === `on` && !(h && u.key != null && k.has(u.key)) && n;
						if (p || e || t || _ || E || y) return f ? f(u, d, m) : m[0];
					}
					return `cancel`;
				}, [
					n,
					l,
					t,
					f,
					r,
					i,
					a,
					c,
					o,
					s,
					p
				]);
				return {
					collection: l,
					selectionManager: u,
					isDisabled: n,
					target: m,
					setTarget(t) {
						if (this.isDropTarget(t)) return;
						let n = k.current;
						n && typeof e.onDropExit == `function` && e.onDropExit({
							type: `dropexit`,
							x: 0,
							y: 0,
							target: n
						}), t && typeof d == `function` && d({
							type: `dropenter`,
							x: 0,
							y: 0,
							target: t
						}), k.current = t ?? null, h(t ?? null);
					},
					isDropTarget(e) {
						let t = k.current;
						return !t || !e ? !1 : $(e, t) ? !0 : e?.type === `item` && t?.type === `item` && e.key !== t.key && e.dropPosition !== t.dropPosition && e.dropPosition !== `on` && t.dropPosition !== `on` ? $(_(e), t) || $(e, _(t)) : !1;
					},
					getDropOperation(e) {
						let { target: t, isInternal: n, draggingKeys: r } = e;
						if (n && t.type === `item` && r.size > 0) {
							if (r.has(t.key) && t.dropPosition === `on`) return `cancel`;
							let e = t.key;
							for (; e != null;) {
								let t = l.getItem(e)?.parentKey;
								if (t != null && r.has(t)) return `cancel`;
								e = t ?? null;
							}
						}
						return E(e);
					}
				};
			}({
				...t,
				...e
			});
		}, y.useDroppableItem = Z, y.useDroppableCollection = function(t, n, r) {
			return function(e, t, n) {
				let r = Y.useRef({
					props: e,
					state: t,
					nextTarget: null,
					dropOperation: null
				}).current;
				r.props = e, r.state = t;
				let i = Y.useCallback(async (e) => {
					let { onInsert: t, onRootDrop: i, onItemDrop: a, onReorder: o, onMove: s, acceptedDragTypes: c = `all`, shouldAcceptItemDrop: u } = r.props, { draggingKeys: d } = x, f = p(n), { target: m, dropOperation: h, items: k } = e, _ = k;
					(c !== `all` || u) && (_ = k.filter((e) => {
						let t;
						return t = e.kind === `directory` ? new Set([l]) : e.kind === `file` ? new Set([e.type]) : e.types, c === `all` || c.some((e) => t.has(e)) ? m.type === `item` && m.dropPosition === `on` && u ? u(m, t) : !0 : !1;
					})), _.length > 0 && (m.type === `root` && i && await i({
						items: _,
						dropOperation: h
					}), m.type === `item` && (m.dropPosition === `on` && a && await a({
						items: _,
						dropOperation: h,
						isInternal: f,
						target: m
					}), s && f && await s({
						keys: d,
						dropOperation: h,
						target: m
					}), m.dropPosition !== `on` && (!f && t && await t({
						items: _,
						dropOperation: h,
						target: m
					}), f && o && await o({
						keys: d,
						dropOperation: h,
						target: m
					}))));
				}, [r, n]), a = function(e) {
					let t = Y.useRef(null), n = Y.useRef(!0), r = Y.useRef(!0);
					Y.useEffect(() => {
						if (e.current) {
							t.current = g(e.current) ? e.current : B(e.current);
							let i = window.getComputedStyle(t.current);
							n.current = /(auto|scroll)/.test(i.overflowX), r.current = /(auto|scroll)/.test(i.overflowY);
						}
					}, [e]);
					let i = Y.useRef({
						timer: void 0,
						dx: 0,
						dy: 0
					}).current;
					Y.useEffect(() => () => {
						i.timer &&= (cancelAnimationFrame(i.timer), void 0);
					}, [i]);
					let a = Y.useCallback(() => {
						n.current && t.current && (t.current.scrollLeft += i.dx), r.current && t.current && (t.current.scrollTop += i.dy), i.timer &&= requestAnimationFrame(a);
					}, [t, i]);
					return {
						move(e, n) {
							if (!I() || M() || !t.current) return;
							let r = t.current.getBoundingClientRect(), o = X, s = X, c = r.height - X, l = r.width - X;
							e < o || e > l || n < s || n > c ? (e < o ? i.dx = e - o : e > l && (i.dx = e - l), n < s ? i.dy = n - s : n > c && (i.dy = n - c), i.timer ||= requestAnimationFrame(a)) : this.stop();
						},
						stop() {
							i.timer &&= (cancelAnimationFrame(i.timer), void 0);
						}
					};
				}(n), { dropProps: s } = D({
					ref: n,
					onDropEnter() {
						r.nextTarget != null && t.setTarget(r.nextTarget);
					},
					onDropMove(e) {
						r.nextTarget != null && t.setTarget(r.nextTarget), a.move(e.x, e.y);
					},
					getDropOperationForPoint(i, a, o, s) {
						let { draggingKeys: c, dropCollectionRef: l } = x, u = p(n), d = e.dropTargetDelegate.getDropTargetFromPoint(o, s, (e) => t.getDropOperation({
							target: e,
							types: i,
							allowedOperations: a,
							isInternal: u,
							draggingKeys: c
						}) !== `cancel`);
						if (!d) return r.dropOperation = `cancel`, r.nextTarget = null, `cancel`;
						if (r.dropOperation = t.getDropOperation({
							target: d,
							types: i,
							allowedOperations: a,
							isInternal: u,
							draggingKeys: c
						}), r.dropOperation === `cancel`) {
							let e = { type: `root` }, n = t.getDropOperation({
								target: e,
								types: i,
								allowedOperations: a,
								isInternal: u,
								draggingKeys: c
							});
							n !== `cancel` && (d = e, r.dropOperation = n);
						}
						return d && r.dropOperation !== `cancel` && n?.current !== l?.current && C(n), r.nextTarget = r.dropOperation === `cancel` ? null : d, r.dropOperation;
					},
					onDropExit() {
						C(void 0), t.setTarget(null), a.stop();
					},
					onDropActivate(n) {
						t.target?.type === `item` && typeof e.onDropActivate == `function` && e.onDropActivate({
							type: `dropactivate`,
							x: n.x,
							y: n.y,
							target: t.target
						});
					},
					onDrop(e) {
						C(n), t.target && f(e, t.target);
						let { draggingCollectionRef: r } = x;
						r ?? E();
					}
				}), c = Y.useRef(null), d = Y.useCallback(() => {
					let { state: e } = r;
					if (c.current) {
						let { target: t, collection: n, selectedKeys: r, focusedKey: i, isInternal: a, draggingKeys: o } = c.current;
						if (e.collection.size > n.size && e.selectionManager.isSelectionEqual(r)) {
							let t = new Set(), r = e.collection.getFirstKey();
							for (; r != null;) {
								let i = e.collection.getItem(r);
								i?.type === `item` && !n.getItem(i.key) && t.add(i.key), r = i?.hasChildNodes && e.collection.getItem(i.lastChildKey)?.type === `item` ? i.firstChildKey : e.collection.getKeyAfter(r);
							}
							if (e.selectionManager.setSelectedKeys(t), e.selectionManager.focusedKey === i) {
								let n = t.keys().next().value;
								if (n != null) {
									let t = e.collection.getItem(n), r = c.current.target, i = e.collection.expandedKeys ? e.collection.expandedKeys.has(t?.parentKey) : !1;
									t && (t?.type === `cell` || r.type === `item` && r.dropPosition === `on` && !i) && (n = t.parentKey), n != null && e.selectionManager.setFocusedKey(n), e.selectionManager.selectionMode === `none` && F(`keyboard`);
								}
							}
						} else i != null && e.selectionManager.focusedKey === i && a && t.type === `item` && t.dropPosition !== `on` && o.has(e.collection.getItem(i)?.parentKey) ? (e.selectionManager.setFocusedKey(e.collection.getItem(i)?.parentKey ?? null), F(`keyboard`)) : e.selectionManager.focusedKey === i && t.type === `item` && t.dropPosition === `on` && e.collection.getItem(t.key) != null ? (e.selectionManager.setFocusedKey(t.key), F(`keyboard`)) : e.selectionManager.focusedKey != null && !e.selectionManager.isSelected(e.selectionManager.focusedKey) && F(`keyboard`);
						e.selectionManager.setFocused(!0);
					}
				}, [r]), f = Y.useCallback((e, t) => {
					let { state: a } = r;
					c.current = {
						timeout: void 0,
						focusedKey: a.selectionManager.focusedKey,
						collection: a.collection,
						selectedKeys: a.selectionManager.selectedKeys,
						draggingKeys: x.draggingKeys,
						isInternal: p(n),
						target: t
					}, (r.props.onDrop || i)({
						type: `drop`,
						x: e.x,
						y: e.y,
						target: t,
						items: e.items,
						dropOperation: e.dropOperation
					}), c.current.timeout = setTimeout(() => {
						d(), c.current = null;
					}, 50);
				}, [
					r,
					i,
					n,
					d
				]);
				Y.useEffect(() => () => {
					c.current && clearTimeout(c.current.timeout);
				}, []), z(() => {
					c.current && t.collection !== c.current.collection && d();
				});
				let { direction: m } = ee();
				Y.useEffect(() => {
					if (!n.current) return;
					let e = (e, t = !0, n = `down`) => W(r.props.keyboardDelegate, r.state.collection, e, n, m === `rtl`, t), t = (t, n = !0) => e(t, n, `up`), i = (e, t, i, a, o = !0) => {
						let s = 0, c, { draggingKeys: l } = x, u = p(n);
						do {
							let n = a(e, o);
							if (!n) return null;
							e = n, c = r.state.getDropOperation({
								target: n,
								types: t,
								allowedOperations: i,
								isInternal: u,
								draggingKeys: l
							}), e.type === `root` && s++;
						} while (c === `cancel` && !r.state.isDropTarget(e) && s < 2);
						return c === `cancel` ? null : e;
					};
					return u({
						element: n.current,
						preventFocusOnDrop: !0,
						getDropOperation(t, a) {
							if (r.state.target) {
								let { draggingKeys: e } = x, i = p(n);
								return r.state.getDropOperation({
									target: r.state.target,
									types: t,
									allowedOperations: a,
									isInternal: i,
									draggingKeys: e
								});
							}
							return i(null, t, a, e) ? `move` : `cancel`;
						},
						onDropEnter(a, s) {
							let c = o(s.items), l = r.state.selectionManager, u = null;
							C(n);
							let d = l.focusedKey, f = `after`, m = d == null ? null : r.state.collection.getItem(d);
							if (m?.type === `cell` && (d = m.parentKey), d != null && l.isSelected(d) && (l.selectedKeys.size > 1 && l.firstSelectedKey === d ? f = `before` : d = l.lastSelectedKey), d != null) {
								u = {
									type: `item`,
									key: d,
									dropPosition: f
								};
								let { draggingKeys: a } = x, o = p(n);
								r.state.getDropOperation({
									target: u,
									types: c,
									allowedOperations: s.allowedDropOperations,
									isInternal: o,
									draggingKeys: a
								}) === `cancel` && (u = i(u, c, s.allowedDropOperations, e, !1) ?? i(u, c, s.allowedDropOperations, t, !1));
							}
							u ||= i(null, c, s.allowedDropOperations, e), r.state.setTarget(u);
						},
						onDropExit() {
							C(void 0), r.state.setTarget(null);
						},
						onDropTargetEnter(e) {
							r.state.setTarget(e);
						},
						onDropActivate(e, t) {
							t?.type === `item` && t?.dropPosition === `on` && typeof r.props.onDropActivate == `function` && r.props.onDropActivate({
								type: `dropactivate`,
								x: e.x,
								y: e.y,
								target: t
							});
						},
						onDrop(e, t) {
							C(n), r.state.target && f(e, t || r.state.target);
						},
						onKeyDown(a, s) {
							let { keyboardDelegate: c } = r.props, l = o(s.items);
							switch (a.key) {
								case `ArrowDown`:
									if (c.getKeyBelow) {
										let t = i(r.state.target, l, s.allowedDropOperations, (t, n) => e(t, n, `down`));
										r.state.setTarget(t);
									}
									break;
								case `ArrowUp`:
									if (c.getKeyAbove) {
										let t = i(r.state.target, l, s.allowedDropOperations, (t, n) => e(t, n, `up`));
										r.state.setTarget(t);
									}
									break;
								case `ArrowLeft`:
									if (c.getKeyLeftOf) {
										let t = i(r.state.target, l, s.allowedDropOperations, (t, n) => e(t, n, `left`));
										r.state.setTarget(t);
									}
									break;
								case `ArrowRight`:
									if (c.getKeyRightOf) {
										let t = i(r.state.target, l, s.allowedDropOperations, (t, n) => e(t, n, `right`));
										r.state.setTarget(t);
									}
									break;
								case `Home`:
									if (c.getFirstKey) {
										let t = i(null, l, s.allowedDropOperations, e);
										r.state.setTarget(t);
									}
									break;
								case `End`:
									if (c.getLastKey) {
										let e = i(null, l, s.allowedDropOperations, t);
										r.state.setTarget(e);
									}
									break;
								case `PageDown`:
									if (c.getKeyPageBelow) {
										let a = r.state.target;
										if (!a) a = i(null, l, s.allowedDropOperations, e);
										else {
											let o = c.getFirstKey?.();
											a.type === `item` && (o = a.key);
											let u = null;
											o != null && (u = c.getKeyPageBelow(o));
											let d = a.type === `item` ? a.dropPosition : `after`;
											if ((u == null || a.type === `item` && a.key === c.getLastKey?.()) && (u = c.getLastKey?.() ?? null, d = `after`), u == null) break;
											a = {
												type: `item`,
												key: u,
												dropPosition: d
											};
											let { draggingCollectionRef: f, draggingKeys: p } = x, m = f?.current === n?.current;
											r.state.getDropOperation({
												target: a,
												types: l,
												allowedOperations: s.allowedDropOperations,
												isInternal: m,
												draggingKeys: p
											}) === `cancel` && (a = i(a, l, s.allowedDropOperations, e, !1) ?? i(a, l, s.allowedDropOperations, t, !1));
										}
										r.state.setTarget(a ?? r.state.target);
									}
									break;
								case `PageUp`: {
									if (!c.getKeyPageAbove) break;
									let a = r.state.target;
									if (!a) a = i(null, l, s.allowedDropOperations, t);
									else if (a.type === `item`) {
										if (a.key === c.getFirstKey?.()) a = { type: `root` };
										else {
											let e = c.getKeyPageAbove(a.key), t = a.dropPosition;
											if (e ?? (e = c.getFirstKey?.(), t = `before`), e == null) break;
											a = {
												type: `item`,
												key: e,
												dropPosition: t
											};
										}
										let { draggingKeys: o } = x, u = p(n);
										r.state.getDropOperation({
											target: a,
											types: l,
											allowedOperations: s.allowedDropOperations,
											isInternal: u,
											draggingKeys: o
										}) === `cancel` && (a = i(a, l, s.allowedDropOperations, t, !1) ?? i(a, l, s.allowedDropOperations, e, !1));
									}
									r.state.setTarget(a ?? r.state.target);
								}
							}
							r.props.onKeyDown?.(a);
						}
					});
				}, [
					r,
					n,
					f,
					m
				]);
				let h = O();
				return w.set(t, {
					id: h,
					ref: n
				}), { collectionProps: N(s, {
					id: h,
					"aria-describedby": null
				}) };
			}({
				...t,
				...e
			}, n, r);
		}, y.useDropIndicator = te, y.renderDropIndicator = f, y.dropTargetDelegate = m, y.ListDropTargetDelegate = se), y;
	}, [e]) };
}
export { r as t };
