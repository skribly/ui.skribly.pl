import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { n as e, t } from "./TextField.BqOBg4tw.js";
import { _, g } from "./useOverflow.B66oVrUV.js";
import { d, f, t as c, u } from "./styles.Cf-t-_1x.js";
var l = r(n(), 1), o = g();
function s({ label: r, description: n, errorMessage: g, status: s, requiredLabel: p, optionalLabel: m, placeholder: h, rows: a = 4, monospace: i = !1, formatCount: v, className: y, onChange: b, ...x }) {
	let [S, C] = l.useState(() => (x.defaultValue ?? ``).length), w = x.value === void 0 ? S : x.value.length, T = x.maxLength, E = v && T !== void 0 ? v(w, T) : null, D = l.useCallback((r) => {
		C(r.length), b?.(r);
	}, [b]);
	return o.jsxs(t, {
		...x,
		onChange: D,
		className: _(c, y),
		children: [
			o.jsx(f, {
				isRequired: x.isRequired,
				requiredLabel: p,
				optionalLabel: m,
				children: r
			}),
			o.jsx(e, {
				rows: a,
				...h === void 0 ? {} : { placeholder: h },
				className: _(`min-h-20 w-full min-w-0 resize-y rounded-md border border-border-strong bg-input px-2.5 py-2 text-base/relaxed text-fg transition-colors placeholder:text-muted sm:text-body/relaxed data-hovered:border-muted data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted read-only:bg-sunken`, i && `font-mono`)
			}),
			o.jsx(d, {
				description: n,
				status: s,
				aside: E,
				asideIsOver: T !== void 0 && w > T
			}),
			o.jsx(u, { children: g })
		]
	});
}
export { s as t };
