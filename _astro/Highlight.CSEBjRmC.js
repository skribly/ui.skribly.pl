import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as t, g as r } from "./useOverflow.B66oVrUV.js";
var i = e(n(), 1), a = r(), o = (e) => e.normalize(`NFD`).replaceAll(/\p{Diacritic}/gu, ``).toLowerCase();
function s({ text: e, query: n, positions: r, offset: s = 0, className: c, markClassName: l }) {
	let u = i.useMemo(() => {
		let t;
		if (r) {
			let n = new Set(r);
			t = Array.from({ length: e.length }, (e, t) => n.has(t + s));
		} else t = function(e, n) {
			let t = Array.from({ length: e.length }, () => !1), r = o(n.trim());
			if (!r) return t;
			let i = Array.from({ length: e.length }, (n, t) => o(e[t] ?? ``));
			for (let e = 0; e < i.length; e++) {
				let n = e, a = ``;
				for (; n < i.length && a.length < r.length;) a += i[n], n++;
				if (a === r) {
					for (let r = e; r < n; r++) t[r] = !0;
					e = n - 1;
				}
			}
			return t;
		}(e, n ?? ``);
		let i = [];
		for (let n = 0; n < e.length; n++) {
			let r = t[n] ?? !1, a = i.at(-1);
			a && a.hit === r ? a.text += e[n] : i.push({
				start: n,
				text: e[n] ?? ``,
				hit: r
			});
		}
		return i;
	}, [
		e,
		n,
		r,
		s
	]).map((e) => e.hit ? a.jsx(`mark`, {
		className: t(`rounded-xs bg-accent-soft px-px font-semibold text-fg underline decoration-accent decoration-1 underline-offset-2`, l),
		children: e.text
	}, e.start) : e.text);
	return a.jsx(`span`, {
		className: c,
		children: u
	});
}
export { s as t };
