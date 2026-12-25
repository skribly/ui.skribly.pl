import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
var t = r(n(), 1);
function e(r, n = !0) {
	let [e, i] = t.useState(null);
	return t.useEffect(() => {
		if (!r) return;
		let n = () => i(r.scrollHeight > r.clientHeight + 1 || r.scrollWidth > r.clientWidth + 1);
		if (typeof ResizeObserver > `u`) {
			n();
			return;
		}
		let t = 0, e = () => {
			cancelAnimationFrame(t), t = requestAnimationFrame(n);
		}, a = new ResizeObserver(e);
		a.observe(r);
		for (let n of r.children) a.observe(n);
		let o = r.ownerDocument.defaultView;
		o?.addEventListener(`resize`, e), r.ownerDocument.fonts?.ready.then(e);
		let s = new MutationObserver(e);
		return s.observe(r, {
			childList: !0,
			subtree: !0,
			characterData: !0
		}), e(), () => {
			cancelAnimationFrame(t), a.disconnect(), s.disconnect(), o?.removeEventListener(`resize`, e);
		};
	}, [r]), n && (e ?? !0);
}
export { e as t };
