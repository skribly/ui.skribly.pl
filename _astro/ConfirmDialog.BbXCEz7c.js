import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { d, g, i } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Button.BowyvRdH.js";
import { t as o } from "./Modal.VcFarLu-.js";
var s = r(n(), 1), c = g();
function l({ title: r, children: g, confirmLabel: n, cancelLabel: l, tone: u = `default`, onConfirm: a, onCancel: f, error: p, errorDetails: m, errorToneLabel: h, pendingLabel: e, trigger: _, isOpen: v, defaultOpen: y = !1, onOpenChange: b, container: x, className: S }) {
	let [C, w] = function(r, d, g) {
		let [i, n] = s.useState(d);
		return [r ?? i, s.useCallback((r) => {
			n(r), g?.(r);
		}, [g])];
	}(v, y, b), [T, E] = s.useState(!1), D = u === `danger`, O = s.useCallback((r) => {
		T || (r || f?.(), w(r));
	}, [
		T,
		f,
		w
	]), k = s.useCallback(async () => {
		E(!0);
		try {
			await a(), w(!1);
		} catch {} finally {
			E(!1);
		}
	}, [a, w]), A = s.useCallback(() => O(!1), [O]), j = c.jsxs(c.Fragment, { children: [c.jsx(t, {
		variant: `outline`,
		onPress: A,
		isDisabled: T,
		autoFocus: D,
		children: l
	}), c.jsx(t, {
		variant: D ? `danger` : `primary`,
		onPress: k,
		autoFocus: !D,
		isPending: T,
		...e === void 0 ? {} : { pendingLabel: e },
		children: n
	})] }), M = D ? c.jsx(d, {
		name: `status.warning`,
		size: 20,
		className: `text-danger`
	}) : void 0;
	return c.jsx(o, {
		role: `alertdialog`,
		size: `sm`,
		title: r,
		...g === void 0 ? {} : { description: g },
		...M ? { icon: M } : {},
		..._ === void 0 ? {} : { trigger: _ },
		...x === void 0 ? {} : { container: x },
		...S === void 0 ? {} : { className: S },
		isOpen: C,
		onOpenChange: O,
		isDismissable: !1,
		isKeyboardDismissDisabled: T,
		footer: j,
		children: p ? c.jsx(i, {
			tone: `danger`,
			title: p,
			urgent: !0,
			...h === void 0 ? {} : { toneLabel: h },
			children: m
		}) : void 0
	});
}
export { l as t };
