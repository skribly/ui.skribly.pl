import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as t, g as e } from "./useOverflow.B66oVrUV.js";
var i = r(n(), 1), a = e();
function o({ targetId: r, children: n, className: e, onClick: o, ...s }) {
	let c = i.useCallback((n) => {
		o?.(n), !n.defaultPrevented && function(r) {
			let n = document.getElementById(r);
			if (!n) return !1;
			n.tabIndex < 0 && !n.hasAttribute(`tabindex`) && n.setAttribute(`tabindex`, `-1`), n.focus({ preventScroll: !0 });
			let t = document.documentElement.classList.contains(`a11y-reduce-motion`) || window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;
			return n.scrollIntoView?.({
				block: `start`,
				behavior: t ? `auto` : `smooth`
			}), !0;
		}(r) && n.preventDefault();
	}, [o, r]);
	return a.jsx(`a`, {
		...s,
		href: `#${r}`,
		onClick: c,
		className: t(`sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-(--sk-z-tour) focus:inline-flex focus:min-h-control-lg focus:items-center focus:rounded-md focus:border-2 focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:text-body focus:font-semibold focus:text-fg focus:no-underline focus:shadow-lg`, e),
		children: n
	});
}
export { o as t };
