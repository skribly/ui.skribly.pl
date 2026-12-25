import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t, t as n } from "./react-dom.D67QX-DD.js";
import { At as r, Ct as i, Dt as a, Et as o, Ft as s, Ht as c, Mt as l, Pt as u, Q as d, Rt as f, Ut as p, Xt as m, it as h, nn as g, qt as _, yt as v, zt as y } from "./useOverflow.B66oVrUV.js";
var b = e(n(), 1), x = e(t(), 1), S = x.createContext(null);
function C(e) {
	let t = x.useRef({});
	return x.createElement(S.Provider, { value: t }, e.children);
}
var w = x.forwardRef(function(e, t) {
	let { name: n, isVisible: r = !0, children: i, className: a, style: o, render: s, ...c } = e, [l, u] = x.useState(r ? `visible` : `hidden`), d = x.useContext(S);
	if (!d) throw Error(`<SharedElement> must be rendered inside a <SharedElementTransition>`);
	r && l === `hidden` && u(`visible`), t = m(t), g(() => {
		let e = t.current, i = d.current, a = i[n], o = null;
		if (e && r && a) {
			u(`visible`);
			let t = e.getAnimations(), r = a.style.map(([t, n]) => {
				let r = e.style[t];
				if (t === `translate`) {
					let t = a.rect, n = e.getBoundingClientRect(), r = t.left - n?.left, i = t.top - n?.top;
					e.style.translate = `${r}px ${i}px`;
				} else e.style[t] = n;
				return [t, r];
			});
			for (let n of e.getAnimations()) t.includes(n) || n.cancel();
			o = requestAnimationFrame(() => {
				o = null;
				for (let [t, n] of r) e.style[t] = n;
			}), delete i[n];
		} else e && r && !a ? (queueMicrotask(() => b.flushSync(() => u(`entering`))), o = requestAnimationFrame(() => {
			o = null, u(`visible`);
		})) : e && !r && queueMicrotask(() => {
			i[n] ? (delete i[n], b.flushSync(() => u(`exiting`)), Promise.all(e.getAnimations().map((e) => e.finished)).then(() => u(`hidden`)).catch(() => {})) : u(`hidden`);
		});
		return () => {
			if (o != null && cancelAnimationFrame(o), e && e.isConnected && !e.hasAttribute(`data-exiting`)) {
				let t = window.getComputedStyle(e);
				if (t.transitionProperty !== `none`) {
					let r = t.transitionProperty.split(/\s*,\s*/);
					i[n] = {
						rect: e.getBoundingClientRect(),
						style: r.map((e) => [e, t[e]])
					};
				}
			}
		};
	}, [
		t,
		d,
		n,
		r
	]);
	let f = p({
		children: i,
		className: a,
		style: o,
		render: s,
		values: {
			isEntering: l === `entering`,
			isExiting: l === `exiting`
		}
	});
	return l === `hidden` ? null : x.createElement(_.div, {
		...c,
		...f,
		ref: t,
		"data-entering": l === `entering` || void 0,
		"data-exiting": l === `exiting` || void 0
	});
}), T = x.createContext({ isSelected: !1 }), E = x.forwardRef(function(e, t) {
	[e, t] = c(e, t, T);
	let { isSelected: n, ...r } = e;
	return x.createElement(w, {
		...r,
		ref: t,
		className: e.className || `react-aria-SelectionIndicator`,
		name: `SelectionIndicator`,
		isVisible: n
	});
}), D = class {
	constructor(e, t, n, r) {
		this._walkerStack = [], this._currentSetFor = new Set(), this._acceptNode = (e) => {
			if (e.nodeType === Node.ELEMENT_NODE) {
				let t = e.shadowRoot;
				if (t) {
					let e = this._doc.createTreeWalker(t, this.whatToShow, { acceptNode: this._acceptNode });
					return this._walkerStack.unshift(e), NodeFilter.FILTER_ACCEPT;
				}
				if (typeof this.filter == `function`) return this.filter(e);
				if (this.filter?.acceptNode) return this.filter.acceptNode(e);
				if (this.filter === null) return NodeFilter.FILTER_ACCEPT;
			}
			return NodeFilter.FILTER_SKIP;
		}, this._doc = e, this.root = t, this.filter = r ?? null, this.whatToShow = n ?? NodeFilter.SHOW_ALL, this._currentNode = t, this._walkerStack.unshift(e.createTreeWalker(t, n, this._acceptNode));
		let i = t.shadowRoot;
		if (i) {
			let e = this._doc.createTreeWalker(i, this.whatToShow, { acceptNode: this._acceptNode });
			this._walkerStack.unshift(e);
		}
	}
	get currentNode() {
		return this._currentNode;
	}
	set currentNode(e) {
		if (!r(this.root, e)) throw Error(`Cannot set currentNode to a node that is not contained by the root node.`);
		let t = [], n = e, i = e;
		for (this._currentNode = e; n && n !== this.root;) if (n.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
			let e = n, r = this._doc.createTreeWalker(e, this.whatToShow, { acceptNode: this._acceptNode });
			t.push(r), r.currentNode = i, this._currentSetFor.add(r), n = i = e.host;
		} else n = n.parentNode;
		let a = this._doc.createTreeWalker(this.root, this.whatToShow, { acceptNode: this._acceptNode });
		t.push(a), a.currentNode = i, this._currentSetFor.add(a), this._walkerStack = t;
	}
	get doc() {
		return this._doc;
	}
	firstChild() {
		let e = this.currentNode, t = this.nextNode();
		return r(e, t) ? (t && (this.currentNode = t), t) : (this.currentNode = e, null);
	}
	lastChild() {
		let e = this._walkerStack[0].lastChild();
		return e && (this.currentNode = e), e;
	}
	nextNode() {
		let e = this._walkerStack[0].nextNode();
		if (e) {
			if (e.shadowRoot) {
				let t;
				if (typeof this.filter == `function` ? t = this.filter(e) : this.filter?.acceptNode && (t = this.filter.acceptNode(e)), t === NodeFilter.FILTER_ACCEPT) return this.currentNode = e, e;
				let n = this.nextNode();
				return n && (this.currentNode = n), n;
			}
			return e && (this.currentNode = e), e;
		}
		if (this._walkerStack.length > 1) {
			this._walkerStack.shift();
			let e = this.nextNode();
			return e && (this.currentNode = e), e;
		}
		return null;
	}
	previousNode() {
		let e = this._walkerStack[0];
		if (e.currentNode === e.root) {
			if (this._currentSetFor.has(e) && (this._currentSetFor.delete(e), this._walkerStack.length > 1)) {
				this._walkerStack.shift();
				let e = this.previousNode();
				return e && (this.currentNode = e), e;
			}
			return null;
		}
		let t = e.previousNode();
		if (t) {
			if (t.shadowRoot) {
				let e;
				if (typeof this.filter == `function` ? e = this.filter(t) : this.filter?.acceptNode && (e = this.filter.acceptNode(t)), e === NodeFilter.FILTER_ACCEPT) return t && (this.currentNode = t), t;
				let n = this.lastChild();
				return n && (this.currentNode = n), n;
			}
			return t && (this.currentNode = t), t;
		}
		if (this._walkerStack.length > 1) {
			this._walkerStack.shift();
			let e = this.previousNode();
			return e && (this.currentNode = e), e;
		}
		return null;
	}
	nextSibling() {
		return null;
	}
	previousSibling() {
		return null;
	}
	parentNode() {
		return null;
	}
};
function O(e, t, n, r) {
	return s() ? new D(e, t, n, r) : e.createTreeWalker(t, n, r);
}
var k = x.createContext(null), A = `react-aria-focus-scope-restore`, j = null;
function M(e) {
	let { children: t, contain: n, restoreFocus: r, autoFocus: a } = e, o = x.useRef(null), s = x.useRef(null), c = x.useRef([]), { parentNode: d } = x.useContext(k) || {}, p = x.useMemo(() => new Y({ scopeRef: c }), [c]);
	g(() => {
		let e = d || X.root;
		if (X.getTreeNode(e.scopeRef) && j && !z(j, e.scopeRef)) {
			let t = X.getTreeNode(j);
			t && (e = t);
		}
		e.addChild(p), X.addNode(p);
	}, [p, d]), g(() => {
		let e = X.getTreeNode(c);
		e && (e.contain = !!n);
	}, [n]), g(() => {
		let e = o.current?.nextSibling, t = [], n = (e) => e.stopPropagation();
		for (; e && e !== s.current;) t.push(e), e.addEventListener(A, n), e = e.nextSibling;
		return c.current = t, () => {
			for (let e of t) e.removeEventListener(A, n);
		};
	}, [t]), function(e, t, n) {
		g(() => {
			if (t || n) return;
			let r = e.current, i = f(r ? r[0] : void 0), a = (t) => {
				let n = u(t);
				I(n, e.current) ? j = e : F(n) || (j = null);
			};
			return i.addEventListener(`focusin`, a, !1), r?.forEach((e) => e.addEventListener(`focusin`, a, !1)), () => {
				i.removeEventListener(`focusin`, a, !1), r?.forEach((e) => e.removeEventListener(`focusin`, a, !1));
			};
		}, [
			e,
			t,
			n
		]);
	}(c, r, n), function(e, t) {
		let n = x.useRef(void 0), r = x.useRef(void 0);
		g(() => {
			let a = e.current;
			if (!t) {
				r.current &&= (cancelAnimationFrame(r.current), void 0);
				return;
			}
			let o = f(a ? a[0] : void 0), s = (t) => {
				if (t.key !== `Tab` || t.altKey || t.ctrlKey || t.metaKey || !P(e) || t.isComposing) return;
				let n = l(o), r = e.current;
				if (!r || !I(n, r)) return;
				let i = G(N(r), { tabbable: !0 }, r);
				if (!n) return;
				i.currentNode = n;
				let a = t.shiftKey ? i.previousNode() : i.nextNode();
				a ||= (i.currentNode = t.shiftKey ? r[r.length - 1].nextElementSibling : r[0].previousElementSibling, t.shiftKey ? i.previousNode() : i.nextNode()), t.preventDefault(), a && (B(a, !0), a instanceof y(a).HTMLInputElement && a.select());
			}, c = (t) => {
				(!j || z(j, e)) && I(u(t), e.current) ? (j = e, n.current = u(t)) : P(e) && !L(u(t), e) ? n.current ? B(n.current) : j && j.current && H(j.current) : P(e) && (n.current = u(t));
			}, d = (t) => {
				r.current && cancelAnimationFrame(r.current), r.current = requestAnimationFrame(() => {
					let r = h(), a = (r === `virtual` || r === null) && i() && v(), s = l(o);
					if (!a && s && P(e) && !L(s, e)) {
						j = e;
						let r = u(t);
						r && r.isConnected ? (n.current = r, B(n.current)) : j.current && H(j.current);
					}
				});
			};
			return o.addEventListener(`keydown`, s, !1), o.addEventListener(`focusin`, c, !1), a?.forEach((e) => e.addEventListener(`focusin`, c, !1)), a?.forEach((e) => e.addEventListener(`focusout`, d, !1)), () => {
				o.removeEventListener(`keydown`, s, !1), o.removeEventListener(`focusin`, c, !1), a?.forEach((e) => e.removeEventListener(`focusin`, c, !1)), a?.forEach((e) => e.removeEventListener(`focusout`, d, !1));
			};
		}, [e, t]), g(() => () => {
			r.current && cancelAnimationFrame(r.current);
		}, [r]);
	}(c, n), function(e, t, n) {
		let r = x.useRef(typeof document < `u` ? l(f(e.current ? e.current[0] : void 0)) : null);
		g(() => {
			let r = e.current, i = f(r ? r[0] : void 0);
			if (!t || n) return;
			let a = () => {
				(!j || z(j, e)) && I(l(i), e.current) && (j = e);
			};
			return i.addEventListener(`focusin`, a, !1), r?.forEach((e) => e.addEventListener(`focusin`, a, !1)), () => {
				i.removeEventListener(`focusin`, a, !1), r?.forEach((e) => e.removeEventListener(`focusin`, a, !1));
			};
		}, [e, n]), g(() => {
			let r = f(e.current ? e.current[0] : void 0);
			if (!t) return;
			let i = (t) => {
				if (t.key !== `Tab` || t.altKey || t.ctrlKey || t.metaKey || !P(e) || t.isComposing) return;
				let n = r.activeElement;
				if (!L(n, e) || !U(e)) return;
				let i = X.getTreeNode(e);
				if (!i) return;
				let a = i.nodeToRestore, o = G(r.body, { tabbable: !0 });
				o.currentNode = n;
				let s = t.shiftKey ? o.previousNode() : o.nextNode();
				if (a && a.isConnected && a !== r.body || (a = void 0, i.nodeToRestore = void 0), (!s || !L(s, e)) && a) {
					o.currentNode = a;
					do
						s = t.shiftKey ? o.previousNode() : o.nextNode();
					while (L(s, e));
					t.preventDefault(), t.stopPropagation(), s ? B(s, !0) : F(a) ? B(a, !0) : n.blur();
				}
			};
			return n || r.addEventListener(`keydown`, i, !0), () => {
				n || r.removeEventListener(`keydown`, i, !0);
			};
		}, [
			e,
			t,
			n
		]), g(() => {
			let n = f(e.current ? e.current[0] : void 0);
			if (!t) return;
			let i = X.getTreeNode(e);
			if (i) return i.nodeToRestore = r.current ?? void 0, () => {
				let r = X.getTreeNode(e);
				if (!r) return;
				let i = r.nodeToRestore, a = l(n);
				if (t && i && (a && L(a, e) || a === n.body && U(e))) {
					let t = X.clone();
					requestAnimationFrame(() => {
						if (n.activeElement === n.body) {
							let n = t.getTreeNode(e);
							for (; n;) {
								if (n.nodeToRestore && n.nodeToRestore.isConnected) {
									W(n.nodeToRestore);
									return;
								}
								n = n.parent;
							}
							for (n = t.getTreeNode(e); n;) {
								if (n.scopeRef && n.scopeRef.current && X.getTreeNode(n.scopeRef)) {
									let e = V(n.scopeRef.current, !0);
									if (e) {
										W(e);
										return;
									}
								}
								n = n.parent;
							}
						}
					});
				}
			};
		}, [e, t]);
	}(c, r, n), function(e, t) {
		let n = x.useRef(t);
		x.useEffect(() => {
			if (n.current) {
				j = e;
				let t = f(e.current ? e.current[0] : void 0);
				!I(l(t), j.current) && e.current && H(e.current);
			}
			n.current = !1;
		}, [e]);
	}(c, a), x.useEffect(() => {
		let e = l(f(c.current ? c.current[0] : void 0)), t = null;
		if (I(e, c.current)) {
			for (let n of X.traverse()) n.scopeRef && I(e, n.scopeRef.current) && (t = n);
			t === X.getTreeNode(c) && (j = t.scopeRef);
		}
	}, [c]), g(() => () => {
		let e = X.getTreeNode(c)?.parent?.scopeRef ?? null;
		c !== j && !z(c, j) || e && !X.getTreeNode(e) || (j = e), X.removeTreeNode(c);
	}, [c]);
	let m = x.useMemo(() => function(e) {
		return {
			focusNext(t = {}) {
				let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || l(f(n[0] ?? void 0)), c = n[0].previousElementSibling, u = G(N(n), {
					tabbable: i,
					accept: o
				}, n);
				u.currentNode = I(s, n) ? s : c;
				let d = u.nextNode();
				return !d && a && (u.currentNode = c, d = u.nextNode()), d && B(d, !0), d;
			},
			focusPrevious(t = {}) {
				let n = e.current, { from: r, tabbable: i, wrap: a, accept: o } = t, s = r || l(f(n[0] ?? void 0)), c = n[n.length - 1].nextElementSibling, u = G(N(n), {
					tabbable: i,
					accept: o
				}, n);
				u.currentNode = I(s, n) ? s : c;
				let d = u.previousNode();
				return !d && a && (u.currentNode = c, d = u.previousNode()), d && B(d, !0), d;
			},
			focusFirst(t = {}) {
				let n = e.current, { tabbable: r, accept: i } = t, a = G(N(n), {
					tabbable: r,
					accept: i
				}, n);
				a.currentNode = n[0].previousElementSibling;
				let o = a.nextNode();
				return o && B(o, !0), o;
			},
			focusLast(t = {}) {
				let n = e.current, { tabbable: r, accept: i } = t, a = G(N(n), {
					tabbable: r,
					accept: i
				}, n);
				a.currentNode = n[n.length - 1].nextElementSibling;
				let o = a.previousNode();
				return o && B(o, !0), o;
			}
		};
	}(c), []), _ = x.useMemo(() => ({
		focusManager: m,
		parentNode: p
	}), [p, m]);
	return x.createElement(k.Provider, { value: _ }, x.createElement(`span`, {
		"data-focus-scope-start": !0,
		hidden: !0,
		ref: o
	}), t, x.createElement(`span`, {
		"data-focus-scope-end": !0,
		hidden: !0,
		ref: s
	}));
}
function N(e) {
	return e[0].parentElement;
}
function P(e) {
	let t = X.getTreeNode(j);
	for (; t && t.scopeRef !== e;) {
		if (t.contain) return !1;
		t = t.parent;
	}
	return !0;
}
function F(e) {
	return L(e);
}
function I(e, t) {
	return !e || !t ? !1 : t.some((t) => r(t, e));
}
function L(e, t = null) {
	if (e instanceof Element && e.closest(`[data-react-aria-top-layer]`)) return !0;
	for (let { scopeRef: n } of X.traverse(X.getTreeNode(t))) if (n && I(e, n.current)) return !0;
	return !1;
}
function R(e) {
	return L(e, j);
}
function z(e, t) {
	let n = X.getTreeNode(t)?.parent;
	for (; n;) {
		if (n.scopeRef === e) return !0;
		n = n.parent;
	}
	return !1;
}
function B(e, t = !1) {
	if (e != null && !t) try {
		d(e);
	} catch {}
	else if (e != null) try {
		e.focus();
	} catch {}
}
function V(e, t = !0) {
	let n = e[0].previousElementSibling, r = N(e), i = G(r, { tabbable: t }, e);
	i.currentNode = n;
	let a = i.nextNode();
	return t && !a && (r = N(e), i = G(r, { tabbable: !1 }, e), i.currentNode = n, a = i.nextNode()), a;
}
function H(e, t = !0) {
	B(V(e, t));
}
function U(e) {
	let t = X.getTreeNode(j);
	for (; t && t.scopeRef !== e;) {
		if (t.nodeToRestore) return !1;
		t = t.parent;
	}
	return t?.scopeRef === e;
}
function W(e) {
	e.dispatchEvent(new CustomEvent(A, {
		bubbles: !0,
		cancelable: !0
	})) && B(e);
}
function G(e, t, n) {
	let i = t?.tabbable ? a : o, s = e?.nodeType === Node.ELEMENT_NODE ? e : null, c = f(s), l = O(c, e || c, NodeFilter.SHOW_ELEMENT, { acceptNode(e) {
		return r(t?.from, e) || t?.tabbable && e.tagName === `INPUT` && e.getAttribute(`type`) === `radio` && (!function(e) {
			if (e.checked) return !0;
			let t = function(e) {
				if (!e.form) return Array.from(f(e).querySelectorAll(`input[type="radio"][name="${CSS.escape(e.name)}"]`)).filter((e) => !e.form);
				let t = e.form.elements.namedItem(e.name), n = y(e);
				return t instanceof n.RadioNodeList ? Array.from(t).filter((e) => e instanceof n.HTMLInputElement) : t instanceof n.HTMLInputElement ? [t] : [];
			}(e);
			return t.length > 0 && !t.some((e) => e.checked);
		}(e) || l.currentNode.tagName === `INPUT` && l.currentNode.type === `radio` && l.currentNode.name === e.name) ? NodeFilter.FILTER_REJECT : i(e) && (!n || I(e, n)) && (!t?.accept || t.accept(e)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	return t?.from && (l.currentNode = t.from), l;
}
function K(e, t = {}) {
	return {
		focusNext(n = {}) {
			let i = e.current;
			if (!i) return null;
			let { from: a, tabbable: o = t.tabbable, wrap: s = t.wrap, accept: c = t.accept } = n, u = a || l(f(i)), d = G(i, {
				tabbable: o,
				accept: c
			});
			r(i, u) && (d.currentNode = u);
			let p = d.nextNode();
			return !p && s && (d.currentNode = i, p = d.nextNode()), p && B(p, !0), p;
		},
		focusPrevious(n = t) {
			let i = e.current;
			if (!i) return null;
			let { from: a, tabbable: o = t.tabbable, wrap: s = t.wrap, accept: c = t.accept } = n, u = a || l(f(i)), d = G(i, {
				tabbable: o,
				accept: c
			});
			if (r(i, u)) d.currentNode = u;
			else {
				let e = q(d);
				return e && B(e, !0), e ?? null;
			}
			let p = d.previousNode();
			if (!p && s) {
				d.currentNode = i;
				let e = q(d);
				if (!e) return null;
				p = e;
			}
			return p && B(p, !0), p ?? null;
		},
		focusFirst(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = G(r, {
				tabbable: i,
				accept: a
			}).nextNode();
			return o && B(o, !0), o;
		},
		focusLast(n = t) {
			let r = e.current;
			if (!r) return null;
			let { tabbable: i = t.tabbable, accept: a = t.accept } = n, o = q(G(r, {
				tabbable: i,
				accept: a
			}));
			return o && B(o, !0), o ?? null;
		}
	};
}
function q(e) {
	let t, n;
	do
		(n = e.lastChild()) && (t = n);
	while (n);
	return t;
}
var J = class e {
	constructor() {
		this.fastMap = new Map(), this.root = new Y({ scopeRef: null }), this.fastMap.set(null, this.root);
	}
	get size() {
		return this.fastMap.size;
	}
	getTreeNode(e) {
		return this.fastMap.get(e);
	}
	addTreeNode(e, t, n) {
		let r = this.fastMap.get(t ?? null);
		if (!r) return;
		let i = new Y({ scopeRef: e });
		r.addChild(i), i.parent = r, this.fastMap.set(e, i), n && (i.nodeToRestore = n);
	}
	addNode(e) {
		this.fastMap.set(e.scopeRef, e);
	}
	removeTreeNode(e) {
		if (e === null) return;
		let t = this.fastMap.get(e);
		if (!t) return;
		let n = t.parent;
		for (let e of this.traverse()) e !== t && t.nodeToRestore && e.nodeToRestore && t.scopeRef && t.scopeRef.current && I(e.nodeToRestore, t.scopeRef.current) && (e.nodeToRestore = t.nodeToRestore);
		let r = t.children;
		n && (n.removeChild(t), r.size > 0 && r.forEach((e) => n && n.addChild(e))), this.fastMap.delete(t.scopeRef);
	}
	*traverse(e = this.root) {
		if (e.scopeRef != null && (yield e), e.children.size > 0) for (let t of e.children) yield* this.traverse(t);
	}
	clone() {
		let t = new e();
		for (let e of this.traverse()) t.addTreeNode(e.scopeRef, e.parent?.scopeRef ?? null, e.nodeToRestore);
		return t;
	}
}, Y = class {
	constructor(e) {
		this.children = new Set(), this.contain = !1, this.scopeRef = e.scopeRef;
	}
	addChild(e) {
		this.children.add(e), e.parent = this;
	}
	removeChild(e) {
		this.children.delete(e), e.parent = void 0;
	}
}, X = new J();
export { O as a, C as c, K as i, M as n, E as o, G as r, T as s, R as t };
