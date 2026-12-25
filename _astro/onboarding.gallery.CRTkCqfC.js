import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { _ as n, d as r, g as i, i as a } from "./useOverflow.B66oVrUV.js";
import { n as o } from "./react-dom.D67QX-DD.js";
import { t as s } from "./Button.BowyvRdH.js";
import { t as c } from "./IconButton.BjJkKtVw.js";
import { t as l } from "./Badge.DcIR66lV.js";
import { t as u } from "./Checkbox._k2HYcSJ.js";
import { t as d } from "./LinkButton.C4vVk47F.js";
import { t as f } from "./CloseButton.MXYoLJ5e.js";
import { t as p } from "./ProgressBar.VQHpxQCE.js";
import { n as m, v } from "./Dialog.DW1XNDfu.js";
import { n as g, t as _ } from "./Modal.DzBwAjhU.js";
import { n as h } from "./useOverlayTriggerState.WnjWp6S5.js";
var y = t(o(), 1), b = y.createContext(null), x = y.createContext(null), S = i();
function C({ actionLabel: e, href: t, onAction: n, isPending: r = !1, pendingLabel: i, isDisabled: a = !1, id: o, titleId: c, variant: l }) {
	if (!e) return null;
	let u = `${o} ${c}`;
	return t === void 0 ? S.jsx(s, {
		id: o,
		"aria-labelledby": u,
		size: `sm`,
		variant: l,
		isPending: r,
		isDisabled: a,
		...i === void 0 ? {} : { pendingLabel: i },
		...n === void 0 ? {} : { onPress: n },
		className: `shrink-0`,
		children: e
	}) : S.jsx(d, {
		id: o,
		"aria-labelledby": u,
		href: t,
		size: `sm`,
		variant: l,
		isDisabled: a,
		className: `shrink-0`,
		children: e
	});
}
function w({ title: e, hint: t, isDone: i = !1, onDoneChange: a, note: o, className: s, isDisabled: c = !1, ...l }) {
	let d = y.useContext(b), f = y.useId(), p = y.useId(), m = !i && t !== void 0;
	return S.jsxs(`li`, {
		"data-done": i || void 0,
		className: n(`flex min-w-0 flex-wrap items-start gap-x-3 gap-y-1.5 px-4 py-3`, s),
		children: [a ? S.jsx(`div`, {
			className: `min-w-0 flex-1 basis-48`,
			children: S.jsx(u, {
				isSelected: i,
				onChange: a,
				isDisabled: c,
				...m ? { description: t } : {},
				children: S.jsx(`span`, {
					id: f,
					className: n(`[overflow-wrap:anywhere]`, i ? `text-muted line-through decoration-1` : `font-medium`),
					children: e
				})
			})
		}) : S.jsxs(S.Fragment, { children: [S.jsx(`span`, {
			"aria-hidden": !0,
			className: n(`mt-0.5 flex shrink-0 [&_svg]:size-4`, i ? `text-ok` : `text-muted`),
			children: i ? S.jsx(r, { name: `status.ok` }) : S.jsx(r, { name: `status.todo` })
		}), S.jsxs(`div`, {
			className: `min-w-0 flex-1 basis-40`,
			children: [S.jsxs(`p`, { children: [S.jsx(`span`, {
				id: f,
				className: n(`[overflow-wrap:anywhere]`, i ? `text-muted` : `font-medium`),
				children: e
			}), d ? S.jsx(`span`, {
				className: `sr-only`,
				children: `, ${i ? d.doneLabel : d.todoLabel}`
			}) : null] }), m ? S.jsx(`p`, {
				className: `text-caption text-muted [overflow-wrap:anywhere]`,
				children: t
			}) : null]
		})] }), i ? null : l.actionLabel ? S.jsx(C, {
			...l,
			isDisabled: c,
			id: p,
			titleId: f,
			variant: `outline`
		}) : o ? S.jsx(`span`, {
			className: `shrink-0 self-center text-caption text-muted`,
			children: o
		}) : null]
	});
}
function T({ title: e, description: t, children: r, progressLabel: i, doneLabel: o, todoLabel: s, emptyMessage: c, completeMessage: u, completeToneLabel: d, headingLevel: f = 2, className: p, ...m }) {
	let v = y.useId(), g = `h${f}`, _ = y.Children.toArray(r).filter((e) => y.isValidElement(e) && e.type === w), h = _.length, x = _.filter((e) => e.props.isDone).length, C = h > 0 && x === h, T = y.useMemo(() => ({
		doneLabel: o,
		todoLabel: s
	}), [o, s]);
	return S.jsxs(`section`, {
		...m,
		"aria-labelledby": v,
		className: n(`min-w-0 overflow-hidden rounded-lg border border-border bg-surface text-fg shadow-sm`, p),
		children: [
			S.jsxs(`div`, {
				className: `flex flex-wrap items-start gap-x-3 gap-y-1 border-b border-border px-4 py-3`,
				children: [S.jsxs(`div`, {
					className: `min-w-0 flex-1`,
					children: [S.jsx(g, {
						id: v,
						className: `text-title font-semibold [overflow-wrap:anywhere]`,
						children: e
					}), t ? S.jsx(`p`, {
						className: `text-caption text-muted [overflow-wrap:anywhere]`,
						children: t
					}) : null]
				}), h > 0 ? S.jsx(l, {
					tone: C ? `ok` : `neutral`,
					children: i(x, h)
				}) : null]
			}),
			h === 0 ? c ? S.jsx(`p`, {
				className: `px-4 py-6 text-center text-body text-muted`,
				children: c
			}) : null : S.jsx(b, {
				value: T,
				children: S.jsx(`ul`, {
					className: `divide-y divide-border`,
					children: r
				})
			}),
			S.jsx(`div`, {
				"aria-live": `polite`,
				children: C && u ? S.jsx(a, {
					tone: `ok`,
					title: u,
					...d === void 0 ? {} : { toneLabel: d },
					className: `m-3`
				}) : null
			})
		]
	});
}
function E({ title: e, description: t, icon: i, isDone: a = !1, error: o, errorToneLabel: s, className: c, ...l }) {
	let u = y.useContext(b), d = y.useId(), f = y.useId();
	return S.jsxs(`li`, {
		"data-done": a || void 0,
		className: n(`flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-2 rounded-md border bg-surface p-2.5`, o ? `border-danger` : `border-border`, c),
		children: [
			S.jsx(`span`, {
				"aria-hidden": !0,
				className: n(`grid size-6 shrink-0 place-items-center rounded-full border border-transparent [&_svg]:size-3.5`, a ? `bg-ok-soft text-ok` : `bg-hover text-muted`),
				children: a ? S.jsx(r, {
					name: `action.check`,
					strokeWidth: 3
				}) : i
			}),
			S.jsxs(`div`, {
				className: `min-w-0 flex-1 basis-40`,
				children: [
					S.jsxs(`p`, {
						className: `font-semibold`,
						children: [S.jsx(`span`, {
							id: d,
							className: n(`[overflow-wrap:anywhere]`, a && `text-muted line-through decoration-1`),
							children: e
						}), u ? S.jsx(`span`, {
							className: `sr-only`,
							children: `, ${a ? u.doneLabel : u.todoLabel}`
						}) : null]
					}),
					t ? S.jsx(`p`, {
						className: `text-caption text-muted [overflow-wrap:anywhere]`,
						children: t
					}) : null,
					o ? S.jsxs(`p`, {
						className: `mt-1 flex items-start gap-1.5 text-caption text-danger`,
						children: [S.jsx(r, {
							name: `status.danger`,
							"aria-hidden": !0,
							className: `mt-px size-3.5 shrink-0`
						}), S.jsxs(`span`, {
							className: `[overflow-wrap:anywhere]`,
							children: [s ? S.jsx(`span`, {
								className: `sr-only`,
								children: `${s}: `
							}) : null, o]
						})]
					}) : null
				]
			}),
			S.jsx(C, {
				...l,
				id: f,
				titleId: d,
				variant: a ? `ghost` : `primary`
			})
		]
	});
}
function D({ title: e, icon: t, children: r, progressLabel: i, doneLabel: o, todoLabel: s, actions: c, onDismiss: u, dismissLabel: d, completeMessage: m, completeToneLabel: v, completeActions: g, headingLevel: _ = 2, container: h, className: x, ...C }) {
	let w = y.useId(), T = `h${_}`, D = y.Children.toArray(r).filter((e) => y.isValidElement(e) && e.type === E), O = D.length, k = D.filter((e) => e.props.isDone).length, A = O > 0 && k === O, j = y.useMemo(() => ({
		doneLabel: o,
		todoLabel: s
	}), [o, s]), M = i(k, O);
	return S.jsxs(`section`, {
		...C,
		"aria-labelledby": w,
		className: n(`min-w-0 rounded-lg border border-border bg-linear-to-br from-accent-soft via-surface to-surface p-4 text-fg shadow-sm`, x),
		children: [
			S.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-x-3 gap-y-2`,
				children: [
					t ? S.jsx(`span`, {
						"aria-hidden": !0,
						className: `flex shrink-0 text-accent-text [&_svg]:size-4`,
						children: t
					}) : null,
					S.jsx(T, {
						id: w,
						className: `min-w-0 flex-1 text-title font-semibold [overflow-wrap:anywhere]`,
						children: e
					}),
					S.jsx(l, {
						tone: A ? `ok` : `accent`,
						"aria-hidden": !0,
						children: M
					}),
					c,
					u && d ? S.jsx(f, {
						label: d,
						onPress: u,
						container: h ?? null
					}) : null
				]
			}),
			S.jsx(p, {
				label: e,
				hideLabel: !0,
				showValue: !1,
				size: `sm`,
				tone: A ? `ok` : `accent`,
				value: k,
				maxValue: Math.max(O, 1),
				valueLabel: M,
				className: `my-3`
			}),
			S.jsx(b, {
				value: j,
				children: S.jsx(`ol`, {
					className: `grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-2`,
					children: r
				})
			}),
			S.jsx(`div`, {
				"aria-live": `polite`,
				children: A && m ? S.jsx(a, {
					tone: `ok`,
					title: m,
					...v === void 0 ? {} : { toneLabel: v },
					...g === void 0 ? {} : { actions: g },
					className: `mt-3`
				}) : null
			})
		]
	});
}
function O(e) {
	if (!e) return null;
	let t = e.getBoundingClientRect();
	return {
		x: t.left,
		y: t.top,
		width: t.width,
		height: t.height
	};
}
function k({ target: e, padding: t = 8, showCursor: r = !1, className: i }) {
	let a = function(e) {
		let [t, n] = y.useState(() => ({
			target: e,
			box: O(e)
		}));
		return y.useLayoutEffect(() => {
			if (!e) return;
			let t = 0, r = () => {
				cancelAnimationFrame(t), t = requestAnimationFrame(() => n({
					target: e,
					box: O(e)
				}));
			};
			r(), window.addEventListener(`resize`, r), document.addEventListener(`scroll`, r, !0);
			let i = typeof ResizeObserver > `u` ? null : new ResizeObserver(r);
			return i?.observe(e), () => {
				cancelAnimationFrame(t), window.removeEventListener(`resize`, r), document.removeEventListener(`scroll`, r, !0), i?.disconnect();
			};
		}, [e]), t.target === e ? t.box : O(e);
	}(e), o = y.useMemo(() => a ? {
		top: a.y - t,
		left: a.x - t,
		width: a.width + t * 2,
		height: a.height + t * 2
	} : {
		top: `50%`,
		left: `50%`,
		width: 0,
		height: 0
	}, [a, t]), s = y.useMemo(() => a ? { transform: `translate(${Math.round(a.x + Math.min(a.width / 2, 48))}px, ${Math.round(a.y + Math.min(a.height / 2, 22))}px)` } : void 0, [a]);
	return S.jsxs(`div`, {
		"aria-hidden": !0,
		"data-spotlight": ``,
		className: n(`pointer-events-none fixed inset-0 z-(--sk-z-tour) overflow-hidden`, i),
		children: [S.jsx(`div`, {
			style: o,
			className: n(`absolute rounded-lg shadow-[0_0_0_200vmax_var(--sk-scrim)] transition-[top,left,width,height] duration-(--sk-duration-slow) ease-out motion-reduce:transition-none`, a ? `border-2 border-focus forced-colors:border-[Highlight]` : `border-0`)
		}), r && s ? S.jsx(`svg`, {
			"data-sk-drawn": `overlay`,
			viewBox: `0 0 28 28`,
			style: s,
			className: `absolute top-0 left-0 size-7 drop-shadow-md transition-transform duration-[calc(var(--sk-duration-slow)*3)] ease-out motion-reduce:transition-none forced-colors:hidden`,
			children: S.jsx(`path`, {
				d: `M5 3.5 L5 22 L10 17.4 L13.4 25 L17 23.4 L13.7 16 L20.5 16 Z`,
				className: `fill-surface stroke-fg`,
				strokeWidth: `1.6`,
				strokeLinejoin: `round`
			})
		}) : null]
	});
}
function A({ title: e, children: t, headingLevel: n = 2 }) {
	let r = y.useContext(x);
	return r ? S.jsxs(S.Fragment, { children: [S.jsx(v, {
		slot: `title`,
		level: n,
		className: `text-title font-semibold [overflow-wrap:anywhere]`,
		children: e
	}), t === void 0 ? null : S.jsx(`div`, {
		id: r.bodyId,
		className: `text-body leading-relaxed text-muted [overflow-wrap:anywhere]`,
		children: t
	})] }) : null;
}
var j = `(max-width: 639.98px)`, M = {
	height: 260,
	width: 384
}, N = 12;
function ee(e) {
	return Number.parseFloat(window.getComputedStyle(e).scrollPaddingTop) || 0;
}
function te(e) {
	let t = [];
	for (let n = e.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
		let { overflowX: e, overflowY: r } = window.getComputedStyle(n), i = /auto|scroll/.test(e) && n.scrollWidth > n.clientWidth, a = /auto|scroll/.test(r) && n.scrollHeight > n.clientHeight;
		(i || a) && t.push({
			element: n,
			scrollsAcross: i,
			scrollsDown: a
		});
	}
	return [...t, {
		element: document.documentElement,
		scrollsAcross: !1,
		scrollsDown: !0
	}];
}
function ne(e, t, n, r, i) {
	return t - e > r - n - 24 || i ? e - n - N : e >= n && t <= r ? 0 : (e + t - n - r) / 2;
}
function re(e, t, n) {
	let [r, i] = y.useState(t);
	return [e === void 0 ? r : e, y.useCallback((e) => {
		i(e), n?.(e);
	}, [n])];
}
function P({ children: e, isOpen: t, defaultOpen: i = !1, onOpenChange: a, step: o, defaultStep: c = 0, onStepChange: l, onFinish: u, onDismiss: d, stepLabel: p, nextLabel: v, backLabel: b, finishLabel: C, closeLabel: w, showCursor: T = !1, container: E, className: D }) {
	let O = y.useMemo(() => y.Children.toArray(e).filter((e) => y.isValidElement(e) && e.type === A), [e]), [N, P] = re(t, i, a), [F, I] = re(o, c, l), [L, R] = y.useState(() => new Set()), [z, B] = y.useState(null), V = y.useRef(1), H = y.useRef(null), U = function() {
		let [e, t] = y.useState(() => typeof window < `u` && typeof window.matchMedia == `function` && window.matchMedia(j).matches);
		return y.useEffect(() => {
			if (typeof window.matchMedia != `function`) return;
			let e = window.matchMedia(j), n = () => t(e.matches);
			return n(), e.addEventListener(`change`, n), () => e.removeEventListener(`change`, n);
		}, []), e;
	}(), ie = y.useRef(null), W = y.useId(), ae = y.useMemo(() => ({ bodyId: W }), [W]), G = y.useRef({
		steps: O,
		setIndex: I,
		setOpen: P,
		onFinish: u,
		narrow: U
	});
	y.useLayoutEffect(() => {
		G.current = {
			steps: O,
			setIndex: I,
			setOpen: P,
			onFinish: u,
			narrow: U
		};
	});
	let [oe, se] = y.useState(N);
	N !== oe && (se(N), N || (B(null), R(new Set())));
	let K = y.useCallback((e) => {
		P(!1), B(null), e ? u?.() : d?.();
	}, [
		P,
		u,
		d
	]);
	y.useEffect(() => {
		N && (V.current = 1);
	}, [N]), y.useEffect(() => {
		if (!N) return;
		let e = G.current.steps[F];
		if (!e) return;
		e.props.onEnter?.();
		let t = requestAnimationFrame(() => {
			t = requestAnimationFrame(() => {
				let { target: t } = e.props, n = function(e) {
					return e === void 0 ? null : typeof e == `function` ? e() : document.querySelector(`[data-tour="${function(e) {
						return typeof CSS < `u` && typeof CSS.escape == `function` ? CSS.escape(e) : e.replaceAll(/["\\]/g, `\\$&`);
					}(e)}"]`);
				}(t);
				if (t !== void 0 && (!n || !function(e) {
					return !e.isConnected || e.closest(`[hidden]`) ? !1 : typeof e.checkVisibility != `function` || e.checkVisibility();
				}(n))) {
					R((e) => new Set(e).add(F));
					let e = F + V.current;
					e >= 0 && e < G.current.steps.length ? G.current.setIndex(e) : V.current > 0 ? (G.current.setOpen(!1), B(null), G.current.onFinish?.()) : (V.current = 1, B((e) => e));
				} else n && function(e, t) {
					for (let { element: n, scrollsAcross: r, scrollsDown: i } of te(e)) {
						let a = n === document.documentElement ? new DOMRect(0, 0, window.innerWidth, window.innerHeight) : n.getBoundingClientRect(), o = e.getBoundingClientRect(), s = a.top + ee(n), c = o.top >= s && o.bottom <= Math.min(a.bottom, window.innerHeight * .4), l = i && !c ? ne(o.top, o.bottom, s, a.bottom, t) : 0, u = r ? ne(o.left, o.right, a.left, a.right, !1) : 0;
						(l !== 0 || u !== 0) && n.scrollBy?.({
							top: l,
							left: u,
							behavior: `instant`
						});
					}
				}(n, G.current.narrow), H.current = n, B({
					index: F,
					target: n,
					hasRoom: !n || function(e, t) {
						let n = e.getBoundingClientRect();
						return /^(left|right|start|end)/.test(t ?? `bottom`) ? Math.max(n.left, window.innerWidth - n.right) >= M.width : Math.max(n.top - ee(document.documentElement), window.innerHeight - n.bottom) >= M.height;
					}(n, e.props.placement),
					isAtTop: n !== null && function(e) {
						let t = e.getBoundingClientRect();
						return t.top >= M.height && t.bottom > window.innerHeight - M.height;
					}(n)
				});
			});
		});
		return () => cancelAnimationFrame(t);
	}, [N, F]);
	let q = O.map((e, t) => !L.has(t)), J = q.filter(Boolean).length, Y = z ? q.slice(0, z.index + 1).filter(Boolean).length : 0, X = z ? !q.slice(z.index + 1).some(Boolean) : !1, ce = z ? q.slice(0, z.index).some(Boolean) : !1, le = z ? p(Y, J) : ``, ue = y.useMemo(() => ({ width: `${J ? Y / J * 100 : 0}%` }), [Y, J]), Z = y.useCallback((e) => {
		if (!z) return;
		V.current = e;
		let t = z.index + e;
		for (; t >= 0 && t < O.length && L.has(t);) t += e;
		t < 0 || (t >= O.length ? K(!0) : I(t));
	}, [
		z,
		O.length,
		L,
		K,
		I
	]), Q = y.useCallback(() => X ? K(!0) : Z(1), [
		X,
		K,
		Z
	]), de = y.useCallback(() => Z(-1), [Z]), et = y.useCallback(() => K(!1), [K]), tt = y.useCallback((e) => {
		(function(e) {
			return e instanceof HTMLElement && (e.isContentEditable || [
				`INPUT`,
				`TEXTAREA`,
				`SELECT`
			].includes(e.tagName));
		})(e.target) || (e.key === `ArrowRight` ? (e.preventDefault(), Q()) : e.key === `ArrowLeft` && (e.preventDefault(), de()));
	}, [Q, de]), nt = y.useCallback((e) => {
		e || et();
	}, [et]), $ = z ? O[z.index] : void 0, rt = N && z !== null, it = !!z?.target && !U && z?.hasRoom === !0, { overlayProps: at } = h({
		targetRef: H,
		overlayRef: ie,
		placement: $?.props.placement ?? `bottom`,
		offset: 16,
		containerPadding: 12,
		isOpen: rt && it
	});
	if (!rt || !$ || !z) return null;
	let ot = S.jsxs(S.Fragment, { children: [
		le,
		`. `,
		$.props.title,
		typeof $.props.children == `string` ? ` ${$.props.children}` : null
	] });
	return S.jsxs(g, {
		isOpen: !0,
		onOpenChange: nt,
		isDismissable: !1,
		...E ? { UNSTABLE_portalContainer: E } : {},
		className: `fixed inset-0 z-(--sk-z-tour)`,
		children: [S.jsx(k, {
			target: z.target,
			showCursor: T && !U
		}), S.jsx(_, {
			ref: ie,
			...it && at.style ? { style: at.style } : {},
			className: n(`rounded-xl border border-border bg-surface text-fg shadow-lg outline-none data-entering:animate-rise motion-reduce:animate-none`, `z-(--sk-z-tour) overflow-y-auto`, it ? `w-[min(22rem,calc(100vw-1.5rem))]` : z.target ? n(`fixed inset-x-3 max-h-[60dvh] sm:start-auto sm:w-[22rem]`, z.isAtTop ? `top-[max(0.75rem,env(safe-area-inset-top))]` : `bottom-[max(0.75rem,env(safe-area-inset-bottom))]`) : `fixed top-1/2 left-1/2 max-h-[calc(100dvh-1.5rem)] w-[min(24rem,calc(100vw-1.5rem))] -translate-x-1/2 -translate-y-1/2`, D),
			children: S.jsx(m, {
				...$.props.children === void 0 ? {} : { "aria-describedby": W },
				className: `outline-none`,
				children: S.jsxs(`div`, {
					role: `presentation`,
					onKeyDown: tt,
					className: `flex flex-col gap-2 p-4`,
					children: [
						S.jsxs(`div`, {
							className: `-mt-1 -mr-1 flex items-center gap-2`,
							children: [S.jsx(`p`, {
								className: `flex-1 text-caption text-muted tabular-nums`,
								children: le
							}), S.jsx(f, {
								label: w,
								onPress: et,
								container: E ?? null
							})]
						}),
						S.jsx(x, {
							value: ae,
							children: $
						}),
						S.jsx(`div`, {
							"aria-hidden": !0,
							className: `my-1 h-1 overflow-hidden rounded-full border border-transparent bg-hover`,
							children: S.jsx(`div`, {
								className: `h-full rounded-full bg-accent transition-[width] duration-(--sk-duration-slow) ease-out motion-reduce:transition-none forced-colors:bg-[Highlight]`,
								style: ue
							})
						}),
						S.jsxs(`div`, {
							className: `flex flex-wrap items-center justify-end gap-2`,
							children: [ce ? S.jsxs(s, {
								variant: `outline`,
								size: `sm`,
								onPress: de,
								children: [S.jsx(r, {
									name: `chevron.left`,
									"aria-hidden": !0,
									className: `rtl:rotate-180`
								}), b]
							}) : null, S.jsxs(s, {
								size: `sm`,
								onPress: Q,
								autoFocus: !0,
								children: [X ? C : v, X ? null : S.jsx(r, {
									name: `chevron.right`,
									"aria-hidden": !0,
									className: `rtl:rotate-180`
								})]
							})]
						}, z.index),
						S.jsx(`div`, {
							"aria-live": `polite`,
							"aria-atomic": `true`,
							className: `sr-only`,
							children: ot
						})
					]
				})
			})
		})]
	});
}
var F = e({ default: () => H });
function I({ children: e }) {
	let [t, n] = y.useState(null);
	return S.jsx(`div`, {
		ref: n,
		children: e(t)
	});
}
var L = {
	stepLabel: (e, t) => `Step ${e} of ${t}`,
	nextLabel: `Next`,
	backLabel: `Back`,
	finishLabel: `Done`,
	closeLabel: `Close the guide`
};
function R() {
	let e = y.useId(), [t, n] = y.useState(!1), [i, a] = y.useState(``), o = (t) => `${e}-${t}`;
	return S.jsx(I, { children: (e) => S.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [
			S.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-2 rounded-lg border border-border bg-bar p-2`,
				children: [
					S.jsx(`span`, {
						"data-tour": o(`search`),
						className: `inline-flex`,
						children: S.jsx(c, {
							label: `Search`,
							container: e,
							children: S.jsx(r, {
								name: `action.search`,
								"aria-hidden": !0
							})
						})
					}),
					S.jsx(`span`, {
						"data-tour": o(`new`),
						className: `inline-flex`,
						children: S.jsxs(s, {
							size: `sm`,
							children: [S.jsx(r, {
								name: `action.add`,
								"aria-hidden": !0
							}), `New page`]
						})
					}),
					S.jsx(`span`, {
						"data-tour": o(`settings`),
						className: `ms-auto inline-flex`,
						children: S.jsx(c, {
							label: `Settings`,
							container: e,
							children: S.jsx(r, {
								name: `nav.settings`,
								"aria-hidden": !0
							})
						})
					})
				]
			}),
			S.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-3`,
				children: [S.jsx(s, {
					variant: `outline`,
					onPress: () => {
						a(``), n(!0);
					},
					children: `Start the guide`
				}), S.jsx(`output`, {
					"aria-live": `polite`,
					className: `text-caption text-muted`,
					children: i
				})]
			}),
			S.jsxs(P, {
				...L,
				container: e,
				isOpen: t,
				onOpenChange: n,
				showCursor: !0,
				onFinish: () => a(`Guide finished.`),
				onDismiss: () => a(`Guide closed early.`),
				children: [
					S.jsx(A, {
						title: `A quick look around`,
						children: `Four stops, about a minute. Use the arrow keys or the buttons, and Escape to leave.`
					}),
					S.jsx(A, {
						target: o(`search`),
						title: `Search everything`,
						children: `Finds views, pages and actions from one box.`
					}),
					S.jsx(A, {
						target: o(`archive`),
						title: `Archive`,
						children: `This element is not on the page, so the step is skipped and not counted.`
					}),
					S.jsx(A, {
						target: o(`new`),
						title: `Start a page`,
						placement: `bottom start`,
						children: `Creates an empty page in the current project.`
					}),
					S.jsx(A, {
						target: o(`settings`),
						title: `Settings`,
						placement: `left`,
						children: `The guide is always here again, under Help.`
					})
				]
			})
		]
	}) });
}
function z() {
	let [e, t] = y.useState(null), [n, r] = y.useState(!1);
	return S.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [S.jsxs(`div`, {
			ref: t,
			className: `flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-3`,
			children: [S.jsx(`p`, {
				className: `min-w-0 flex-1`,
				children: `Export now saves a PDF as well.`
			}), S.jsx(s, {
				size: `sm`,
				variant: `outline`,
				"aria-pressed": n,
				onPress: () => r(!n),
				children: n ? `Stop pointing` : `Point at this`
			})]
		}), n ? S.jsx(k, { target: e }) : null]
	});
}
function B() {
	let [e, t] = y.useState(new Set([`project`])), [n, i] = y.useState(!1), [a, o] = y.useState(!1), [c, l] = y.useState(!1), u = (e) => t((t) => new Set(t).add(e)), d = () => {
		i(!0), o(!1), setTimeout(() => {
			i(!1), a ? u(`agents`) : o(!0);
		}, 900);
	};
	return c ? S.jsx(s, {
		variant: `outline`,
		onPress: () => l(!1),
		children: `Show first steps again`
	}) : S.jsx(I, { children: (t) => S.jsxs(D, {
		title: `First steps`,
		icon: S.jsx(r, { name: `ops.deploy` }),
		progressLabel: (e, t) => `${e} of ${t} done`,
		doneLabel: `done`,
		todoLabel: `to do`,
		headingLevel: 3,
		container: t,
		actions: S.jsx(s, {
			size: `sm`,
			variant: `ghost`,
			children: `Guide`
		}),
		onDismiss: () => l(!0),
		dismissLabel: `Hide first steps`,
		completeMessage: `All set. You can hide this card.`,
		completeToneLabel: `Success`,
		completeActions: S.jsx(s, {
			size: `sm`,
			variant: `outline`,
			onPress: () => l(!0),
			children: `Hide`
		}),
		children: [
			S.jsx(E, {
				title: `Add a project`,
				description: `A folder with a repository. The base branch and the commit style are found for you.`,
				icon: S.jsx(r, { name: `folder.add` }),
				isDone: e.has(`project`),
				actionLabel: e.has(`project`) ? `Add another` : `Add project`,
				onAction: () => u(`project`)
			}),
			S.jsx(E, {
				title: `Connect a task tracker`,
				description: `Your tasks in one list.`,
				icon: S.jsx(r, { name: `nav.tasks` }),
				isDone: e.has(`tracker`),
				actionLabel: `Connect`,
				onAction: () => u(`tracker`)
			}),
			S.jsx(E, {
				title: `Find agents`,
				description: `Looks for installed command line agents. The first try fails on purpose.`,
				icon: S.jsx(r, { name: `agent.bot` }),
				isDone: e.has(`agents`),
				actionLabel: a ? `Try again` : `Find`,
				isPending: n,
				pendingLabel: `Searching`,
				onAction: d,
				...a && !n ? {
					error: `No agents found on this computer.`,
					errorToneLabel: `Error`
				} : {}
			}),
			S.jsx(E, {
				title: `Install skills`,
				description: `Ready instructions for agents, matched to the project.`,
				icon: S.jsx(r, { name: `ai.sparkles` }),
				isDone: e.has(`skills`),
				actionLabel: `Install`,
				onAction: () => u(`skills`)
			}),
			S.jsx(E, {
				title: `Try the keyboard`,
				description: `Press ? anywhere to see every shortcut. This one has a long title to show how text wraps in a narrow column.`,
				icon: S.jsx(r, { name: `device.keyboard` }),
				isDone: e.has(`keys`),
				actionLabel: `Show`,
				onAction: () => u(`keys`)
			})
		]
	}) });
}
function V() {
	let [e, t] = y.useState(new Set([`tests`])), n = (e) => (n) => t((t) => {
		let r = new Set(t);
		return n ? r.add(e) : r.delete(e), r;
	}), r = {
		progressLabel: (e, t) => `${e} of ${t} done`,
		doneLabel: `done`,
		todoLabel: `to do`,
		headingLevel: 3
	};
	return S.jsxs(`div`, {
		className: `grid gap-4 md:grid-cols-2`,
		children: [
			S.jsxs(T, {
				title: `Ready to go live`,
				description: `What the site needs before visitors see it.`,
				...r,
				children: [
					S.jsx(w, {
						title: `Site address`,
						isDone: !0
					}),
					S.jsx(w, {
						title: `Logo`,
						hint: `Shown in the header and in shared links.`,
						actionLabel: `Fix`,
						href: `#logo`
					}),
					S.jsx(w, {
						title: `Contact details`,
						hint: `An email address or a phone number.`,
						actionLabel: `Fix`,
						href: `#contact`
					}),
					S.jsx(w, {
						title: `Storage provider`,
						hint: `Needed before uploads can start.`,
						note: `Ask your administrator`
					})
				]
			}),
			S.jsxs(T, {
				title: `Before the release`,
				...r,
				completeMessage: `Everything is checked. Ready to publish.`,
				completeToneLabel: `Success`,
				children: [
					S.jsx(w, {
						title: `Tests pass`,
						isDone: e.has(`tests`),
						onDoneChange: n(`tests`)
					}),
					S.jsx(w, {
						title: `Changelog updated`,
						hint: `List what changed for readers.`,
						isDone: e.has(`log`),
						onDoneChange: n(`log`)
					}),
					S.jsx(w, {
						title: `Version tagged`,
						isDone: e.has(`tag`),
						onDoneChange: n(`tag`)
					})
				]
			}),
			S.jsx(T, {
				title: `Open issues`,
				...r,
				emptyMessage: `Nothing to check yet.`
			})
		]
	});
}
var H = {
	title: `Onboarding`,
	status: `stable`,
	description: `Help for the first minutes: a guided tour that points at the interface, a first-steps card driven by real data, and checklists with the way to fix each item. Progress is always said in words as well as shown.`,
	pl: {
		title: `Onboarding`,
		description: `Pomoc w pierwszych minutach: przewodnik, który wskazuje elementy interfejsu, karta pierwszych kroków oparta na prawdziwych danych oraz listy kontrolne z drogą do naprawy każdej pozycji. Postęp jest zawsze podany słowami, a nie tylko pokazany.`
	},
	demos: [
		{
			name: `Tour`,
			components: [`Tour`, `TourStep`],
			description: `A guided walk that dims the page, rings one element per step and explains it in a bubble beside it. Use it once after sign-up or from a Help menu; steps whose element is missing are skipped and not counted.`,
			usage: `<Tour isOpen={open} onOpenChange={setOpen}
  stepLabel={(n, total) => \`Step \${n} of \${total}\`}
  nextLabel="Next" backLabel="Back" finishLabel="Done" closeLabel="Close the guide">
  <TourStep title="A quick look around">Four stops, about a minute.</TourStep>
  <TourStep target="search" title="Search everything">Finds views and actions.</TourStep>
</Tour>
<IconButton data-tour="search" label="Search">…</IconButton>`,
			accessibility: `The bubble is a modal dialog named by the step title and described by its text: the page behind is inert for screen readers and the pointer, and Tab stays in the bubble. Focus moves to Next on every step. Arrow keys step, Escape closes and focus goes back to what opened it. Each step is announced in a polite live region. On screens under 640px the bubble docks at the bottom; motion stops under reduced motion.`,
			pl: {
				description: `Przewodnik, który przyciemnia stronę, obwodzi jeden element na każdym kroku i objaśnia go w dymku obok. Użyj go raz po rejestracji albo z menu pomocy; kroki, których elementu brakuje, są pomijane i nie są liczone.`,
				accessibility: `Dymek jest oknem dialogowym nazwanym tytułem kroku i opisanym jego tekstem: strona za nim jest nieaktywna dla czytników ekranu i wskaźnika, a Tab zostaje w dymku. Fokus przechodzi na przycisk Dalej na każdym kroku. Klawisze strzałek zmieniają krok, Escape zamyka przewodnik, a fokus wraca na element, który go otworzył. Każdy krok jest ogłaszany w regionie na żywo typu polite. Na ekranach węższych niż 640 px dymek przykleja się do dołu, a przy ograniczonym ruchu animacje zatrzymują się.`
			},
			render: () => S.jsx(R, {})
		},
		{
			name: `TourSpotlight`,
			components: [`TourSpotlight`],
			description: `The dim and the ring a Tour draws, on its own, to point at one element, such as a new feature. It never blocks the pointer, so the page stays usable.`,
			usage: `<TourSpotlight target={element} showCursor />`,
			accessibility: `Decoration only: hidden from screen readers, so say in words what it points at. The ring is a real border, which stays in forced-colors mode where the dim shadow is dropped. It moves without animation under reduced motion.`,
			pl: {
				description: `Samo przyciemnienie i obwódka, które rysuje Tour, użyte osobno, aby wskazać jeden element, na przykład nową funkcję. Nigdy nie blokuje wskaźnika, więc strona pozostaje użyteczna.`,
				accessibility: `Tylko dekoracja: jest ukryta przed czytnikami ekranu, więc napisz słowami, co wskazuje. Obwódka jest prawdziwą ramką, która zostaje w trybie wymuszonych kolorów, gdzie cień przyciemnienia jest pomijany. Przy ograniczonym ruchu przesuwa się bez animacji.`
			},
			render: () => S.jsx(z, {})
		},
		{
			name: `OnboardingSteps`,
			components: [`OnboardingSteps`, `OnboardingStep`],
			description: `A first-run card with what to set up, how far along the reader is and a button per step. Feed isDone from real data, so a step is done when the thing exists, not when it was ticked.`,
			usage: `<OnboardingSteps title="First steps" doneLabel="done" todoLabel="to do"
  progressLabel={(done, total) => \`\${done} of \${total} done\`}
  completeMessage="All set">
  <OnboardingStep title="Add a project" isDone={projects.length > 0} actionLabel="Add project" onAction={add} />
</OnboardingSteps>`,
			accessibility: `A region named by its title with a progress bar whose value is read in words. Each row says "done" or "to do" after its title, and a done row also shows a check and a strike-through. Every action is named with its row, such as "Connect, Connect a task tracker". Errors carry an icon and a word; the complete message is announced politely.`,
			pl: {
				description: `Karta pierwszego uruchomienia z tym, co trzeba skonfigurować, postępem czytelnika i przyciskiem przy każdym kroku. Przekaż isDone z prawdziwych danych, aby krok był zrobiony, gdy rzecz istnieje, a nie gdy ktoś go odhaczył.`,
				accessibility: `Region nazwany swoim tytułem, z paskiem postępu, którego wartość jest odczytywana słowami. Każdy wiersz mówi „gotowe” albo „do zrobienia” po tytule, a gotowy wiersz pokazuje też znacznik i przekreślenie. Każda akcja ma nazwę razem z wierszem, na przykład „Connect, Connect a task tracker”. Błędy mają ikonę i słowo, a komunikat o ukończeniu jest ogłaszany w trybie polite.`
			},
			render: () => S.jsx(B, {})
		},
		{
			name: `Checklist`,
			components: [`Checklist`, `ChecklistItem`],
			description: `A list of what has to happen before something is ready, with a link to fix each item. Items can show state from data, or be checkboxes the reader ticks for a manual list.`,
			usage: "<Checklist title=\"Ready to go live\" doneLabel=\"done\" todoLabel=\"to do\"\n  progressLabel={(done, total) => `${done} of ${total} done`}>\n  <ChecklistItem title=\"Logo\" hint=\"Shown in the header.\" actionLabel=\"Fix\" href=\"/settings/logo\" />\n</Checklist>",
			accessibility: `A region named by its title, with the count in words. Data rows read "done" or "to do" after the title and show a check or an empty circle; tickable rows are real checkboxes with the hint as description. "Fix" links are named with their item. Hints and links disappear once an item is done.`,
			pl: {
				description: `Lista tego, co musi się stać, zanim coś będzie gotowe, z linkiem do naprawy każdej pozycji. Pozycje mogą pokazywać stan z danych albo być polami wyboru, które czytelnik zaznacza na liście ręcznej.`,
				accessibility: `Region nazwany swoim tytułem, z liczbą podaną słowami. Wiersze z danych mówią „gotowe” albo „do zrobienia” po tytule i pokazują znacznik albo puste kółko; wiersze do zaznaczania są prawdziwymi polami wyboru z podpowiedzią jako opisem. Linki „Fix” mają nazwę razem z pozycją. Podpowiedzi i linki znikają, gdy pozycja jest gotowa.`
			},
			render: () => S.jsx(V, {})
		}
	]
};
export { F as t };
