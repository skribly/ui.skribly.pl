import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { n, t as r } from "./react-dom.D67QX-DD.js";
import { t as i } from "./Button.BowyvRdH.js";
import { t as a } from "./Card.wSIIxX7n.js";
import { M, _, d, f, g, y } from "./useOverflow.B66oVrUV.js";
import { i as l, n as p, r as m, t as h } from "./storage.DycSY7Q5.js";
import { t as u } from "./Group.Bu8pTxgc.js";
import { r as s } from "./useTextField.Cx9944x6.js";
import { t as v } from "./NumberField.BeRlPz0b.js";
import { n as c, t as ee } from "./Switch.a6Fk-U6G.js";
import { t as te } from "./Text.h36NFjvb.js";
import { t as ne } from "./LiveRegion.C4pK1cgu.js";
import { t as re } from "./SkipLink.Ccp8dcJI.js";
import { a as ie, c as ae, o as oe, u as se } from "./Dialog.DW1XNDfu.js";
import { n as ce, t as le } from "./ToggleButton.D_Ym4VsN.js";
import { t as ue } from "./IconButton.BjJkKtVw.js";
import { t as de } from "./VisuallyHidden.S9Pa1b2H.js";
var b = t(n(), 1), x = g(), S = [
	100,
	110,
	120,
	130,
	140
], et = `skribly-a11y`, C = {
	reduceMotion: !1,
	strongFocus: !1,
	underlineLinks: !1,
	textScale: 100
}, tt = `[&_a]:underline`, w = `(prefers-reduced-motion: reduce)`;
function T(e) {
	let t = e && typeof e == `object` ? e : {}, n = S.includes(t.textScale) ? t.textScale : C.textScale;
	return {
		reduceMotion: t.reduceMotion === !0,
		strongFocus: t.strongFocus === !0,
		underlineLinks: t.underlineLinks === !0,
		textScale: n
	};
}
var E = b.createContext(null), nt = () => h(w), rt = () => !1, it = (e) => m(w, e), D = new Map(), O = new Map(), k = new Set();
function at(e) {
	let t = (t) => {
		t.key === null ? D.clear() : D.delete(t.key), e();
	};
	return k.add(e), window.addEventListener(`storage`, t), () => {
		k.delete(e), window.removeEventListener(`storage`, t);
	};
}
function A(e) {
	let t = D.has(e) ? D.get(e) ?? null : p(e), n = O.get(e);
	if (n && n.text === t) return n.value;
	let r = function(e) {
		if (e === null) return C;
		try {
			return T(JSON.parse(e));
		} catch {
			return C;
		}
	}(t);
	return O.set(e, {
		text: t,
		value: r
	}), r;
}
function j(e, t) {
	let n = t === null ? null : JSON.stringify(t);
	l(e, n) ? D.delete(e) : D.set(e, n);
	for (let e of k) e();
}
var ot = () => C;
function st({ children: e, storageKey: t = et, scoped: n = !1, className: r }) {
	let [i, a] = b.useState(C), M = b.useCallback(() => t === null ? C : A(t), [t]), d = b.useSyncExternalStore(at, M, ot), f = b.useSyncExternalStore(it, nt, rt), g = t === null ? i : d, y = function(e, t) {
		return {
			"a11y-reduce-motion": e.reduceMotion || t,
			"a11y-strong-focus": e.strongFocus,
			"a11y-underline-links": e.underlineLinks,
			[tt]: e.underlineLinks
		};
	}(g, f), { textScale: l } = g;
	b.useLayoutEffect(() => {
		if (n) return;
		let e = document.documentElement;
		for (let [t, n] of Object.entries(y)) e.classList.toggle(t, n);
		return e.style.fontSize = l === 100 ? `` : `${l}%`, () => {
			for (let t of Object.keys(y)) e.classList.remove(t);
			e.style.fontSize = ``;
		};
	});
	let p = b.useCallback((e) => {
		t === null ? a((t) => T({
			...t,
			...e
		})) : j(t, T({
			...A(t),
			...e
		}));
	}, [t]), m = b.useCallback(() => {
		t === null ? a(C) : j(t, null);
	}, [t]), h = b.useMemo(() => ({
		...g,
		motionReduced: g.reduceMotion || f,
		systemReducedMotion: f,
		update: p,
		reset: m
	}), [
		g,
		f,
		p,
		m
	]), u = b.useMemo(() => l === 100 ? void 0 : { zoom: l / 100 }, [l]);
	return x.jsx(E.Provider, {
		value: h,
		children: n ? x.jsx(`div`, {
			style: u,
			className: _(...Object.entries(y).map(([e, t]) => t && e), r),
			children: e
		}) : e
	});
}
function o() {
	let e = b.useContext(E);
	if (!e) throw Error(`useAccessibility must be called inside an AccessibilityProvider.`);
	return e;
}
var ct = 7e3, lt = 100, ut = {
	position: `absolute`,
	width: `1px`,
	height: `1px`,
	padding: `0`,
	margin: `-1px`,
	overflow: `hidden`,
	clipPath: `inset(50%)`,
	whiteSpace: `nowrap`,
	border: `0`
}, N = new Map(), P = new Map();
function dt(e, t = `polite`) {
	if (typeof document > `u` || !e) return;
	let n = function(e) {
		let t = N.get(e);
		if (t?.isConnected) return t;
		let n = document.createElement(`div`);
		return n.setAttribute(`aria-live`, e), n.setAttribute(`aria-atomic`, `true`), n.setAttribute(`role`, e === `assertive` ? `alert` : `status`), n.dataset.liveAnnouncer = `true`, n.dataset.skAnnouncer = e, Object.assign(n.style, ut), document.body.append(n), N.set(e, n), n;
	}(t);
	n.textContent = ``, clearTimeout(P.get(t)), P.set(t, setTimeout(() => {
		n.textContent = e, P.set(t, setTimeout(() => {
			n.textContent = ``;
		}, ct));
	}, lt));
}
function F() {
	return b.useCallback((e, t = `polite`) => dt(e, t), []);
}
var I = `flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border py-3 last:border-b-0`, L = `flex min-w-[min(100%,14rem)] flex-1 flex-col gap-0.5`, R = `inline-flex h-full w-control-lg shrink-0 items-center justify-center text-fg outline-none transition-colors data-hovered:bg-hover data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:text-muted data-disabled:opacity-60 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-solid data-focus-visible:outline-focus data-focus-visible:-outline-offset-2`;
function z({ title: e, hint: t, isSelected: n, isReadOnly: r = !1, onChange: i }) {
	return x.jsxs(ee, {
		isSelected: n,
		isReadOnly: r,
		onChange: i,
		className: _(I, `flex-col items-stretch gap-y-0.5`),
		children: [x.jsx(c, {
			className: `group flex min-h-control-md w-full cursor-pointer items-center justify-between gap-6 data-readonly:cursor-default`,
			children: ({ isSelected: t }) => x.jsxs(x.Fragment, { children: [x.jsx(`span`, {
				className: `min-w-0 text-body font-medium text-fg`,
				children: e
			}), x.jsx(`span`, {
				"aria-hidden": !0,
				className: _(`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 transition-colors duration-(--sk-duration-fast)`, `group-data-focus-visible:outline-(length:--sk-focus-width) group-data-focus-visible:outline-offset-2 group-data-focus-visible:outline-solid group-data-focus-visible:outline-focus`, `group-data-readonly:opacity-70 forced-colors:border-[ButtonText]`, t ? `border-accent bg-accent forced-colors:bg-[Highlight]` : `border-border-strong bg-sunken group-data-hovered:bg-hover forced-colors:bg-[Canvas]`),
				children: x.jsx(`span`, {
					className: _(`inline-flex size-4 items-center justify-center rounded-full shadow-sm transition-transform duration-(--sk-duration-fast)`, t ? `translate-x-[1.375rem] bg-accent-fg text-accent-text forced-colors:bg-[HighlightText]` : `translate-x-0.5 bg-muted forced-colors:bg-[ButtonText]`),
					children: t ? x.jsx(d, {
						name: `action.check`,
						size: 12,
						strokeWidth: 3
					}) : null
				})
			})] })
		}), t ? x.jsx(te, {
			slot: `description`,
			className: `max-w-prose text-caption text-muted`,
			children: t
		}) : null]
	});
}
var en = {
	style: `unit`,
	unit: `percent`
}, tn = S[0], nn = S[S.length - 1] ?? S[0];
function rn({ labels: e, children: t, className: n }) {
	let r = o(), a = F(), { update: f, reset: g } = r, l = e.resetDone, p = b.useCallback((e) => (t) => f({ [e]: t }), [f]), m = b.useCallback((e) => {
		Number.isFinite(e) && f({ textScale: e });
	}, [f]), h = b.useCallback(() => {
		g(), l && a(l);
	}, [
		a,
		g,
		l
	]);
	return x.jsxs(`div`, {
		className: _(`flex flex-col text-fg`, n),
		children: [
			t,
			x.jsxs(v, {
				value: r.textScale,
				minValue: tn,
				maxValue: nn,
				step: 10,
				formatOptions: en,
				onChange: m,
				decrementAriaLabel: e.smaller,
				incrementAriaLabel: e.larger,
				className: I,
				children: [x.jsxs(`div`, {
					className: L,
					children: [x.jsx(M, {
						className: `text-body font-medium text-fg`,
						children: e.textScale
					}), e.textScaleHint ? x.jsx(te, {
						slot: `description`,
						className: `max-w-prose text-caption text-muted`,
						children: e.textScaleHint
					}) : null]
				}), x.jsxs(u, {
					className: `inline-flex h-control-lg shrink-0 items-stretch overflow-hidden rounded-md border border-border-strong bg-input forced-colors:border-[ButtonText]`,
					children: [
						x.jsx(y, {
							slot: `decrement`,
							className: _(R, `border-r border-border`),
							children: x.jsx(d, {
								name: `action.remove`,
								size: 16,
								"aria-hidden": !0
							})
						}),
						x.jsx(s, { className: `w-16 min-w-0 bg-transparent text-center text-body text-fg tabular-nums outline-none focus-visible:outline-(length:--sk-focus-width) focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus` }),
						x.jsx(y, {
							slot: `increment`,
							className: _(R, `border-l border-border`),
							children: x.jsx(d, {
								name: `action.add`,
								size: 16,
								"aria-hidden": !0
							})
						})
					]
				})]
			}),
			x.jsx(z, {
				title: e.reduceMotion,
				hint: r.systemReducedMotion && e.reduceMotionSystem ? e.reduceMotionSystem : e.reduceMotionHint,
				isSelected: r.motionReduced,
				isReadOnly: r.systemReducedMotion,
				onChange: p(`reduceMotion`)
			}),
			x.jsx(z, {
				title: e.strongFocus,
				hint: e.strongFocusHint,
				isSelected: r.strongFocus,
				onChange: p(`strongFocus`)
			}),
			x.jsx(z, {
				title: e.underlineLinks,
				hint: e.underlineLinksHint,
				isSelected: r.underlineLinks,
				onChange: p(`underlineLinks`)
			}),
			x.jsxs(`div`, {
				className: I,
				children: [e.resetHint ? x.jsx(`p`, {
					className: _(L, `text-caption text-muted`),
					children: e.resetHint
				}) : null, x.jsxs(i, {
					variant: `outline`,
					onPress: h,
					className: `shrink-0`,
					children: [x.jsx(d, {
						name: `action.reset`,
						size: 16,
						"aria-hidden": !0
					}), e.reset]
				})]
			})
		]
	});
}
var an = t(r(), 1), B = [
	`light`,
	`dark`,
	`contrast`,
	`system`
], V = `skribly-theme`, H = b.createContext(null), U = `(prefers-color-scheme: dark)`, W = `(prefers-contrast: more)`, on = `(prefers-reduced-motion: reduce)`, sn = 450;
function G(e) {
	return typeof e == `string` && B.includes(e);
}
function cn() {
	return h(W) ? `contrast` : h(U) ? `dark` : `light`;
}
function K(e) {
	let t = m(U, e), n = m(W, e);
	return () => {
		t(), n();
	};
}
var ln = () => `light`, q = new Map(), J = new Set();
function un(e) {
	return J.add(e), window.addEventListener(`storage`, e), () => {
		J.delete(e), window.removeEventListener(`storage`, e);
	};
}
function dn() {
	let e = getComputedStyle(document.documentElement).getPropertyValue(`--sk-bg`).trim();
	if (e) for (let t of document.querySelectorAll(`meta[name="theme-color"]`)) t.content = e;
}
function er(e) {
	let t = document.documentElement;
	e === `system` ? t.removeAttribute(`data-theme`) : t.setAttribute(`data-theme`, e), dn();
}
function Y({ children: e, defaultMode: t = `system`, mode: n, onModeChange: r, storageKey: i = V, scoped: a = !1, className: M }) {
	let [d, f] = b.useState(t), g = b.useCallback(() => {
		if (i === null) return t;
		let e = p(i) ?? q.get(i) ?? null;
		return G(e) ? e : t;
	}, [i, t]), y = b.useCallback(() => t, [t]), m = b.useSyncExternalStore(un, g, y), u = b.useSyncExternalStore(K, cn, ln), s = n ?? (i === null ? d : m), v = s === `system` ? u : s;
	b.useLayoutEffect(() => {
		if (!a) return er(s), s === `system` ? K(dn) : void 0;
	}, [s, a]);
	let c = b.useCallback((e, t) => {
		let M = () => {
			n === void 0 && (i === null ? f(e) : function(e, t) {
				l(e, t) ? q.delete(e) : q.set(e, t);
				for (let e of J) e();
			}(i, e)), r?.(e);
		}, _ = t?.origin;
		a || !_ || typeof document.startViewTransition != `function` || h(on) || document.documentElement.classList.contains(`a11y-reduce-motion`) ? M() : function(e, t) {
			let n = document.startViewTransition(t), { x: r, y: i } = e, a = Math.hypot(Math.max(r, window.innerWidth - r), Math.max(i, window.innerHeight - i));
			n.ready.then(() => {
				let e = document.documentElement, t = {
					duration: sn,
					easing: `ease-in-out`
				};
				e.animate({ opacity: [1, 1] }, {
					...t,
					pseudoElement: `::view-transition-old(root)`
				}), e.animate({
					opacity: [1, 1],
					clipPath: [`circle(0px at ${r}px ${i}px)`, `circle(${a}px at ${r}px ${i}px)`]
				}, {
					...t,
					pseudoElement: `::view-transition-new(root)`
				});
			}).catch(() => void 0);
		}(_, () => {
			an.flushSync(M), n === void 0 && er(e);
		});
	}, [
		n,
		r,
		a,
		i
	]), ee = b.useMemo(() => ({
		mode: s,
		resolvedTheme: v,
		setMode: c
	}), [
		s,
		v,
		c
	]);
	return x.jsx(H.Provider, {
		value: ee,
		children: a ? x.jsx(`div`, {
			"data-theme": v,
			className: _(`bg-bg text-fg`, M),
			children: e
		}) : e
	});
}
function tr() {
	let e = b.useContext(H);
	if (!e) throw Error(`useTheme must be called inside a ThemeProvider.`);
	return e;
}
var X = (e) => JSON.stringify(e).replaceAll(`<`, `\\u003c`);
function nr({ storageKey: e = V, accessibilityKey: t = et } = {}) {
	return `(function(){var r=document.documentElement;try{var t=localStorage.getItem(${X(e)});if(t==="light"||t==="dark"||t==="contrast")r.setAttribute("data-theme",t)}catch(e){}${t === null ? `` : `try{var a=JSON.parse(localStorage.getItem(${X(t)})||"null")||{},c=r.classList;if(a.reduceMotion===true)c.add("a11y-reduce-motion");if(a.strongFocus===true)c.add("a11y-strong-focus");if(a.underlineLinks===true){c.add("a11y-underline-links");c.add("[&_a]:underline")}if(${X(S.slice(1))}.indexOf(a.textScale)>-1)r.style.fontSize=a.textScale+"%"}catch(e){}`}})();`;
}
var Z = {
	light: f(`theme.light`),
	dark: f(`theme.dark`),
	contrast: f(`theme.contrast`),
	system: f(`theme.system`)
};
function Q({ label: e, options: t, descriptions: n, modes: r = B, variant: i = `segmented`, size: a = `md`, showLabels: M = `auto`, container: f, className: g }) {
	let { mode: y, resolvedTheme: l, setMode: p } = tr(), m = b.useMemo(() => [y], [y]), h = b.useCallback((e) => {
		let t = function(e) {
			return e === `all` ? void 0 : e.values().next().value;
		}(e);
		G(t) && t !== y && p(t, { origin: function(e) {
			if (!e) return;
			let t = e.getBoundingClientRect();
			return {
				x: t.left + t.width / 2,
				y: t.top + t.height / 2
			};
		}(document.activeElement) ?? {
			x: 0,
			y: 0
		} });
	}, [y, p]);
	if (i === `menu`) {
		let i = y === `system` ? Z.system : Z[l];
		return x.jsxs(ie, { children: [x.jsx(ue, {
			label: e,
			size: a,
			...f === void 0 ? {} : { container: f },
			...g === void 0 ? {} : { className: g },
			children: x.jsx(i, {
				size: a === `sm` ? 16 : 18,
				"aria-hidden": !0
			})
		}), x.jsx(se, {
			...f === void 0 ? {} : { UNSTABLE_portalContainer: f },
			placement: `bottom end`,
			className: `min-w-56 max-w-[calc(100vw-2rem)] overflow-auto rounded-lg border border-border bg-surface p-1 text-fg shadow-lg outline-none data-entering:animate-rise data-exiting:animate-fade data-exiting:[animation-direction:reverse] forced-colors:border-[CanvasText]`,
			children: x.jsx(ae, {
				"aria-label": e,
				selectionMode: `single`,
				disallowEmptySelection: !0,
				selectedKeys: m,
				onSelectionChange: h,
				className: `outline-none`,
				children: r.map((e) => {
					let r = Z[e], i = n?.[e];
					return x.jsx(oe, {
						id: e,
						textValue: t[e],
						className: `flex min-h-control-md cursor-default items-center gap-3 rounded-md px-2 py-1.5 text-body text-fg outline-none data-focused:bg-hover data-pressed:bg-selected data-selected:font-medium forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText]`,
						children: ({ isSelected: n }) => x.jsxs(x.Fragment, { children: [
							x.jsx(r, {
								size: 16,
								"aria-hidden": !0,
								className: `shrink-0 text-muted`
							}),
							x.jsxs(`span`, {
								className: `flex min-w-0 grow flex-col`,
								children: [x.jsx(`span`, {
									className: `break-words`,
									children: t[e]
								}), i ? x.jsxs(x.Fragment, { children: [` `, x.jsx(`span`, {
									className: `text-caption text-muted`,
									children: i
								})] }) : null]
							}),
							x.jsx(d, {
								name: `action.check`,
								size: 16,
								"aria-hidden": !0,
								className: _(`shrink-0 text-accent-text`, !n && `invisible`)
							})
						] })
					}, e);
				})
			})
		})] });
	}
	return x.jsx(`div`, {
		className: _(M === `auto` ? `@container w-full` : `max-w-full`, g),
		children: x.jsx(ce, {
			"aria-label": e,
			selectionMode: `single`,
			disallowEmptySelection: !0,
			selectedKeys: m,
			onSelectionChange: h,
			className: `inline-flex max-w-full gap-0.5 rounded-lg border border-border-strong bg-sunken p-0.5 forced-colors:border-[CanvasText]`,
			children: r.map((e) => {
				let n = Z[e];
				return x.jsxs(le, {
					id: e,
					className: _(`inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent font-medium text-muted outline-offset-1 transition-colors duration-(--sk-duration-fast)`, `data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`, `data-selected:border-border-strong data-selected:bg-surface data-selected:text-fg data-selected:shadow-sm`, `data-disabled:cursor-not-allowed data-disabled:opacity-50`, `forced-colors:data-selected:border-[Highlight] forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:text-[HighlightText]`, a === `sm` ? `h-control-sm min-w-control-sm px-2 text-caption` : `h-control-md min-w-control-md px-3 text-body`),
					children: [x.jsx(n, {
						size: a === `sm` ? 14 : 16,
						"aria-hidden": !0,
						className: `shrink-0`
					}), x.jsx(`span`, {
						className: _(`truncate`, M === `never` && `sr-only`, M === `auto` && `@max-[24rem]:sr-only`),
						children: t[e]
					})]
				}, e);
			})
		})
	});
}
var rr = e({ default: () => ni }), $ = {
	light: `Light`,
	dark: `Dark`,
	contrast: `High contrast`,
	system: `Same as system`
}, ir = {
	light: `Always light`,
	dark: `Always dark`,
	contrast: `Strongest text and borders`,
	system: `Follows the device`
}, ar = {
	textScale: `Text size`,
	textScaleHint: `Makes the whole interface larger, layout included.`,
	smaller: `Smaller text`,
	larger: `Larger text`,
	reduceMotion: `Reduce motion`,
	reduceMotionHint: `Stops transitions and animations.`,
	reduceMotionSystem: `Your device already asks for less motion, so this stays on.`,
	strongFocus: `Strong focus ring`,
	strongFocusHint: `A thicker outline around the element the keyboard is on.`,
	underlineLinks: `Underline links`,
	underlineLinksHint: `Links stand out by more than colour.`,
	reset: `Restore defaults`,
	resetHint: `Puts every setting in this section back.`,
	resetDone: `Accessibility settings restored`
};
function or() {
	let { mode: e, resolvedTheme: t } = tr();
	return x.jsxs(`p`, {
		className: `text-caption text-muted`,
		children: [
			`Chosen: `,
			x.jsx(`strong`, {
				className: `text-fg`,
				children: $[e]
			}),
			`. On screen: `,
			x.jsx(`strong`, {
				className: `text-fg`,
				children: $[t]
			}),
			`.`
		]
	});
}
function sr() {
	return x.jsx(Y, {
		scoped: !0,
		storageKey: null,
		className: `rounded-lg border border-border p-4`,
		children: x.jsxs(`div`, {
			className: `flex flex-col gap-3`,
			children: [x.jsx(Q, {
				label: `Theme`,
				options: $
			}), x.jsx(or, {})]
		})
	});
}
function cr() {
	let [e, t] = b.useState(null);
	return x.jsx(Y, {
		scoped: !0,
		storageKey: null,
		defaultMode: `light`,
		className: `rounded-lg border border-border p-4`,
		children: x.jsxs(`div`, {
			ref: t,
			className: `flex flex-col gap-4`,
			children: [
				x.jsx(Q, {
					label: `Theme`,
					options: $,
					modes: [
						`light`,
						`dark`,
						`system`
					],
					size: `sm`
				}),
				x.jsxs(`div`, {
					className: `flex items-center gap-2 rounded-md bg-bar px-2 py-1`,
					children: [x.jsx(`span`, {
						className: `grow truncate text-caption font-medium`,
						children: `Top bar`
					}), x.jsx(Q, {
						variant: `menu`,
						label: `Theme`,
						options: $,
						descriptions: ir,
						size: `sm`,
						...e ? { container: e } : {}
					})]
				}),
				x.jsxs(`div`, {
					className: `flex items-center gap-2`,
					children: [x.jsx(`span`, {
						className: `grow text-caption text-muted`,
						children: `Icons only:`
					}), x.jsx(Q, {
						label: `Theme`,
						options: $,
						showLabels: `never`,
						size: `sm`
					})]
				})
			]
		})
	});
}
function lr() {
	let { motionReduced: e } = o();
	return x.jsxs(`div`, {
		className: `flex flex-col gap-2 rounded-md border border-border bg-sunken p-3 text-body`,
		children: [
			x.jsxs(`p`, { children: [
				`Sample text with `,
				x.jsx(`a`, {
					href: `#accessibility-sample`,
					className: `font-medium text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid in-[.a11y-underline-links]:decoration-solid in-[.a11y-underline-links]:decoration-2`,
					children: `a link`
				}),
				` in it.`
			] }),
			x.jsx(`p`, {
				className: `text-caption text-muted`,
				children: `Motion: ${e ? `reduced` : `full`}.`
			}),
			x.jsx(i, {
				variant: `outline`,
				size: `sm`,
				className: `self-start`,
				children: `Tab to me`
			})
		]
	});
}
function ur() {
	return x.jsx(Y, {
		scoped: !0,
		storageKey: null,
		className: `rounded-lg p-3`,
		children: x.jsxs(st, {
			scoped: !0,
			storageKey: null,
			className: `flex flex-col gap-3`,
			children: [x.jsx(a, {
				className: `p-0 px-4`,
				children: x.jsx(rn, {
					labels: ar,
					children: x.jsxs(`div`, {
						className: `flex flex-col gap-2 border-b border-border py-3`,
						children: [x.jsx(`span`, {
							"aria-hidden": !0,
							className: `text-body font-medium`,
							children: `Theme`
						}), x.jsx(Q, {
							label: `Theme`,
							options: $,
							size: `sm`
						})]
					})
				})
			}), x.jsx(lr, {})]
		})
	});
}
function dr() {
	return x.jsxs(`div`, {
		className: `flex flex-col gap-2`,
		children: [x.jsxs(`p`, {
			className: `text-caption text-muted`,
			children: [
				`Rendered on the server as `,
				x.jsx(`code`, { children: `<ThemeScript />` }),
				`, it writes this into the head:`
			]
		}), x.jsx(`pre`, {
			className: `rounded-md border border-border bg-sunken p-3 font-mono text-caption break-all whitespace-pre-wrap`,
			children: nr()
		})]
	});
}
function ei() {
	let e = b.useId();
	return x.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [
			x.jsx(re, {
				targetId: `${e}-content`,
				children: `Skip to content`
			}),
			x.jsx(`p`, {
				className: `text-caption text-muted`,
				children: `Tab into this panel: the first stop is a link that appears in the top corner of the window.`
			}),
			x.jsxs(`nav`, {
				"aria-label": `Sample`,
				className: `flex flex-wrap gap-2`,
				children: [x.jsx(i, {
					variant: `ghost`,
					size: `sm`,
					children: `Projects`
				}), x.jsx(i, {
					variant: `ghost`,
					size: `sm`,
					children: `Reports`
				})]
			}),
			x.jsxs(`section`, {
				id: `${e}-content`,
				"aria-labelledby": `${e}-title`,
				className: `rounded-md border border-border p-3`,
				children: [x.jsx(`h4`, {
					id: `${e}-title`,
					className: `text-title font-semibold`,
					children: `Content`
				}), x.jsxs(`p`, {
					className: `text-body`,
					children: [
						`Size: 40 `,
						x.jsx(`abbr`, {
							title: `megabytes`,
							children: `MB`
						}),
						x.jsx(de, { children: ` per file` }),
						x.jsx(`span`, {
							"aria-hidden": !0,
							children: `/file`
						})
					]
				})]
			})
		]
	});
}
function ti() {
	let e = F(), [t, n] = b.useState(0);
	return x.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [x.jsxs(`div`, {
			className: `flex flex-wrap gap-2`,
			children: [
				x.jsx(i, {
					variant: `outline`,
					onPress: () => n((e) => e + 1),
					children: `Add a result`
				}),
				x.jsx(i, {
					variant: `outline`,
					onPress: () => e(`Draft saved`),
					children: `Save draft`
				}),
				x.jsx(i, {
					variant: `danger`,
					onPress: () => e(`Could not reach the server. Your changes are kept.`, `assertive`),
					children: `Simulate an error`
				})
			]
		}), x.jsx(ne, {
			visible: !0,
			className: `text-caption text-muted`,
			children: t === 0 ? `No results yet.` : `${t} ${t === 1 ? `result` : `results`} found.`
		})]
	});
}
var ni = {
	title: `Theme and accessibility`,
	status: `stable`,
	description: `Light, dark and high contrast themes with the reader settings of the Skribly apps: text size, reduced motion, a strong focus ring and underlined links. Also the small pieces every page needs: a skip link, hidden labels and live announcements. Built to WCAG 2.2 AA as a target.`,
	pl: {
		title: `Motyw i dostępność`,
		description: `Motyw dzienny, nocny i wysokiego kontrastu z ustawieniami czytelnika w aplikacjach Skribly: rozmiar tekstu, ograniczony ruch, wyraźna obwódka fokusa i podkreślone linki. Do tego drobne elementy potrzebne na każdej stronie: link pomijający, ukryte etykiety i ogłoszenia na żywo. Budowane z celem WCAG 2.2 AA.`
	},
	demos: [
		{
			name: `ThemeProvider`,
			components: [`ThemeProvider`],
			description: `Holds the theme mode, stores the choice and sets data-theme on the page. Put one at the root of an app; useTheme reads and changes the mode from any component below it. scoped themes a single panel, as here.`,
			usage: `<ThemeProvider>
  <App />
</ThemeProvider>

function Status() {
  const { mode, resolvedTheme, setMode } = useTheme()
  return <button onClick={() => setMode('dark')}>{resolvedTheme}</button>
}`,
			accessibility: `Same as system follows the device, including a request for more contrast. The theme change animates from the pressed button only when motion is allowed. Contrast of every text and control pairing is tested in all three themes.`,
			pl: {
				description: `Przechowuje tryb motywu, zapamiętuje wybór i ustawia data-theme na stronie. Umieść jeden w korzeniu aplikacji; useTheme odczytuje i zmienia tryb z dowolnego komponentu poniżej. scoped nadaje motyw pojedynczemu panelowi, tak jak tutaj.`,
				accessibility: `Tryb Jak w systemie podąża za urządzeniem, łącznie z prośbą o większy kontrast. Zmiana motywu animuje się od wciśniętego przycisku tylko wtedy, gdy ruch jest dozwolony. Kontrast każdej pary tekstu i kontrolki jest testowany we wszystkich trzech motywach.`
			},
			render: () => x.jsx(sr, {})
		},
		{
			name: `ThemeToggle`,
			components: [`ThemeToggle`],
			description: `Lets the reader pick light, dark, high contrast or the system setting. Use the segmented form in settings and the menu form in a crowded top bar.`,
			usage: `<ThemeToggle
  label="Theme"
  options={{ light: 'Light', dark: 'Dark', contrast: 'High contrast', system: 'Same as system' }}
/>
<ThemeToggle variant="menu" label="Theme" options={options} descriptions={hints} />`,
			accessibility: `The segmented form is a radio group: Tab enters it, arrow keys move, Space or Enter chooses. The menu form is a button that opens a menu of radio items; Escape closes it and returns focus. The selected option shows a raised tile or a check mark, never colour alone, and stays visible in Windows high contrast. In a narrow container the words hide visually but stay in the accessible name.`,
			pl: {
				description: `Pozwala czytelnikowi wybrać motyw dzienny, nocny, wysokiego kontrastu albo ustawienie systemu. W ustawieniach użyj formy segmentowej, a w zatłoczonym górnym pasku formy menu.`,
				accessibility: `Forma segmentowa jest grupą przycisków opcji: Tab wchodzi do niej, klawisze strzałek przesuwają, Spacja lub Enter wybiera. Forma menu to przycisk otwierający menu z pozycjami opcji; Escape zamyka menu i zwraca fokus. Wybrana opcja pokazuje uniesiony kafelek albo znacznik, nigdy tylko kolor, i pozostaje widoczna w trybie wysokiego kontrastu systemu Windows. W wąskim kontenerze słowa są ukryte wizualnie, ale zostają w nazwie dostępnej.`
			},
			render: () => x.jsx(cr, {})
		},
		{
			name: `ThemeScript`,
			components: [`ThemeScript`],
			description: `An inline script for the head that applies the stored theme and reader settings before the first paint, so a dark page never flashes light. themeScript() gives the same source as a string for heads that React does not render.`,
			usage: `<head>
  <ThemeScript nonce={nonce} />
</head>

<script is:inline set:html={themeScript()} />`,
			accessibility: `Prevents a flash of the wrong theme and a jump in text size, both of which disturb readers with light sensitivity or low vision. Accepts a nonce for a strict Content Security Policy.`,
			pl: {
				description: `Skrypt wbudowany w head, który stosuje zapisany motyw i ustawienia czytelnika przed pierwszym wyrenderowaniem, aby ciemna strona nigdy nie błysnęła jasnym tłem. themeScript() daje to samo źródło jako tekst dla sekcji head, której React nie renderuje.`,
				accessibility: `Zapobiega błyskowi niewłaściwego motywu i skokowi rozmiaru tekstu, które przeszkadzają osobom wrażliwym na światło lub słabowidzącym. Przyjmuje nonce dla ścisłej polityki Content Security Policy.`
			},
			render: () => x.jsx(dr, {})
		},
		{
			name: `AccessibilitySettings`,
			components: [`AccessibilityProvider`, `AccessibilitySettings`],
			description: `AccessibilityProvider applies the reader settings to the page and stores them on the device; useAccessibility reads them, for example to skip an animation. AccessibilitySettings is the ready settings section, and takes extra rows such as a ThemeToggle.`,
			usage: `<AccessibilityProvider>
  <AccessibilitySettings labels={labels}>
    <ThemeToggle label="Theme" options={options} />
  </AccessibilitySettings>
</AccessibilityProvider>

const { motionReduced } = useAccessibility()`,
			accessibility: `Text size is a spin button: arrow keys, Page Up, Page Down, Home and End step it, and the minus and plus buttons give pointer users 44px targets. Each setting is a switch named by its title and described by its hint. A system request for reduced motion always wins and locks that switch on. Restore defaults is confirmed through a polite live region.`,
			pl: {
				description: `AccessibilityProvider stosuje ustawienia czytelnika na stronie i zapisuje je na urządzeniu; useAccessibility je odczytuje, na przykład aby pominąć animację. AccessibilitySettings to gotowa sekcja ustawień, która przyjmuje dodatkowe wiersze, takie jak ThemeToggle.`,
				accessibility: `Rozmiar tekstu to pole z przyciskami zmiany wartości: klawisze strzałek, Page Up, Page Down, Home i End zmieniają go krokami, a przyciski minus i plus dają użytkownikom wskaźnika cele o rozmiarze 44 px. Każde ustawienie jest przełącznikiem nazwanym swoim tytułem i opisanym podpowiedzią. Systemowa prośba o ograniczony ruch zawsze wygrywa i blokuje ten przełącznik w pozycji włączonej. Przywrócenie domyślnych jest potwierdzane w regionie na żywo typu polite.`
			},
			render: () => x.jsx(ur, {})
		},
		{
			name: `SkipLink and VisuallyHidden`,
			components: [`SkipLink`, `VisuallyHidden`],
			description: `SkipLink lets keyboard users jump past repeated navigation to the content. VisuallyHidden keeps text for screen readers only, such as the unit after a number or the name of an icon.`,
			usage: `<SkipLink targetId="content">Skip to content</SkipLink>
<main id="content">…</main>

<span aria-hidden>/file</span>
<VisuallyHidden> per file</VisuallyHidden>`,
			accessibility: `The skip link is hidden until it has focus, then appears in the top corner with a 44px target. Following it moves focus to the target as well as the scroll position, so the next Tab continues from the content. Prefer a visible label to hidden text wherever there is room.`,
			pl: {
				description: `SkipLink pozwala użytkownikom klawiatury ominąć powtarzaną nawigację i przejść do treści. VisuallyHidden zachowuje tekst tylko dla czytników ekranu, na przykład jednostkę po liczbie albo nazwę ikony.`,
				accessibility: `Link pomijający jest ukryty, dopóki nie dostanie fokusa, a potem pojawia się w górnym rogu z celem 44 px. Przejście za nim przenosi fokus na cel, a nie tylko pozycję przewijania, więc następny Tab kontynuuje od treści. Tam, gdzie jest miejsce, wybieraj widoczną etykietę zamiast ukrytego tekstu.`
			},
			render: () => x.jsx(ei, {})
		},
		{
			name: `LiveRegion and useAnnounce`,
			components: [`LiveRegion`],
			description: `LiveRegion reads changes to its content aloud, such as a result count after filtering. useAnnounce speaks a one-off message without showing it, such as "Draft saved" after a shortcut.`,
			usage: `<LiveRegion>{count} results</LiveRegion>

const announce = useAnnounce()
announce('Draft saved')
announce('Could not reach the server', 'assertive')`,
			accessibility: `Polite messages wait for the screen reader to finish; assertive ones interrupt and are only for errors that block the reader. Render a LiveRegion empty from the start, because a region that appears with its text is often not read. Announcements stay readable while a modal dialog is open, and the same message twice is read twice.`,
			pl: {
				description: `LiveRegion odczytuje na głos zmiany swojej zawartości, na przykład liczbę wyników po filtrowaniu. useAnnounce wypowiada jednorazowy komunikat bez pokazywania go, na przykład „Draft saved” po skrócie klawiszowym.`,
				accessibility: `Komunikaty polite czekają, aż czytnik ekranu skończy; assertive przerywają i służą tylko błędom, które blokują czytelnika. Renderuj LiveRegion pusty od początku, bo region, który pojawia się razem z tekstem, często nie jest odczytywany. Ogłoszenia pozostają słyszalne, gdy otwarte jest modalne okno dialogowe, a ten sam komunikat dwa razy jest odczytany dwa razy.`
			},
			render: () => x.jsx(ti, {})
		}
	]
};
export { rr as t };
