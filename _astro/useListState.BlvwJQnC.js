import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t, r, t as i } from "./useCollection.B72urF6F.js";
import { n } from "./react-dom.D67QX-DD.js";
var a = class {
	constructor(e) {
		this.keyMap = new Map(), this.firstKey = null, this.lastKey = null, this.iterable = e;
		let t = (e) => {
			if (this.keyMap.set(e.key, e), e.childNodes && e.type === `section`) for (let r of e.childNodes) t(r);
		};
		for (let r of e) t(r);
		let r = null, i = 0, n = 0;
		for (let [e, t] of this.keyMap) r ? (r.nextKey = e, t.prevKey = r.key) : (this.firstKey = e, t.prevKey = void 0), t.type === `item` && (t.index = i++), (t.type === `section` || t.type === `item`) && n++, r = t, r.nextKey = void 0;
		this._size = n, this.lastKey = r?.key ?? null;
	}
	*[Symbol.iterator]() {
		yield* this.iterable;
	}
	get size() {
		return this._size;
	}
	getKeys() {
		return this.keyMap.keys();
	}
	getKeyBefore(e) {
		let t = this.keyMap.get(e);
		return t ? t.prevKey ?? null : null;
	}
	getKeyAfter(e) {
		let t = this.keyMap.get(e);
		return t ? t.nextKey ?? null : null;
	}
	getFirstKey() {
		return this.firstKey;
	}
	getLastKey() {
		return this.lastKey;
	}
	getItem(e) {
		return this.keyMap.get(e) ?? null;
	}
	at(e) {
		let t = [...this.getKeys()];
		return this.getItem(t[e]);
	}
	getChildren(e) {
		return this.keyMap.get(e)?.childNodes || [];
	}
}, o = e(n(), 1);
function s(e) {
	let { filter: n, layoutDelegate: s } = e, c = r(e), u = o.useMemo(() => e.disabledKeys ? new Set(e.disabledKeys) : new Set(), [e.disabledKeys]), d = o.useCallback((e) => new a(n ? n(e) : e), [n]), f = o.useMemo(() => ({ suppressTextValueWarning: e.suppressTextValueWarning }), [e.suppressTextValueWarning]), p = i(e, d, f), m = o.useMemo(() => new t(p, c, { layoutDelegate: s }), [
		p,
		c,
		s
	]);
	return l(p, m), {
		collection: p,
		disabledKeys: u,
		selectionManager: m
	};
}
function c(e, t) {
	let r = o.useMemo(() => t ? e.collection.filter(t) : e.collection, [e.collection, t]), i = e.selectionManager.withCollection(r);
	return l(r, i), {
		collection: r,
		selectionManager: i,
		disabledKeys: e.disabledKeys
	};
}
function l(e, t) {
	let r = o.useRef(null);
	o.useEffect(() => {
		if (t.focusedKey != null && !e.getItem(t.focusedKey) && r.current) {
			let i = r.current.getKeyAfter(t.focusedKey), n = null;
			for (; i != null;) {
				let a = e.getItem(i);
				if (a && a.type === `item` && !t.isDisabled(i)) {
					n = i;
					break;
				}
				i = r.current.getKeyAfter(i);
			}
			if (n == null) for (i = r.current.getKeyBefore(t.focusedKey); i != null;) {
				let a = e.getItem(i);
				if (a && a.type === `item` && !t.isDisabled(i)) {
					n = i;
					break;
				}
				i = r.current.getKeyBefore(i);
			}
			t.setFocusedKey(n);
		}
		r.current = e;
	}, [e, t]);
}
export { c as n, a as r, s as t };
