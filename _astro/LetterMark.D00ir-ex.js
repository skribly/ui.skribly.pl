import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as t, g } from "./useOverflow.B66oVrUV.js";
var i = r(n(), 1), a = g(), o = {
	circle: `rounded-full`,
	square: `rounded-[28%]`,
	tile: `rounded-[22%]`
};
function s({ letters: r, label: n, color: g, src: s, size: c, shape: l, className: u }) {
	let [d, f] = i.useState(null), p = Array.from(r.trim()).slice(0, 2).join(``), m = i.useMemo(() => ({
		"--mark": g ?? `var(--sk-muted)`,
		backgroundColor: `color-mix(in srgb, var(--mark) 24%, var(--sk-surface))`,
		width: `${c / 16}rem`,
		height: `${c / 16}rem`,
		fontSize: `${c * (p.length > 1 ? .38 : .46) / 16}rem`
	}), [
		g,
		c,
		p.length
	]), h = s && d !== s, e = i.useMemo(() => s ? () => f(s) : void 0, [s]);
	return a.jsx(`span`, {
		...n ? {
			role: `img`,
			"aria-label": n
		} : { "aria-hidden": !0 },
		style: m,
		className: t(`inline-grid shrink-0 place-items-center overflow-hidden border border-(--mark) leading-none font-bold text-fg select-none`, o[l], u),
		children: h ? a.jsx(`img`, {
			src: s,
			alt: ``,
			className: `size-full object-cover`,
			onError: e
		}) : p
	});
}
export { s as t };
