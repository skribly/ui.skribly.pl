import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { n as t } from "./react-dom.B9zIfLd2.js";
import { _ as n, d as r, dt as i, g as a, y as o } from "./useOverflow.7j_41BBS.js";
import { t as s } from "./Link.L9MeTpli.js";
import { n as c } from "./Dialog.DONF57wZ.js";
import { t as l } from "./ToggleButton.B29D5Lu8.js";
import { r as u } from "./useTextField.CN1Fkbz1.js";
import { n as d, t as f } from "./Modal.TEeejZDo.js";
import { t as p } from "./SearchField.DM1KB8AO.js";
import { i as m, n as h } from "./storage.DycSY7Q5.js";
import { t as g } from "./SkipLink.C02zcQi6.js";
import { t as _ } from "./useScrollFocus.BUUl9mGA.js";
import { a as v, i as y, r as b, t as x } from "./Tip.CU08ooZc.js";
import { a as S, i as C, n as ee, o as w, r as T, s as te, t as ne } from "./railTree.hfpCRG-L.js";
var E = a();
function D({ navigate: e, useHref: t, children: n }) {
	return (0, E.jsx)(i, {
		navigate: e,
		...t === void 0 ? {} : { useHref: t },
		children: n
	});
}
var O = e(t(), 1), k = 48;
function re({ children: e, skipLinkLabel: t, skipToNavLabel: r, sidebar: i, topbar: a, titlebar: o, activityBar: s, statusBar: c, embedded: l = !1, mainId: u, className: d }) {
	let f = (0, O.useId)(), p = u ?? `${f}-main`, m = `${f}-nav`, [h, _] = (0, O.useState)(null), [v, y] = (0, O.useState)(!1), [x, S] = (0, O.useState)(!1);
	(0, O.useEffect)(() => {
		if (!h || typeof ResizeObserver > `u`) return;
		let e = new ResizeObserver(([e]) => {
			if (!e) return;
			let t = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, n = e.contentRect.width < k * t;
			y(n), n || S(!1);
		});
		return e.observe(h), () => e.disconnect();
	}, [h]);
	let C = (0, O.useMemo)(() => ({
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
	]), ee = (0, O.useCallback)((e) => {
		let t = document.getElementById(m);
		t && t.getClientRects().length > 0 || (e.preventDefault(), S(!0));
	}, [m]);
	return (0, E.jsx)(b.Provider, {
		value: C,
		children: (0, E.jsxs)(`div`, {
			ref: _,
			className: n(`@container/shell relative flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden bg-bg text-body text-fg`, l && `isolate`, d),
			children: [
				(0, E.jsx)(g, {
					targetId: p,
					children: t
				}),
				i && r ? (0, E.jsx)(g, {
					targetId: m,
					onClick: ee,
					children: r
				}) : null,
				o,
				(0, E.jsxs)(`div`, {
					className: `flex min-h-0 min-w-0 flex-1`,
					children: [
						s,
						i,
						(0, E.jsxs)(`div`, {
							className: `flex min-h-0 min-w-0 flex-1 flex-col`,
							children: [a, (0, E.jsx)(`div`, {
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
	return (0, O.useMemo)(() => e ? {
		mainId: e.mainId,
		isCompact: e.isCompact,
		isNavOpen: e.isNavOpen,
		setNavOpen: e.setNavOpen
	} : null, [e]);
}
var j = (0, O.createContext)({ current: void 0 });
function M() {
	return (0, O.useContext)(j);
}
function N(e, t) {
	return typeof e.isCurrent == `boolean` ? e.isCurrent : t !== void 0 && e.href === t;
}
var ie = {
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
function P({ href: e, children: t, icon: r, end: i, count: a, countLabel: o, isCurrent: c, className: l, onPress: u, ...d }) {
	let f = M(), p = v(), m = N({
		href: e,
		isCurrent: c
	}, f.current), h = f.surface ?? `nav`, g = ie[h], _ = m ? `brand` : `mono`, y = (0, O.useCallback)((e) => {
		p?.setNavOpen(!1), u?.(e);
	}, [p, u]);
	return (0, E.jsx)(`li`, {
		className: `relative`,
		children: (0, E.jsxs)(s, {
			...d,
			href: e,
			onPress: y,
			...m ? { "aria-current": `page` } : {},
			className: n(`group/nav relative flex items-center gap-3 rounded-md px-3 py-1.5 text-body no-underline transition-colors`, g.link, `aria-[current=page]:font-medium`, `forced-colors:aria-[current=page]:underline data-disabled:cursor-not-allowed data-disabled:opacity-50`, l),
			children: [
				m && h === `nav` ? (0, E.jsx)(`span`, {
					"aria-hidden": !0,
					className: `absolute inset-y-1 start-0 w-[3px] rounded-e-sm bg-nav-accent forced-color-adjust-none forced-colors:bg-[Highlight]`
				}) : null,
				r ? (0, E.jsx)(`span`, {
					"aria-hidden": !0,
					"data-tone": _,
					className: n(`sk-tone-${_} flex size-[1.125rem] shrink-0 items-center justify-center transition-colors [&>svg]:size-full`, g.icon),
					children: r
				}) : null,
				(0, E.jsx)(`span`, {
					className: `min-w-0 flex-1 [overflow-wrap:anywhere]`,
					children: t
				}),
				a === void 0 ? null : (0, E.jsxs)(`span`, {
					className: n(`inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-label font-semibold tabular-nums`, g.count),
					children: [(0, E.jsx)(`span`, {
						"aria-hidden": o ? !0 : void 0,
						children: a
					}), o ? (0, E.jsx)(`span`, {
						className: `sr-only`,
						children: `, ${o}`
					}) : null]
				}),
				i ? (0, E.jsxs)(E.Fragment, { children: [` `, i] }) : null
			]
		})
	});
}
var F = {
	back: `chevron.left`,
	next: `chevron.right`,
	close: `action.close`,
	pin: `layout.panel`,
	search: `action.search`
};
function I({ name: e, className: t }) {
	return (0, E.jsx)(r, {
		name: F[e],
		size: `sm`,
		className: n(`size-4 shrink-0`, t)
	});
}
var L = `outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`, R = n(`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md text-muted data-hovered:bg-hover data-hovered:text-fg`, L);
function z(e) {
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
var H = (0, O.createContext)(null), U = n(`group/nav relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-1.5 text-start text-body transition-colors data-hovered:bg-hover data-pressed:bg-selected aria-expanded:bg-hover data-focus-visible:-outline-offset-2`, L);
function W({ link: e, itemKey: t, level: r }) {
	let i = (0, O.useContext)(H), a = i?.path.includes(t) ?? !1, s = i?.mode === `flyout` && i.open[r - 1] === t, c = i?.onParent, l = i?.onHover, u = (0, O.useCallback)((e) => c?.(r, t, e), [
		c,
		r,
		t
	]), d = (0, O.useCallback)((e) => {
		e.pointerType === `mouse` && l?.(r, t);
	}, [
		l,
		r,
		t
	]), f = a ? `brand` : `mono`;
	return (0, E.jsx)(`li`, { children: (0, E.jsxs)(o, {
		"data-rail": `parent`,
		"data-rail-key": t,
		"data-current-path": a || void 0,
		...i?.mode === `flyout` ? {
			"aria-expanded": s,
			"aria-controls": i.controls(r + 1),
			"aria-haspopup": `true`
		} : {},
		onPress: u,
		onHoverStart: d,
		className: n(U, a ? `font-medium text-accent-text` : `text-fg`),
		children: [
			e.icon ? (0, E.jsx)(`span`, {
				"aria-hidden": !0,
				"data-tone": f,
				className: n(`sk-tone-${f} flex size-[1.125rem] shrink-0 items-center justify-center [&>svg]:size-full`, a ? `text-accent` : `text-muted group-data-hovered/nav:text-fg`),
				children: e.icon
			}) : null,
			(0, E.jsx)(`span`, {
				className: `min-w-0 flex-1 [overflow-wrap:anywhere]`,
				children: e.label
			}),
			e.count === void 0 ? null : (0, E.jsxs)(`span`, {
				className: `inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-sunken px-1.5 text-label font-semibold text-muted tabular-nums`,
				children: [(0, E.jsx)(`span`, {
					"aria-hidden": e.countLabel ? !0 : void 0,
					children: e.count
				}), e.countLabel ? (0, E.jsx)(`span`, {
					className: `sr-only`,
					children: `, ${e.countLabel}`
				}) : null]
			}),
			(0, E.jsx)(`span`, {
				"data-rail": `chevron`,
				"aria-hidden": !0,
				className: `flex shrink-0 text-muted rtl:-scale-x-100`,
				children: (0, E.jsx)(I, { name: `next` })
			})
		]
	}) });
}
function G({ link: e, level: t, label: n }) {
	let r = (0, O.useContext)(H)?.onHover, i = (0, O.useCallback)((e) => {
		e.pointerType === `mouse` && r?.(t, null);
	}, [r, t]);
	return e.href === void 0 ? null : (0, E.jsx)(P, {
		href: e.href,
		icon: e.icon,
		onHoverStart: i,
		...e.count === void 0 ? {} : { count: e.count },
		...e.countLabel === void 0 ? {} : { countLabel: e.countLabel },
		children: n ?? e.label
	});
}
function K({ links: e, parentKey: t, level: r, className: i, rail: a }) {
	return (0, E.jsx)(`ul`, {
		"data-rail": a,
		className: n(`flex flex-col gap-0.5`, i),
		children: e.map((e) => {
			let n = w(e, t);
			return e.children?.length ? (0, E.jsx)(W, {
				link: e,
				itemKey: n,
				level: r
			}, n) : (0, E.jsx)(G, {
				link: e,
				level: r
			}, n);
		})
	});
}
function ce({ section: e, query: t, noMatches: r, current: i }) {
	let a = z(t.trim());
	if (a) {
		let t = T(e).filter(({ link: e }) => z([e.label, ...e.keywords ?? []].join(` `)).includes(a));
		return t.length === 0 ? (0, E.jsx)(`p`, {
			className: `px-3 py-2 text-body text-muted`,
			children: r
		}) : (0, E.jsx)(`ul`, {
			className: `flex flex-col gap-0.5`,
			children: t.map(({ link: e, trail: t }) => (0, E.jsx)(G, {
				link: e,
				level: 1,
				label: t.length > 0 ? (0, E.jsxs)(E.Fragment, { children: [e.label, (0, E.jsx)(`span`, {
					className: `ms-1.5 text-caption text-muted`,
					children: `· ${t.join(` › `)}`
				})] }) : void 0
			}, e.href))
		});
	}
	let o = e.groups ?? [];
	return o.length === 0 ? (0, E.jsx)(`p`, {
		className: `px-3 py-2 text-body text-muted`,
		children: r
	}) : (0, E.jsx)(`div`, {
		className: `flex flex-col gap-3`,
		children: o.map((t, r) => {
			let a = t.links.some((e) => C(e, i));
			return (0, E.jsxs)(`div`, { children: [t.label ? (0, E.jsxs)(`p`, {
				"data-rail": `heading`,
				className: n(`m-0 flex items-center gap-1.5 px-3 pb-1 text-label font-semibold tracking-[0.09em] uppercase`, a ? `text-accent-text` : `text-muted`),
				children: [a ? (0, E.jsx)(`span`, {
					"aria-hidden": !0,
					className: `size-1.5 rounded-full bg-accent`
				}) : null, t.label]
			}) : null, (0, E.jsx)(K, {
				links: t.links,
				parentKey: e.id,
				level: 1
			})] }, t.label ?? r);
		})
	});
}
function le({ section: e, current: t, labels: r, query: i, onQueryChange: a, titleId: o, pin: s, large: c = !1 }) {
	let d = (0, O.useMemo)(() => ({
		current: t,
		surface: `plain`
	}), [t]);
	return (0, E.jsxs)(E.Fragment, { children: [
		(0, E.jsxs)(`div`, {
			className: n(`flex items-center gap-2 px-3 pb-2`, c ? `pt-1` : `pt-3`),
			children: [(0, E.jsx)(`p`, {
				id: o,
				"data-rail": `title`,
				className: `min-w-0 flex-1 ps-1 text-title font-semibold text-fg [overflow-wrap:anywhere]`,
				children: e.label
			}), s ? (0, E.jsx)(l, {
				"data-rail": `pin`,
				"aria-label": r.pin,
				isSelected: s.isSelected,
				onChange: s.onChange,
				className: n(R, `size-8 border border-transparent data-selected:border-border data-selected:bg-selected data-selected:text-accent-text forced-colors:data-selected:border-[Highlight]`),
				children: (0, E.jsx)(I, { name: `pin` })
			}) : null]
		}),
		(0, E.jsxs)(p, {
			"data-rail": `filter`,
			"aria-label": r.filterLabel(e.label),
			value: i,
			onChange: a,
			className: n(`mx-3 mb-2 flex items-center gap-1.5 rounded-md border border-border bg-input px-2 text-fg has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid`, c ? `h-11` : `h-control-sm`),
			children: [(0, E.jsx)(I, {
				name: `search`,
				className: `size-3.5 text-muted`
			}), (0, E.jsx)(u, {
				...r.filterPlaceholder ? { placeholder: r.filterPlaceholder } : {},
				className: `h-full min-w-0 flex-1 bg-transparent text-body text-fg outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden`
			})]
		}),
		(0, E.jsx)(j.Provider, {
			value: d,
			children: (0, E.jsx)(`nav`, {
				"data-rail": `links`,
				"aria-labelledby": o,
				className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3`,
				children: (0, E.jsx)(ce, {
					section: e,
					query: i,
					noMatches: r.noMatches,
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
	let t = (0, O.useCallback)(() => e === null ? null : h(e) ?? J.get(e) ?? null, [e]), n = (0, O.useSyncExternalStore)(ue, t, X);
	return [(0, O.useMemo)(() => Y(n), [n]), (0, O.useCallback)((n) => {
		if (e === null) return;
		let r = JSON.stringify({
			...Y(t()),
			...n
		});
		m(e, r) || J.set(e, r);
		for (let e of q) e();
	}, [e, t])];
}
function fe(e, t, n, r = !1) {
	(0, O.useEffect)(() => {
		let i = e.current;
		if (i) return i.addEventListener(t, n, r), () => i.removeEventListener(t, n, r);
	}, [
		e,
		t,
		n,
		r
	]);
}
var Z = [], Q = n(`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-start text-body text-fg no-underline data-hovered:bg-hover data-focus-visible:-outline-offset-2`, L), pe = n(`absolute inset-0 flex min-h-0 flex-col bg-surface`, `transition-[translate] duration-(--sk-duration-hover) ease-out starting:translate-x-full motion-reduce:transition-none rtl:starting:-translate-x-full`);
function me({ section: e, isCurrent: t, isPage: r, currentLabel: i, onEnter: a, onLeave: c }) {
	let l = (0, O.useCallback)(() => a(e.id), [a, e.id]), u = t ? `duo` : `brand`, d = (0, E.jsxs)(E.Fragment, { children: [
		(0, E.jsx)(`span`, {
			"aria-hidden": !0,
			"data-rail": `icon`,
			"data-tone": u,
			className: n(`sk-tone-${u} flex size-8 shrink-0 items-center justify-center rounded-lg text-accent-text [&>svg]:size-5`, t && `bg-accent-soft text-accent`),
			children: e.icon
		}),
		(0, E.jsx)(`span`, {
			"data-rail": `label`,
			className: n(`min-w-0 flex-1 [overflow-wrap:anywhere]`, t && `font-semibold`),
			children: e.label
		}),
		e.count === void 0 ? null : (0, E.jsxs)(`span`, {
			"data-rail": `count`,
			className: `inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-label font-semibold text-accent-fg tabular-nums`,
			children: [(0, E.jsx)(`span`, {
				"aria-hidden": e.countLabel ? !0 : void 0,
				children: e.count
			}), e.countLabel ? (0, E.jsx)(`span`, {
				className: `sr-only`,
				children: e.countLabel
			}) : null]
		}),
		t && i ? (0, E.jsx)(`span`, {
			className: `sr-only`,
			children: `, ${i}`
		}) : null,
		e.groups ? (0, E.jsx)(`span`, {
			"data-rail": `chevron`,
			"aria-hidden": !0,
			className: `flex text-muted rtl:-scale-x-100`,
			children: (0, E.jsx)(I, { name: `next` })
		}) : null
	] });
	return (0, E.jsx)(`li`, { children: e.groups ? (0, E.jsx)(o, {
		"data-drawer-item": e.id,
		onPress: l,
		className: Q,
		children: d
	}) : (0, E.jsx)(s, {
		"data-drawer-item": e.id,
		href: e.href ?? `#`,
		...r ? { "aria-current": `page` } : {},
		onPress: c,
		className: n(Q, `aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text`),
		children: d
	}) });
}
function $({ back: e, label: t, onBack: r, onClose: i }) {
	return (0, E.jsxs)(`div`, {
		className: `flex shrink-0 items-center gap-1 px-1 py-2`,
		children: [
			(0, E.jsxs)(o, {
				"data-rail": `back`,
				onPress: r,
				className: n(R, `min-h-11 min-w-0 gap-1 px-2 text-body`),
				children: [(0, E.jsx)(`span`, {
					"aria-hidden": !0,
					className: `flex rtl:-scale-x-100`,
					children: (0, E.jsx)(I, { name: `back` })
				}), (0, E.jsx)(`span`, {
					className: `truncate`,
					children: e
				})]
			}),
			(0, E.jsx)(`span`, { className: `flex-1` }),
			(0, E.jsx)(o, {
				"data-rail": `close`,
				"aria-label": t,
				onPress: i,
				className: n(R, `size-11`),
				children: (0, E.jsx)(I, {
					name: `close`,
					className: `size-5`
				})
			})
		]
	});
}
function he({ sections: e, current: t, currentSection: r, labels: i, top: a, bottom: c }) {
	let l = v(), [u, d] = (0, O.useState)(() => {
		let n = e.find((e) => e.id === r && e.groups);
		return n ? [n.id, ...ne(n, t)] : [];
	}), [f, p] = (0, O.useState)(``), m = (0, O.useRef)(null), h = (0, O.useId)(), g = (0, O.useMemo)(() => ({
		current: t,
		surface: `plain`
	}), [t]), _ = e.find((e) => e.id === u[0] && e.groups) ?? null, y = (0, O.useMemo)(() => ne(_, t), [_, t]), b = (0, O.useCallback)(() => l?.setNavOpen(!1), [l]), x = (0, O.useCallback)(() => m.current?.querySelector(`[data-rail="drawer-screen"][data-level="${u.length}"]`) ?? null, [u.length]), S = (0, O.useCallback)((e, t) => {
		d((n) => [...n.slice(0, e), t]), p(``), requestAnimationFrame(() => {
			(m.current?.querySelector(`[data-rail="drawer-screen"][data-level="${e + 1}"]`))?.querySelector(`[data-rail="back"]`)?.focus();
		});
	}, []), C = (0, O.useCallback)(() => {
		let e = u.at(-1) ?? null, t = u.length - 1;
		d((e) => e.slice(0, -1)), requestAnimationFrame(() => {
			let n = m.current?.querySelector(`[data-rail="drawer-screen"][data-level="${t}"]`) ?? null;
			(t === 0 ? B(n, `data-drawer-item`, e) : B(n, `data-rail-key`, e))?.focus();
		});
	}, [u]), w = (0, O.useCallback)((e) => S(0, e), [S]), T = (0, O.useCallback)((e, t) => S(e, t), [S]), te = (0, O.useMemo)(() => ({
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
	fe(m, `keydown`, (0, O.useCallback)((e) => {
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
		if (e <= 1) return i.back;
		let t = u[e - 2], n = e === 2 ? _?.label : t ? ee(_, t)?.label : void 0;
		return n && i.backTo ? i.backTo(n) : i.back;
	};
	return (0, E.jsxs)(`div`, {
		ref: m,
		className: `relative flex h-full min-h-0 flex-col`,
		children: [(0, E.jsxs)(`div`, {
			"data-rail": `drawer-screen`,
			"data-level": 0,
			inert: u.length > 0 || void 0,
			className: `flex h-full min-h-0 flex-col`,
			children: [
				(0, E.jsxs)(`div`, {
					className: `flex shrink-0 items-center gap-2 px-3 py-2`,
					children: [(0, E.jsx)(`div`, {
						className: `min-w-0 flex-1`,
						children: a
					}), (0, E.jsx)(o, {
						"data-rail": `close`,
						"aria-label": i.close,
						onPress: b,
						className: n(R, `size-11`),
						children: (0, E.jsx)(I, {
							name: `close`,
							className: `size-5`
						})
					})]
				}),
				(0, E.jsx)(`nav`, {
					"aria-label": i.rail,
					className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-1`,
					children: (0, E.jsx)(`ul`, {
						className: `flex flex-col gap-0.5`,
						children: e.map((e) => (0, E.jsx)(me, {
							section: e,
							isCurrent: e.id === r,
							isPage: t !== void 0 && e.href === t,
							currentLabel: i.currentSection,
							onEnter: w,
							onLeave: b
						}, e.id))
					})
				}),
				c ? (0, E.jsx)(`div`, {
					className: `flex shrink-0 items-center gap-2 border-t border-border px-3 py-2`,
					children: c
				}) : null
			]
		}), (0, E.jsx)(H.Provider, {
			value: te,
			children: _ ? u.map((e, r) => {
				let a = r + 1, o = a === u.length, c = a === 1 ? null : ee(_, e);
				if (a > 1 && !c) return null;
				let l = `${h}-screen-${a}`;
				return (0, E.jsxs)(`div`, {
					"data-rail": `drawer-screen`,
					"data-level": a,
					inert: !o || void 0,
					className: pe,
					children: [(0, E.jsx)($, {
						back: D(a),
						label: i.close,
						onBack: C,
						onClose: b
					}), a === 1 ? (0, E.jsx)(le, {
						section: _,
						current: t,
						labels: i,
						query: f,
						onQueryChange: p,
						titleId: l,
						large: !0
					}) : (0, E.jsxs)(E.Fragment, { children: [c?.href === void 0 ? (0, E.jsx)(`p`, {
						id: l,
						className: `m-0 px-4 pb-2 text-title font-semibold text-fg`,
						children: c?.label
					}) : (0, E.jsx)(`div`, {
						className: `px-2 pb-1`,
						children: (0, E.jsx)(s, {
							id: l,
							"data-rail": `flyout-title`,
							href: c.href,
							onPress: b,
							...c.href === t ? { "aria-current": `page` } : {},
							className: n(Q, `text-title font-semibold aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text`),
							children: c.label
						})
					}), (0, E.jsx)(j.Provider, {
						value: g,
						children: (0, E.jsx)(`nav`, {
							"aria-labelledby": l,
							className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3`,
							children: (0, E.jsx)(K, {
								links: c?.children ?? Z,
								parentKey: e,
								level: a
							})
						})
					})] })]
				}, `${a}-${e}`);
			}) : null
		})]
	});
}
function ge({ container: e, className: t, ...r }) {
	let i = v();
	return i ? (0, E.jsx)(d, {
		...y(e, i),
		isOpen: i.isNavOpen,
		onOpenChange: i.setNavOpen,
		isDismissable: !0,
		className: `fixed inset-0 z-(--sk-z-modal) bg-scrim transition-opacity duration-(--sk-duration-base) starting:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none`,
		children: (0, E.jsx)(f, {
			className: n(`fixed inset-y-0 start-0 flex w-80 max-w-[calc(100%-3rem)] flex-col overflow-hidden border-e border-border bg-sunken text-fg shadow-lg outline-none`, `transition-transform duration-(--sk-duration-base) ease-out starting:-translate-x-full data-exiting:-translate-x-full motion-reduce:transition-none rtl:starting:translate-x-full rtl:data-exiting:translate-x-full`, t),
			children: (0, E.jsx)(c, {
				"data-rail": `drawer`,
				"aria-label": r.labels.rail,
				className: `relative flex h-full min-h-0 flex-col outline-none`,
				children: (0, E.jsx)(he, { ...r })
			})
		})
	}) : null;
}
var _e = {
	2: `start-[calc(4.5rem+15rem-2px)]`,
	3: `start-[calc(4.5rem+30rem-3px)]`,
	4: `start-[calc(4.5rem+45rem-4px)]`
}, ve = 8, ye = [];
function be({ id: e, titleId: t, level: r, link: i, itemKey: a, current: o, root: c, onPointerEnter: l }) {
	let u = (0, O.useRef)(null), d = (0, O.useMemo)(() => ({
		current: o,
		surface: `plain`
	}), [o]);
	(0, O.useLayoutEffect)(() => {
		let e = u.current, t = c.current, n = B(t, `data-rail-key`, a);
		if (!e || !t || !n) return;
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect().top - r.top - 4, o = r.height - e.offsetHeight - ve;
		e.style.top = `${Math.max(ve, Math.min(i, o))}px`;
	}, [a, c]);
	let f = i.href !== void 0 && i.href === o;
	return (0, E.jsxs)(`nav`, {
		ref: u,
		id: e,
		"data-rail": `flyout`,
		"data-level": r,
		"aria-labelledby": t,
		onPointerEnter: l,
		className: n(`absolute top-2 z-1 flex max-h-[calc(100%-1rem)] w-60 flex-col overflow-y-auto overscroll-contain rounded-e-xl border border-border bg-surface pb-2 shadow-lg [scrollbar-width:thin]`, `transition-[opacity,translate] duration-(--sk-duration-hover) ease-out starting:-translate-x-2 starting:opacity-0 motion-reduce:transition-none rtl:starting:translate-x-2`, _e[r] ?? _e[4]),
		children: [(0, E.jsx)(`div`, {
			className: `px-2 pt-2 pb-1`,
			children: i.href === void 0 ? (0, E.jsx)(`p`, {
				"data-rail": `flyout-title`,
				id: t,
				className: `m-0 px-3 py-2 text-body font-semibold text-fg`,
				children: i.label
			}) : (0, E.jsx)(s, {
				"data-rail": `flyout-title`,
				id: t,
				href: i.href,
				...f ? { "aria-current": `page` } : {},
				className: n(`flex min-h-11 items-center rounded-lg px-3 text-body font-semibold text-fg no-underline data-hovered:bg-hover aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text data-focus-visible:-outline-offset-2`, L),
				children: i.label
			})
		}), (0, E.jsx)(j.Provider, {
			value: d,
			children: (0, E.jsx)(K, {
				links: i.children ?? ye,
				parentKey: a,
				level: r,
				rail: `flyout-links`,
				className: `px-2`
			})
		})]
	});
}
var xe = {
	mac: 52,
	windows: 32,
	linux: 32
}, Se = `shrink-0 [-webkit-app-region:drag] [app-region:drag] h-(--sk-title-bar)`, Ce = 150;
function we({ label: e, toggleKey: t, isExpanded: r, isOutside: i, controls: a, container: s, onToggle: c }) {
	let l = (0, O.useMemo)(() => (0, E.jsxs)(`span`, {
		className: `flex items-center gap-2`,
		children: [e, t ? (0, E.jsx)(`kbd`, {
			className: `rounded border border-border px-1.5 font-mono text-caption leading-5`,
			children: t
		}) : null]
	}), [e, t]);
	return (0, E.jsx)(x, {
		content: l,
		placement: `end`,
		container: s,
		children: (0, E.jsx)(o, {
			"data-rail": `edge`,
			"aria-label": e,
			"aria-expanded": r,
			"aria-controls": a,
			onPress: c,
			className: n(`absolute top-4 z-2 flex size-6 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted shadow-sm transition-[inset-inline-start,color] duration-(--sk-duration-hover) ease-out before:absolute before:-inset-2.5 before:content-[""] data-hovered:text-fg motion-reduce:transition-none [.a11y-reduce-motion_&]:transition-none`, i ? `start-[calc(4.5rem+15rem-0.75rem)]` : `start-[calc(4.5rem-0.75rem)]`),
			children: (0, E.jsx)(`span`, {
				"aria-hidden": !0,
				className: n(`flex`, r ? `rotate-180 rtl:rotate-0` : `rtl:rotate-180`),
				children: (0, E.jsx)(I, {
					name: `next`,
					className: `size-3.5`
				})
			})
		})
	});
}
var Te = [], Ee = (e, t) => e.x >= t.left && e.x <= t.right && e.y >= t.top && e.y <= t.bottom, De = `transition-[opacity,translate,visibility,box-shadow,top,bottom,border-radius] duration-(--sk-duration-hover) ease-out motion-reduce:transition-none [.a11y-reduce-motion_&]:transition-none`, Oe = n(`group/rail flex min-h-11 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg px-0.5 py-1 no-underline data-focus-visible:-outline-offset-2`, L);
function ke({ section: e, isCurrent: t, isOpen: r, isPage: i, panelId: a, hideLabels: c, currentLabel: l, container: u, onPress: d, onKeys: f, onIntent: p, onLink: m }) {
	let h = (0, O.useCallback)((t) => d(e, t), [d, e]), g = (0, O.useCallback)((t) => f(t, e), [f, e]), _ = (0, O.useCallback)((t) => {
		t.pointerType === `mouse` && p(e.groups ? e.id : null);
	}, [p, e]), v = t ? `duo` : `brand`, y = (0, E.jsxs)(E.Fragment, { children: [
		(0, E.jsxs)(`span`, {
			"aria-hidden": !0,
			"data-rail": `icon`,
			"data-tone": v,
			className: n(`sk-tone-${v} relative flex size-9 items-center justify-center rounded-lg text-accent-text transition-colors [&>svg]:size-5`, t && `bg-accent-soft text-accent ring-1 ring-accent forced-colors:ring-[Highlight]`, !t && (r ? `bg-hover` : `group-data-hovered/rail:bg-hover`)),
			children: [e.icon, e.count === void 0 ? null : (0, E.jsx)(`span`, {
				"data-rail": `count`,
				className: `absolute -end-1.5 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.625rem] leading-none font-semibold text-accent-fg tabular-nums ring-2 ring-sunken forced-colors:border forced-colors:border-[CanvasText]`,
				children: e.count
			})]
		}),
		(0, E.jsx)(`span`, {
			"data-rail": `label`,
			className: n(`max-w-full text-center text-[0.6875rem] leading-tight hyphens-auto [overflow-wrap:break-word]`, c && `sr-only`, t ? `font-semibold text-fg` : `font-medium text-muted group-data-hovered/rail:text-fg`),
			children: e.label
		}),
		e.countLabel ? (0, E.jsx)(`span`, {
			className: `sr-only`,
			children: `, ${e.countLabel}`
		}) : null,
		t && l ? (0, E.jsx)(`span`, {
			className: `sr-only`,
			children: `, ${l}`
		}) : null
	] }), b = e.groups ? (0, E.jsx)(o, {
		"data-rail-item": e.id,
		"data-current": t || void 0,
		"aria-haspopup": `true`,
		"aria-expanded": r,
		"aria-controls": a,
		onPress: h,
		onKeyDown: g,
		onHoverStart: _,
		className: Oe,
		children: y
	}) : (0, E.jsx)(s, {
		"data-rail-item": e.id,
		"data-current": t || void 0,
		href: e.href ?? `#`,
		...i ? { "aria-current": `page` } : {},
		onPress: m,
		onKeyDown: g,
		onHoverStart: _,
		className: Oe,
		children: y
	});
	return (0, E.jsx)(`li`, { children: c ? (0, E.jsx)(x, {
		content: e.label,
		placement: `end`,
		container: u,
		children: b
	}) : b });
}
function Ae({ sections: e, current: t, labels: r, top: i, bottom: a, storageKey: o = `sk-sidebar-rail`, defaultDocked: s = !1, hideLabels: c = !1, desktop: l, titleBarHeight: u, toggleKey: d = `[`, container: f, className: p }) {
	let m = v(), h = (0, O.useId)(), g = `${h}-panel`, _ = `${h}-title`, y = te(e, t), [b, x] = de(o), [C, w] = (0, O.useState)(null), [T, D] = (0, O.useState)(null), [k, re] = (0, O.useState)(``), A = (0, O.useRef)(null), j = (0, O.useRef)(null), M = (0, O.useRef)(void 0), N = (0, O.useRef)(void 0), ie = (0, O.useRef)(void 0), P = (0, O.useRef)({
		prev: null,
		now: null
	}), [F, I] = (0, O.useState)({
		section: null,
		keys: [],
		hover: !1
	}), L = C ?? b.docked ?? s, R = (t) => e.some((e) => e.id === t && e.groups), z = T !== null && T.route === y, V = R(y) ? y : b.section ?? null, U = z ? T.id : L ? V : null, W = e.find((e) => e.id === U && e.groups) ?? null, G = z && T.hover, K = !L && W !== null, ce = e.find((e) => e.id === T?.last && e.groups) ?? null, q = W ?? ce, J = (0, O.useMemo)(() => W && F.section === W.id && !k ? F.keys : Te, [
		W,
		F,
		k
	]), ue = (0, O.useMemo)(() => ne(W, t), [W, t]), Y = (0, O.useCallback)((e) => e === 1 ? g : `${h}-level-${e}`, [h, g]), X = (0, O.useCallback)((e, t, n = `press`) => {
		clearTimeout(N.current), I((r) => {
			let i = [...(r.section === U ? r.keys : []).slice(0, e - 1), ...t ? [t] : []];
			return {
				section: U,
				keys: i,
				hover: n === `hover` && i.length > 0
			};
		});
	}, [U, I]), Z = (0, O.useCallback)((e, t = `press`) => {
		clearTimeout(M.current), clearTimeout(N.current);
		let n = document.activeElement, r = A.current;
		e !== U && r && n && r.contains(n) && !n.closest(`[data-rail="bar"]`) && B(r, `data-rail-item`, U)?.focus(), D({
			id: e,
			route: y,
			hover: t === `hover`,
			last: e ?? U
		}), I({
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
		I
	]), Q = (0, O.useCallback)((e) => {
		U !== e && Z(e), requestAnimationFrame(() => oe(j.current));
	}, [U, Z]), pe = (0, O.useCallback)(() => {
		let e = B(A.current, `data-rail-item`, U);
		L || Z(null), e?.focus();
	}, [
		L,
		U,
		Z
	]), me = J.length > 0;
	(0, O.useEffect)(() => {
		if (!K && !me) return;
		let e = (e) => {
			A.current && !A.current.contains(e.target) && (K ? Z(null) : X(1, null));
		};
		return document.addEventListener(`pointerdown`, e), () => document.removeEventListener(`pointerdown`, e);
	}, [
		K,
		me,
		Z,
		X
	]), (0, O.useEffect)(() => () => {
		clearTimeout(M.current), clearTimeout(N.current), clearTimeout(ie.current);
	}, []);
	let $ = (0, O.useCallback)((e, t) => {
		X(e, t), requestAnimationFrame(() => {
			let t = document.getElementById(Y(e + 1));
			oe(t?.querySelector(`[data-rail="flyout-links"]`) ?? t);
		});
	}, [Y, X]), he = (0, O.useCallback)((e, t, n) => {
		n.pointerType === `keyboard` || n.pointerType === `virtual` ? $(e, t) : X(e, J[e - 1] === t && !F.hover ? null : t);
	}, [
		J,
		$,
		X,
		F.hover
	]), _e = (0, O.useCallback)((e, t) => {
		clearTimeout(N.current);
		let n = J[e - 1];
		if (n === t || n === void 0 && t === null) return;
		let r = n === void 0 || F.hover ? `hover` : `press`, i = n === void 0 ? null : document.getElementById(Y(e + 1)), a = A.current ? getComputedStyle(A.current).direction === `rtl` : !1, o = (e, t) => i !== null && t !== null && S(e, t, i.getBoundingClientRect(), a), s = (n) => {
			N.current = setTimeout(() => {
				let { prev: i, now: a } = P.current;
				a && (a.x !== n.x || a.y !== n.y) && o(i, a) ? s(a) : X(e, t, r);
			}, 300);
		}, { prev: c, now: l } = P.current;
		l && o(c, l) ? s(l) : N.current = setTimeout(() => X(e, t, r), Ce);
	}, [
		J,
		Y,
		X,
		F.hover
	]), ve = (0, O.useCallback)((e) => {
		e.pointerType === `mouse` && (P.current = {
			prev: P.current.now,
			now: {
				x: e.clientX,
				y: e.clientY
			}
		});
	}, []), ye = (0, O.useMemo)(() => ({
		mode: `flyout`,
		current: t,
		path: ue,
		open: J,
		controls: Y,
		onParent: he,
		onHover: _e
	}), [
		t,
		ue,
		J,
		Y,
		he,
		_e
	]), Oe = (0, O.useCallback)((e, t) => {
		t.pointerType === `keyboard` || t.pointerType === `virtual` ? Q(e.id) : U === e.id && !G ? (L && (w(!1), x({ docked: !1 })), Z(null)) : Z(e.id);
	}, [
		L,
		Q,
		G,
		U,
		x,
		w,
		Z
	]), Ae = (0, O.useCallback)((e) => {
		if (L) return;
		clearTimeout(M.current);
		let t = () => {
			e === null ? G && Z(null) : e !== U && Z(e, U === null || G ? `hover` : `press`);
		}, n = U !== null && e !== null ? j.current : null, r = A.current ? getComputedStyle(A.current).direction === `rtl` : !1, i = (e, t) => n !== null && t !== null && S(e, t, n.getBoundingClientRect(), r), a = (e) => {
			M.current = setTimeout(() => {
				let { prev: r, now: o } = P.current;
				o && n && Ee(o, n.getBoundingClientRect()) || (o && (o.x !== e.x || o.y !== e.y) && i(r, o) ? a(o) : t());
			}, 300);
		}, { prev: o, now: s } = P.current;
		s && i(o, s) ? a(s) : M.current = setTimeout(t, Ce);
	}, [
		L,
		G,
		U,
		Z
	]), je = (0, O.useCallback)((e, t) => {
		let n = ae(A.current, `[data-rail-item]`), r = n.indexOf(e.currentTarget), i = (t) => {
			n[(t + n.length) % n.length]?.focus(), e.preventDefault();
		};
		e.key === `ArrowDown` ? i(r + 1) : e.key === `ArrowUp` ? i(r - 1) : e.key === `Home` ? i(0) : e.key === `End` ? i(n.length - 1) : e.key === `ArrowRight` && t.groups ? (e.preventDefault(), Q(t.id)) : e.key === `Escape` && K ? (e.preventDefault(), Z(null)) : e.continuePropagation();
	}, [
		Q,
		K,
		Z
	]), Me = (0, O.useCallback)((e) => {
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
			} else pe();
		}
	}, [
		pe,
		J,
		$,
		k,
		X
	]), Ne = (0, O.useCallback)((e) => {
		e.target?.closest(`a[href]`) && (clearTimeout(ie.current), ie.current = setTimeout(() => {
			L ? X(1, null) : Z(null);
		}));
	}, [
		L,
		X,
		Z
	]), Pe = (0, O.useCallback)(() => {
		L || Z(null);
	}, [L, Z]), Fe = (0, O.useCallback)((e) => {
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
	]), Ie = e.find((e) => e.groups)?.id ?? null, Le = (0, O.useCallback)(() => {
		if (L && W) w(!1), x({ docked: !1 }), Z(null);
		else {
			let e = W?.id ?? V ?? Ie;
			w(!0), x({ docked: !0 }), e && Z(e);
		}
	}, [
		L,
		V,
		Ie,
		W,
		x,
		w,
		Z
	]);
	(0, O.useEffect)(() => {
		if (!d) return;
		let e = (e) => {
			if (e.key !== d || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || e.target?.closest(`input, textarea, select, [contenteditable]:not([contenteditable="false"])`)) return;
			let t = [...document.querySelectorAll(`[data-rail="root"]`)].find((e) => e.offsetParent !== null);
			(document.activeElement?.closest(`[data-rail="root"]`) ?? t ?? null) === A.current && (e.preventDefault(), Le());
		};
		return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e);
	}, [d, Le]);
	let Re = (0, O.useCallback)((e) => {
		e.pointerType === `mouse` && (clearTimeout(N.current), Ae(null), F.hover && (N.current = setTimeout(() => X(1, null), Ce)));
	}, [
		Ae,
		X,
		F.hover
	]), ze = (0, O.useCallback)(() => {
		clearTimeout(M.current), clearTimeout(N.current);
	}, []), Be = (0, O.useCallback)((e) => {
		A.current = e;
	}, []), Ve = m && !m.landmarks ? `div` : `aside`, He = l ? u ?? xe[l] : 0, Ue = (0, O.useMemo)(() => l ? { "--sk-title-bar": `${He}px` } : void 0, [l, He]), We = l ? (0, E.jsx)(`div`, {
		"aria-hidden": !0,
		"data-rail": `drag`,
		className: Se
	}) : null, Ge = (0, O.useMemo)(() => ({
		isSelected: L,
		onChange: Fe
	}), [L, Fe]);
	return fe(A, `keydown`, Me), fe(A, `click`, Ne, !0), (0, E.jsxs)(E.Fragment, { children: [(0, E.jsxs)(Ve, {
		ref: Be,
		"aria-label": r.rail,
		...Ve === `div` ? { role: `group` } : {},
		"data-rail": `root`,
		"data-docked": L,
		"data-open": W?.id ?? ``,
		"data-desktop": l,
		style: Ue,
		onPointerLeave: Re,
		onPointerEnter: ze,
		onPointerMove: ve,
		className: n(`relative z-(--sk-z-sidebar) h-full shrink-0`, m ? `hidden @3xl/shell:flex` : `flex`, p),
		children: [
			(0, E.jsxs)(`div`, {
				"data-rail": `bar`,
				className: n(`flex h-full w-18 flex-col border-e border-border bg-sunken pb-2`, !l && `pt-2`),
				children: [
					We,
					i ? (0, E.jsx)(`div`, {
						"data-rail": `top`,
						className: `flex shrink-0 justify-center px-1.5 pb-2`,
						children: i
					}) : null,
					(0, E.jsx)(`nav`, {
						"data-rail": `nav`,
						id: m?.navId,
						tabIndex: m ? -1 : void 0,
						"aria-label": r.rail,
						className: `sk-focus-inset min-h-0 flex-1 overflow-y-auto overscroll-contain py-1 [scrollbar-width:thin]`,
						children: (0, E.jsx)(`ul`, {
							className: `flex flex-col items-stretch gap-0.5 px-1`,
							children: e.map((e) => (0, E.jsx)(ke, {
								section: e,
								isCurrent: e.id === y,
								isOpen: W?.id === e.id,
								isPage: t !== void 0 && e.href === t,
								panelId: g,
								hideLabels: c,
								currentLabel: r.currentSection,
								container: f,
								onPress: Oe,
								onKeys: je,
								onIntent: Ae,
								onLink: Pe
							}, e.id))
						})
					}),
					a ? (0, E.jsx)(`div`, {
						"data-rail": `bottom`,
						className: `flex shrink-0 flex-col items-center gap-1 border-t border-border px-1.5 pt-2`,
						children: a
					}) : null
				]
			}),
			(0, E.jsx)(`div`, {
				"aria-hidden": !0,
				"data-rail": `dock`,
				className: n(`h-full shrink-0 transition-[width] duration-(--sk-duration-hover) ease-out motion-reduce:transition-none [.a11y-reduce-motion_&]:transition-none`, L && W ? `w-60` : `w-0`)
			}),
			(0, E.jsxs)(`div`, {
				ref: j,
				id: g,
				"data-rail": `panel`,
				"data-level": `1`,
				"data-docked": L || void 0,
				inert: !W || void 0,
				onPointerEnter: ze,
				className: n(`absolute start-[calc(4.5rem-1px)] flex min-h-0 w-60 flex-col border-border bg-surface`, De, L ? `inset-y-0 rounded-none border-e` : `inset-y-2 rounded-e-xl border shadow-lg`, W ? `visible translate-x-0 opacity-100` : `invisible -translate-x-2 opacity-0 rtl:translate-x-2`),
				children: [We, q ? (0, E.jsx)(H.Provider, {
					value: ye,
					children: (0, E.jsx)(le, {
						section: q,
						current: t,
						labels: r,
						query: k,
						onQueryChange: re,
						titleId: _,
						pin: Ge
					})
				}) : null]
			}),
			W ? (0, E.jsx)(H.Provider, {
				value: ye,
				children: J.map((e, n) => {
					let r = ee(W, e);
					if (!r?.children?.length) return null;
					let i = n + 2;
					return (0, E.jsx)(be, {
						id: Y(i),
						titleId: `${Y(i)}-title`,
						level: i,
						link: r,
						itemKey: e,
						current: t,
						root: A,
						onPointerEnter: ze
					}, e);
				})
			}) : null,
			r.collapse && r.expand ? (0, E.jsx)(we, {
				label: L && W ? r.collapse : r.expand,
				toggleKey: d,
				isExpanded: L && W !== null,
				isOutside: W !== null,
				controls: g,
				container: f,
				onToggle: Le
			}) : null
		]
	}), m ? (0, E.jsx)(ge, {
		sections: e,
		current: t,
		currentSection: y,
		labels: r,
		top: i,
		bottom: a,
		container: f,
		className: p
	}) : null] });
}
function je({ menuLabel: e, className: t, children: i, ...a }) {
	let s = v(), c = s && !s.landmarks ? `div` : `header`, l = (0, O.useCallback)(() => s?.setNavOpen(!s.isNavOpen), [s]);
	return (0, E.jsxs)(c, {
		...a,
		className: n(`flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-border bg-surface px-3 py-2 @2xl/shell:px-5`, t),
		children: [s && e ? (0, E.jsx)(o, {
			"aria-label": e,
			"aria-expanded": s.isNavOpen,
			onPress: l,
			className: `inline-flex size-control-md shrink-0 items-center justify-center rounded-md text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected pointer-coarse:size-11 @3xl/shell:hidden`,
			children: (0, E.jsx)(r, {
				name: `nav.menu`,
				"aria-hidden": !0,
				className: `size-5`
			})
		}) : null, i]
	});
}
var Me = {
	default: `max-w-7xl`,
	wide: `max-w-[120rem]`,
	full: `max-w-none`
};
function Ne({ width: e = `default`, label: t, id: r, className: i, children: a, ...o }) {
	let s = v(), c = (0, O.useId)(), l = r ?? s?.mainId ?? c, u = s !== null && !s.landmarks, d = u ? `div` : `main`, f = u && t ? `region` : void 0, [p, m] = (0, O.useState)(null), h = _(p);
	return (0, E.jsx)(d, {
		...o,
		ref: m,
		id: l,
		role: f,
		"aria-label": t,
		tabIndex: h ? 0 : -1,
		className: n(`min-h-0 min-w-0 flex-1 overflow-y-auto px-4 py-6 [scrollbar-gutter:stable] focus:outline-none focus-visible:outline-solid focus-visible:[outline-offset:calc(var(--sk-focus-width)*-1)] @2xl/shell:px-6 @5xl/shell:px-8`, i),
		children: (0, E.jsx)(`div`, {
			className: n(`mx-auto w-full`, Me[e]),
			children: a
		})
	});
}
export { N as a, re as c, P as i, A as l, je as n, j as o, Ae as r, M as s, Ne as t, D as u };
