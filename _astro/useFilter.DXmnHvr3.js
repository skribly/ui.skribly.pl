import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { i } from "./useLoadMoreSentinel.BjxyiktT.js";
import { n } from "./react-dom.D67QX-DD.js";
var e = r(n(), 1);
function t(r) {
	let n = i({
		usage: `search`,
		...r
	}), t = e.useCallback((r, i) => i.length === 0 || (r = r.normalize(`NFC`), i = i.normalize(`NFC`), n.compare(r.slice(0, i.length), i) === 0), [n]), a = e.useCallback((r, i) => i.length === 0 || (r = r.normalize(`NFC`), i = i.normalize(`NFC`), n.compare(r.slice(-i.length), i) === 0), [n]), o = e.useCallback((r, i) => {
		if (i.length === 0) return !0;
		r = r.normalize(`NFC`), i = i.normalize(`NFC`);
		let e = 0, t = i.length;
		for (; e + t <= r.length; e++) {
			let a = r.slice(e, e + t);
			if (n.compare(i, a) === 0) return !0;
		}
		return !1;
	}, [n]);
	return e.useMemo(() => ({
		startsWith: t,
		endsWith: a,
		contains: o
	}), [
		t,
		a,
		o
	]);
}
export { t };
