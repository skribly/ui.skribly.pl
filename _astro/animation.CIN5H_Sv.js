import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { It as o, nn as a, nt as r, rn as i } from "./useOverflow.B66oVrUV.js";
import { n, t } from "./react-dom.D67QX-DD.js";
var s = e(t(), 1), c = e(n(), 1);
function l(e, r = !0, n) {
	let [t, s] = c.useState(!0), l = t && r;
	return a(() => {
		if (!r && e.current) return i(o(e.current, `opacity`, `0`), o(e.current, `clip`, `rect(0 0 0 0)`), o(e.current, `clip-path`, `inset(50%)`), o(e.current, `mask-image`, `linear-gradient(#0000, #0000)`));
	}, [e, r]), a(() => {
		if (l && e.current && `getAnimations` in e.current) for (let o of e.current.getAnimations()) o instanceof CSSTransition && o.cancel();
	}, [e, l]), d(e, l, n, c.useCallback(() => s(!1), [])), l;
}
function u(e, o, a) {
	let [r, i] = c.useState(o ? `open` : `closed`);
	switch (r) {
		case `open`:
			o || i(`exiting`);
			break;
		case `closed`:
		case `exiting`: o && i(`open`);
	}
	let n = r === `exiting`;
	return d(e, n, a, c.useCallback(() => {
		i((e) => e === `exiting` ? `closed` : e);
	}, [])), n;
}
function d(e, o, i, n) {
	let t = c.useRef(null), l = r(i);
	a(() => {
		if (o && e.current && t.current !== o) {
			if (t.current = o, !(`getAnimations` in e.current)) {
				n();
				return;
			}
			let a = l?.(e.current), r = e.current.getAnimations().filter((e) => (typeof DocumentTimeline > `u` || e.timeline instanceof DocumentTimeline) && e.playState === `running`);
			if (r.length === 0 && !a) {
				n();
				return;
			}
			Promise.all([a, ...r.map((e) => e.finished)]).then(() => {
				s.flushSync(() => {
					n();
				});
			}).catch(() => {});
		}
		t.current = o;
	}, [
		e,
		o,
		n
	]);
}
export { l as n, u as t };
