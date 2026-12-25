import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { t as n } from "./IconButton.BjJkKtVw.js";
import { _, d, g } from "./useOverflow.B66oVrUV.js";
var o = e(t(), 1), s = g(), c = {
	2: `md:grid-cols-2`,
	3: `md:grid-cols-3`,
	4: `md:grid-cols-4`
}, l = `(min-width: 48rem)`;
function u(e) {
	if (typeof window > `u` || !window.matchMedia) return () => void 0;
	let t = window.matchMedia(l);
	return t.addEventListener(`change`, e), () => t.removeEventListener(`change`, e);
}
function i() {
	return typeof window < `u` && !!window.matchMedia && window.matchMedia(l).matches;
}
function f() {
	return !1;
}
function p(e) {
	return getComputedStyle(e).direction === `rtl`;
}
function m({ children: e, label: t, previousLabel: g, nextLabel: l, hint: m, positionLabel: h, columns: a = 3, className: r }) {
	let v = o.useId(), y = o.useRef(null), b = o.useSyncExternalStore(u, i, f), [x, S] = o.useState({
		index: 0,
		atStart: !0,
		atEnd: !1
	}), [C, w] = o.useState(!1), T = o.Children.toArray(e), E = T.length, D = o.useCallback(() => {
		let e = y.current;
		if (!e) return;
		let t = function(e) {
			let t = Array.from(e.children), n = p(e), _ = e.getBoundingClientRect(), d = n ? _.right : _.left, g = 0, o = 1 / 0;
			t.forEach((e, t) => {
				let _ = e.getBoundingClientRect(), s = Math.abs((n ? _.right : _.left) - d);
				s < o && (o = s, g = t);
			});
			let s = Math.abs(e.scrollLeft), c = s <= 1, l = s + e.clientWidth >= e.scrollWidth - 1;
			return l && !c && (g = t.length - 1), {
				index: g,
				atStart: c,
				atEnd: l
			};
		}(e);
		S((e) => e.index === t.index && e.atStart === t.atStart && e.atEnd === t.atEnd ? e : t);
	}, []);
	o.useEffect(() => {
		let e = y.current;
		if (!e || typeof ResizeObserver > `u`) return;
		let t = new ResizeObserver(D);
		return t.observe(e), () => t.disconnect();
	}, [D]);
	let O = o.useCallback((e) => {
		let t = y.current;
		t && t.children[Math.max(0, Math.min(e, t.children.length - 1))]?.scrollIntoView({
			behavior: !document.documentElement.classList.contains(`a11y-reduce-motion`) && !window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches ? `smooth` : `auto`,
			block: `nearest`,
			inline: `start`
		});
	}, []);
	o.useEffect(() => {
		let e = y.current;
		if (!e || b) return;
		let t = (t) => {
			if (t.target !== e || t.altKey || t.ctrlKey || t.metaKey) return;
			let n = p(e) ? `ArrowLeft` : `ArrowRight`, _ = n === `ArrowRight` ? `ArrowLeft` : `ArrowRight`;
			if (t.key === n) O(x.index + 1);
			else if (t.key === _) O(x.index - 1);
			else if (t.key === `Home`) O(0);
			else if (t.key === `End`) O(E - 1);
			else return;
			t.preventDefault();
		};
		return e.addEventListener(`keydown`, t), () => e.removeEventListener(`keydown`, t);
	}, [
		b,
		O,
		x.index,
		E
	]);
	let k = o.useCallback(() => {
		w(!0), D();
	}, [D]), A = o.useCallback(() => O(x.index - 1), [O, x.index]), j = o.useCallback(() => O(x.index + 1), [O, x.index]);
	return s.jsxs(`div`, {
		className: r,
		children: [s.jsx(`div`, {
			ref: y,
			id: v,
			role: b ? void 0 : `region`,
			"aria-label": b ? void 0 : t,
			tabIndex: b ? void 0 : 0,
			onScroll: k,
			className: _(`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`, `md:grid md:snap-none md:overflow-visible`, c[a]),
			children: T.map((e) => s.jsx(`div`, {
				className: `flex min-w-0 shrink-0 basis-[85%] snap-start flex-col *:flex-1 max-md:max-w-[22rem] md:basis-auto md:shrink`,
				children: e
			}, o.isValidElement(e) ? e.key : String(e)))
		}), s.jsxs(`div`, {
			className: `mt-3 flex items-center gap-3 md:hidden`,
			children: [
				s.jsx(`p`, {
					"aria-hidden": !0,
					className: `text-caption text-muted tabular-nums`,
					children: h(Math.min(x.index + 1, E), E)
				}),
				m && !C ? s.jsx(`p`, {
					className: `min-w-0 flex-1 text-caption text-muted`,
					children: m
				}) : s.jsx(`span`, { className: `flex-1` }),
				s.jsxs(`div`, {
					className: `flex gap-2`,
					children: [s.jsx(n, {
						label: g,
						tooltip: !1,
						variant: `outline`,
						size: `lg`,
						"aria-controls": v,
						isDisabled: x.atStart,
						onPress: A,
						children: s.jsx(d, {
							name: `chevron.left`,
							"aria-hidden": !0,
							className: `rtl:rotate-180`
						})
					}), s.jsx(n, {
						label: l,
						tooltip: !1,
						variant: `outline`,
						size: `lg`,
						"aria-controls": v,
						isDisabled: x.atEnd,
						onPress: j,
						children: s.jsx(d, {
							name: `chevron.right`,
							"aria-hidden": !0,
							className: `rtl:rotate-180`
						})
					})]
				})
			]
		})]
	});
}
export { m as t };
