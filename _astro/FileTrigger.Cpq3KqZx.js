import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { r as a } from "./useTextField.Cx9944x6.js";
import { H as o, Pt as e, Xt as i } from "./useOverflow.B66oVrUV.js";
import { t } from "./PressResponder.CQzkL9jx.js";
import { n } from "./react-dom.D67QX-DD.js";
var s = r(n(), 1), c = s.forwardRef(function(r, n) {
	let { onSelect: c, acceptedFileTypes: l, allowsMultiple: u, defaultCamera: d, children: f, acceptDirectory: p, ...m } = r, h = i(n), g = o(m, { global: !0 });
	return s.createElement(s.Fragment, null, s.createElement(t, { onPress: () => {
		h.current?.value && (h.current.value = ``), h.current?.click();
	} }, f), s.createElement(a, {
		...g,
		className: ``,
		type: `file`,
		ref: h,
		onClick: (r) => r.stopPropagation(),
		style: { display: `none` },
		accept: l?.toString(),
		onChange: (r) => c?.(e(r).files),
		capture: d,
		multiple: u,
		webkitdirectory: p ? `` : void 0
	}));
});
export { c as t };
