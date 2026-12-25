import { t as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./shim.PBCpF5KK.js";
var r = e(((e) => {
	var r = n(), i = t(), a = typeof Object.is == `function` ? Object.is : function(e, n) {
		return e === n && (e !== 0 || 1 / e == 1 / n) || e !== e && n !== n;
	}, o = i.useSyncExternalStore, s = r.useRef, c = r.useEffect, l = r.useMemo, u = r.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, n, t, r, i) {
		var d = s(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = l(function() {
			function e(e) {
				if (!o) {
					if (o = !0, s = e, e = r(e), i !== void 0 && f.hasValue) {
						var n = f.value;
						if (i(n, e)) return c = n;
					}
					return c = e;
				}
				if (n = c, a(s, e)) return n;
				var t = r(e);
				return i !== void 0 && i(n, t) ? (s = e, n) : (s = e, c = t);
			}
			var o = !1, s, c, l = t === void 0 ? null : t;
			return [function() {
				return e(n());
			}, l === null ? void 0 : function() {
				return e(l());
			}];
		}, [
			n,
			t,
			r,
			i
		]);
		var p = o(e, d[0], d[1]);
		return c(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), u(p), p;
	};
})), i = e(((e, n) => {
	n.exports = r();
}));
export { i as t };
