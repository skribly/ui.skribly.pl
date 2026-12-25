import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { B as t, L as s, Pt as r, V as i, nt as a, zt as o } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var c = e(n(), 1);
function l(e) {
	let { onMoveStart: n, onMove: l, onMoveEnd: u } = e, d = c.useRef({
		didMove: !1,
		lastPosition: null,
		id: null
	}), { addGlobalListener: f, removeGlobalListener: p } = s(), m = c.useCallback((e, t, s, r) => {
		(s !== 0 || r !== 0) && (d.current.didMove || (d.current.didMove = !0, n?.({
			type: `movestart`,
			pointerType: t,
			shiftKey: e.shiftKey,
			metaKey: e.metaKey,
			ctrlKey: e.ctrlKey,
			altKey: e.altKey
		})), l?.({
			type: `move`,
			pointerType: t,
			deltaX: s,
			deltaY: r,
			shiftKey: e.shiftKey,
			metaKey: e.metaKey,
			ctrlKey: e.ctrlKey,
			altKey: e.altKey
		}));
	}, [
		n,
		l,
		d
	]), h = a(m), g = c.useCallback((e, t) => {
		i(), d.current.didMove && u?.({
			type: `moveend`,
			pointerType: t,
			shiftKey: e.shiftKey,
			metaKey: e.metaKey,
			ctrlKey: e.ctrlKey,
			altKey: e.altKey
		});
	}, [u, d]), _ = a(g);
	return { moveProps: c.useMemo(() => {
		let e = {}, s = () => {
			t(), d.current.didMove = !1;
		};
		{
			let t = (e) => {
				if (e.pointerId === d.current.id) {
					let t = e.pointerType || `mouse`;
					h(e, t, e.pageX - (d.current.lastPosition?.pageX ?? 0), e.pageY - (d.current.lastPosition?.pageY ?? 0)), d.current.lastPosition = {
						pageX: e.pageX,
						pageY: e.pageY
					};
				}
			}, i = (e) => {
				if (e.pointerId === d.current.id) {
					let s = e.pointerType || `mouse`;
					_(e, s), d.current.id = null;
					let a = o(r(e));
					p(a, `pointermove`, t, !1), p(a, `pointerup`, i, !1), p(a, `pointercancel`, i, !1);
				}
			};
			e.onPointerDown = (e) => {
				if (e.button === 0 && d.current.id == null) {
					s(), e.stopPropagation(), e.preventDefault(), d.current.lastPosition = {
						pageX: e.pageX,
						pageY: e.pageY
					}, d.current.id = e.pointerId;
					let a = o(r(e));
					f(a, `pointermove`, t, !1), f(a, `pointerup`, i, !1), f(a, `pointercancel`, i, !1);
				}
			};
		}
		let i = (e, t, r) => {
			s(), h(e, `keyboard`, t, r), _(e, `keyboard`);
		};
		return e.onKeyDown = (e) => {
			switch (e.key) {
				case `Left`:
				case `ArrowLeft`:
					e.preventDefault(), e.stopPropagation(), i(e, -1, 0);
					break;
				case `Right`:
				case `ArrowRight`:
					e.preventDefault(), e.stopPropagation(), i(e, 1, 0);
					break;
				case `Up`:
				case `ArrowUp`:
					e.preventDefault(), e.stopPropagation(), i(e, 0, -1);
					break;
				case `Down`:
				case `ArrowDown`: e.preventDefault(), e.stopPropagation(), i(e, 0, 1);
			}
		}, e;
	}, [
		f,
		p,
		d
	]) };
}
export { l as t };
