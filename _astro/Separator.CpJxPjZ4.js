import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { H as o, Ht as s, Zt as e, qt as i } from "./useOverflow.B66oVrUV.js";
import { d, t } from "./CollectionBuilder.mMqKSd6C.js";
import { n } from "./react-dom.D67QX-DD.js";
var c = r(n(), 1), l = c.createContext({}), u = class extends d {
	static {
		this.type = `separator`;
	}
	filter(r, o) {
		let s = o.getItem(this.prevKey);
		if (s && s.type !== `separator`) {
			let s = this.clone();
			return o.addDescendants(s, r), s;
		}
		return null;
	}
}, a = t(u, function(r, d) {
	[r, d] = s(r, d, l);
	let { elementType: t, orientation: n, style: u, className: a, slot: f, ...p } = r, m = t || `hr`;
	m === `hr` && n === `vertical` && (m = `div`);
	let h = i[m], { separatorProps: g } = function(r) {
		let s = o(r, { labelable: !0 }), e;
		return r.orientation === `vertical` && (e = `vertical`), r.elementType === `hr` ? { separatorProps: s } : { separatorProps: {
			...s,
			role: `separator`,
			"aria-orientation": e
		} };
	}({
		...p,
		elementType: t,
		orientation: n
	}), _ = o(r, { global: !0 });
	return c.createElement(h, {
		render: r.render,
		...e(_, g),
		style: u,
		className: a ?? `react-aria-Separator`,
		ref: d,
		slot: f || void 0
	});
});
export { l as n, a as t };
