import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { _ as t, d, g as e } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var a = r(n(), 1), o = e(), s = `input:not([type=hidden]), select, textarea, button, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]`;
function c({ title: r, errors: e, autoFocus: n = !0, headingLevel: c = 2, className: l, ...u }) {
	let i = a.useRef(null), f = a.useId(), p = e.map((r) => r.fieldId).join(` `);
	a.useEffect(() => {
		n && p && i.current?.focus();
	}, [n, p]);
	let m = a.useCallback((r) => {
		let t = r.currentTarget.dataset.field;
		t && (r.preventDefault(), function(r, t) {
			let d = t.getElementById(r);
			if (!d) return;
			let e = d.matches(s) ? d : d.querySelector(s) ?? d;
			e.scrollIntoView?.({ block: `center` }), e.focus({ preventScroll: !0 });
		}(t, r.currentTarget.ownerDocument));
	}, []);
	if (e.length === 0) return null;
	let h = `h${c}`;
	return o.jsxs(`div`, {
		...u,
		ref: i,
		role: `alert`,
		"aria-labelledby": f,
		tabIndex: -1,
		className: t(`rounded-md border border-l-4 border-danger bg-danger-soft p-3 text-body text-fg sm:p-4`, l),
		children: [o.jsxs(h, {
			id: f,
			className: `flex items-start gap-2 text-body font-semibold`,
			children: [o.jsx(d, {
				name: `status.error`,
				"aria-hidden": `true`,
				className: `mt-0.5 size-4 shrink-0 text-danger`
			}), o.jsx(`span`, {
				className: `min-w-0 break-words`,
				children: r
			})]
		}), o.jsx(`ul`, {
			className: `mt-2 flex flex-col gap-1 pl-6`,
			children: e.map((r) => o.jsx(`li`, {
				className: `list-disc break-words marker:text-danger`,
				children: o.jsx(`a`, {
					href: `#${r.fieldId}`,
					"data-field": r.fieldId,
					onClick: m,
					className: `block min-h-6 py-0.5 font-medium text-danger underline underline-offset-2 hover:decoration-2`,
					children: r.message
				})
			}, r.fieldId))
		})]
	});
}
export { c as t };
