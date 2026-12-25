import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t, r, t as a } from "./useCollection.B72urF6F.js";
import { t as i } from "./useControlledState.CEBVubR6.js";
import { n } from "./react-dom.D67QX-DD.js";
var o = class {
	constructor(e, { expandedKeys: t } = {}) {
		this.keyMap = new Map(), this.firstKey = null, this.lastKey = null, this.iterable = e, t ||= new Set();
		let r = (e) => {
			if (this.keyMap.set(e.key, e), e.childNodes && (e.type === `section` || t.has(e.key))) for (let t of e.childNodes) r(t);
		};
		for (let t of e) r(t);
		let a = null, i = 0;
		for (let [e, t] of this.keyMap) a ? (a.nextKey = e, t.prevKey = a.key) : (this.firstKey = e, t.prevKey = void 0), t.type === `item` && (t.index = i++), a = t, a.nextKey = void 0;
		this.lastKey = a?.key ?? null;
	}
	*[Symbol.iterator]() {
		yield* this.iterable;
	}
	get size() {
		return this.keyMap.size;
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
}, s = e(n(), 1);
function c(e) {
	let { onExpandedChange: n } = e, [c, l] = i(e.expandedKeys ? new Set(e.expandedKeys) : void 0, e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set(), n), u = r(e), d = s.useMemo(() => e.disabledKeys ? new Set(e.disabledKeys) : new Set(), [e.disabledKeys]), f = a(e, s.useCallback((e) => new o(e, { expandedKeys: c }), [c]), null);
	return s.useEffect(() => {
		u.focusedKey != null && !f.getItem(u.focusedKey) && u.setFocusedKey(null);
	}, [f, u.focusedKey]), {
		collection: f,
		expandedKeys: c,
		disabledKeys: d,
		toggleKey: (e) => {
			l(function(e, t) {
				let r = new Set(e);
				return r.has(t) ? r.delete(t) : r.add(t), r;
			}(c, e));
		},
		setExpandedKeys: l,
		selectionManager: new t(f, u)
	};
}
export { c as t };
