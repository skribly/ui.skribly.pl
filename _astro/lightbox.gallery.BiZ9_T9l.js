import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as r, d as i, g as a } from "./useOverflow.B66oVrUV.js";
import { n as o } from "./Dialog.DW1XNDfu.js";
import { n as s, t as c } from "./Modal.DzBwAjhU.js";
import { t as l } from "./IconButton.BjJkKtVw.js";
import { r as u } from "./portal.-REG5w-J.js";
var d = t(n(), 1), f = 1.5, p = {
	scale: 1,
	x: 0,
	y: 0
};
function m(e) {
	return Math.min(5, Math.max(1, e));
}
function h(e, t, n) {
	let r = m(e.scale);
	if (r === 1) return p;
	let i = Math.max(0, (n.width * r - t.width) / 2), a = Math.max(0, (n.height * r - t.height) / 2);
	return {
		scale: r,
		x: Math.min(i, Math.max(-i, e.x)),
		y: Math.min(a, Math.max(-a, e.y))
	};
}
function g(e, t, n, r, i) {
	let a = m(t), o = a / e.scale;
	return h({
		scale: a,
		x: n.x - (n.x - e.x) * o,
		y: n.y - (n.y - e.y) * o
	}, r, i);
}
function _(e, t, n, r, i) {
	return h({
		...e,
		x: e.x + t,
		y: e.y + n
	}, r, i);
}
function v(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
var y = a(), b = 48, x = .0015;
function S(e) {
	let t = d.useRef(e);
	return d.useLayoutEffect(() => {
		t.current = e;
	}), d.useCallback((...e) => t.current(...e), []);
}
function C() {
	return {
		width: 0,
		height: 0
	};
}
function w({ images: e, index: t, onIndexChange: n, isOpen: i, onOpenChange: a, labels: l, container: f, className: p }) {
	let m = e.length, h = d.useCallback(() => a(!1), [a]);
	return m === 0 ? null : y.jsx(s, {
		isOpen: i,
		onOpenChange: a,
		isDismissable: !0,
		...u(f),
		className: `fixed inset-0 z-(--sk-z-modal) bg-scrim data-entering:animate-fade data-exiting:animate-fade data-exiting:[animation-direction:reverse] motion-reduce:animate-none`,
		children: y.jsx(c, {
			className: `h-dvh w-full outline-none`,
			children: y.jsx(o, {
				"aria-label": l.dialog,
				className: r(`h-full w-full outline-none`, p),
				children: y.jsx(T, {
					images: e,
					index: Math.min(Math.max(t, 0), m - 1),
					onIndexChange: n,
					onClose: h,
					labels: l
				})
			})
		})
	});
}
function T({ images: e, index: t, onIndexChange: n, onClose: a, labels: o }) {
	let s = e.length, c = e[t], u = d.useRef(null), m = d.useRef(null), [w, T] = d.useState(p), [D, O] = d.useState(t), k = d.useRef(new Map()), A = d.useRef(null), j = d.useRef(0), M = d.useRef({
		mouse: !1,
		moved: !1
	}), N = T, P = d.useCallback(() => {
		let e = u.current?.getBoundingClientRect(), t = m.current;
		return !e || !t ? {
			stage: C(),
			fitted: C()
		} : {
			stage: {
				width: e.width,
				height: e.height
			},
			fitted: {
				width: t.offsetWidth,
				height: t.offsetHeight
			}
		};
	}, []), F = d.useCallback((e) => {
		let t = u.current?.getBoundingClientRect();
		return t ? {
			x: e.clientX - t.left - t.width / 2,
			y: e.clientY - t.top - t.height / 2
		} : {
			x: 0,
			y: 0
		};
	}, []), I = d.useCallback((e, t = {
		x: 0,
		y: 0
	}) => {
		let { stage: n, fitted: r } = P();
		N(function(e, t, n, r, i) {
			return g(e, e.scale * t, n, r, i);
		}(w, e, t, n, r));
	}, [
		P,
		N,
		w
	]), L = d.useCallback((e) => {
		let r = function(e, t, n) {
			return Math.min(n - 1, Math.max(0, e + t));
		}(t, e, s);
		r !== t && n(r);
	}, [
		s,
		t,
		n
	]);
	D !== t && (O(t), T(p));
	let R = S((e) => {
		e.preventDefault();
		let { stage: t, fitted: n } = P(), r = u.current?.getBoundingClientRect();
		if (!r) return;
		let i = {
			x: e.clientX - r.left - r.width / 2,
			y: e.clientY - r.top - r.height / 2
		};
		N(g(w, w.scale * Math.exp(-e.deltaY * x * (e.ctrlKey ? 4 : 1)), i, t, n));
	});
	d.useEffect(() => {
		let e = u.current;
		return e?.addEventListener(`wheel`, R, { passive: !1 }), () => e?.removeEventListener(`wheel`, R);
	}, [R]);
	let z = (e) => {
		if (w.scale > 1) {
			N(p);
			return;
		}
		let { stage: t, fitted: n } = P();
		N(g(p, 2.5, F(e), t, n));
	}, B = S((e) => {
		e.currentTarget.setPointerCapture?.(e.pointerId), k.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		let [t, n] = [...k.current.values()];
		A.current = {
			start: {
				x: e.clientX,
				y: e.clientY
			},
			origin: w,
			pinch: t && n ? v(t, n) : 0,
			moved: !1
		};
	}), V = S((e) => {
		let t = k.current.get(e.pointerId), n = A.current;
		if (!t || !n) return;
		k.current.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		});
		let { stage: r, fitted: i } = P(), [a, o] = [...k.current.values()];
		if (a && o && n.pinch > 0) {
			let e = function(e, t) {
				return {
					x: (e.x + t.x) / 2,
					y: (e.y + t.y) / 2
				};
			}(a, o), t = u.current?.getBoundingClientRect(), s = t ? {
				x: e.x - t.left - t.width / 2,
				y: e.y - t.top - t.height / 2
			} : {
				x: 0,
				y: 0
			};
			n.moved = !0, N(g(n.origin, n.origin.scale * (v(a, o) / n.pinch), s, r, i));
			return;
		}
		let s = e.clientX - n.start.x, c = e.clientY - n.start.y;
		Math.abs(s) + Math.abs(c) > 4 && (n.moved = !0), n.origin.scale > 1 && N(h({
			...n.origin,
			x: n.origin.x + s,
			y: n.origin.y + c
		}, r, i));
	}), H = S((e) => {
		let t = A.current;
		M.current = {
			mouse: e.pointerType === `mouse`,
			moved: t?.moved ?? !0
		};
		let n = k.current.size > 1;
		if (k.current.delete(e.pointerId), !t) return;
		if (k.current.size > 0) {
			let [e] = [...k.current.values()];
			e && (A.current = {
				start: e,
				origin: w,
				pinch: 0,
				moved: !0
			});
			return;
		}
		if (A.current = null, n) return;
		let r = e.clientX - t.start.x, i = e.clientY - t.start.y;
		if (t.origin.scale === 1 && w.scale === 1) {
			let e = function(e, t) {
				return Math.abs(e) < 48 || Math.abs(e) < Math.abs(t) * 1.5 ? 0 : e < 0 ? 1 : -1;
			}(r, i);
			if (e !== 0) {
				L(e);
				return;
			}
		}
		if (!t.moved && e.pointerType !== `mouse`) {
			let t = e.timeStamp;
			t - j.current < 320 ? (j.current = 0, z(e)) : j.current = t;
		}
	}), U = S((e) => {
		if (!M.current.mouse || M.current.moved || e.detail > 1) return;
		let t = m.current?.getBoundingClientRect();
		t !== void 0 && t.width > 0 && (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) ? a() : z(e);
	}), W = S((e) => {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		let t = w.scale > 1, { stage: n, fitted: r } = P();
		switch (e.key) {
			case `+`:
			case `=`:
				I(f);
				break;
			case `-`:
			case `_`:
				I(1 / f);
				break;
			case `0`:
				N(p);
				break;
			case `ArrowLeft`:
				t ? N(_(w, b, 0, n, r)) : L(-1);
				break;
			case `ArrowRight`:
				t ? N(_(w, -48, 0, n, r)) : L(1);
				break;
			case `ArrowUp`:
				if (!t) return;
				N(_(w, 0, b, n, r));
				break;
			case `ArrowDown`:
				if (!t) return;
				N(_(w, 0, -48, n, r));
				break;
			case `Home`:
				L(-s);
				break;
			case `End`:
				L(s);
				break;
			default: return;
		}
		e.preventDefault();
	}), G = w.scale > 1, K = d.useMemo(() => ({ transform: `translate(${w.x}px, ${w.y}px) scale(${w.scale})` }), [w]), q = d.useCallback(() => I(f), [I]), J = d.useCallback(() => I(1 / f), [I]), Y = d.useCallback(() => N(p), [N]), X = d.useCallback(() => L(-1), [L]), Z = d.useCallback(() => L(1), [L]);
	return y.jsxs(`div`, {
		role: `presentation`,
		className: `flex h-full flex-col bg-bg text-fg`,
		onKeyDown: W,
		children: [
			y.jsxs(`div`, {
				className: `flex items-center gap-2 border-b border-border bg-surface px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]`,
				children: [
					y.jsx(`p`, {
						className: `min-w-0 flex-1 text-body font-medium text-muted tabular-nums`,
						"aria-live": `polite`,
						children: o.position(t + 1, s)
					}),
					y.jsx(l, {
						label: o.zoomOut,
						variant: `outline`,
						tooltip: !1,
						isDisabled: w.scale <= 1,
						onPress: J,
						children: y.jsx(i, {
							name: `action.remove`,
							"aria-hidden": !0
						})
					}),
					y.jsx(l, {
						label: o.zoomReset,
						variant: `outline`,
						tooltip: !1,
						isDisabled: !G,
						onPress: Y,
						children: y.jsx(i, {
							name: `action.reset`,
							"aria-hidden": !0
						})
					}),
					y.jsx(l, {
						label: o.zoomIn,
						variant: `outline`,
						tooltip: !1,
						isDisabled: w.scale >= 5,
						onPress: q,
						children: y.jsx(i, {
							name: `action.add`,
							"aria-hidden": !0
						})
					}),
					y.jsx(l, {
						label: o.close,
						variant: `outline`,
						tooltip: !1,
						autoFocus: !0,
						onPress: a,
						children: y.jsx(i, {
							name: `action.close`,
							"aria-hidden": !0
						})
					})
				]
			}),
			y.jsxs(`div`, {
				className: `relative min-h-0 flex-1`,
				children: [y.jsx(`div`, {
					ref: u,
					role: `presentation`,
					className: r(`absolute inset-0 flex touch-none items-center justify-center overflow-hidden p-3 select-none sm:px-16 sm:py-5`, G ? `cursor-grab active:cursor-grabbing` : `[&>img]:cursor-zoom-in`),
					onPointerDown: B,
					onPointerMove: V,
					onPointerUp: H,
					onPointerCancel: H,
					onClick: U,
					children: y.jsx(`img`, {
						ref: m,
						src: c.src,
						alt: c.alt,
						draggable: !1,
						style: K,
						className: `max-h-full max-w-full object-contain will-change-transform motion-safe:transition-transform motion-safe:duration-150`
					}, c.src)
				}), s > 1 ? y.jsxs(y.Fragment, { children: [y.jsx(l, {
					label: o.previous,
					variant: `outline`,
					tooltip: !1,
					isDisabled: t === 0,
					onPress: X,
					className: `absolute inset-y-0 left-2 my-auto`,
					children: y.jsx(i, {
						name: `chevron.left`,
						"aria-hidden": !0
					})
				}), y.jsx(l, {
					label: o.next,
					variant: `outline`,
					tooltip: !1,
					isDisabled: t === s - 1,
					onPress: Z,
					className: `absolute inset-y-0 right-2 my-auto`,
					children: y.jsx(i, {
						name: `chevron.right`,
						"aria-hidden": !0
					})
				})] }) : null]
			}),
			c.caption ? y.jsx(`p`, {
				className: `border-t border-border bg-surface px-4 py-2 text-center text-body text-fg`,
				children: c.caption
			}) : null,
			s > 1 ? y.jsx(`nav`, {
				"aria-label": o.thumbnails,
				className: `border-t border-border bg-surface pb-[env(safe-area-inset-bottom)]`,
				children: y.jsx(`ul`, {
					className: `m-0 flex list-none gap-2 overflow-x-auto p-2 [justify-content:safe_center]`,
					children: e.map((e, r) => y.jsx(E, {
						item: e,
						position: r,
						here: r === t,
						label: o.show(r + 1, e.alt),
						onSelect: n
					}, e.src))
				})
			}) : null
		]
	});
}
function E({ item: e, position: t, here: n, label: i, onSelect: a }) {
	let o = d.useCallback(() => a(t), [a, t]), s = d.useRef(null);
	return d.useEffect(() => {
		n && s.current?.scrollIntoView?.({
			block: `nearest`,
			inline: `center`
		});
	}, [n]), y.jsx(`li`, {
		className: `shrink-0`,
		children: y.jsx(`button`, {
			ref: s,
			type: `button`,
			"aria-label": i,
			"aria-current": n ? `true` : void 0,
			onClick: o,
			className: r(`block h-14 w-20 cursor-pointer overflow-hidden rounded-md border-2 bg-sunken p-0 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`, n ? `border-accent` : `border-border opacity-80 hover:opacity-100`),
			children: y.jsx(`img`, {
				src: e.thumb ?? e.src,
				alt: ``,
				draggable: !1,
				className: `h-full w-full object-cover`
			})
		})
	});
}
var D = e({
	LightboxDemo: () => A,
	default: () => j,
	sample: () => O
}), O = [
	`Harbour at dawn`,
	`Green meadow`,
	`North ridge`,
	`Dunes`,
	`Quiet lake`,
	`Pine hill`
].map((e, t) => ({
	src: function(e, t) {
		let n = `<svg xmlns="http://www.w3.org/2000/svg" data-sk-drawn="sample" viewBox="0 0 320 180"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${e} 70% 72%)"/><stop offset="1" stop-color="hsl(${e + 30} 80% 88%)"/></linearGradient></defs><rect width="320" height="180" fill="url(#s)"/><circle cx="236" cy="56" r="22" fill="hsl(44 95% 66%)"/><path d="M0 132 70 70l46 40 54-58 70 64 34-26 46 42v48H0z" fill="hsl(${t} 34% 42%)"/><path d="M0 150c60-18 120-18 170-6s100 14 150-4v40H0z" fill="hsl(${t + 20} 40% 30%)"/></svg>`;
		return `data:image/svg+xml,${encodeURIComponent(n)}`;
	}(180 + t * 28, 30 + t * 40),
	alt: e,
	caption: e
})), k = {
	dialog: `Image viewer`,
	close: `Close`,
	zoomIn: `Zoom in`,
	zoomOut: `Zoom out`,
	zoomReset: `Reset zoom`,
	previous: `Previous image`,
	next: `Next image`,
	thumbnails: `Images`,
	position: (e, t) => `${e} / ${t}`,
	show: (e, t) => `Show image ${e}: ${t}`
};
function A({ images: e, openAt: t }) {
	let [n, r] = d.useState(t ?? 0), [i, a] = d.useState(t !== void 0);
	return y.jsxs(y.Fragment, { children: [y.jsx(`ul`, {
		className: `m-0 flex list-none flex-wrap gap-2 p-0`,
		children: e.map((e, t) => y.jsx(`li`, { children: y.jsx(`button`, {
			type: `button`,
			className: `block h-16 w-28 cursor-zoom-in overflow-hidden rounded-md border border-border p-0`,
			onClick: () => {
				r(t), a(!0);
			},
			children: y.jsx(`img`, {
				src: e.src,
				alt: e.alt,
				className: `h-full w-full object-cover`
			})
		}) }, e.src))
	}), y.jsx(w, {
		images: e,
		index: n,
		onIndexChange: r,
		isOpen: i,
		onOpenChange: a,
		labels: k
	})] });
}
var j = {
	title: `Lightbox`,
	status: `stable`,
	description: `A picture shown large over the page, with zoom, panning and a way through a group of pictures.`,
	pl: {
		title: `Lightbox`,
		description: `Zdjęcie pokazane dużo nad stroną, z powiększaniem, przesuwaniem i przechodzeniem po grupie zdjęć.`
	},
	demos: [{
		name: `Lightbox`,
		components: [`Lightbox`],
		description: `Opens a picture of a list in a full screen dialog. Zoom with a click, the buttons, the wheel or a pinch, drag to pan while zoomed, move through a group with the arrows, a swipe or the thumbnails.`,
		accessibility: `A modal dialog named by the dialog label: focus starts on Close, stays inside and returns to the picture that opened it. Escape and a click beside the picture close it. Plus, minus and 0 zoom, the arrow keys pan while zoomed and move between pictures otherwise, Home and End jump to the ends. The position is announced politely. Controls keep their words as labels, and motion drops out with reduced motion.`,
		pl: {
			related: {
				href: `/patterns/images/`,
				label: `Wzorzec obrazów`
			},
			description: `Otwiera zdjęcie z listy w oknie na cały ekran. Powiększysz je kliknięciem, przyciskami, kółkiem lub szczypnięciem, przesuniesz przeciągając, a po grupie przejdziesz strzałkami, machnięciem lub miniaturami.`,
			accessibility: `Okno modalne nazwane etykietą okna: fokus zaczyna na przycisku zamknięcia, zostaje w środku i wraca do zdjęcia, które je otworzyło. Escape i kliknięcie obok zdjęcia zamykają okno. Plus, minus i 0 zmieniają powiększenie, strzałki przesuwają przy powiększeniu, a bez niego przechodzą między zdjęciami, Home i End skaczą na początek i koniec. Pozycja jest odczytywana uprzejmie. Teksty przycisków to etykiety, a ruch znika przy ograniczonym ruchu.`
		},
		usage: `<Lightbox
  images={[{ src: '/a.webp', alt: 'A harbour' }, { src: '/b.webp', alt: 'A meadow' }]}
  index={index}
  onIndexChange={setIndex}
  isOpen={open}
  onOpenChange={setOpen}
  labels={labels}
/>`,
		related: {
			href: `/patterns/images/`,
			label: `The image pattern`
		},
		render: () => y.jsx(A, { images: O })
	}, {
		name: `Lightbox, one picture`,
		components: [`Lightbox`],
		description: `One picture has no arrows, position or thumbnails; zoom and close stay.`,
		pl: { description: `Jeden obraz nie ma strzałek, pozycji ani miniatur; zostają powiększanie i zamknięcie.` },
		render: () => y.jsx(A, { images: O.slice(0, 1) })
	}]
};
export { D as n, O as r, A as t };
