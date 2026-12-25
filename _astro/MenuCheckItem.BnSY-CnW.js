import { _ as e, d, g as a } from "./useOverflow.B66oVrUV.js";
import { o } from "./Dialog.DW1XNDfu.js";
import { i, n, r } from "./MenuItem.BBC23uUC.js";
var s = a();
function c({ children: a, description: c, shortcut: l, className: u, textValue: t, ...f }) {
	return s.jsx(o, {
		...f,
		...t === void 0 ? typeof a == `string` ? { textValue: a } : {} : { textValue: t },
		className: e(r, i.default, `data-selected:font-medium`, u),
		children: ({ isSelected: e, selectionMode: o }) => s.jsxs(s.Fragment, { children: [s.jsx(`span`, {
			"aria-hidden": !0,
			className: `flex size-4 shrink-0 items-center justify-center text-accent-text group-data-[focused]/item:text-current`,
			children: e ? o === `single` ? s.jsx(d, {
				name: `status.todo`,
				size: 8,
				fill: `currentColor`
			}) : s.jsx(d, {
				name: `action.check`,
				size: 14,
				strokeWidth: 2.5
			}) : null
		}), s.jsx(n, {
			...c === void 0 ? {} : { description: c },
			...l === void 0 ? {} : { shortcut: l },
			children: a
		})] })
	});
}
export { c as t };
