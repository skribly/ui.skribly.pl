import { t } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
var e = t(((t) => {
	var e = n(), r = typeof Object.is == `function` ? Object.is : function(t, n) {
		return t === n && (t !== 0 || 1 / t == 1 / n) || t !== t && n !== n;
	}, i = e.useState, a = e.useEffect, o = e.useLayoutEffect, s = e.useDebugValue;
	function c(t) {
		var n = t.getSnapshot;
		t = t.value;
		try {
			var e = n();
			return !r(t, e);
		} catch {
			return !0;
		}
	}
	var l = typeof window > `u` || window.document === void 0 || window.document.createElement === void 0 ? function(t, n) {
		return n();
	} : function(t, n) {
		var e = n(), r = i({ inst: {
			value: e,
			getSnapshot: n
		} }), l = r[0].inst, u = r[1];
		return o(function() {
			l.value = e, l.getSnapshot = n, c(l) && u({ inst: l });
		}, [
			t,
			e,
			n
		]), a(function() {
			return c(l) && u({ inst: l }), t(function() {
				c(l) && u({ inst: l });
			});
		}, [t]), s(e), e;
	};
	t.useSyncExternalStore = e.useSyncExternalStore === void 0 ? l : e.useSyncExternalStore;
})), r = t(((t, n) => {
	n.exports = e();
}));
export { r as t };
