import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { _ as a, d as D, dt as i, g as n, y as o } from "./useOverflow.B66oVrUV.js";
import { t as s } from "./Link.C_AS1Bun.js";
import { n as c } from "./Dialog.DW1XNDfu.js";
import { r as l } from "./useTextField.Cx9944x6.js";
import { n as u, t as d } from "./Modal.DzBwAjhU.js";
import { t as f } from "./SearchField.Djg_Kmz1.js";
import { t as p } from "./ToggleButton.D_Ym4VsN.js";
import { i as m, n as h } from "./storage.DycSY7Q5.js";
import { t as g } from "./SkipLink.Ccp8dcJI.js";
import { t as _ } from "./useScrollFocus.DSaivh6F.js";
import { a as v, i as y, r as b, t as x } from "./Tip.CHYERwh3.js";
import { a as S, i as C, n as ee, o as w, r as T, s as te, t as ne } from "./railTree.hfpCRG-L.js";
var E = n();
function r({ navigate: e, useHref: t, children: n }) {
	return E.jsx(i, {
		navigate: e,
		...t === void 0 ? {} : { useHref: t },
		children: n
	});
}
var O = e(t(), 1), k = 48;
function re({ children: e, skipLinkLabel: t, skipToNavLabel: n, sidebar: r, topbar: i, titlebar: o, activityBar: s, statusBar: c, embedded: l = !1, mainId: u, className: d }) {
	let f = O.useId(), p = u ?? `${f}-main`, m = `${f}-nav`, [h, _] = O.useState(null), [v, y] = O.useState(!1), [x, S] = O.useState(!1);
	O.useEffect(() => {
		if (!h || typeof ResizeObserver > `u`) return;
		let e = new ResizeObserver(([e]) => {
			if (!e) return;
			let t = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, n = e.contentRect.width < k * t;
			y(n), n || S(!1);
		});
		return e.observe(h), () => e.disconnect();
	}, [h]);
	let C = O.useMemo(() => ({
		mainId: p,
		navId: m,
		isCompact: v,
		isNavOpen: x,
		setNavOpen: S,
		landmarks: !l,
		root: h
	}), [
		p,
		m,
		v,
		x,
		l,
		h
	]), ee = O.useCallback((e) => {
		let t = document.getElementById(m);
		t && t.getClientRects().length > 0 || (e.preventDefault(), S(!0));
	}, [m]);
	return E.jsx(b.Provider, {
		value: C,
		children: E.jsxs(`div`, {
			ref: _,
			className: a(`@container/shell relative flex h-full min-h-0 w-full min-w-0 flex-col overflow-clip bg-bg text-body text-fg`, l && `isolate`, d),
			children: [
				E.jsx(g, {
					targetId: p,
					children: t
				}),
				r && n ? E.jsx(g, {
					targetId: m,
					onClick: ee,
					children: n
				}) : null,
				o,
				E.jsxs(`div`, {
					className: `flex min-h-0 min-w-0 flex-1`,
					children: [
						s,
						r,
						E.jsxs(`div`, {
							className: `flex min-h-0 min-w-0 flex-1 flex-col`,
							children: [i, E.jsx(`div`, {
								className: `flex min-h-0 min-w-0 flex-1`,
								children: e
							})]
						})
					]
				}),
				c
			]
		})
	});
}
function A() {
	let e = v();
	return O.useMemo(() => e ? {
		mainId: e.mainId,
		isCompact: e.isCompact,
		isNavOpen: e.isNavOpen,
		setNavOpen: e.setNavOpen
	} : null, [e]);
}
var j = O.createContext({ current: void 0 });
function M() {
	return O.useContext(j);
}
function N(e, t) {
	return typeof e.isCurrent == `boolean` ? e.isCurrent : t !== void 0 && e.href === t;
}
var P = {
	nav: {
		link: `min-h-9 text-nav-fg data-hovered:bg-nav-hover data-pressed:bg-nav-active aria-[current=page]:bg-nav-active`,
		icon: `text-nav-muted group-data-hovered/nav:text-nav-fg group-aria-[current=page]/nav:text-nav-accent`,
		count: `bg-nav-active text-nav-fg`
	},
	plain: {
		link: `min-h-11 rounded-lg text-fg data-hovered:bg-hover data-pressed:bg-selected aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text`,
		icon: `text-muted group-data-hovered/nav:text-fg group-aria-[current=page]/nav:text-accent`,
		count: `bg-sunken text-muted group-aria-[current=page]/nav:bg-surface group-aria-[current=page]/nav:text-accent-text`
	}
};
function F({ href: e, children: t, icon: n, end: r, count: i, countLabel: o, isCurrent: c, className: l, onPress: u, ...d }) {
	let f = M(), p = v(), m = N({
		href: e,
		isCurrent: c
	}, f.current), h = f.surface ?? `nav`, g = P[h], _ = m ? `brand` : `mono`, y = O.useCallback((e) => {
		p?.setNavOpen(!1), u?.(e);
	}, [p, u]);
	return E.jsx(`li`, {
		className: `relative`,
		children: E.jsxs(s, {
			...d,
			href: e,
			onPress: y,
			...m ? { "aria-current": `page` } : {},
			className: a(`group/nav relative flex items-center gap-3 rounded-md px-3 py-1.5 text-body no-underline transition-colors`, g.link, `aria-[current=page]:font-medium`, `forced-colors:aria-[current=page]:underline data-disabled:cursor-not-allowed data-disabled:opacity-50`, l),
			children: [
				m && h === `nav` ? E.jsx(`span`, {
					"aria-hidden": !0,
					className: `absolute inset-y-1 start-0 w-[3px] rounded-e-sm bg-nav-accent forced-color-adjust-none forced-colors:bg-[Highlight]`
				}) : null,
				n ? E.jsx(`span`, {
					"aria-hidden": !0,
					"data-tone": _,
					className: a(`sk-tone-${_} flex size-[1.125rem] shrink-0 items-center justify-center transition-colors [&>svg]:size-full`, g.icon),
					children: n
				}) : null,
				E.jsx(`span`, {
					className: `min-w-0 flex-1 [overflow-wrap:anywhere]`,
					children: t
				}),
				i === void 0 ? null : E.jsxs(`span`, {
					className: a(`inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-label font-semibold tabular-nums`, g.count),
					children: [E.jsx(`span`, {
						"aria-hidden": o ? !0 : void 0,
						children: i
					}), o ? E.jsx(`span`, {
						className: `sr-only`,
						children: `, ${o}`
					}) : null]
				}),
				r ? E.jsxs(E.Fragment, { children: [` `, r] }) : null
			]
		})
	});
}
var I = {
	back: `chevron.left`,
	next: `chevron.right`,
	close: `action.close`,
	pin: `layout.panel`,
	search: `action.search`
};
function L({ name: e, className: t }) {
	return E.jsx(D, {
		name: I[e],
		size: `sm`,
		className: a(`size-4 shrink-0`, t)
	});
}
var R = `outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`, z = a(`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md text-muted data-hovered:bg-hover data-hovered:text-fg`, R);
function ie(e) {
	return e.normalize(`NFD`).replace(/\p{Diacritic}/gu, ``).replaceAll(`ł`, `l`).toLowerCase();
}
function ae(e, t) {
	return e ? [...e.querySelectorAll(t)].filter((e) => !e.closest(`[inert]`)) : [];
}
function B(e, t, n) {
	return ae(e, `[${t}]`).find((e) => e.getAttribute(t) === n) ?? null;
}
var V = `a[href], [data-rail="parent"]`;
function oe(e) {
	let t = ae(e, V);
	(t.find((e) => e.getAttribute(`aria-current`) === `page`) ?? t.find((e) => e.hasAttribute(`data-current-path`)) ?? t[0])?.focus();
}
function se(e, t) {
	if (![
		`ArrowDown`,
		`ArrowUp`,
		`Home`,
		`End`
	].includes(e.key)) return !1;
	let n = e.target;
	if (n.tagName === `INPUT` && e.key !== `ArrowDown`) return !1;
	let r = ae(t, V);
	if (r.length === 0) return !1;
	let i = r.indexOf(n), a = e.key === `ArrowDown` ? Math.min(r.length - 1, i + 1) : Math.max(0, i - 1);
	return e.key === `Home` && (a = 0), e.key === `End` && (a = r.length - 1), r[a]?.focus(), e.preventDefault(), !0;
}
var H = O.createContext(null), U = a(`group/nav relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-1.5 text-start text-body transition-colors data-hovered:bg-hover data-pressed:bg-selected aria-expanded:bg-hover data-focus-visible:-outline-offset-2`, R);
function W({ link: e, itemKey: t, level: n }) {
	let r = O.useContext(H), i = r?.path.includes(t) ?? !1, s = r?.mode === `flyout` && r.open[n - 1] === t, c = r?.onParent, l = r?.onHover, u = O.useCallback((e) => c?.(n, t, e), [
		c,
		n,
		t
	]), d = O.useCallback((e) => {
		e.pointerType === `mouse` && l?.(n, t);
	}, [
		l,
		n,
		t
	]), f = i ? `brand` : `mono`;
	return E.jsx(`li`, { children: E.jsxs(o, {
		"data-rail": `parent`,
		"data-rail-key": t,
		"data-current-path": i || void 0,
		...r?.mode === `flyout` ? {
			"aria-expanded": s,
			"aria-controls": r.controls(n + 1),
			"aria-haspopup": `true`
		} : {},
		onPress: u,
		onHoverStart: d,
		className: a(U, i ? `font-medium text-accent-text` : `text-fg`),
		children: [
			e.icon ? E.jsx(`span`, {
				"aria-hidden": !0,
				"data-tone": f,
				className: a(`sk-tone-${f} flex size-[1.125rem] shrink-0 items-center justify-center [&>svg]:size-full`, i ? `text-accent` : `text-muted group-data-hovered/nav:text-fg`),
				children: e.icon
			}) : null,
			E.jsx(`span`, {
				className: `min-w-0 flex-1 [overflow-wrap:anywhere]`,
				children: e.label
			}),
			e.count === void 0 ? null : E.jsxs(`span`, {
				className: `inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-sunken px-1.5 text-label font-semibold text-muted tabular-nums`,
				children: [E.jsx(`span`, {
					"aria-hidden": e.countLabel ? !0 : void 0,
					children: e.count
				}), e.countLabel ? E.jsx(`span`, {
					className: `sr-only`,
					children: `, ${e.countLabel}`
				}) : null]
			}),
			E.jsx(`span`, {
				"data-rail": `chevron`,
				"aria-hidden": !0,
				className: `flex shrink-0 text-muted rtl:-scale-x-100`,
				children: E.jsx(L, { name: `next` })
			})
		]
	}) });
}
function G({ link: e, level: t, label: n }) {
	let r = O.useContext(H)?.onHover, i = O.useCallback((e) => {
		e.pointerType === `mouse` && r?.(t, null);
	}, [r, t]);
	return e.href === void 0 ? null : E.jsx(F, {
		href: e.href,
		icon: e.icon,
		onHoverStart: i,
		...e.count === void 0 ? {} : { count: e.count },
		...e.countLabel === void 0 ? {} : { countLabel: e.countLabel },
		children: n ?? e.label
	});
}
function K({ links: e, parentKey: t, level: n, className: r, rail: i }) {
	return E.jsx(`ul`, {
		"data-rail": i,
		className: a(`flex flex-col gap-0.5`, r),
		children: e.map((e) => {
			let r = w(e, t);
			return e.children?.length ? E.jsx(W, {
				link: e,
				itemKey: r,
				level: n
			}, r) : E.jsx(G, {
				link: e,
				level: n
			}, r);
		})
	});
}
function ce({ section: e, query: t, noMatches: n, current: r }) {
	let i = ie(t.trim());
	if (i) {
		let t = T(e).filter(({ link: e }) => ie([e.label, ...e.keywords ?? []].join(` `)).includes(i));
		return t.length === 0 ? E.jsx(`p`, {
			className: `px-3 py-2 text-body text-muted`,
			children: n
		}) : E.jsx(`ul`, {
			className: `flex flex-col gap-0.5`,
			children: t.map(({ link: e, trail: t }) => E.jsx(G, {
				link: e,
				level: 1,
				label: t.length > 0 ? E.jsxs(E.Fragment, { children: [e.label, E.jsx(`span`, {
					className: `ms-1.5 text-caption text-muted`,
					children: `· ${t.join(` › `)}`
				})] }) : void 0
			}, e.href))
		});
	}
	let o = e.groups ?? [];
	return o.length === 0 ? E.jsx(`p`, {
		className: `px-3 py-2 text-body text-muted`,
		children: n
	}) : E.jsx(`div`, {
		className: `flex flex-col gap-3`,
		children: o.map((t, n) => {
			let i = t.links.some((e) => C(e, r));
			return E.jsxs(`div`, { children: [t.label ? E.jsxs(`p`, {
				"data-rail": `heading`,
				className: a(`m-0 flex items-center gap-1.5 px-3 pb-1 text-label font-semibold tracking-[0.09em] uppercase`, i ? `text-accent-text` : `text-muted`),
				children: [i ? E.jsx(`span`, {
					"aria-hidden": !0,
					className: `size-1.5 rounded-full bg-accent`
				}) : null, t.label]
			}) : null, E.jsx(K, {
				links: t.links,
				parentKey: e.id,
				level: 1
			})] }, t.label ?? n);
		})
	});
}
function le({ section: e, current: t, labels: n, query: r, onQueryChange: i, titleId: o, pin: s, large: c = !1 }) {
	let u = O.useMemo(() => ({
		current: t,
		surface: `plain`
	}), [t]);
	return E.jsxs(E.Fragment, { children: [
		E.jsxs(`div`, {
			className: a(`flex items-center gap-2 px-3 pb-2`, c ? `pt-1` : `pt-3`),
			children: [E.jsx(`p`, {
				id: o,
				"data-rail": `title`,
				className: `min-w-0 flex-1 ps-1 text-title font-semibold text-fg [overflow-wrap:anywhere]`,
				children: e.label
			}), s ? E.jsx(p, {
				"data-rail": `pin`,
				"aria-label": n.pin,
				isSelected: s.isSelected,
				onChange: s.onChange,
				className: a(z, `size-8 border border-transparent data-selected:border-border data-selected:bg-selected data-selected:text-accent-text forced-colors:data-selected:border-[Highlight]`),
				children: E.jsx(L, { name: `pin` })
			}) : null]
		}),
		E.jsxs(f, {
			"data-rail": `filter`,
			"aria-label": n.filterLabel(e.label),
			value: r,
			onChange: i,
			className: a(`mx-3 mb-2 flex items-center gap-1.5 rounded-md border border-border bg-input px-2 text-fg has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid`, c ? `h-11` : `h-control-sm`),
			children: [E.jsx(L, {
				name: `search`,
				className: `size-3.5 text-muted`
			}), E.jsx(l, {
				...n.filterPlaceholder ? { placeholder: n.filterPlaceholder } : {},
				className: `h-full min-w-0 flex-1 bg-transparent text-body text-fg outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden`
			})]
		}),
		E.jsx(j.Provider, {
			value: u,
			children: E.jsx(`nav`, {
				"data-rail": `links`,
				"aria-labelledby": o,
				className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3`,
				children: E.jsx(ce, {
					section: e,
					query: r,
					noMatches: n.noMatches,
					current: t
				})
			})
		})
	] });
}
var q = new Set(), J = new Map();
function ue(e) {
	return q.add(e), () => {
		q.delete(e);
	};
}
function Y(e) {
	if (!e) return {};
	try {
		let t = JSON.parse(e);
		if (typeof t != `object` || !t) return {};
		let { docked: n, section: r } = t;
		return {
			...typeof n == `boolean` ? { docked: n } : {},
			...typeof r == `string` || r === null ? { section: r } : {}
		};
	} catch {
		return {};
	}
}
var X = () => null;
function de(e) {
	let t = O.useCallback(() => e === null ? null : h(e) ?? J.get(e) ?? null, [e]), n = O.useSyncExternalStore(ue, t, X);
	return [O.useMemo(() => Y(n), [n]), O.useCallback((n) => {
		if (e === null) return;
		let r = JSON.stringify({
			...Y(t()),
			...n
		});
		m(e, r) || J.set(e, r);
		for (let e of q) e();
	}, [e, t])];
}
function et(e, t, n, r = !1) {
	O.useEffect(() => {
		let i = e.current;
		if (i) return i.addEventListener(t, n, r), () => i.removeEventListener(t, n, r);
	}, [
		e,
		t,
		n,
		r
	]);
}
var Z = [], Q = a(`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-start text-body text-fg no-underline data-hovered:bg-hover data-focus-visible:-outline-offset-2`, R), tt = a(`absolute inset-0 flex min-h-0 flex-col bg-surface`, `transition-[translate] duration-(--sk-duration-hover) ease-out starting:translate-x-full motion-reduce:transition-none rtl:starting:-translate-x-full`);
function nt({ section: e, isCurrent: t, isPage: n, currentLabel: r, onEnter: i, onLeave: c }) {
	let l = O.useCallback(() => i(e.id), [i, e.id]), u = t ? `duo` : `brand`, d = E.jsxs(E.Fragment, { children: [
		E.jsx(`span`, {
			"aria-hidden": !0,
			"data-rail": `icon`,
			"data-tone": u,
			className: a(`sk-tone-${u} flex size-8 shrink-0 items-center justify-center rounded-lg text-accent-text [&>svg]:size-5`, t && `bg-accent-soft text-accent`),
			children: e.icon
		}),
		E.jsx(`span`, {
			"data-rail": `label`,
			className: a(`min-w-0 flex-1 [overflow-wrap:anywhere]`, t && `font-semibold`),
			children: e.label
		}),
		e.count === void 0 ? null : E.jsxs(`span`, {
			"data-rail": `count`,
			className: `inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-label font-semibold text-accent-fg tabular-nums`,
			children: [E.jsx(`span`, {
				"aria-hidden": e.countLabel ? !0 : void 0,
				children: e.count
			}), e.countLabel ? E.jsx(`span`, {
				className: `sr-only`,
				children: e.countLabel
			}) : null]
		}),
		t && r ? E.jsx(`span`, {
			className: `sr-only`,
			children: `, ${r}`
		}) : null,
		e.groups ? E.jsx(`span`, {
			"data-rail": `chevron`,
			"aria-hidden": !0,
			className: `flex text-muted rtl:-scale-x-100`,
			children: E.jsx(L, { name: `next` })
		}) : null
	] });
	return E.jsx(`li`, { children: e.groups ? E.jsx(o, {
		"data-drawer-item": e.id,
		onPress: l,
		className: Q,
		children: d
	}) : E.jsx(s, {
		"data-drawer-item": e.id,
		href: e.href ?? `#`,
		...n ? { "aria-current": `page` } : {},
		onPress: c,
		className: a(Q, `aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text`),
		children: d
	}) });
}
function $({ back: e, label: t, onBack: n, onClose: r }) {
	return E.jsxs(`div`, {
		className: `flex shrink-0 items-center gap-1 px-1 py-2`,
		children: [
			E.jsxs(o, {
				"data-rail": `back`,
				onPress: n,
				className: a(z, `min-h-11 min-w-0 gap-1 px-2 text-body`),
				children: [E.jsx(`span`, {
					"aria-hidden": !0,
					className: `flex rtl:-scale-x-100`,
					children: E.jsx(L, { name: `back` })
				}), E.jsx(`span`, {
					className: `truncate`,
					children: e
				})]
			}),
			E.jsx(`span`, { className: `flex-1` }),
			E.jsx(o, {
				"data-rail": `close`,
				"aria-label": t,
				onPress: r,
				className: a(z, `size-11`),
				children: E.jsx(L, {
					name: `close`,
					className: `size-5`
				})
			})
		]
	});
}
function rt({ sections: e, current: t, currentSection: n, labels: r, top: i, bottom: c }) {
	let l = v(), [u, d] = O.useState(() => {
		let r = e.find((e) => e.id === n && e.groups);
		return r ? [r.id, ...ne(r, t)] : [];
	}), [f, p] = O.useState(``), m = O.useRef(null), h = O.useId(), g = O.useMemo(() => ({
		current: t,
		surface: `plain`
	}), [t]), _ = e.find((e) => e.id === u[0] && e.groups) ?? null, y = O.useMemo(() => ne(_, t), [_, t]), b = O.useCallback(() => l?.setNavOpen(!1), [l]), x = O.useCallback(() => m.current?.querySelector(`[data-rail="drawer-screen"][data-level="${u.length}"]`) ?? null, [u.length]), S = O.useCallback((e, t) => {
		d((n) => [...n.slice(0, e), t]), p(``), requestAnimationFrame(() => {
			(m.current?.querySelector(`[data-rail="drawer-screen"][data-level="${e + 1}"]`))?.querySelector(`[data-rail="back"]`)?.focus();
		});
	}, []), C = O.useCallback(() => {
		let e = u.at(-1) ?? null, t = u.length - 1;
		d((e) => e.slice(0, -1)), requestAnimationFrame(() => {
			let n = m.current?.querySelector(`[data-rail="drawer-screen"][data-level="${t}"]`) ?? null;
			(t === 0 ? B(n, `data-drawer-item`, e) : B(n, `data-rail-key`, e))?.focus();
		});
	}, [u]), w = O.useCallback((e) => S(0, e), [S]), T = O.useCallback((e, t) => S(e, t), [S]), te = O.useMemo(() => ({
		mode: `screen`,
		current: t,
		path: y,
		open: u.slice(1),
		controls: () => ``,
		onParent: T,
		onHover: () => {}
	}), [
		t,
		y,
		u,
		T
	]);
	et(m, `keydown`, O.useCallback((e) => {
		let t = x();
		if (!t || !t.contains(e.target) || se(e, t)) return;
		let n = e.target.tagName === `INPUT`;
		u.length > 0 && e.key === `ArrowLeft` && !n ? (e.preventDefault(), C()) : e.key === `ArrowRight` && e.target.getAttribute(`data-rail`) === `parent` && (e.preventDefault(), e.target.click());
	}, [
		C,
		u.length,
		x
	]));
	let D = (e) => {
		if (e <= 1) return r.back;
		let t = u[e - 2], n = e === 2 ? _?.label : t ? ee(_, t)?.label : void 0;
		return n && r.backTo ? r.backTo(n) : r.back;
	};
	return E.jsxs(`div`, {
		ref: m,
		className: `relative flex h-full min-h-0 flex-col`,
		children: [E.jsxs(`div`, {
			"data-rail": `drawer-screen`,
			"data-level": 0,
			inert: u.length > 0 || void 0,
			className: `flex h-full min-h-0 flex-col`,
			children: [
				E.jsxs(`div`, {
					className: `flex shrink-0 items-center gap-2 px-3 py-2`,
					children: [E.jsx(`div`, {
						className: `min-w-0 flex-1`,
						children: i
					}), E.jsx(o, {
						"data-rail": `close`,
						"aria-label": r.close,
						onPress: b,
						className: a(z, `size-11`),
						children: E.jsx(L, {
							name: `close`,
							className: `size-5`
						})
					})]
				}),
				E.jsx(`nav`, {
					"aria-label": r.rail,
					className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-1`,
					children: E.jsx(`ul`, {
						className: `flex flex-col gap-0.5`,
						children: e.map((e) => E.jsx(nt, {
							section: e,
							isCurrent: e.id === n,
							isPage: t !== void 0 && e.href === t,
							currentLabel: r.currentSection,
							onEnter: w,
							onLeave: b
						}, e.id))
					})
				}),
				c ? E.jsx(`div`, {
					className: `flex shrink-0 items-center gap-2 border-t border-border px-3 py-2`,
					children: c
				}) : null
			]
		}), E.jsx(H.Provider, {
			value: te,
			children: _ ? u.map((e, n) => {
				let i = n + 1, o = i === u.length, c = i === 1 ? null : ee(_, e);
				if (i > 1 && !c) return null;
				let l = `${h}-screen-${i}`;
				return E.jsxs(`div`, {
					"data-rail": `drawer-screen`,
					"data-level": i,
					inert: !o || void 0,
					className: tt,
					children: [E.jsx($, {
						back: D(i),
						label: r.close,
						onBack: C,
						onClose: b
					}), i === 1 ? E.jsx(le, {
						section: _,
						current: t,
						labels: r,
						query: f,
						onQueryChange: p,
						titleId: l,
						large: !0
					}) : E.jsxs(E.Fragment, { children: [c?.href === void 0 ? E.jsx(`p`, {
						id: l,
						className: `m-0 px-4 pb-2 text-title font-semibold text-fg`,
						children: c?.label
					}) : E.jsx(`div`, {
						className: `px-2 pb-1`,
						children: E.jsx(s, {
							id: l,
							"data-rail": `flyout-title`,
							href: c.href,
							onPress: b,
							...c.href === t ? { "aria-current": `page` } : {},
							className: a(Q, `text-title font-semibold aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text`),
							children: c.label
						})
					}), E.jsx(j.Provider, {
						value: g,
						children: E.jsx(`nav`, {
							"aria-labelledby": l,
							className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3`,
							children: E.jsx(K, {
								links: c?.children ?? Z,
								parentKey: e,
								level: i
							})
						})
					})] })]
				}, `${i}-${e}`);
			}) : null
		})]
	});
}
function it({ container: e, className: t, ...n }) {
	let r = v();
	return r ? E.jsx(u, {
		...y(e, r),
		isOpen: r.isNavOpen,
		onOpenChange: r.setNavOpen,
		isDismissable: !0,
		className: `fixed inset-0 z-(--sk-z-modal) bg-scrim transition-opacity duration-(--sk-duration-base) starting:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none`,
		children: E.jsx(d, {
			className: a(`fixed inset-y-0 start-0 flex w-80 max-w-[calc(100%-3rem)] flex-col overflow-hidden border-e border-border bg-sunken text-fg shadow-lg outline-none`, `transition-transform duration-(--sk-duration-base) ease-out starting:-translate-x-full data-exiting:-translate-x-full motion-reduce:transition-none rtl:starting:translate-x-full rtl:data-exiting:translate-x-full`, t),
			children: E.jsx(c, {
				"data-rail": `drawer`,
				"aria-label": n.labels.rail,
				className: `relative flex h-full min-h-0 flex-col outline-none`,
				children: E.jsx(rt, { ...n })
			})
		})
	}) : null;
}
var at = {
	2: `start-[calc(4.5rem+15rem-2px)]`,
	3: `start-[calc(4.5rem+30rem-3px)]`,
	4: `start-[calc(4.5rem+45rem-4px)]`
}, ot = 8, st = [];
function ct({ id: e, titleId: t, level: n, link: r, itemKey: i, current: o, root: c, onPointerEnter: l }) {
	let u = O.useRef(null), d = O.useMemo(() => ({
		current: o,
		surface: `plain`
	}), [o]);
	O.useLayoutEffect(() => {
		let e = u.current, t = c.current, n = B(t, `data-rail-key`, i);
		if (!e || !t || !n) return;
		let r = t.getBoundingClientRect(), a = n.getBoundingClientRect().top - r.top - 4, o = r.height - e.offsetHeight - ot;
		e.style.top = `${Math.max(ot, Math.min(a, o))}px`;
	}, [i, c]);
	let f = r.href !== void 0 && r.href === o;
	return E.jsxs(`nav`, {
		ref: u,
		id: e,
		"data-rail": `flyout`,
		"data-level": n,
		"aria-labelledby": t,
		onPointerEnter: l,
		className: a(`absolute top-2 z-1 flex max-h-[calc(100%-1rem)] w-60 flex-col overflow-y-auto overscroll-contain rounded-e-xl border border-border bg-surface pb-2 shadow-lg [scrollbar-width:thin]`, `transition-[opacity,translate] duration-(--sk-duration-hover) ease-out starting:-translate-x-2 starting:opacity-0 motion-reduce:transition-none rtl:starting:translate-x-2`, at[n] ?? at[4]),
		children: [E.jsx(`div`, {
			className: `px-2 pt-2 pb-1`,
			children: r.href === void 0 ? E.jsx(`p`, {
				"data-rail": `flyout-title`,
				id: t,
				className: `m-0 px-3 py-2 text-body font-semibold text-fg`,
				children: r.label
			}) : E.jsx(s, {
				"data-rail": `flyout-title`,
				id: t,
				href: r.href,
				...f ? { "aria-current": `page` } : {},
				className: a(`flex min-h-11 items-center rounded-lg px-3 text-body font-semibold text-fg no-underline data-hovered:bg-hover aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text data-focus-visible:-outline-offset-2`, R),
				children: r.label
			})
		}), E.jsx(j.Provider, {
			value: d,
			children: E.jsx(K, {
				links: r.children ?? st,
				parentKey: i,
				level: n,
				rail: `flyout-links`,
				className: `px-2`
			})
		})]
	});
}
var lt = {
	mac: 52,
	windows: 32,
	linux: 32
}, ut = `shrink-0 [-webkit-app-region:drag] [app-region:drag] h-(--sk-title-bar)`, dt = 150;
function en({ label: e, toggleKey: t, isExpanded: n, isOutside: r, controls: i, container: s, onToggle: c }) {
	let l = O.useMemo(() => E.jsxs(`span`, {
		className: `flex items-center gap-2`,
		children: [e, t ? E.jsx(`kbd`, {
			className: `rounded border border-border px-1.5 font-mono text-caption leading-5`,
			children: t
		}) : null]
	}), [e, t]);
	return E.jsx(x, {
		content: l,
		placement: `end`,
		container: s,
		children: E.jsx(o, {
			"data-rail": `edge`,
			"aria-label": e,
			"aria-expanded": n,
			"aria-controls": i,
			onPress: c,
			className: a(`absolute top-4 z-2 flex size-6 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted shadow-sm transition-[inset-inline-start,color] duration-(--sk-duration-hover) ease-out before:absolute before:-inset-2.5 before:content-[""] data-hovered:text-fg motion-reduce:transition-none [.a11y-reduce-motion_&]:transition-none`, r ? `start-[calc(4.5rem+15rem-0.75rem)]` : `start-[calc(4.5rem-0.75rem)]`),
			children: E.jsx(`span`, {
				"aria-hidden": !0,
				className: a(`flex`, n ? `rotate-180 rtl:rotate-0` : `rtl:rotate-180`),
				children: E.jsx(L, {
					name: `next`,
					className: `size-3.5`
				})
			})
		})
	});
}
var tn = [], nn = (e, t) => e.x >= t.left && e.x <= t.right && e.y >= t.top && e.y <= t.bottom, rn = `transition-[opacity,translate,visibility,box-shadow,top,bottom,border-radius] duration-(--sk-duration-hover) ease-out motion-reduce:transition-none [.a11y-reduce-motion_&]:transition-none`, an = a(`group/rail flex min-h-11 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg px-0.5 py-1 no-underline data-focus-visible:-outline-offset-2`, R);
function on({ section: e, isCurrent: t, isOpen: n, isPage: r, panelId: i, hideLabels: c, currentLabel: l, container: u, onPress: d, onKeys: f, onIntent: p, onLink: m }) {
	let h = O.useCallback((t) => d(e, t), [d, e]), g = O.useCallback((t) => f(t, e), [f, e]), _ = O.useCallback((t) => {
		t.pointerType === `mouse` && p(e.groups ? e.id : null);
	}, [p, e]), v = t ? `duo` : `brand`, y = E.jsxs(E.Fragment, { children: [
		E.jsxs(`span`, {
			"aria-hidden": !0,
			"data-rail": `icon`,
			"data-tone": v,
			className: a(`sk-tone-${v} relative flex size-9 items-center justify-center rounded-lg text-accent-text transition-colors [&>svg]:size-5`, t && `bg-accent-soft text-accent ring-1 ring-accent forced-colors:ring-[Highlight]`, !t && (n ? `bg-hover` : `group-data-hovered/rail:bg-hover`)),
			children: [e.icon, e.count === void 0 ? null : E.jsx(`span`, {
				"data-rail": `count`,
				className: `absolute -end-1.5 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.625rem] leading-none font-semibold text-accent-fg tabular-nums ring-2 ring-sunken forced-colors:border forced-colors:border-[CanvasText]`,
				children: e.count
			})]
		}),
		E.jsx(`span`, {
			"data-rail": `label`,
			className: a(`max-w-full text-center text-[0.6875rem] leading-tight hyphens-auto [overflow-wrap:break-word]`, c && `sr-only`, t ? `font-semibold text-fg` : `font-medium text-muted group-data-hovered/rail:text-fg`),
			children: e.label
		}),
		e.countLabel ? E.jsx(`span`, {
			className: `sr-only`,
			children: `, ${e.countLabel}`
		}) : null,
		t && l ? E.jsx(`span`, {
			className: `sr-only`,
			children: `, ${l}`
		}) : null
	] }), b = e.groups ? E.jsx(o, {
		"data-rail-item": e.id,
		"data-current": t || void 0,
		"aria-haspopup": `true`,
		"aria-expanded": n,
		"aria-controls": i,
		onPress: h,
		onKeyDown: g,
		onHoverStart: _,
		className: an,
		children: y
	}) : E.jsx(s, {
		"data-rail-item": e.id,
		"data-current": t || void 0,
		href: e.href ?? `#`,
		...r ? { "aria-current": `page` } : {},
		onPress: m,
		onKeyDown: g,
		onHoverStart: _,
		className: an,
		children: y
	});
	return E.jsx(`li`, { children: c ? E.jsx(x, {
		content: e.label,
		placement: `end`,
		container: u,
		children: b
	}) : b });
}
function sn({ sections: e, current: t, labels: n, top: r, bottom: i, storageKey: o = `sk-sidebar-rail`, defaultDocked: s = !1, hideLabels: c = !1, desktop: l, titleBarHeight: u, toggleKey: d = `[`, container: f, className: p }) {
	let m = v(), h = O.useId(), g = `${h}-panel`, _ = `${h}-title`, y = te(e, t), [b, x] = de(o), [C, w] = O.useState(null), [T, D] = O.useState(null), [k, re] = O.useState(``), A = O.useRef(null), j = O.useRef(null), M = O.useRef(void 0), N = O.useRef(void 0), P = O.useRef(void 0), F = O.useRef({
		prev: null,
		now: null
	}), [I, L] = O.useState({
		section: null,
		keys: [],
		hover: !1
	}), R = C ?? b.docked ?? s, z = (t) => e.some((e) => e.id === t && e.groups), ie = T !== null && T.route === y, V = z(y) ? y : b.section ?? null, U = ie ? T.id : R ? V : null, W = e.find((e) => e.id === U && e.groups) ?? null, G = ie && T.hover, K = !R && W !== null, ce = e.find((e) => e.id === T?.last && e.groups) ?? null, q = W ?? ce, J = O.useMemo(() => W && I.section === W.id && !k ? I.keys : tn, [
		W,
		I,
		k
	]), ue = O.useMemo(() => ne(W, t), [W, t]), Y = O.useCallback((e) => e === 1 ? g : `${h}-level-${e}`, [h, g]), X = O.useCallback((e, t, n = `press`) => {
		clearTimeout(N.current), L((r) => {
			let i = [...(r.section === U ? r.keys : []).slice(0, e - 1), ...t ? [t] : []];
			return {
				section: U,
				keys: i,
				hover: n === `hover` && i.length > 0
			};
		});
	}, [U, L]), Z = O.useCallback((e, t = `press`) => {
		clearTimeout(M.current), clearTimeout(N.current);
		let n = document.activeElement, r = A.current;
		e !== U && r && n && r.contains(n) && !n.closest(`[data-rail="bar"]`) && B(r, `data-rail-item`, U)?.focus(), D({
			id: e,
			route: y,
			hover: t === `hover`,
			last: e ?? U
		}), L({
			section: e,
			keys: [],
			hover: !1
		}), re(``), e && t === `press` && x({ section: e });
	}, [
		y,
		U,
		x,
		D,
		re,
		L
	]), Q = O.useCallback((e) => {
		U !== e && Z(e), requestAnimationFrame(() => oe(j.current));
	}, [U, Z]), tt = O.useCallback(() => {
		let e = B(A.current, `data-rail-item`, U);
		R || Z(null), e?.focus();
	}, [
		R,
		U,
		Z
	]), nt = J.length > 0;
	O.useEffect(() => {
		if (!K && !nt) return;
		let e = (e) => {
			A.current && !A.current.contains(e.target) && (K ? Z(null) : X(1, null));
		};
		return document.addEventListener(`pointerdown`, e), () => document.removeEventListener(`pointerdown`, e);
	}, [
		K,
		nt,
		Z,
		X
	]), O.useEffect(() => () => {
		clearTimeout(M.current), clearTimeout(N.current), clearTimeout(P.current);
	}, []);
	let $ = O.useCallback((e, t) => {
		X(e, t), requestAnimationFrame(() => {
			let t = document.getElementById(Y(e + 1));
			oe(t?.querySelector(`[data-rail="flyout-links"]`) ?? t);
		});
	}, [Y, X]), rt = O.useCallback((e, t, n) => {
		n.pointerType === `keyboard` || n.pointerType === `virtual` ? $(e, t) : X(e, J[e - 1] === t && !I.hover ? null : t);
	}, [
		J,
		$,
		X,
		I.hover
	]), at = O.useCallback((e, t) => {
		clearTimeout(N.current);
		let n = J[e - 1];
		if (n === t || n === void 0 && t === null) return;
		let r = n === void 0 || I.hover ? `hover` : `press`, i = n === void 0 ? null : document.getElementById(Y(e + 1)), a = A.current ? getComputedStyle(A.current).direction === `rtl` : !1, o = (e, t) => i !== null && t !== null && S(e, t, i.getBoundingClientRect(), a), s = (n) => {
			N.current = setTimeout(() => {
				let { prev: i, now: a } = F.current;
				a && (a.x !== n.x || a.y !== n.y) && o(i, a) ? s(a) : X(e, t, r);
			}, 300);
		}, { prev: c, now: l } = F.current;
		l && o(c, l) ? s(l) : N.current = setTimeout(() => X(e, t, r), dt);
	}, [
		J,
		Y,
		X,
		I.hover
	]), ot = O.useCallback((e) => {
		e.pointerType === `mouse` && (F.current = {
			prev: F.current.now,
			now: {
				x: e.clientX,
				y: e.clientY
			}
		});
	}, []), st = O.useMemo(() => ({
		mode: `flyout`,
		current: t,
		path: ue,
		open: J,
		controls: Y,
		onParent: rt,
		onHover: at
	}), [
		t,
		ue,
		J,
		Y,
		rt,
		at
	]), an = O.useCallback((e, t) => {
		t.pointerType === `keyboard` || t.pointerType === `virtual` ? Q(e.id) : U === e.id && !G ? (R && (w(!1), x({ docked: !1 })), Z(null)) : Z(e.id);
	}, [
		R,
		Q,
		G,
		U,
		x,
		w,
		Z
	]), sn = O.useCallback((e) => {
		if (R) return;
		clearTimeout(M.current);
		let t = () => {
			e === null ? G && Z(null) : e !== U && Z(e, U === null || G ? `hover` : `press`);
		}, n = U !== null && e !== null ? j.current : null, r = A.current ? getComputedStyle(A.current).direction === `rtl` : !1, i = (e, t) => n !== null && t !== null && S(e, t, n.getBoundingClientRect(), r), a = (e) => {
			M.current = setTimeout(() => {
				let { prev: r, now: o } = F.current;
				o && n && nn(o, n.getBoundingClientRect()) || (o && (o.x !== e.x || o.y !== e.y) && i(r, o) ? a(o) : t());
			}, 300);
		}, { prev: o, now: s } = F.current;
		s && i(o, s) ? a(s) : M.current = setTimeout(t, dt);
	}, [
		R,
		G,
		U,
		Z
	]), cn = O.useCallback((e, t) => {
		let n = ae(A.current, `[data-rail-item]`), r = n.indexOf(e.currentTarget), i = (t) => {
			n[(t + n.length) % n.length]?.focus(), e.preventDefault();
		};
		e.key === `ArrowDown` ? i(r + 1) : e.key === `ArrowUp` ? i(r - 1) : e.key === `Home` ? i(0) : e.key === `End` ? i(n.length - 1) : e.key === `ArrowRight` && t.groups ? (e.preventDefault(), Q(t.id)) : e.key === `Escape` && K ? (e.preventDefault(), Z(null)) : e.continuePropagation();
	}, [
		Q,
		K,
		Z
	]), ln = O.useCallback((e) => {
		let t = e.target, n = t.closest(`[data-level]`);
		if (!n) return;
		let r = Number(n.getAttribute(`data-level`));
		if (se(e, n)) return;
		let i = t.tagName === `INPUT`;
		if (e.key === `Escape` && i && k) return;
		let a = t.getAttribute(`data-rail`) === `parent` ? t.getAttribute(`data-rail-key`) : null;
		if (a && e.key === `ArrowRight`) e.preventDefault(), $(r, a);
		else if (a && e.key === `Escape` && J[r - 1] === a) e.preventDefault(), X(r, null);
		else if (e.key === `Escape` || e.key === `ArrowLeft` && !i) {
			if (e.preventDefault(), r > 1) {
				let e = J[r - 2] ?? null;
				X(r - 1, null), B(A.current, `data-rail-key`, e)?.focus();
			} else tt();
		}
	}, [
		tt,
		J,
		$,
		k,
		X
	]), un = O.useCallback((e) => {
		e.target?.closest(`a[href]`) && (clearTimeout(P.current), P.current = setTimeout(() => {
			R ? X(1, null) : Z(null);
		}));
	}, [
		R,
		X,
		Z
	]), dn = O.useCallback(() => {
		R || Z(null);
	}, [R, Z]), er = O.useCallback((e) => {
		w(e), x({ docked: e }), W && D({
			id: W.id,
			route: y,
			hover: !1,
			last: W.id
		});
	}, [
		y,
		W,
		x,
		D,
		w
	]), tr = e.find((e) => e.groups)?.id ?? null, nr = O.useCallback(() => {
		if (R && W) w(!1), x({ docked: !1 }), Z(null);
		else {
			let e = W?.id ?? V ?? tr;
			w(!0), x({ docked: !0 }), e && Z(e);
		}
	}, [
		R,
		V,
		tr,
		W,
		x,
		w,
		Z
	]);
	O.useEffect(() => {
		if (!d) return;
		let e = (e) => {
			if (e.key !== d || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || e.target?.closest(`input, textarea, select, [contenteditable]:not([contenteditable="false"])`)) return;
			let t = [...document.querySelectorAll(`[data-rail="root"]`)].find((e) => e.offsetParent !== null);
			(document.activeElement?.closest(`[data-rail="root"]`) ?? t ?? null) === A.current && (e.preventDefault(), nr());
		};
		return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e);
	}, [d, nr]);
	let rr = O.useCallback((e) => {
		e.pointerType === `mouse` && (clearTimeout(N.current), sn(null), I.hover && (N.current = setTimeout(() => X(1, null), dt)));
	}, [
		sn,
		X,
		I.hover
	]), ir = O.useCallback(() => {
		clearTimeout(M.current), clearTimeout(N.current);
	}, []), ar = O.useCallback((e) => {
		A.current = e;
	}, []), or = m && !m.landmarks ? `div` : `aside`, sr = l ? u ?? lt[l] : 0, cr = O.useMemo(() => l ? { "--sk-title-bar": `${sr}px` } : void 0, [l, sr]), lr = l ? E.jsx(`div`, {
		"aria-hidden": !0,
		"data-rail": `drag`,
		className: ut
	}) : null, ur = O.useMemo(() => ({
		isSelected: R,
		onChange: er
	}), [R, er]);
	return et(A, `keydown`, ln), et(A, `click`, un, !0), E.jsxs(E.Fragment, { children: [E.jsxs(or, {
		ref: ar,
		"aria-label": n.rail,
		...or === `div` ? { role: `group` } : {},
		"data-rail": `root`,
		"data-docked": R,
		"data-open": W?.id ?? ``,
		"data-desktop": l,
		style: cr,
		onPointerLeave: rr,
		onPointerEnter: ir,
		onPointerMove: ot,
		className: a(`relative z-(--sk-z-sidebar) h-full shrink-0`, m ? `hidden @3xl/shell:flex` : `flex`, p),
		children: [
			E.jsxs(`div`, {
				"data-rail": `bar`,
				className: a(`flex h-full w-18 flex-col border-e border-border bg-sunken pb-2`, !l && `pt-2`),
				children: [
					lr,
					r ? E.jsx(`div`, {
						"data-rail": `top`,
						className: `flex shrink-0 justify-center px-1.5 pb-2`,
						children: r
					}) : null,
					E.jsx(`nav`, {
						"data-rail": `nav`,
						id: m?.navId,
						tabIndex: m ? -1 : void 0,
						"aria-label": n.rail,
						className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain py-1 [scrollbar-width:thin]`,
						children: E.jsx(`ul`, {
							className: `flex flex-col items-stretch gap-0.5 px-1`,
							children: e.map((e) => E.jsx(on, {
								section: e,
								isCurrent: e.id === y,
								isOpen: W?.id === e.id,
								isPage: t !== void 0 && e.href === t,
								panelId: g,
								hideLabels: c,
								currentLabel: n.currentSection,
								container: f,
								onPress: an,
								onKeys: cn,
								onIntent: sn,
								onLink: dn
							}, e.id))
						})
					}),
					i ? E.jsx(`div`, {
						"data-rail": `bottom`,
						className: `flex shrink-0 flex-col items-center gap-1 border-t border-border px-1.5 pt-2`,
						children: i
					}) : null
				]
			}),
			E.jsx(`div`, {
				"aria-hidden": !0,
				"data-rail": `dock`,
				className: a(`h-full shrink-0 transition-[width] duration-(--sk-duration-hover) ease-out motion-reduce:transition-none [.a11y-reduce-motion_&]:transition-none`, R && W ? `w-60` : `w-0`)
			}),
			E.jsxs(`div`, {
				ref: j,
				id: g,
				"data-rail": `panel`,
				"data-level": `1`,
				"data-docked": R || void 0,
				inert: !W || void 0,
				onPointerEnter: ir,
				className: a(`absolute start-[calc(4.5rem-1px)] flex min-h-0 w-60 flex-col border-border bg-surface`, rn, R ? `inset-y-0 rounded-none border-e` : `inset-y-2 rounded-e-xl border shadow-lg`, W ? `visible translate-x-0 opacity-100` : `invisible -translate-x-2 opacity-0 rtl:translate-x-2`),
				children: [lr, q ? E.jsx(H.Provider, {
					value: st,
					children: E.jsx(le, {
						section: q,
						current: t,
						labels: n,
						query: k,
						onQueryChange: re,
						titleId: _,
						pin: ur
					})
				}) : null]
			}),
			W ? E.jsx(H.Provider, {
				value: st,
				children: J.map((e, n) => {
					let r = ee(W, e);
					if (!r?.children?.length) return null;
					let i = n + 2;
					return E.jsx(ct, {
						id: Y(i),
						titleId: `${Y(i)}-title`,
						level: i,
						link: r,
						itemKey: e,
						current: t,
						root: A,
						onPointerEnter: ir
					}, e);
				})
			}) : null,
			n.collapse && n.expand ? E.jsx(en, {
				label: R && W ? n.collapse : n.expand,
				toggleKey: d,
				isExpanded: R && W !== null,
				isOutside: W !== null,
				controls: g,
				container: f,
				onToggle: nr
			}) : null
		]
	}), m ? E.jsx(it, {
		sections: e,
		current: t,
		currentSection: y,
		labels: n,
		top: r,
		bottom: i,
		container: f,
		className: p
	}) : null] });
}
function cn({ menuLabel: e, className: t, children: n, ...r }) {
	let i = v(), s = i && !i.landmarks ? `div` : `header`, c = O.useCallback(() => i?.setNavOpen(!i.isNavOpen), [i]);
	return E.jsxs(s, {
		...r,
		className: a(`flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-border bg-surface px-3 py-2 @2xl/shell:px-5`, t),
		children: [i && e ? E.jsx(o, {
			"aria-label": e,
			"aria-expanded": i.isNavOpen,
			onPress: c,
			className: `inline-flex size-control-md shrink-0 items-center justify-center rounded-md text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected pointer-coarse:size-11 @3xl/shell:hidden`,
			children: E.jsx(D, {
				name: `nav.menu`,
				"aria-hidden": !0,
				className: `size-5`
			})
		}) : null, n]
	});
}
var ln = {
	default: `max-w-7xl`,
	wide: `max-w-[120rem]`,
	full: `max-w-none`
};
function un({ width: e = `default`, label: t, id: n, className: r, children: i, ...o }) {
	let s = v(), c = O.useId(), l = n ?? s?.mainId ?? c, u = s !== null && !s.landmarks, d = u ? `div` : `main`, f = u && t ? `region` : void 0, [p, m] = O.useState(null), h = _(p);
	return E.jsx(d, {
		...o,
		ref: m,
		id: l,
		role: f,
		"aria-label": t,
		tabIndex: h ? 0 : -1,
		className: a(`min-h-0 min-w-0 flex-1 overflow-y-auto px-4 py-6 [scrollbar-gutter:stable] focus:outline-none focus-visible:outline-solid focus-visible:[outline-offset:calc(var(--sk-focus-width)*-1)] @2xl/shell:px-6 @5xl/shell:px-8`, r),
		children: E.jsx(`div`, {
			className: a(`mx-auto w-full`, ln[e]),
			children: i
		})
	});
}
export { N as a, re as c, F as i, A as l, cn as n, j as o, sn as r, M as s, un as t, r as u };
