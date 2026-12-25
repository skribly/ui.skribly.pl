import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as o, _ as s, d as i, dt as a, f as n, g as r, y as c } from "./useOverflow.B66oVrUV.js";
import { n as l } from "./react-dom.D67QX-DD.js";
import { a as u } from "./doc.BrzFd5Td.js";
import { t as d } from "./Button.BowyvRdH.js";
import { t as f } from "./Kbd.B8UQuZPz.js";
import { t as p } from "./Avatar.DkjqXV2d.js";
import { t as m } from "./Logo.DNT5XlyU.js";
import { t as h } from "./LinkTabs.BRsgTor4.js";
import { a as g, t as _ } from "./MenuItem.BBC23uUC.js";
import { t as v } from "./Link.C_AS1Bun.js";
import { a as y, i as b, n as x, t as S } from "./Tip.CHYERwh3.js";
import { a as C, c as w, i as T, l as E, n as D, o as O, r as k, s as A, t as j, u as M } from "./MainContent.Bh9IHj0h.js";
import { t as N } from "./Keyboard.CuX_SWYz.js";
import { t as P } from "./Popover.Cd0-QLcO.js";
import { a as ee, t as te } from "./CommandPalette.DEmbfSv_.js";
import { n as ne, t as re } from "./Disclosure.d2eCMdHp.js";
import { n as ie, v as ae } from "./Dialog.DW1XNDfu.js";
import { n as F, t as oe } from "./Modal.DzBwAjhU.js";
import { t as se } from "./ToggleButton.D_Ym4VsN.js";
import { t as ce } from "./useScrollFocus.DSaivh6F.js";
import { n as le, r as ue, t as I } from "./StatusBarItem.CJZl1QqD.js";
var L = t(l(), 1), R = r();
function de({ label: e, children: t, footer: n, className: r, ...i }) {
	return R.jsxs(`nav`, {
		...i,
		"aria-label": e,
		className: s(`flex w-14 shrink-0 flex-col items-center gap-1 overflow-y-auto border-e border-border bg-bar py-2 [scrollbar-width:thin]`, r),
		children: [R.jsx(`ul`, {
			className: `flex flex-col items-center gap-1`,
			children: t
		}), n ? R.jsx(`ul`, {
			className: `mt-auto flex flex-col items-center gap-1 pt-2`,
			children: n
		}) : null]
	});
}
var et = {
	accent: `bg-accent text-accent-fg`,
	warn: `bg-warn text-warn-fg`
}, tt = `group/act relative flex size-10 items-center justify-center rounded-lg border border-transparent text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent-text data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-5`;
function z({ label: e, children: t, tip: n, shortcut: r, keyShortcuts: i, badge: a, badgeTone: o = `accent`, badgeLabel: l, isCurrent: u = !1, href: d, onPress: f, isDisabled: p, container: m, className: h }) {
	let g = a != null && a !== !1, _ = R.jsxs(R.Fragment, { children: [
		t,
		R.jsx(`span`, {
			className: `sr-only`,
			children: e
		}),
		g && l ? R.jsx(`span`, {
			className: `sr-only`,
			children: `, ${l}`
		}) : null,
		g ? R.jsx(`span`, {
			"aria-hidden": l ? !0 : void 0,
			className: s(`absolute end-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full border border-transparent px-1 text-label leading-none font-bold`, et[o]),
			children: a
		}) : null
	] }), y = L.useCallback((e) => R.jsx(`button`, {
		...e,
		"aria-keyshortcuts": i
	}), [i]), b = L.useCallback((e) => `href` in e ? R.jsx(`a`, {
		...e,
		"aria-keyshortcuts": i,
		children: e.children
	}) : R.jsx(`span`, {
		...e,
		"aria-keyshortcuts": i
	}), [i]), x = {
		...u ? { "aria-current": `page` } : {},
		...p === void 0 ? {} : { isDisabled: p },
		...f ? { onPress: f } : {},
		className: s(tt, h)
	}, C = d ? R.jsx(v, {
		...x,
		...i ? { render: b } : {},
		href: d,
		children: _
	}) : R.jsx(c, {
		...x,
		...i ? { render: y } : {},
		children: _
	}), w = L.useMemo(() => R.jsxs(`div`, {
		className: `flex flex-col gap-0.5`,
		children: [
			R.jsxs(`span`, {
				className: `flex items-center gap-2 font-semibold`,
				children: [e, r ? R.jsx(`kbd`, {
					className: `rounded-sm border border-border bg-sunken px-1 text-label font-normal text-muted`,
					children: r
				}) : null]
			}),
			n ? R.jsx(`span`, {
				className: `text-muted`,
				children: n
			}) : null,
			g && l ? R.jsx(`span`, { children: l }) : null
		]
	}), [
		e,
		r,
		n,
		g,
		l
	]);
	return R.jsxs(`li`, {
		className: `relative`,
		children: [u ? R.jsx(`span`, {
			"aria-hidden": !0,
			className: `absolute inset-y-2 -start-2 w-[3px] rounded-e-sm bg-accent forced-color-adjust-none forced-colors:bg-[Highlight]`
		}) : null, R.jsx(S, {
			content: w,
			placement: `end`,
			container: m,
			children: C
		})]
	});
}
function nt(e) {
	let t = e.indexOf(`?`), n = t === -1 ? e : e.slice(0, t);
	return {
		path: n.length > 1 && n.endsWith(`/`) ? n.replace(/\/+$/, ``) : n,
		query: new URLSearchParams(t === -1 ? `` : e.slice(t + 1))
	};
}
function rt(e, t) {
	return e === t ? !0 : e === `` || e === `/` || e === `#` || e === `#/` ? !1 : t.startsWith(`${e}/`);
}
var it = `text-label font-semibold tracking-[0.09em] uppercase`;
function B({ label: e, children: t, isCollapsible: n = !0, isExpanded: r, defaultExpanded: a, onExpandedChange: o, currentLabel: l, className: u }) {
	let { current: d, surface: f = `nav` } = A(), p = f === `plain`, m = function(e, t) {
		let n = !1;
		return L.Children.forEach(e, (e) => {
			!n && L.isValidElement(e) && (n = C(e.props, t));
		}), n;
	}(t, d), [h, g] = L.useState(a ?? m), _ = r ?? h, v = L.useId(), y = p ? m ? `text-accent-text` : `text-muted` : m ? `text-nav-accent` : `text-nav-muted`, b = L.useCallback((e) => {
		r === void 0 && g(e), o?.(e);
	}, [r, o]), x = L.useRef(m);
	L.useEffect(() => {
		m && !x.current && !_ && b(!0), x.current = m;
	}, [
		m,
		_,
		b
	]);
	let S = m ? R.jsx(`span`, {
		"aria-hidden": !0,
		className: s(`size-1.5 shrink-0 rounded-full forced-color-adjust-none forced-colors:bg-[Highlight]`, p ? `bg-accent` : `bg-nav-accent`)
	}) : null, w = m && l ? R.jsxs(R.Fragment, { children: [` `, R.jsx(`span`, {
		className: `sr-only`,
		children: l
	})] }) : null;
	return n ? R.jsx(`li`, {
		className: s(`mb-1`, u),
		children: R.jsxs(re, {
			isExpanded: _,
			onExpandedChange: b,
			className: `group/disclosure`,
			children: [R.jsxs(c, {
				slot: `trigger`,
				className: s(`flex min-h-8 w-full items-center justify-between gap-2 rounded-md px-3 py-1.5 text-start transition-colors`, p ? `data-hovered:bg-hover data-hovered:text-fg` : `data-hovered:bg-nav-hover data-hovered:text-nav-fg`, it, y),
				children: [R.jsxs(`span`, {
					className: `flex min-w-0 items-center gap-2`,
					children: [
						S,
						R.jsx(`span`, {
							className: `min-w-0 [overflow-wrap:anywhere]`,
							children: e
						}),
						w
					]
				}), R.jsx(i, {
					name: `chevron.down`,
					"aria-hidden": !0,
					className: `size-3.5 shrink-0 transition-transform duration-(--sk-duration-fast) group-data-expanded/disclosure:rotate-180 motion-reduce:transition-none`
				})]
			}), R.jsx(ne, { children: R.jsx(`ul`, {
				className: `mt-0.5 mb-2 flex flex-col gap-px`,
				children: t
			}) })]
		})
	}) : R.jsxs(`li`, {
		className: s(`mt-4 first:mt-0`, u),
		children: [R.jsxs(`span`, {
			id: v,
			className: s(`mb-1 flex items-center gap-2 px-3`, it, y),
			children: [
				S,
				R.jsx(`span`, {
					className: `min-w-0 [overflow-wrap:anywhere]`,
					children: e
				}),
				w
			]
		}), R.jsx(`ul`, {
			"aria-labelledby": v,
			className: `flex flex-col gap-0.5`,
			children: t
		})]
	});
}
var at = `flex min-h-0 flex-col bg-nav text-nav-fg [--sk-focus:var(--sk-nav-accent)] [--sk-icon-accent:var(--sk-nav-accent)] [--sk-icon-soft:color-mix(in_srgb,var(--sk-nav-accent)_16%,transparent)] forced-colors:border-[CanvasText]`;
function ot({ header: e, footer: t, children: n, padEnd: r = !1 }) {
	return R.jsxs(R.Fragment, { children: [
		e ? R.jsx(`div`, {
			className: s(`shrink-0 py-4 ps-5`, r ? `pe-14` : `pe-5`),
			children: e
		}) : null,
		n,
		t ? R.jsx(`div`, {
			className: `shrink-0 border-t border-nav-active`,
			children: t
		}) : null
	] });
}
function st({ label: e, children: t, header: n, footer: r, closeLabel: a, container: o, className: l }) {
	let u = y(), d = L.useCallback(() => u?.setNavOpen(!1), [u]), f = u && !u.landmarks ? `div` : `aside`;
	return R.jsxs(R.Fragment, { children: [R.jsx(f, {
		"aria-label": e,
		role: f === `div` ? `group` : void 0,
		className: s(at, `h-full w-64 shrink-0 border-e border-transparent`, u ? `hidden @3xl/shell:flex` : `flex`, l),
		children: R.jsx(ot, {
			header: n,
			footer: r,
			children: t
		})
	}), u ? R.jsx(F, {
		...b(o, u),
		isOpen: u.isNavOpen,
		onOpenChange: u.setNavOpen,
		isDismissable: !0,
		className: `fixed inset-0 z-(--sk-z-modal) bg-scrim transition-opacity duration-(--sk-duration-base) starting:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none`,
		children: R.jsx(oe, {
			className: s(at, `fixed inset-y-0 start-0 w-80 max-w-[calc(100%-3rem)] border-e border-transparent shadow-lg outline-none`, `transition-transform duration-(--sk-duration-base) ease-out starting:-translate-x-full data-exiting:-translate-x-full rtl:starting:translate-x-full rtl:data-exiting:translate-x-full motion-reduce:transition-none`, l),
			children: R.jsxs(ie, {
				"aria-label": e,
				className: `flex h-full min-h-0 flex-col outline-none`,
				children: [a ? R.jsx(c, {
					"aria-label": a,
					onPress: d,
					className: `absolute end-2 top-3 z-1 inline-flex size-control-md items-center justify-center rounded-md text-nav-muted transition-colors data-hovered:bg-nav-hover data-hovered:text-nav-fg data-pressed:bg-nav-active`,
					children: R.jsx(i, {
						name: `action.close`,
						"aria-hidden": !0,
						className: `size-5`
					})
				}) : null, R.jsx(x.Provider, {
					value: !0,
					children: R.jsx(ot, {
						header: n,
						footer: r,
						padEnd: !!a,
						children: t
					})
				})]
			})
		})
	}) : null] });
}
function ct({ label: e, current: t, children: n, className: r }) {
	let i = y(), a = L.useContext(x), o = L.useMemo(() => ({ current: t }), [t]), c = i && !a ? i.navId : void 0;
	return R.jsx(O.Provider, {
		value: o,
		children: R.jsx(`nav`, {
			id: c,
			tabIndex: c ? -1 : void 0,
			"aria-label": e,
			className: s(`min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 focus:outline-none focus-visible:outline-solid focus-visible:[outline-offset:calc(var(--sk-focus-width)*-1)]`, r),
			children: R.jsx(`ul`, {
				className: `flex flex-col gap-0.5`,
				children: n
			})
		})
	});
}
var lt = `relative inline-flex h-control-md min-w-control-md shrink-0 items-center justify-center gap-1 rounded-md border border-transparent px-2 text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-selected:bg-selected data-selected:text-fg data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:size-[1.125rem] forced-colors:data-selected:border-[Highlight]`;
function ut({ children: e }) {
	return R.jsx(`span`, {
		"aria-hidden": !0,
		className: `absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full border border-transparent bg-accent px-1 text-label leading-none font-bold text-accent-fg`,
		children: e
	});
}
function V({ label: e, children: t, onPress: n, isSelected: r, defaultSelected: i, onChange: a, badge: o, isDisabled: l, showTip: u = !0, id: d, container: f, className: p }) {
	let m = {
		"aria-label": e,
		...d === void 0 ? {} : { id: d },
		...l === void 0 ? {} : { isDisabled: l },
		...n ? { onPress: n } : {}
	}, h = R.jsxs(R.Fragment, { children: [t, o == null ? null : R.jsx(ut, { children: o })] }), g = r !== void 0 || i !== void 0 || a ? R.jsx(se, {
		...m,
		...r === void 0 ? {} : { isSelected: r },
		...i === void 0 ? {} : { defaultSelected: i },
		...a ? { onChange: a } : {},
		className: s(lt, p),
		children: h
	}) : R.jsx(c, {
		...m,
		className: s(lt, p),
		children: h
	});
	return u ? R.jsx(S, {
		content: e,
		container: f,
		children: g
	}) : g;
}
var H = `pointer-coarse:min-h-11 pointer-coarse:min-w-11`, dt = s(`inline-flex size-control-md shrink-0 items-center justify-center rounded-md text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected pointer-coarse:size-11 [&_svg]:size-5`, H), en = s(`flex min-h-control-md items-center gap-3 rounded-md px-2.5 py-1.5 text-body text-fg no-underline outline-none transition-colors data-hovered:bg-hover data-pressed:bg-selected data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus`, H), tn = {
	apps: `w-[min(18rem,calc(100cqw-3.25rem))]`,
	account: `w-[min(16rem,calc(100cqw-3.25rem))]`,
	notifications: `w-[min(22rem,calc(100cqw-3.25rem))]`
}, nn = (e) => (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.key === `[` || e.code === `BracketLeft`);
function rn({ apps: e, currentAppId: t, labels: n, renderLink: r }) {
	let a = y(), o = e.find((e) => e.id === t), l = L.useMemo(() => R.jsxs(c, {
		className: s(`inline-flex h-control-md max-w-full min-w-0 shrink items-center gap-2 rounded-md px-2 text-body font-semibold text-fg transition-colors data-hovered:bg-hover data-pressed:bg-selected pointer-coarse:h-11`, H),
		children: [
			o?.icon ? R.jsx(`span`, {
				"aria-hidden": !0,
				className: `flex size-6 shrink-0 items-center justify-center [&>svg]:size-full`,
				children: o.icon
			}) : null,
			R.jsx(`span`, {
				className: `min-w-0 truncate`,
				children: o?.name
			}),
			R.jsx(`span`, {
				className: `sr-only`,
				children: ` ${n.appSwitcher}`
			}),
			R.jsx(i, {
				name: `chevron.up-down`,
				"aria-hidden": !0,
				className: `size-4 shrink-0 text-muted`
			})
		]
	}), [o, n.appSwitcher]);
	return R.jsx(P, {
		label: n.apps,
		placement: `bottom start`,
		container: a?.root ?? null,
		trigger: l,
		children: (n) => R.jsx(`ul`, {
			className: s(tn.apps, `m-0 flex list-none flex-col gap-0.5 p-0`),
			children: e.map((e) => {
				let a = e.id === t;
				return R.jsx(`li`, { children: R.jsxs(v, {
					href: e.href,
					onPress: n,
					...r ? { render: r } : {},
					...a ? { "aria-current": `true` } : {},
					className: s(en, a && `bg-selected font-semibold`),
					children: [
						e.icon ? R.jsx(`span`, {
							"aria-hidden": !0,
							className: `flex size-6 shrink-0 items-center justify-center [&>svg]:size-full`,
							children: e.icon
						}) : null,
						R.jsxs(`span`, {
							className: `min-w-0 flex-1`,
							children: [R.jsx(`span`, {
								className: `block [overflow-wrap:anywhere]`,
								children: e.name
							}), e.description ? R.jsx(`span`, {
								className: `block text-caption font-normal text-muted [overflow-wrap:anywhere]`,
								children: e.description
							}) : null]
						}),
						a ? R.jsx(i, {
							name: `action.check`,
							"aria-hidden": !0,
							className: `size-4 shrink-0 text-accent-text`
						}) : null
					]
				}) }, e.id);
			})
		})
	});
}
function an({ account: e, label: t, renderLink: n }) {
	let r = y(), { name: i, initials: a, avatarSrc: o } = e, l = L.useMemo(() => R.jsx(S, {
		content: t,
		children: R.jsxs(c, {
			className: s(dt, `rounded-full`),
			children: [R.jsx(p, {
				name: i,
				size: `sm`,
				decorative: !0,
				...a === void 0 ? {} : { initials: a },
				...o === void 0 ? {} : { src: o }
			}), R.jsx(`span`, {
				className: `sr-only`,
				children: t
			})]
		})
	}), [
		t,
		i,
		a,
		o
	]);
	return R.jsx(P, {
		label: t,
		placement: `bottom end`,
		container: r?.root ?? null,
		trigger: l,
		children: (t) => R.jsxs(`div`, {
			className: tn.account,
			children: [
				R.jsx(`h2`, {
					className: `m-0 mb-1 text-body font-semibold [overflow-wrap:anywhere]`,
					children: i
				}),
				e.description ? R.jsx(`p`, {
					className: `m-0 mb-2 text-caption text-muted [overflow-wrap:anywhere]`,
					children: e.description
				}) : null,
				R.jsxs(`ul`, {
					className: `m-0 flex list-none flex-col gap-0.5 border-t border-border p-0 pt-2`,
					children: [(e.links ?? []).map((e) => R.jsx(`li`, { children: R.jsxs(v, {
						href: e.href,
						onPress: t,
						...n ? { render: n } : {},
						className: en,
						children: [e.icon ? R.jsx(`span`, {
							"aria-hidden": !0,
							className: `flex size-4 shrink-0 text-muted [&>svg]:size-full`,
							children: e.icon
						}) : null, R.jsx(`span`, {
							className: `min-w-0 flex-1 [overflow-wrap:anywhere]`,
							children: e.label
						})]
					}) }, e.href)), (e.actions ?? []).map((e) => R.jsx(`li`, { children: R.jsx(on, {
						action: e,
						close: t
					}) }, e.id))]
				})
			]
		})
	});
}
function on({ action: e, close: t }) {
	let n = L.useCallback(() => {
		t(), e.onPress();
	}, [e, t]);
	return R.jsxs(c, {
		onPress: n,
		className: s(en, `w-full text-start`),
		children: [e.icon ? R.jsx(`span`, {
			"aria-hidden": !0,
			className: `flex size-4 shrink-0 text-muted [&>svg]:size-full`,
			children: e.icon
		}) : null, R.jsx(`span`, {
			className: `min-w-0 flex-1 [overflow-wrap:anywhere]`,
			children: e.label
		})]
	});
}
function sn({ label: e }) {
	let t = L.useContext(x), n = y(), r = L.useCallback(() => n?.setNavOpen(!1), [n]);
	return t ? R.jsx(`div`, {
		className: `flex justify-end`,
		children: R.jsx(c, {
			"aria-label": e,
			onPress: r,
			className: s(`inline-flex size-control-md items-center justify-center rounded-md text-nav-muted transition-colors data-hovered:bg-nav-hover data-hovered:text-nav-fg data-pressed:bg-nav-active pointer-coarse:size-11 [&_svg]:size-5`, H),
			children: R.jsx(i, {
				name: `action.close`,
				"aria-hidden": !0
			})
		})
	}) : null;
}
function cn({ labels: e, apps: t, currentAppId: n, commands: r, searchShortcut: a, create: o, notifications: l, settings: u, account: f, sidebar: p, menuLabel: m, renderLink: h }) {
	let g = y(), [_, b] = L.useState(!1), [x, C] = L.useState(``), w = g?.isCompact ?? !1, T = p?.isCollapsed ?? !1, E = w ? g?.isNavOpen ?? !1 : !T, O = L.useCallback(() => {
		p && (w ? g?.setNavOpen(!g.isNavOpen) : (p.setCollapsed(!p.isCollapsed), C(p.isCollapsed ? p.labels.sidebarExpanded : p.labels.sidebarCollapsed)));
	}, [
		w,
		g,
		p
	]);
	ee(nn, O, { enabled: p !== void 0 });
	let k = L.useCallback(() => b(!0), []), A = L.useMemo(() => l ? R.jsx(V, {
		label: l.label,
		...l.badge === void 0 ? {} : { badge: l.badge },
		className: `pointer-coarse:h-11 pointer-coarse:min-w-11`,
		children: R.jsx(i, {
			name: `nav.notifications`,
			"aria-hidden": !0
		})
	}) : null, [l]);
	return R.jsxs(D, {
		className: `gap-1 px-2 @2xl/shell:px-3`,
		...m === void 0 ? {} : { menuLabel: m },
		children: [
			p ? R.jsxs(R.Fragment, { children: [R.jsx(S, {
				content: p.labels.toggleSidebar,
				children: R.jsx(c, {
					"aria-label": p.labels.toggleSidebar,
					"aria-expanded": E,
					...g ? { "aria-controls": g.navId } : {},
					onPress: O,
					className: dt,
					children: R.jsx(i, {
						name: `layout.sidebar`,
						"aria-hidden": !0
					})
				})
			}), R.jsx(`output`, {
				className: `sr-only`,
				children: x
			})] }) : null,
			R.jsx(`div`, {
				className: `flex min-w-0 flex-[1_1_8rem]`,
				children: R.jsx(rn, {
					apps: t,
					currentAppId: n,
					labels: e,
					renderLink: h
				})
			}),
			R.jsx(`div`, {
				className: `order-last flex w-full min-w-0 @xl/shell:order-none @xl/shell:w-auto @xl/shell:flex-[2_1_14rem] @xl/shell:justify-center`,
				children: R.jsxs(c, {
					onPress: k,
					className: s(`inline-flex h-control-md w-full min-w-0 items-center gap-2 rounded-md border border-border bg-surface px-3 text-body text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected pointer-coarse:h-11 @xl/shell:max-w-md`, H),
					children: [
						R.jsx(i, {
							name: `action.search`,
							"aria-hidden": !0,
							className: `size-4 shrink-0`
						}),
						R.jsx(`span`, {
							className: `min-w-0 flex-1 truncate text-start`,
							children: e.search
						}),
						a ? R.jsx(N, {
							className: `hidden shrink-0 rounded-sm border border-border px-1 font-mono text-caption @md/shell:inline`,
							children: a
						}) : null
					]
				})
			}),
			R.jsxs(`div`, {
				className: `ms-auto flex shrink-0 items-center gap-1`,
				children: [
					o ? R.jsxs(d, {
						onPress: o.onPress,
						className: s(`px-2.5 pointer-coarse:h-11`, H),
						children: [R.jsx(i, {
							name: `action.add`,
							"aria-hidden": !0,
							className: `size-4 shrink-0`
						}), R.jsx(`span`, {
							className: `max-@md/shell:sr-only`,
							children: o.label
						})]
					}) : null,
					l ? R.jsx(P, {
						label: l.title,
						placement: `bottom end`,
						container: g?.root ?? null,
						trigger: A,
						children: R.jsx(`div`, {
							className: tn.notifications,
							children: l.content
						})
					}) : null,
					u ? R.jsx(S, {
						content: u.label,
						children: R.jsx(v, {
							href: u.href,
							"aria-label": u.label,
							...h ? { render: h } : {},
							className: dt,
							children: R.jsx(i, {
								name: `nav.settings`,
								"aria-hidden": !0
							})
						})
					}) : null,
					R.jsx(an, {
						account: f,
						label: e.account,
						renderLink: h
					})
				]
			}),
			R.jsx(te, {
				isOpen: _,
				onOpenChange: b,
				commands: r,
				shortcut: !0,
				...g?.root ? { container: g.root } : {},
				...e.palette
			})
		]
	});
}
var ln = [], un = (e) => `sections` in e;
function dn(e) {
	let { labels: t, apps: n, currentAppId: r, commands: i, searchShortcut: a, create: o, notifications: s, settings: c, account: l } = e, u = function(e) {
		return L.useMemo(() => e ? (t) => R.jsx(e, { ...t }) : void 0, [e]);
	}(e.linkComponent);
	return L.useMemo(() => ({
		labels: t,
		apps: n,
		currentAppId: r,
		commands: i,
		...a === void 0 ? {} : { searchShortcut: a },
		...o === void 0 ? {} : { create: o },
		...s === void 0 ? {} : { notifications: s },
		...c === void 0 ? {} : { settings: c },
		account: l,
		renderLink: u
	}), [
		t,
		n,
		r,
		i,
		a,
		o,
		s,
		c,
		l,
		u
	]);
}
function er(e) {
	return {
		embedded: e.embedded ?? !1,
		skipLinkLabel: e.labels.skipToContent,
		skipToNavLabel: e.labels.skipToNavigation,
		...e.mainId === void 0 ? {} : { mainId: e.mainId },
		...e.className === void 0 ? {} : { className: e.className }
	};
}
function tr(e) {
	let { labels: t, sections: n, current: r, rail: i, currentAppId: a, children: o } = e, s = dn(e), c = L.useMemo(() => r === void 0 ? void 0 : function(e, t) {
		let n = nt(e), r = null;
		for (let e of t) {
			let { path: t, query: i } = nt(e);
			if (!rt(t, n.path) || [...i].some(([e, t]) => !n.query.getAll(e).includes(t))) continue;
			let a = [...i].length;
			(r === null || t.length > r.path || t.length === r.path && a > r.query) && (r = {
				href: e,
				path: t.length,
				query: a
			});
		}
		return r?.href ?? e;
	}(r, function(e) {
		let t = [], n = (e) => {
			for (let r of e) r.href !== void 0 && t.push(r.href), r.children && n(r.children);
		};
		for (let r of e) {
			r.href !== void 0 && t.push(r.href);
			for (let e of r.groups ?? []) n(e.links);
		}
		return t;
	}(n)), [r, n]), l = i?.storageKey === void 0 ? `sk-rail-${a}` : i.storageKey, u = L.useMemo(() => R.jsx(k, {
		...i,
		sections: n,
		labels: t.rail,
		storageKey: l,
		...c === void 0 ? {} : { current: c }
	}), [
		i,
		n,
		t.rail,
		l,
		c
	]), d = L.useMemo(() => R.jsx(cn, {
		...s,
		menuLabel: t.menu
	}), [s, t.menu]);
	return R.jsx(w, {
		...er(e),
		sidebar: u,
		topbar: d,
		children: o
	});
}
function nr(e) {
	let { labels: t, forYou: n, recent: r = ln, current: i, navigation: a, isSidebarCollapsed: o, defaultSidebarCollapsed: s = !1, onSidebarCollapsedChange: c, children: l } = e, u = dn(e), { renderLink: d } = u, [f, p] = function(e, t, n) {
		let [r, i] = L.useState(t), a = L.useRef(n);
		L.useEffect(() => {
			a.current = n;
		});
		let o = L.useCallback((t) => {
			e === void 0 && i(t), a.current?.(t);
		}, [e]);
		return [e ?? r, o];
	}(o, s, c), { containsCurrentPage: m } = t, h = L.useMemo(() => m === void 0 ? {} : { currentLabel: m }, [m]), g = L.useCallback((e) => R.jsx(T, {
		href: e.href,
		...d ? { render: d } : {},
		...e.icon === void 0 ? {} : { icon: e.icon },
		...e.end === void 0 ? {} : { end: e.end },
		className: `pointer-coarse:min-h-11`,
		children: e.label
	}, e.href), [d]), _ = L.useMemo(() => ({
		labels: t,
		isCollapsed: f,
		setCollapsed: p
	}), [
		t,
		f,
		p
	]), v = L.useMemo(() => R.jsx(cn, {
		...u,
		sidebar: _
	}), [u, _]), y = L.useMemo(() => R.jsx(sn, { label: t.closeSidebar }), [t.closeSidebar]), b = L.useMemo(() => R.jsx(`div`, {
		className: f ? `hidden` : `contents`,
		children: R.jsx(st, {
			label: t.sidebar,
			header: y,
			className: `[&>div:empty]:hidden`,
			children: R.jsxs(ct, {
				label: t.navigation,
				...i === void 0 ? {} : { current: i },
				children: [
					R.jsx(B, {
						label: t.forYou,
						isCollapsible: !1,
						...h,
						children: n.map(g)
					}),
					r.length > 0 ? R.jsx(B, {
						label: t.recent,
						isCollapsible: !1,
						...h,
						children: r.map(g)
					}) : null,
					a
				]
			})
		})
	}), [
		f,
		t,
		y,
		i,
		h,
		n,
		r,
		a,
		g
	]);
	return R.jsx(w, {
		...er(e),
		titlebar: v,
		sidebar: b,
		children: l
	});
}
function rr(e) {
	let t = un(e) ? R.jsx(tr, { ...e }) : R.jsx(nr, { ...e });
	return e.navigate ? R.jsx(M, {
		navigate: e.navigate,
		...e.useHref === void 0 ? {} : { useHref: e.useHref },
		children: t
	}) : t;
}
var ir = (e, t, n) => Math.min(n, Math.max(t, e));
function ar({ value: e, minValue: t, maxValue: n, onChange: r, orientation: i, reverse: a = !1, step: s = 1, defaultValue: c, unitsPerPixel: l, announce: u }) {
	let { direction: d } = o(), [f, p] = L.useState(!1), m = L.useRef(null), h = L.useRef(null), g = L.useCallback((e) => r(ir(e, t, n)), [
		r,
		t,
		n
	]), _ = (i === `vertical` && d === `rtl` ? -1 : 1) * (a ? -1 : 1), v = L.useCallback((r) => {
		let a = s * 10, o = i === `vertical`, l = null;
		switch (r.key) {
			case `ArrowLeft`:
				o && (l = e - s * _);
				break;
			case `ArrowRight`:
				o && (l = e + s * _);
				break;
			case `ArrowUp`:
				o || (l = e - s * _);
				break;
			case `ArrowDown`:
				o || (l = e + s * _);
				break;
			case `PageUp`:
				l = e + a;
				break;
			case `PageDown`:
				l = e - a;
				break;
			case `Home`:
				l = t;
				break;
			case `End`:
				l = n;
				break;
			case `Enter`:
				e > t ? (h.current = e, l = t) : l = h.current ?? c ?? n;
				break;
			default: return;
		}
		l !== null && (r.preventDefault(), g(l));
	}, [
		s,
		i,
		e,
		_,
		t,
		n,
		c,
		g
	]), y = L.useCallback((t) => {
		if (t.button !== 0) return;
		t.preventDefault(), t.currentTarget.focus(), t.currentTarget.setPointerCapture?.(t.pointerId);
		let n = l?.() ?? 1;
		m.current = {
			start: i === `vertical` ? t.clientX : t.clientY,
			from: e,
			scale: Number.isFinite(n) ? n : 0
		}, p(!0);
	}, [
		i,
		e,
		l
	]), b = L.useCallback((e) => {
		let t = m.current;
		if (!t) return;
		let n = i === `vertical` ? e.clientX : e.clientY;
		g(t.from + (n - t.start) * t.scale * _);
	}, [
		i,
		_,
		g
	]), x = L.useCallback((e) => {
		m.current && (m.current = null, e.currentTarget.releasePointerCapture?.(e.pointerId), p(!1));
	}, []), S = L.useCallback(() => {
		c !== void 0 && g(c);
	}, [c, g]), C = u ? u(e) : {
		now: Math.round(e),
		min: Math.round(t),
		max: Math.round(n)
	};
	return {
		separatorProps: L.useMemo(() => ({
			role: `separator`,
			tabIndex: 0,
			"aria-orientation": i,
			"aria-valuenow": C.now,
			"aria-valuemin": C.min,
			"aria-valuemax": C.max,
			onKeyDown: v,
			onPointerDown: y,
			onPointerMove: b,
			onPointerUp: x,
			onPointerCancel: x,
			onLostPointerCapture: x,
			onDoubleClick: S
		}), [
			i,
			C.now,
			C.min,
			C.max,
			v,
			y,
			b,
			x,
			S
		]),
		isDragging: f
	};
}
var or = {
	start: `inset-y-0 -start-1.5 w-3 cursor-col-resize`,
	end: `inset-y-0 -end-1.5 w-3 cursor-col-resize`,
	top: `inset-x-0 -top-1.5 h-3 cursor-row-resize`,
	bottom: `inset-x-0 -bottom-1.5 h-3 cursor-row-resize`
};
function sr({ label: e, value: t, onChange: n, minValue: r, maxValue: i, edge: a, defaultValue: o, step: c = 16, controls: l, className: u }) {
	let d = a === `start` || a === `end`, f = L.useCallback((e) => ({
		now: Math.round((e - r) / Math.max(1, i - r) * 100),
		min: 0,
		max: 100
	}), [r, i]), { separatorProps: p, isDragging: m } = ar({
		value: t,
		minValue: r,
		maxValue: i,
		onChange: n,
		orientation: d ? `vertical` : `horizontal`,
		reverse: a === `start` || a === `top`,
		step: c,
		defaultValue: o,
		announce: f
	});
	return R.jsx(`div`, {
		...p,
		"aria-label": e,
		"aria-controls": l,
		"data-dragging": m || void 0,
		className: s(`group/grip absolute z-2 flex touch-none items-center justify-center select-none`, or[a], u),
		children: R.jsx(`span`, {
			"aria-hidden": !0,
			className: s(`rounded-full bg-transparent transition-colors group-hover/grip:bg-accent group-focus-visible/grip:bg-accent group-data-dragging/grip:bg-accent forced-color-adjust-none forced-colors:group-hover/grip:bg-[Highlight] forced-colors:group-focus-visible/grip:bg-[Highlight] forced-colors:group-data-dragging/grip:bg-[Highlight]`, d ? `h-full w-0.5` : `h-0.5 w-full`)
		})
	});
}
var cr = n(`layout.panel-close`), lr = n(`layout.sidebar-close`);
function ur({ label: e, children: t, title: n, actions: r, closeLabel: i, onClose: a, isOpen: o = !0, width: l, defaultWidth: u = 400, onWidthChange: d, minWidth: f = 320, maxWidth: p = 760, resizeLabel: m, side: h = `end`, container: g, className: _ }) {
	let v = y(), x = L.useId(), [S, C] = L.useState(u), [w, T] = L.useState(null), E = ce(w), D = Math.min(p, Math.max(f, l ?? S)), O = L.useCallback((e) => {
		l === void 0 && C(e), d?.(e);
	}, [l, d]), k = L.useCallback((e) => {
		e || a?.();
	}, [a]), A = L.useMemo(() => ({ width: D }), [D]);
	if (!o) return null;
	let j = R.jsxs(`div`, {
		className: `flex min-h-10 shrink-0 flex-wrap items-center gap-1 border-b border-border bg-side px-2 py-1`,
		children: [
			R.jsx(ae, {
				slot: `title`,
				level: 2,
				className: `min-w-0 flex-1 px-1 text-body font-semibold [overflow-wrap:anywhere]`,
				children: n ?? e
			}),
			r,
			i && a ? R.jsx(c, {
				"aria-label": i,
				onPress: a,
				className: `inline-flex size-control-sm items-center justify-center rounded-md text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected [&>svg]:size-4`,
				children: R.jsx(h === `end` ? cr : lr, { "aria-hidden": !0 })
			}) : null
		]
	}), M = R.jsx(`div`, {
		ref: T,
		...E ? {
			tabIndex: 0,
			role: `group`,
			"aria-label": e
		} : {},
		className: `flex min-h-0 flex-1 flex-col overflow-auto focus:outline-none focus-visible:outline-solid focus-visible:[outline-offset:calc(var(--sk-focus-width)*-1)]`,
		children: t
	});
	if (v?.isCompact) return R.jsx(F, {
		...b(g, v),
		isOpen: !0,
		onOpenChange: k,
		isDismissable: !0,
		className: `fixed inset-0 z-(--sk-z-modal) bg-scrim transition-opacity duration-(--sk-duration-base) starting:opacity-0 data-exiting:opacity-0 motion-reduce:transition-none`,
		children: R.jsx(oe, {
			className: s(`fixed inset-y-0 flex w-full max-w-md flex-col border-transparent bg-surface text-fg shadow-lg outline-none`, h === `end` ? `end-0 border-s` : `start-0 border-e`, `transition-transform duration-(--sk-duration-base) ease-out motion-reduce:transition-none`, h === `end` ? `starting:translate-x-full data-exiting:translate-x-full rtl:starting:-translate-x-full rtl:data-exiting:-translate-x-full` : `starting:-translate-x-full data-exiting:-translate-x-full rtl:starting:translate-x-full rtl:data-exiting:translate-x-full`, _),
			children: R.jsxs(ie, {
				"aria-label": e,
				className: `flex h-full min-h-0 flex-col outline-none`,
				children: [j, M]
			})
		})
	});
	let N = v && !v.landmarks ? `div` : `aside`;
	return R.jsxs(N, {
		id: x,
		"aria-label": e,
		role: N === `div` ? `group` : void 0,
		style: A,
		className: s(`relative min-h-0 max-w-[70%] min-w-0 shrink-0 flex-col border-border bg-surface text-fg`, h === `end` ? `border-s` : `order-first border-e`, v ? `hidden @3xl/shell:flex` : `flex`, _),
		children: [
			m ? R.jsx(sr, {
				label: m,
				value: D,
				onChange: O,
				minValue: f,
				maxValue: p,
				defaultValue: u,
				edge: h === `end` ? `start` : `end`,
				controls: x
			}) : null,
			j,
			M
		]
	});
}
function dr({ className: e, ...t }) {
	return R.jsx(`span`, {
		...t,
		className: s(`ms-auto shrink-0 rounded-sm border border-transparent bg-nav-hover px-1.5 font-mono text-label text-nav-muted`, e)
	});
}
var ei = {
	1: `h1`,
	2: `h2`,
	3: `h3`
};
function U({ title: e, eyebrow: t, description: n, actions: r, level: i = 1, className: a, children: o, ...c }) {
	let l = ei[i];
	return R.jsxs(`div`, {
		...c,
		className: s(`mb-6 border-b border-border pb-4`, a),
		children: [R.jsxs(`div`, {
			className: `flex flex-wrap items-end justify-between gap-x-6 gap-y-3`,
			children: [R.jsxs(`div`, {
				className: `min-w-0 flex-[1_1_16rem]`,
				children: [R.jsxs(`hgroup`, { children: [t ? R.jsx(`p`, {
					className: `mb-1 text-label font-semibold tracking-[0.08em] text-muted uppercase [overflow-wrap:anywhere]`,
					children: t
				}) : null, R.jsx(l, {
					className: `text-heading font-semibold [overflow-wrap:anywhere] text-fg @2xl/shell:text-page`,
					children: e
				})] }), n ? R.jsx(`p`, {
					className: `mt-1 max-w-prose text-body text-muted [overflow-wrap:anywhere]`,
					children: n
				}) : null]
			}), r ? R.jsx(`div`, {
				className: `flex flex-wrap items-center gap-2`,
				children: r
			}) : null]
		}), o ? R.jsx(`div`, {
			className: `mt-4`,
			children: o
		}) : null]
	});
}
var ti = L.createContext(null), ni = {
	default: `bg-surface`,
	side: `bg-side`,
	sunken: `bg-sunken`
};
function W({ variant: e = `default`, label: t, className: n, children: r, ...i }) {
	let [a, o] = L.useState(void 0), [c, l] = L.useState(null), u = ce(c), d = L.useMemo(() => ({
		headingId: a,
		setHeadingId: o
	}), [a]), f = a ? void 0 : t ?? i[`aria-label`], p = a ?? i[`aria-labelledby`], m = u ? {
		tabIndex: 0,
		role: `group`,
		"aria-label": f,
		"aria-labelledby": p
	} : {};
	return R.jsx(ti.Provider, {
		value: d,
		children: R.jsx(`section`, {
			...i,
			"aria-label": f,
			"aria-labelledby": p,
			className: s(`flex h-full min-h-0 min-w-0 flex-col text-fg`, n),
			children: R.jsx(`div`, {
				ref: l,
				...m,
				className: s(`flex min-h-0 flex-1 flex-col overflow-auto overscroll-contain focus:outline-none focus-visible:outline-solid focus-visible:[outline-offset:calc(var(--sk-focus-width)*-1)]`, ni[e]),
				children: r
			})
		})
	});
}
var ri = {
	2: `h2`,
	3: `h3`,
	4: `h4`,
	5: `h5`,
	6: `h6`
};
function G({ title: e, icon: t, actions: n, level: r = 2, className: i, ...a }) {
	let o = L.useContext(ti), c = L.useId(), l = o?.setHeadingId;
	L.useEffect(() => {
		if (l) return l(c), () => l(void 0);
	}, [l, c]);
	let u = ri[r];
	return R.jsxs(`div`, {
		...a,
		className: s(`sticky top-0 z-1 flex min-h-10 shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-border bg-inherit px-3 py-1.5`, i),
		children: [
			t ? R.jsx(`span`, {
				"aria-hidden": !0,
				className: `inline-flex text-muted [&>svg]:size-4`,
				children: t
			}) : null,
			R.jsx(u, {
				id: c,
				className: `min-w-0 flex-1 text-label font-semibold tracking-[0.04em] text-muted uppercase [overflow-wrap:anywhere]`,
				children: e
			}),
			n ? R.jsx(`div`, {
				className: `flex shrink-0 items-center gap-0.5`,
				children: n
			}) : null
		]
	});
}
function ii({ name: e, initials: t, avatarSrc: n, description: r, profileHref: a, profileLabel: o, signOut: l, container: u, className: d }) {
	return R.jsxs(`div`, {
		className: s(`flex items-center gap-3 px-4 py-3 text-body text-nav-fg`, d),
		children: [
			R.jsx(p, {
				name: e,
				size: `md`,
				decorative: !0,
				...t === void 0 ? {} : { initials: t },
				...n === void 0 ? {} : { src: n }
			}),
			R.jsxs(`div`, {
				className: `min-w-0 flex-1`,
				children: [
					R.jsx(`p`, {
						className: `font-medium [overflow-wrap:anywhere]`,
						children: e
					}),
					r ? R.jsx(`p`, {
						className: `text-caption text-nav-muted [overflow-wrap:anywhere]`,
						children: r
					}) : null,
					a && o ? R.jsx(v, {
						href: a,
						className: `inline-flex min-h-6 items-center text-caption text-nav-muted underline-offset-2 data-hovered:text-nav-fg data-hovered:underline`,
						children: o
					}) : null
				]
			}),
			l ? R.jsx(S, {
				content: l.label,
				placement: `top`,
				container: u,
				children: R.jsx(c, {
					"aria-label": l.label,
					onPress: l.onPress,
					className: `inline-flex size-control-md shrink-0 items-center justify-center rounded-md text-nav-muted transition-colors data-hovered:bg-nav-hover data-hovered:text-nav-fg data-pressed:bg-nav-active`,
					children: R.jsx(i, {
						name: `user.sign-out`,
						"aria-hidden": !0,
						className: `size-[1.125rem]`
					})
				})
			}) : null
		]
	});
}
var K = (e, t, n) => Math.min(n, Math.max(t, e));
function ai(e) {
	return typeof window > `u` ? () => void 0 : (window.addEventListener(`storage`, e), () => window.removeEventListener(`storage`, e));
}
function oi() {
	return null;
}
function si({ start: e, end: t, label: n, startLabel: r, endLabel: i, orientation: a = `horizontal`, defaultSize: o = 50, size: c, onSizeChange: l, minSize: u = 10, maxSize: d = 90, snapPoints: f, snapDistance: p = 3, step: m = 1, storageKey: h, valueText: g, className: _ }) {
	let v = L.useId(), y = L.useRef(null), b = L.useRef(!1), x = K(o, u, d), [S, C] = L.useState(null), w = L.useCallback(() => function(e, t, n) {
		if (!e || typeof window > `u`) return null;
		try {
			let r = window.localStorage.getItem(e), i = r === null ? NaN : Number(r);
			return Number.isFinite(i) ? K(i, t, n) : null;
		} catch {
			return null;
		}
	}(h, u, d), [
		h,
		u,
		d
	]), T = L.useSyncExternalStore(ai, w, oi), E = K(c ?? S ?? T ?? x, u, d), D = a === `horizontal`, O = L.useMemo(() => (f ?? []).filter((e) => e >= u && e <= d).toSorted((e, t) => e - t), [
		f,
		u,
		d
	]), k = L.useCallback((e) => {
		let t = K(e, u, d);
		C(t), function(e, t) {
			if (e && typeof window < `u`) try {
				window.localStorage.setItem(e, String(Math.round(t * 10) / 10));
			} catch {}
		}(h, t), l?.(t);
	}, [
		u,
		d,
		h,
		l
	]), A = L.useCallback((e) => {
		if (b.current) {
			let t = O.find((t) => Math.abs(t - e) <= p);
			k(t ?? e);
		} else k(e);
	}, [
		O,
		p,
		k
	]), j = L.useCallback(() => {
		let e = y.current?.getBoundingClientRect(), t = e ? D ? e.width : e.height : 0;
		return t > 0 ? 100 / t : 0;
	}, [D]), { separatorProps: M, isDragging: N } = ar({
		value: E,
		minValue: u,
		maxValue: d,
		onChange: A,
		orientation: D ? `vertical` : `horizontal`,
		step: m,
		defaultValue: x,
		unitsPerPixel: j,
		announce: (e) => ({
			now: Math.round(e),
			min: Math.round(u),
			max: Math.round(d)
		})
	}), { onKeyDown: P, onPointerDown: ee, onPointerUp: te, onPointerCancel: ne, onLostPointerCapture: re } = M, ie = L.useCallback((e) => {
		if (O.length > 0 && (e.key === `PageUp` || e.key === `PageDown`)) {
			e.preventDefault();
			let t = e.key === `PageUp` ? O.find((e) => e > E + .5) ?? d : O.toReversed().find((e) => e < E - .5) ?? u;
			k(t);
		} else P?.(e);
	}, [
		O,
		E,
		u,
		d,
		k,
		P
	]), ae = L.useCallback((e) => {
		e.button === 0 && (b.current = !0), ee?.(e);
	}, [ee]), F = L.useCallback((e) => (t) => {
		b.current = !1, e?.(t);
	}, []), oe = {
		...M,
		onKeyDown: ie,
		onPointerDown: ae,
		onPointerUp: F(te),
		onPointerCancel: F(ne),
		onLostPointerCapture: F(re)
	}, se = L.useMemo(() => ({ "--sk-split-start": `${E}%` }), [E]);
	return R.jsxs(`div`, {
		ref: y,
		style: se,
		"data-orientation": a,
		className: s(`flex h-full min-h-0 w-full min-w-0`, D ? `flex-row` : `flex-col`, _),
		children: [
			R.jsx(`div`, {
				id: v,
				...r ? {
					role: `region`,
					"aria-label": r
				} : {},
				className: `flex min-h-0 min-w-0 shrink-0 basis-(--sk-split-start) flex-col overflow-auto`,
				children: e
			}),
			R.jsx(`div`, {
				...oe,
				"aria-label": n,
				"aria-controls": v,
				...g ? { "aria-valuetext": g(E) } : {},
				"data-dragging": N || void 0,
				className: s(`group/split relative z-1 flex shrink-0 touch-none items-center justify-center bg-border select-none forced-color-adjust-none forced-colors:bg-[CanvasText]`, D ? `w-px cursor-col-resize` : `h-px cursor-row-resize`),
				children: R.jsx(`span`, {
					"aria-hidden": !0,
					className: s(`absolute flex items-center justify-center`, D ? `inset-y-0 -inset-x-2 pointer-coarse:-inset-x-[1.375rem]` : `inset-x-0 -inset-y-2 pointer-coarse:-inset-y-[1.375rem]`),
					children: R.jsx(`span`, { className: s(`rounded-full bg-transparent transition-colors group-hover/split:bg-accent group-focus-visible/split:bg-accent group-data-dragging/split:bg-accent forced-colors:group-hover/split:bg-[Highlight] forced-colors:group-focus-visible/split:bg-[Highlight] forced-colors:group-data-dragging/split:bg-[Highlight]`, D ? `h-full w-0.5` : `h-0.5 w-full`) })
				})
			}),
			R.jsx(`div`, {
				...i ? {
					role: `region`,
					"aria-label": i
				} : {},
				className: `flex min-h-0 min-w-0 flex-1 flex-col overflow-auto`,
				children: t
			})
		]
	});
}
var ci = L.createContext(null), li = L.createContext(0);
function ui({ label: e, className: t }) {
	let { state: n, index: r } = {
		state: L.useContext(ci),
		index: L.useContext(li)
	}, i = n?.sizes[r] ?? 0, a = i + (n?.sizes[r + 1] ?? 0), o = n?.minSize ?? 0, c = n?.resize, l = n?.orientation !== `vertical`, u = L.useCallback((e) => c?.(r, e / 100), [c, r]), d = L.useCallback(() => n ? n.unitsPerPixel() * 100 : 0, [n]), { separatorProps: f, isDragging: p } = ar({
		value: i * 100,
		minValue: o * 100,
		maxValue: (a - o) * 100,
		onChange: u,
		orientation: l ? `vertical` : `horizontal`,
		defaultValue: n ? (n.defaults[r] ?? i) * 100 : void 0,
		unitsPerPixel: d
	});
	return n ? R.jsx(`div`, {
		...f,
		"aria-label": e,
		"aria-controls": n.paneId(r),
		"data-dragging": p || void 0,
		className: s(`group/splitter relative z-1 flex shrink-0 touch-none items-center justify-center bg-border select-none forced-color-adjust-none forced-colors:bg-[CanvasText]`, l ? `w-px cursor-col-resize` : `h-px cursor-row-resize`, n.stacks && `@max-2xl/split:hidden`, t),
		children: R.jsx(`span`, {
			"aria-hidden": !0,
			className: s(`absolute`, l ? `inset-y-0 -inset-x-2` : `inset-x-0 -inset-y-2`, `flex items-center justify-center`),
			children: R.jsx(`span`, { className: s(`rounded-full bg-transparent transition-colors group-hover/splitter:bg-accent group-focus-visible/splitter:bg-accent group-data-dragging/splitter:bg-accent forced-colors:group-hover/splitter:bg-[Highlight] forced-colors:group-focus-visible/splitter:bg-[Highlight] forced-colors:group-data-dragging/splitter:bg-[Highlight]`, l ? `h-full w-0.5` : `h-0.5 w-full`) })
		})
	}) : null;
}
function di({ id: e, size: t, stacks: n, children: r }) {
	let i = L.useMemo(() => ({ "--sk-split": String(t) }), [t]);
	return R.jsx(`div`, {
		id: e,
		style: i,
		className: s(`flex min-h-0 min-w-0 [flex:var(--sk-split)_1_0%] *:flex-1`, n && `@max-2xl/split:[flex:none]`),
		children: r
	});
}
function q(e) {
	return L.isValidElement(e) && e.type === ui;
}
function ea(e, t) {
	return e && e.length === t ? e : function(e) {
		return Array.from({ length: e }, () => 1 / Math.max(1, e));
	}(t);
}
function ta({ children: e, orientation: t = `horizontal`, defaultSizes: n, sizes: r, onSizesChange: i, minSize: a = .1, stack: o = !0, label: c, className: l }) {
	let u = L.Children.toArray(e), d = u.length - u.filter(q).length, f = L.useMemo(() => ea(n, d), [n, d]), [p, m] = L.useState(void 0), h = L.useMemo(() => ea(r ?? p ?? n, d), [
		r,
		p,
		n,
		d
	]), g = L.useId(), _ = L.useRef(null), [v, y] = L.useState(null), b = o && t === `horizontal`, x = ce(b ? v : null, b), S = L.useCallback((e) => {
		_.current = e, y(e);
	}, []), C = b && x ? {
		tabIndex: 0,
		...c ? {
			role: `region`,
			"aria-label": c
		} : {}
	} : {}, w = L.useCallback((e, t) => {
		let n = (h[e] ?? 0) + (h[e + 1] ?? 0), o = Math.min(n - a, Math.max(a, t)), s = h.map((t, r) => r === e ? o : r === e + 1 ? n - o : t);
		r === void 0 && m(s), i?.(s);
	}, [
		h,
		a,
		r,
		i
	]), T = L.useCallback(() => {
		let e = _.current?.getBoundingClientRect(), n = t === `horizontal` ? e?.width : e?.height;
		return n ? 1 / n : 0;
	}, [t]), E = L.useCallback((e) => `${g}-pane-${e}`, [g]), D = L.useMemo(() => ({
		sizes: h,
		defaults: f,
		minSize: a,
		orientation: t,
		stacks: b,
		paneId: E,
		resize: w,
		unitsPerPixel: T
	}), [
		h,
		f,
		a,
		t,
		b,
		E,
		w,
		T
	]), O = u.map((e, t) => {
		let n = u.slice(0, t);
		if (q(e)) {
			let t = n.filter(q).length;
			return R.jsx(li.Provider, {
				value: t,
				children: e
			}, `s${t}`);
		}
		let r = n.length - n.filter(q).length;
		return R.jsx(di, {
			id: E(r),
			size: h[r] ?? 0,
			stacks: b,
			children: e
		}, `p${r}`);
	});
	return R.jsx(ci.Provider, {
		value: D,
		children: R.jsx(`div`, {
			className: s(`@container/split flex h-full min-h-0 w-full min-w-0`, l),
			children: R.jsx(`div`, {
				ref: S,
				...C,
				className: s(`flex min-h-0 min-w-0 flex-1 focus:outline-none focus-visible:outline-solid focus-visible:[outline-offset:calc(var(--sk-focus-width)*-1)]`, t === `horizontal` ? `flex-row` : `flex-col`, b && `@max-2xl/split:flex-col @max-2xl/split:overflow-y-auto`),
				children: O
			})
		})
	});
}
function na({ label: e, children: t, end: n, className: r, ...i }) {
	let a = y(), o = a !== null && !a.landmarks;
	return R.jsxs(o ? `div` : `footer`, {
		...i,
		role: o ? `group` : void 0,
		"aria-label": e,
		className: s(`flex min-h-7 shrink-0 flex-wrap items-center gap-x-3.5 gap-y-0.5 border-t border-border bg-bar px-3 py-0.5 text-caption text-muted`, r),
		children: [t, n ? R.jsx(`div`, {
			className: `ms-auto flex flex-wrap items-center gap-x-3.5 gap-y-0.5`,
			children: n
		}) : null]
	});
}
var ra = `inline-flex min-h-6 max-w-full items-center gap-1.5 rounded-full border border-border bg-hover px-2.5 text-label font-semibold text-fg [&_svg]:size-3 [&_svg]:shrink-0`;
function J({ children: e, icon: t, tone: n = `neutral`, onPress: r, tip: i, isDisabled: a, container: o, className: l }) {
	let u = t ?? le(n), d = R.jsxs(R.Fragment, { children: [u ? R.jsx(`span`, {
		"aria-hidden": !0,
		className: `inline-flex`,
		children: u
	}) : null, R.jsx(`span`, {
		className: `min-w-0 truncate`,
		children: e
	})] });
	if (!r) return R.jsx(`span`, {
		className: s(ra, ue[n], l),
		children: d
	});
	let f = R.jsx(c, {
		...a === void 0 ? {} : { isDisabled: a },
		onPress: r,
		className: s(ra, ue[n], `transition-colors data-hovered:border-accent data-hovered:text-accent-text data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50`, l),
		children: d
	});
	return i ? R.jsx(S, {
		content: i,
		placement: `top`,
		container: o,
		children: f
	}) : f;
}
var ia = {
	none: `px-3`,
	start: `ps-21 pe-3`,
	end: `ps-3 pe-38`
};
function aa({ brand: e, actions: t, windowControls: n = `none`, isDraggable: r = !1, className: i, children: a, ...o }) {
	let c = y(), l = c && !c.landmarks ? `div` : `header`;
	return R.jsxs(l, {
		...o,
		className: s(`flex min-h-10 shrink-0 flex-wrap items-center gap-x-2.5 gap-y-1 border-b border-border bg-bar py-1 text-body`, ia[n], r && `[-webkit-app-region:drag] [&_a,&_button,&_input,&_[role]]:[-webkit-app-region:no-drag]`, i),
		children: [
			e ? R.jsx(`div`, {
				className: `flex min-w-0 shrink-0 items-center gap-2.5`,
				children: e
			}) : null,
			R.jsx(`div`, {
				className: `flex min-w-0 flex-[1_1_12rem] justify-center`,
				children: a
			}),
			t ? R.jsx(`div`, {
				className: `ms-auto flex shrink-0 items-center gap-0.5`,
				children: t
			}) : null
		]
	});
}
var oa = e({ default: () => as }), Y = {
	href: `/patterns/sidebar/`,
	label: `Sidebar pattern: anatomy, keys and checklist`
}, X = {
	href: `/patterns/sidebar/`,
	label: `Wzorzec panelu bocznego: budowa, klawisze i lista wdrożenia`
}, sa = `text-label font-semibold text-muted uppercase`;
function Z({ className: e, children: t }) {
	let [n, r] = L.useState(null);
	return R.jsx(`div`, {
		ref: r,
		className: e,
		children: t(n)
	});
}
function ca({ app: e = `Tracker` }) {
	return R.jsxs(`span`, {
		className: `flex items-center gap-2.5`,
		children: [R.jsx(m, {
			size: 32,
			tone: `nav`,
			kind: `tracker`
		}), R.jsxs(`span`, {
			className: `text-title font-semibold text-nav-fg`,
			children: [`Skribly `, R.jsx(`span`, {
				className: `text-nav-accent`,
				children: e
			})]
		})]
	});
}
function Q(e) {
	let [t, n] = L.useState(e);
	return {
		route: t,
		navigate: (e) => n(e)
	};
}
function la({ current: e }) {
	return R.jsxs(ct, {
		label: `Workspace`,
		current: e,
		children: [
			R.jsx(T, {
				href: `#dashboard`,
				icon: R.jsx(i, {
					name: `nav.home`,
					tone: `brand`
				}),
				children: `Dashboard`
			}),
			R.jsx(T, {
				href: `#issues`,
				icon: R.jsx(i, { name: `nav.tasks` }),
				children: `My issues`
			}),
			R.jsx(T, {
				href: `#projects`,
				icon: R.jsx(i, { name: `folder.closed` }),
				children: `Projects`
			}),
			R.jsxs(B, {
				label: `Boards`,
				currentLabel: `contains the open page`,
				isCollapsible: !1,
				children: [R.jsx(T, {
					href: `#board-web`,
					icon: R.jsx(i, {
						name: `nav.dashboard`,
						tone: `duo`
					}),
					end: R.jsx(dr, { children: `WEB` }),
					children: `Website relaunch`
				}), R.jsx(T, {
					href: `#board-app`,
					icon: R.jsx(i, {
						name: `nav.dashboard`,
						tone: `duo`
					}),
					end: R.jsx(dr, { children: `APP` }),
					children: `Mobile app with a long project name that wraps`
				})]
			}),
			R.jsxs(B, {
				label: `Admin`,
				currentLabel: `contains the open page`,
				isCollapsible: !1,
				children: [R.jsx(T, {
					href: `#people`,
					icon: R.jsx(i, { name: `user.team` }),
					children: `People`
				}), R.jsx(T, {
					href: `#settings`,
					icon: R.jsx(i, { name: `nav.settings` }),
					children: `Settings`
				})]
			})
		]
	});
}
function ua() {
	let e = E();
	return e ? R.jsxs(`p`, {
		className: `rounded-md border border-border bg-sunken p-3 text-caption text-muted`,
		children: [`${e.isCompact ? `useAppLayout: compact layout. The sidebar opens as a sheet from the menu button.` : `useAppLayout: wide layout. The sidebar stands beside the content.`} `, R.jsx(d, {
			size: `sm`,
			variant: `outline`,
			onPress: () => e.setNavOpen(!0),
			isDisabled: !e.isCompact,
			children: `Open navigation`
		})]
	}) : null;
}
function da() {
	let { route: e, navigate: t } = Q(`#board-web`), [n, r] = L.useState(!1);
	return R.jsx(a, {
		navigate: t,
		children: R.jsx(`div`, {
			className: `h-[32rem] overflow-hidden rounded-lg border border-border`,
			children: R.jsx(w, {
				embedded: !0,
				skipLinkLabel: `Skip to content`,
				skipToNavLabel: `Skip to navigation`,
				sidebar: R.jsx(st, {
					label: `Sidebar`,
					closeLabel: `Close navigation`,
					header: R.jsx(ca, {}),
					footer: R.jsx(ii, {
						name: `Ada Lovelace`,
						description: `Admin`,
						profileHref: `#profile`,
						profileLabel: `Profile`,
						signOut: {
							label: `Sign out`,
							onPress: () => {}
						}
					}),
					children: R.jsx(la, { current: e })
				}),
				topbar: R.jsxs(D, {
					menuLabel: `Open navigation`,
					children: [R.jsxs(d, {
						variant: `outline`,
						className: `mx-auto min-w-0 flex-[1_1_10rem] justify-start text-muted`,
						children: [R.jsx(i, {
							name: `action.search`,
							"aria-hidden": !0,
							className: `size-4`
						}), R.jsx(`span`, {
							className: `truncate`,
							children: `Search issues`
						})]
					}), R.jsxs(`div`, {
						className: `flex items-center gap-1`,
						children: [R.jsx(V, {
							label: `Notifications, 3 new`,
							badge: `3`,
							children: R.jsx(i, {
								name: `nav.notifications`,
								"aria-hidden": !0
							})
						}), R.jsx(V, {
							label: `Dark mode`,
							isSelected: n,
							onChange: r,
							children: n ? R.jsx(i, {
								name: `theme.light`,
								"aria-hidden": !0
							}) : R.jsx(i, {
								name: `theme.dark`,
								"aria-hidden": !0
							})
						})]
					})]
				}),
				children: R.jsxs(j, {
					label: `Content`,
					children: [R.jsx(U, {
						eyebrow: `Board`,
						title: `Website relaunch`,
						description: `Issues grouped by status.`,
						level: 2,
						actions: R.jsx(d, { children: `New issue` })
					}), R.jsx(ua, {})]
				})
			})
		})
	});
}
var eo = {
	en: {
		labels: {
			skipToContent: `Skip to content`,
			skipToNavigation: `Skip to navigation`,
			menu: `Open navigation`,
			appSwitcher: `Switch app`,
			apps: `Skribly apps`,
			search: `Search or run a command`,
			account: `Account`,
			palette: {
				label: `Command palette`,
				searchLabel: `Search commands`,
				listLabel: `Commands`,
				closeLabel: `Close`,
				placeholder: `Search or run a command`,
				emptyLabel: (e) => `Nothing matches “${e}”.`,
				resultsLabel: (e) => `${e} commands`
			},
			rail: {
				rail: `Sections`,
				pin: `Keep the panel open`,
				filterLabel: (e) => `Filter ${e}`,
				filterPlaceholder: `Filter`,
				noMatches: `No page matches.`,
				currentSection: `holds the open page`,
				back: `All sections`,
				backTo: (e) => `Back to ${e}`,
				collapse: `Collapse to the rail`,
				expand: `Expand the panel`,
				close: `Close navigation`
			}
		},
		apps: [
			{
				id: `hub`,
				name: `Skribly Hub`,
				description: `Organisation and tokens`
			},
			{
				id: `tracker`,
				name: `Skribly Tracker`,
				description: `Issues and boards`
			},
			{
				id: `agent`,
				name: `Skribly Agent`,
				description: `Agent sessions`
			}
		],
		sections: {
			inbox: `Inbox`,
			issues: `My issues`,
			waiting: `Waiting`,
			waitingCount: `2 sessions wait for you`,
			boards: `Boards`,
			projects: `Projects`,
			web: `Website relaunch`,
			app: `Mobile app`,
			archive: `Archive`
		},
		pages: {
			"#/issues/142": `WEB-142 Header on narrow screens`,
			"#/settings": `Settings`,
			"#/profile": `Profile`
		},
		commands: {
			actions: `Actions`,
			views: `Views`,
			newIssue: `New issue`,
			goIssues: `Go to my issues`,
			goInbox: `Go to inbox`
		},
		create: `Create`,
		notifications: {
			label: `Notifications, 2 new`,
			title: `Notifications`,
			items: [`An agent is waiting for your answer on WEB-142.`, `Ada assigned WEB-150 to you.`]
		},
		settings: `Settings`,
		account: {
			description: `Admin of Skribly`,
			profile: `Profile`,
			signOut: `Sign out`
		},
		content: `Content`,
		lead: `WEB-142 is a page under My issues, so My issues is marked. Point at Boards for its panel; press [ to dock it. Ctrl+K or Cmd+K searches.`,
		last: (e) => `Last action: ${e}`
	},
	pl: {
		labels: {
			skipToContent: `Przejdź do treści`,
			skipToNavigation: `Przejdź do nawigacji`,
			menu: `Otwórz nawigację`,
			appSwitcher: `Przełącz aplikację`,
			apps: `Aplikacje Skribly`,
			search: `Szukaj albo wykonaj polecenie`,
			account: `Konto`,
			palette: {
				label: `Paleta poleceń`,
				searchLabel: `Szukaj poleceń`,
				listLabel: `Polecenia`,
				closeLabel: `Zamknij`,
				placeholder: `Szukaj albo wykonaj polecenie`,
				emptyLabel: (e) => `Nic nie pasuje do „${e}”.`,
				resultsLabel: (e) => `Polecenia: ${e}`
			},
			rail: {
				rail: `Sekcje`,
				pin: `Zostaw panel otwarty`,
				filterLabel: (e) => `Filtruj: ${e}`,
				filterPlaceholder: `Filtruj`,
				noMatches: `Żadna strona nie pasuje.`,
				currentSection: `zawiera otwartą stronę`,
				back: `Wszystkie sekcje`,
				backTo: (e) => `Wróć do: ${e}`,
				collapse: `Zwiń do paska`,
				expand: `Rozwiń panel`,
				close: `Zamknij nawigację`
			}
		},
		apps: [
			{
				id: `hub`,
				name: `Skribly Hub`,
				description: `Organizacja i tokeny`
			},
			{
				id: `tracker`,
				name: `Skribly Tracker`,
				description: `Zgłoszenia i tablice`
			},
			{
				id: `agent`,
				name: `Skribly Agent`,
				description: `Sesje agentów`
			}
		],
		sections: {
			inbox: `Skrzynka`,
			issues: `Moje zgłoszenia`,
			waiting: `Czeka`,
			waitingCount: `2 sesje czekają na ciebie`,
			boards: `Tablice`,
			projects: `Projekty`,
			web: `Nowa strona`,
			app: `Aplikacja mobilna`,
			archive: `Archiwum`
		},
		pages: {
			"#/issues/142": `WEB-142 Nagłówek na wąskich ekranach`,
			"#/settings": `Ustawienia`,
			"#/profile": `Profil`
		},
		commands: {
			actions: `Działania`,
			views: `Widoki`,
			newIssue: `Nowe zgłoszenie`,
			goIssues: `Przejdź do moich zgłoszeń`,
			goInbox: `Przejdź do skrzynki`
		},
		create: `Utwórz`,
		notifications: {
			label: `Powiadomienia, 2 nowe`,
			title: `Powiadomienia`,
			items: [`Agent czeka na twoją odpowiedź w WEB-142.`, `Ada przypisała ci WEB-150.`]
		},
		settings: `Ustawienia`,
		account: {
			description: `Administratorka Skribly`,
			profile: `Profil`,
			signOut: `Wyloguj się`
		},
		content: `Treść`,
		lead: `WEB-142 to strona pod Moimi zgłoszeniami, więc to one są oznaczone. Najedź na Tablice, aby zobaczyć ich panel; [ go przypina. Ctrl+K albo Cmd+K otwiera wyszukiwanie.`,
		last: (e) => `Ostatnie działanie: ${e}`
	}
}, to = {
	hub: R.jsx(m, {
		kind: `hub`,
		size: 24
	}),
	tracker: R.jsx(m, {
		kind: `tracker`,
		size: 24
	}),
	agent: R.jsx(m, {
		kind: `agent`,
		size: 24
	})
};
function no() {
	let e = eo[L.useContext(u) === `pl` ? `pl` : `en`], [t, n] = L.useState(`#/issues/142`), [r, a] = L.useState(``), o = e.sections, s = [
		{
			id: `inbox`,
			label: o.inbox,
			icon: R.jsx(i, { name: `nav.inbox` }),
			href: `#/inbox`
		},
		{
			id: `issues`,
			label: o.issues,
			icon: R.jsx(i, { name: `nav.tasks` }),
			href: `#/issues`
		},
		{
			id: `waiting`,
			label: o.waiting,
			icon: R.jsx(i, { name: `app.agent` }),
			href: `#/waiting`,
			count: 2,
			countLabel: o.waitingCount
		},
		{
			id: `boards`,
			label: o.boards,
			icon: R.jsx(i, { name: `nav.dashboard` }),
			groups: [{
				label: o.projects,
				links: [{
					href: `#/boards/web`,
					label: o.web,
					icon: R.jsx(i, { name: `folder.closed` })
				}, {
					href: `#/boards/app`,
					label: o.app,
					icon: R.jsx(i, { name: `folder.closed` })
				}]
			}, { links: [{
				href: `#/boards/archive`,
				label: o.archive
			}] }]
		}
	], c = {
		"#/inbox": o.inbox,
		"#/issues": o.issues,
		"#/waiting": o.waiting,
		"#/boards/web": o.web,
		"#/boards/app": o.app,
		"#/boards/archive": o.archive,
		...e.pages
	};
	return R.jsx(`div`, {
		className: `h-[34rem] overflow-hidden rounded-lg border border-border`,
		children: R.jsx(rr, {
			embedded: !0,
			labels: e.labels,
			navigate: n,
			apps: e.apps.map((e) => ({
				...e,
				href: `#/${e.id}`,
				icon: to[e.id]
			})),
			currentAppId: `tracker`,
			sections: s,
			current: t,
			rail: { storageKey: null },
			commands: [
				{
					id: `new`,
					label: e.commands.newIssue,
					group: e.commands.actions,
					onAction: () => a(e.commands.newIssue)
				},
				{
					id: `issues`,
					label: e.commands.goIssues,
					group: e.commands.views,
					onAction: () => n(`#/issues`)
				},
				{
					id: `inbox`,
					label: e.commands.goInbox,
					group: e.commands.views,
					onAction: () => n(`#/inbox`)
				}
			],
			searchShortcut: `Ctrl K`,
			create: {
				label: e.create,
				onPress: () => a(e.create)
			},
			notifications: {
				label: e.notifications.label,
				title: e.notifications.title,
				badge: 2,
				content: R.jsx(`ul`, {
					className: `m-0 flex list-none flex-col gap-2 p-0 text-body`,
					children: e.notifications.items.map((e) => R.jsx(`li`, { children: e }, e))
				})
			},
			settings: {
				label: e.settings,
				href: `#/settings`
			},
			account: {
				name: `Maria Konstancja Wiśniewska-Grzegorzewska`,
				description: e.account.description,
				links: [{
					href: `#/profile`,
					label: e.account.profile,
					icon: R.jsx(i, { name: `user.account` })
				}],
				actions: [{
					id: `sign-out`,
					label: e.account.signOut,
					icon: R.jsx(i, { name: `user.sign-out` }),
					onPress: () => a(e.account.signOut)
				}]
			},
			children: R.jsxs(j, {
				label: e.content,
				children: [R.jsx(U, {
					title: c[t] ?? t,
					description: e.lead,
					level: 2
				}), r ? R.jsx(`p`, {
					className: `text-body text-muted`,
					children: e.last(r)
				}) : null]
			})
		})
	});
}
function ro({ close: e }) {
	let t = E()?.isCompact ?? !1, n = L.useRef(!1);
	return L.useEffect(() => {
		t && !n.current && (n.current = !0, e());
	}, [t, e]), null;
}
function io() {
	let [e, t] = L.useState(`agents`), [n, r] = L.useState(!0), a = L.useCallback(() => r(!1), []), [o, s] = L.useState(`auto`), c = {
		day: `night`,
		night: `auto`,
		auto: `day`
	};
	return R.jsx(`div`, {
		className: `h-[32rem] overflow-hidden rounded-lg border border-border`,
		children: R.jsxs(w, {
			embedded: !0,
			skipLinkLabel: `Skip to content`,
			titlebar: R.jsx(aa, {
				brand: R.jsxs(R.Fragment, { children: [R.jsx(m, {
					size: 22,
					kind: `agent`
				}), R.jsxs(`span`, {
					className: `font-bold`,
					children: [`Skribly `, R.jsx(`span`, {
						className: `font-medium text-muted`,
						children: `Agent`
					})]
				})] }),
				actions: R.jsx(V, {
					label: `Agent panel`,
					isSelected: n,
					onChange: r,
					children: R.jsx(i, {
						name: `layout.panel`,
						"aria-hidden": !0
					})
				}),
				children: R.jsxs(d, {
					variant: `outline`,
					size: `sm`,
					className: `w-full max-w-sm justify-start text-muted`,
					children: [
						R.jsx(i, {
							name: `action.search`,
							"aria-hidden": !0,
							className: `size-3.5`
						}),
						R.jsx(`span`, {
							className: `truncate`,
							children: `Search or run`
						}),
						R.jsx(f, {
							className: `ms-auto`,
							children: `⌘K`
						})
					]
				})
			}),
			activityBar: R.jsxs(de, {
				label: `Views`,
				footer: R.jsx(z, {
					label: `Settings`,
					isCurrent: e === `settings`,
					onPress: () => t(`settings`),
					children: R.jsx(i, {
						name: `nav.settings`,
						"aria-hidden": !0
					})
				}),
				children: [
					R.jsx(z, {
						label: `Home`,
						shortcut: `⌘1`,
						isCurrent: e === `home`,
						onPress: () => t(`home`),
						children: R.jsx(i, {
							name: `nav.dashboard`,
							"aria-hidden": !0
						})
					}),
					R.jsx(z, {
						label: `Agents`,
						tip: `Terminals and chats with agents`,
						shortcut: `⌘2`,
						badge: 2,
						badgeTone: `warn`,
						badgeLabel: `2 waiting for you`,
						isCurrent: e === `agents`,
						onPress: () => t(`agents`),
						children: R.jsx(i, {
							name: `agent.bot`,
							"aria-hidden": !0
						})
					}),
					R.jsx(z, {
						label: `Code`,
						shortcut: `⌘3`,
						isCurrent: e === `code`,
						onPress: () => t(`code`),
						children: R.jsx(i, {
							name: `code.source`,
							"aria-hidden": !0
						})
					})
				]
			}),
			statusBar: R.jsxs(na, {
				label: `Status`,
				end: R.jsx(J, {
					icon: o === `night` ? R.jsx(i, { name: `theme.dark` }) : R.jsx(i, { name: `theme.light` }),
					tip: `Switch: day, night, system`,
					onPress: () => s(c[o]),
					children: o === `auto` ? `Auto` : o === `day` ? `Day` : `Night`
				}),
				children: [R.jsx(I, {
					icon: R.jsx(i, { name: `vcs.branch` }),
					children: `main`
				}), R.jsx(I, {
					icon: R.jsx(i, { name: `status.current` }),
					children: `1 working · 2 waiting`
				})]
			}),
			children: [
				R.jsx(ro, { close: a }),
				R.jsx(j, {
					label: `Content`,
					width: `full`,
					children: R.jsx(U, {
						title: `Agents`,
						description: `Sessions in this project.`,
						level: 2
					})
				}),
				R.jsx(ur, {
					label: `Agent panel`,
					closeLabel: `Close the agent panel`,
					onClose: a,
					isOpen: n,
					resizeLabel: `Resize the agent panel`,
					defaultWidth: 320,
					children: R.jsx(`p`, {
						className: `p-3 text-body text-muted`,
						children: `Ask the agent about this project.`
					})
				})
			]
		})
	});
}
function ao() {
	let { route: e, navigate: t } = Q(`#settings`);
	return R.jsx(a, {
		navigate: t,
		children: R.jsx(`div`, {
			className: `max-w-72 rounded-lg bg-nav`,
			children: R.jsx(la, { current: e })
		})
	});
}
function oo() {
	return R.jsx(`div`, {
		className: `max-w-72 rounded-lg bg-nav p-3 [--sk-icon-accent:var(--sk-nav-accent)] [--sk-icon-soft:color-mix(in_srgb,var(--sk-nav-accent)_16%,transparent)]`,
		children: R.jsx(`nav`, {
			"aria-label": `Examples`,
			children: R.jsxs(`ul`, {
				className: `flex flex-col gap-0.5`,
				children: [
					R.jsx(T, {
						href: `#a`,
						icon: R.jsx(i, {
							name: `nav.home`,
							tone: `brand`
						}),
						isCurrent: !0,
						children: `Current page`
					}),
					R.jsx(T, {
						href: `#b`,
						icon: R.jsx(i, {
							name: `file.document`,
							tone: `duo`
						}),
						children: `Another page`
					}),
					R.jsx(T, {
						href: `#c`,
						icon: R.jsx(i, { name: `folder.closed` }),
						end: R.jsx(dr, { children: `KEY` }),
						children: `With a key at the end and a label long enough to wrap`
					}),
					R.jsx(T, {
						href: `#d`,
						icon: R.jsx(i, { name: `nav.settings` }),
						isDisabled: !0,
						children: `Disabled`
					})
				]
			})
		})
	});
}
function so() {
	return R.jsx(`div`, {
		className: `max-w-72 rounded-lg bg-nav`,
		children: R.jsxs(ct, {
			label: `Groups`,
			current: `#reports`,
			children: [
				R.jsxs(B, {
					label: `Holds the open page`,
					currentLabel: `contains the open page`,
					isCollapsible: !1,
					children: [R.jsx(T, {
						href: `#overview`,
						children: `Overview`
					}), R.jsx(T, {
						href: `#reports`,
						children: `Reports`
					})]
				}),
				R.jsx(B, {
					label: `Another group`,
					isCollapsible: !1,
					children: R.jsx(T, {
						href: `#members`,
						children: `Members`
					})
				}),
				R.jsx(B, {
					label: `Help`,
					isCollapsible: !1,
					children: R.jsx(T, {
						href: `#help`,
						children: `Help`
					})
				})
			]
		})
	});
}
var co = {
	en: {
		rail: `Sections`,
		pin: `Keep the panel open`,
		collapse: `Collapse to the rail`,
		expand: `Expand the panel`,
		filter: (e) => `Filter ${e}`,
		filterPlaceholder: `Filter`,
		noMatches: `No page matches.`,
		currentSection: `holds the open page`,
		back: `All sections`,
		backTo: (e) => `Back to ${e}`,
		close: `Close navigation`,
		menu: `Open navigation`,
		skip: `Skip to content`,
		skipNav: `Skip to navigation`,
		site: `Site: Skribly`,
		sites: [
			`Skribly`,
			`Docs`,
			`Newsletter`
		],
		theme: `Theme`,
		themes: {
			light: `Light`,
			dark: `Dark`,
			contrast: `High contrast`
		},
		account: `Account: Ada Lovelace`,
		profile: `Profile`,
		signOut: `Sign out`,
		content: `Content`,
		tabs: `Page sections`,
		tabNames: [
			`Overview`,
			`Activity`,
			`Settings`
		],
		lead: `The rail is compact. Point at Delivery: its panel opens to the side; point at Releases and its pages open one level further to the side, lined up with the row. The pin docks the panel beside the content. Narrow the window for the phone drawer, where each level is a screen.`,
		phone: ` on a phone`,
		sections: {
			home: `Home`,
			content: `Content`,
			delivery: `Delivery`,
			marketing: `Marketing`,
			insights: `Insights`,
			support: `Support`,
			settings: `Settings`
		},
		groups: {
			plan: `Plan`,
			discussion: `Discussion`,
			build: `Build`,
			ship: `Versions`,
			grow: `Grow`,
			read: `Reports`,
			team: `Team`,
			workspace: `Workspace`
		},
		links: {
			projects: `Projects`,
			boards: `Boards`,
			labels: `Labels`,
			issues: `Issues`,
			documents: `Documents`,
			comments: `Comments`,
			pipelines: `Pipelines`,
			runs: `Runs`,
			schedules: `Schedules`,
			releases: `Releases`,
			changelogs: `Changelogs`,
			environments: `Environments`,
			tags: `Tags`,
			repositories: `Repositories`,
			newsletter: `Newsletter`,
			announcements: `Announcements`,
			search: `Search engines`,
			overview: `Overview`,
			traffic: `Traffic`,
			reports: `Saved reports`,
			tickets: `Tickets`,
			assistant: `Assistant`,
			workspace: `Workspace`,
			languages: `Languages`,
			tokens: `Tokens`,
			members: `Members`,
			roles: `Roles`,
			integrations: `Integrations`
		},
		counts: {
			comments: `4 new`,
			pipelines: `12 to review`,
			delivery: `12 runs to review`,
			tickets: `3 open`,
			support: `3 open tickets`
		}
	},
	pl: {
		rail: `Sekcje`,
		pin: `Zostaw panel otwarty`,
		collapse: `Zwiń do paska`,
		expand: `Rozwiń panel`,
		filter: (e) => `Filtruj: ${e}`,
		filterPlaceholder: `Filtruj`,
		noMatches: `Żadna strona nie pasuje.`,
		currentSection: `zawiera otwartą stronę`,
		back: `Wszystkie sekcje`,
		backTo: (e) => `Wróć do: ${e}`,
		close: `Zamknij nawigację`,
		menu: `Otwórz nawigację`,
		skip: `Przejdź do treści`,
		skipNav: `Przejdź do nawigacji`,
		site: `Witryna: Skribly`,
		sites: [
			`Skribly`,
			`Dokumentacja`,
			`Newsletter`
		],
		theme: `Motyw`,
		themes: {
			light: `Dzień`,
			dark: `Noc`,
			contrast: `Wysoki kontrast`
		},
		account: `Konto: Ada Lovelace`,
		profile: `Profil`,
		signOut: `Wyloguj się`,
		content: `Treść`,
		tabs: `Części strony`,
		tabNames: [
			`Przegląd`,
			`Aktywność`,
			`Ustawienia`
		],
		lead: `Pasek jest wąski. Najedź na Wdrożenia: ich panel otwiera się z boku; najedź na Wydania, a ich strony otworzą się o poziom dalej w bok, na wysokości wiersza. Pinezka przypina panel obok treści. Zwęż okno, aby zobaczyć szufladę na telefonie, w której każdy poziom jest ekranem.`,
		phone: ` na telefonie`,
		sections: {
			home: `Start`,
			content: `Treści`,
			delivery: `Wdrożenia`,
			marketing: `Marketing`,
			insights: `Statystyki`,
			support: `Pomoc`,
			settings: `Ustawienia`
		},
		groups: {
			plan: `Planowanie`,
			discussion: `Dyskusja`,
			build: `Budowanie`,
			ship: `Wersje`,
			grow: `Zasięg`,
			read: `Raporty`,
			team: `Zespół`,
			workspace: `Przestrzeń`
		},
		links: {
			projects: `Projekty`,
			boards: `Tablice`,
			labels: `Etykiety`,
			issues: `Zgłoszenia`,
			documents: `Dokumenty`,
			comments: `Komentarze`,
			pipelines: `Potoki`,
			runs: `Uruchomienia`,
			schedules: `Harmonogramy`,
			releases: `Wydania`,
			changelogs: `Listy zmian`,
			environments: `Środowiska`,
			tags: `Tagi`,
			repositories: `Repozytoria`,
			newsletter: `Newsletter`,
			announcements: `Ogłoszenia`,
			search: `Wyszukiwarki`,
			overview: `Przegląd`,
			traffic: `Ruch`,
			reports: `Zapisane raporty`,
			tickets: `Prośby o pomoc`,
			assistant: `Asystent`,
			workspace: `Przestrzeń`,
			languages: `Języki`,
			tokens: `Tokeny`,
			members: `Członkowie`,
			roles: `Role`,
			integrations: `Integracje`
		},
		counts: {
			comments: `4 nowe`,
			pipelines: `12 do przejrzenia`,
			delivery: `12 uruchomień do przejrzenia`,
			tickets: `3 otwarte`,
			support: `3 otwarte prośby`
		}
	}
};
function lo(e) {
	return e.flatMap((e) => [e, ...lo(e.children ?? [])]);
}
var uo = `inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-muted outline-none data-hovered:bg-hover data-hovered:text-fg data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`;
function $({ desktop: e, phone: t }) {
	let n = co[L.useContext(u) === `pl` ? `pl` : `en`], { route: r, navigate: a } = Q(`#/delivery/releases/changelogs`), [o, l] = L.useState(void 0), [d, f] = L.useState(`overview`), v = (e) => e.startsWith(`#tab-`) ? f(e.slice(5)) : a(e), y = function(e) {
		let t = e.links;
		return [
			{
				id: `home`,
				label: e.sections.home,
				icon: R.jsx(i, { name: `nav.home` }),
				href: `#/home`
			},
			{
				id: `content`,
				label: e.sections.content,
				icon: R.jsx(i, { name: `file.document` }),
				groups: [{
					label: e.groups.plan,
					links: [
						{
							href: `#/content/projects`,
							label: t.projects,
							icon: R.jsx(i, { name: `vcs.repository` }),
							children: [{
								href: `#/content/projects/boards`,
								label: t.boards,
								icon: R.jsx(i, { name: `nav.board` })
							}, {
								href: `#/content/projects/labels`,
								label: t.labels,
								icon: R.jsx(i, { name: `vcs.tag` })
							}]
						},
						{
							href: `#/content/issues`,
							label: t.issues,
							icon: R.jsx(i, { name: `issue.bug` })
						},
						{
							href: `#/content/documents`,
							label: t.documents,
							icon: R.jsx(i, { name: `file.document` })
						}
					]
				}, {
					label: e.groups.discussion,
					links: [{
						href: `#/content/comments`,
						label: t.comments,
						icon: R.jsx(i, { name: `nav.inbox` }),
						count: 4,
						countLabel: e.counts.comments
					}]
				}]
			},
			{
				id: `delivery`,
				label: e.sections.delivery,
				icon: R.jsx(i, { name: `ops.container` }),
				count: 12,
				countLabel: e.counts.delivery,
				groups: [{
					label: e.groups.build,
					links: [{
						href: `#/delivery/pipelines`,
						label: t.pipelines,
						icon: R.jsx(i, { name: `vcs.branch` }),
						count: 12,
						countLabel: e.counts.pipelines,
						children: [{
							href: `#/delivery/pipelines/runs`,
							label: t.runs,
							icon: R.jsx(i, { name: `action.refresh` })
						}, {
							href: `#/delivery/pipelines/schedules`,
							label: t.schedules,
							icon: R.jsx(i, { name: `time.calendar` })
						}]
					}]
				}, {
					label: e.groups.ship,
					links: [{
						href: `#/delivery/releases`,
						label: t.releases,
						icon: R.jsx(i, { name: `ops.deploy` }),
						children: [
							{
								href: `#/delivery/releases/changelogs`,
								label: t.changelogs,
								icon: R.jsx(i, { name: `layout.list` })
							},
							{
								href: `#/delivery/releases/environments`,
								label: t.environments,
								icon: R.jsx(i, { name: `ops.container` })
							},
							{
								href: `#/delivery/releases/tags`,
								label: t.tags,
								icon: R.jsx(i, { name: `content.hash` })
							}
						]
					}, {
						href: `#/delivery/repositories`,
						label: t.repositories,
						icon: R.jsx(i, { name: `vcs.repository` })
					}]
				}]
			},
			{
				id: `marketing`,
				label: e.sections.marketing,
				icon: R.jsx(i, { name: `ai.sparkles` }),
				groups: [{
					label: e.groups.grow,
					links: [
						{
							href: `#/marketing/newsletter`,
							label: t.newsletter,
							icon: R.jsx(i, { name: `nav.notifications` })
						},
						{
							href: `#/marketing/announcements`,
							label: t.announcements,
							icon: R.jsx(i, { name: `ai.sparkles` })
						},
						{
							href: `#/marketing/search`,
							label: t.search,
							icon: R.jsx(i, { name: `action.search` }),
							keywords: [`seo`]
						}
					]
				}]
			},
			{
				id: `insights`,
				label: e.sections.insights,
				icon: R.jsx(i, { name: `nav.dashboard` }),
				groups: [{
					label: e.groups.read,
					links: [
						{
							href: `#/insights/overview`,
							label: t.overview,
							icon: R.jsx(i, { name: `nav.dashboard` })
						},
						{
							href: `#/insights/traffic`,
							label: t.traffic,
							icon: R.jsx(i, { name: `vcs.branch` })
						},
						{
							href: `#/insights/reports`,
							label: t.reports,
							icon: R.jsx(i, { name: `time.clock` })
						}
					]
				}]
			},
			{
				id: `support`,
				label: e.sections.support,
				icon: R.jsx(i, { name: `status.help` }),
				count: 3,
				countLabel: e.counts.support,
				groups: [{ links: [{
					href: `#/support/tickets`,
					label: t.tickets,
					icon: R.jsx(i, { name: `nav.inbox` }),
					count: 3,
					countLabel: e.counts.tickets
				}, {
					href: `#/support/assistant`,
					label: t.assistant,
					icon: R.jsx(i, { name: `agent.bot` })
				}] }]
			},
			{
				id: `settings`,
				label: e.sections.settings,
				icon: R.jsx(i, { name: `nav.settings` }),
				groups: [{
					label: e.groups.workspace,
					links: [{
						href: `#/settings/workspace`,
						label: t.workspace,
						icon: R.jsx(i, { name: `nav.web` }),
						children: [{
							href: `#/settings/workspace/languages`,
							label: t.languages,
							icon: R.jsx(i, { name: `nav.languages` })
						}, {
							href: `#/settings/workspace/tokens`,
							label: t.tokens,
							icon: R.jsx(i, { name: `nav.tokens` })
						}]
					}, {
						href: `#/settings/integrations`,
						label: t.integrations,
						icon: R.jsx(i, { name: `ops.integration` })
					}]
				}, {
					label: e.groups.team,
					links: [{
						href: `#/settings/members`,
						label: t.members,
						icon: R.jsx(i, { name: `user.team` }),
						children: [{
							href: `#/settings/members/roles`,
							label: t.roles,
							icon: R.jsx(i, { name: `user.roles` })
						}]
					}]
				}]
			}
		];
	}(n), b = {
		rail: n.rail,
		pin: n.pin,
		filterLabel: n.filter,
		filterPlaceholder: n.filterPlaceholder,
		noMatches: n.noMatches,
		currentSection: n.currentSection,
		back: n.back,
		backTo: n.backTo,
		collapse: n.collapse,
		expand: n.expand,
		close: n.close
	}, x = t ? n.phone : ``, S = y.flatMap((e) => [...e.href ? [{
		href: e.href,
		label: e.label
	}] : [], ...lo((e.groups ?? []).flatMap((e) => e.links))]).find((e) => e.href === r)?.label ?? n.sections.home;
	return R.jsx(M, {
		navigate: v,
		children: R.jsx(Z, {
			className: s(`relative h-[min(46rem,calc(100dvh-7rem))] overflow-hidden rounded-lg border border-border`, t && `w-[24rem] max-w-full`),
			children: (a) => R.jsxs(`div`, {
				"data-theme": o,
				className: `h-full`,
				children: [e === `mac` ? R.jsxs(`div`, {
					"aria-hidden": !0,
					className: `pointer-events-none absolute start-[0.875rem] top-5 z-50 flex gap-2`,
					children: [
						R.jsx(`span`, { className: `size-3 rounded-full bg-border-strong` }),
						R.jsx(`span`, { className: `size-3 rounded-full bg-border-strong` }),
						R.jsx(`span`, { className: `size-3 rounded-full bg-border-strong` })
					]
				}) : null, R.jsx(w, {
					embedded: !0,
					skipLinkLabel: n.skip,
					skipToNavLabel: n.skipNav,
					sidebar: R.jsx(k, {
						sections: y,
						current: r,
						labels: t ? {
							...b,
							rail: `${b.rail}${x}`
						} : b,
						storageKey: null,
						container: a,
						desktop: e,
						top: R.jsx(g, {
							container: a,
							placement: `end top`,
							trigger: R.jsx(c, {
								"aria-label": n.site,
								className: uo,
								children: R.jsx(m, {
									size: 28,
									kind: `tracker`
								})
							}),
							children: n.sites.map((e) => R.jsx(_, {
								id: e,
								children: e
							}, e))
						}),
						bottom: R.jsxs(R.Fragment, { children: [R.jsxs(g, {
							container: a,
							placement: `end bottom`,
							onAction: (e) => l(e),
							trigger: R.jsx(c, {
								"aria-label": n.theme,
								className: uo,
								children: o === `light` ? R.jsx(i, {
									name: `theme.light`,
									"aria-hidden": !0,
									className: `size-5`
								}) : R.jsx(i, {
									name: `theme.dark`,
									"aria-hidden": !0,
									className: `size-5`
								})
							}),
							children: [
								R.jsx(_, {
									id: `light`,
									icon: R.jsx(i, {
										name: `theme.light`,
										size: 16
									}),
									children: n.themes.light
								}),
								R.jsx(_, {
									id: `dark`,
									icon: R.jsx(i, {
										name: `theme.dark`,
										size: 16
									}),
									children: n.themes.dark
								}),
								R.jsx(_, {
									id: `contrast`,
									icon: R.jsx(i, {
										name: `status.current`,
										size: 16
									}),
									children: n.themes.contrast
								})
							]
						}), R.jsxs(g, {
							container: a,
							placement: `end bottom`,
							trigger: R.jsxs(c, {
								className: uo,
								children: [R.jsx(p, {
									name: `Ada Lovelace`,
									size: `sm`,
									decorative: !0
								}), R.jsx(`span`, {
									className: `sr-only`,
									children: n.account
								})]
							}),
							children: [R.jsx(_, {
								id: `profile`,
								icon: R.jsx(i, {
									name: `user.account`,
									size: 16
								}),
								children: n.profile
							}), R.jsx(_, {
								id: `out`,
								icon: R.jsx(i, {
									name: `user.sign-out`,
									size: 16
								}),
								children: n.signOut
							})]
						})] })
					}),
					topbar: R.jsx(D, { menuLabel: n.menu }),
					children: R.jsxs(j, {
						label: `${n.content}${x}`,
						children: [
							R.jsx(U, {
								title: S,
								description: n.lead,
								level: 2
							}),
							R.jsx(h, {
								label: `${n.tabs}${x}`,
								currentId: d,
								className: `mt-4`,
								items: [
									`overview`,
									`activity`,
									`settings`
								].map((e, t) => ({
									id: e,
									href: `#tab-${e}`,
									label: n.tabNames[t] ?? e
								}))
							}),
							R.jsx(`p`, {
								className: `mt-4 text-body text-muted`,
								children: R.jsx(`code`, { children: r })
							})
						]
					})
				})]
			})
		})
	});
}
function es() {
	let { route: e, navigate: t } = Q(`#issues`);
	return R.jsx(a, {
		navigate: t,
		children: R.jsx(`div`, {
			className: `h-[28rem] overflow-hidden rounded-lg border border-border`,
			children: R.jsx(w, {
				embedded: !0,
				skipLinkLabel: `Skip to content`,
				sidebar: R.jsx(st, {
					label: `Sidebar`,
					closeLabel: `Close navigation`,
					header: R.jsx(ca, {}),
					footer: R.jsx(ii, {
						name: `Ada Lovelace`,
						description: `Admin`
					}),
					children: R.jsx(la, { current: e })
				}),
				topbar: R.jsx(D, { menuLabel: `Open navigation` }),
				children: R.jsx(j, {
					label: `Content`,
					children: R.jsx(`p`, {
						className: `text-body text-muted`,
						children: `Narrow the window: the sidebar becomes a sheet behind the menu button.`
					})
				})
			})
		})
	});
}
var ts = {
	en: {
		label: `Resize the form`,
		form: `Form`,
		preview: `Preview`,
		title: `Title`,
		titleValue: `Opening hours`,
		body: `Open from Monday to Friday, 9:00 to 17:00.`,
		value: (e) => `Form ${e}% of the width`,
		note: `Drag the line or focus it: arrows move it by 1%, Page Up and Page Down jump to a third, a half and two thirds, Enter folds the form away, a double click resets. The width is kept for this page.`
	},
	pl: {
		label: `Zmień szerokość formularza`,
		form: `Formularz`,
		preview: `Podgląd`,
		title: `Tytuł`,
		titleValue: `Godziny otwarcia`,
		body: `Czynne od poniedziałku do piątku, od 9:00 do 17:00.`,
		value: (e) => `Formularz ${e}% szerokości`,
		note: `Przeciągnij linię albo ustaw na niej fokus: strzałki przesuwają o 1%, Page Up i Page Down skaczą do jednej trzeciej, połowy i dwóch trzecich, Enter zwija formularz, podwójne kliknięcie przywraca. Szerokość zostaje zapamiętana dla tej strony.`
	}
};
function ns() {
	let e = ts[L.useContext(u) === `pl` ? `pl` : `en`], [t, n] = L.useState(e.titleValue), r = L.useId();
	return R.jsxs(`div`, {
		className: `flex flex-col gap-2`,
		children: [R.jsx(`p`, {
			className: `text-caption text-muted`,
			children: e.note
		}), R.jsx(`div`, {
			className: `h-64 overflow-hidden rounded-lg border border-border`,
			children: R.jsx(si, {
				label: e.label,
				startLabel: e.form,
				endLabel: e.preview,
				defaultSize: 40,
				minSize: 20,
				maxSize: 80,
				snapPoints: [
					33,
					50,
					66
				],
				storageKey: `sk-gallery:split-pane`,
				valueText: e.value,
				start: R.jsxs(`div`, {
					className: `flex flex-col gap-1 p-3`,
					children: [R.jsx(`label`, {
						htmlFor: r,
						className: `text-caption font-medium text-fg`,
						children: e.title
					}), R.jsx(`input`, {
						id: r,
						value: t,
						onChange: (e) => n(e.target.value),
						className: `h-control-md rounded-md border border-border-strong bg-input px-2 text-body text-fg`
					})]
				}),
				end: R.jsxs(`div`, {
					className: `flex flex-col gap-1 bg-sunken p-3`,
					children: [R.jsx(`p`, {
						className: `text-title font-semibold text-fg`,
						children: t
					}), R.jsx(`p`, {
						className: `text-body text-muted`,
						children: e.body
					})]
				})
			})
		})]
	});
}
function rs() {
	let [e, t] = L.useState([.3, .7]);
	return R.jsxs(`div`, {
		className: `flex flex-col gap-2`,
		children: [R.jsx(`div`, {
			className: `h-64 overflow-hidden rounded-lg border border-border`,
			children: R.jsxs(ta, {
				sizes: e,
				onSizesChange: t,
				label: `Files and preview`,
				children: [
					R.jsxs(W, {
						variant: `side`,
						children: [R.jsx(G, {
							title: `Files`,
							icon: R.jsx(i, { name: `folder.closed` })
						}), R.jsx(`ul`, {
							className: `p-2 text-body`,
							children: [
								`README.md`,
								`package.json`,
								`src`,
								`tokens`,
								`test`
							].map((e) => R.jsx(`li`, {
								className: `rounded-sm px-2 py-1`,
								children: e
							}, e))
						})]
					}),
					R.jsx(ui, { label: `Resize the file list` }),
					R.jsxs(W, { children: [R.jsx(G, { title: `Preview` }), R.jsx(`p`, {
						className: `p-3 text-body text-muted`,
						children: `Drag the line, or focus it and use the arrow keys.`
					})] })
				]
			})
		}), R.jsx(`p`, {
			className: `text-caption text-muted`,
			children: `File list: ${Math.round((e[0] ?? 0) * 100)}%`
		})]
	});
}
function is() {
	let [e, t] = L.useState(140), n = L.useId();
	return R.jsxs(`div`, {
		className: `flex h-72 flex-col overflow-hidden rounded-lg border border-border`,
		children: [R.jsx(`div`, {
			className: `min-h-0 flex-1 p-3 text-body text-muted`,
			children: `Editor`
		}), R.jsxs(`section`, {
			id: n,
			"aria-label": `Terminal`,
			className: `relative flex flex-col border-t border-border bg-sunken`,
			style: { height: e },
			children: [
				R.jsx(sr, {
					label: `Resize the terminal`,
					value: e,
					onChange: t,
					minValue: 80,
					maxValue: 220,
					defaultValue: 140,
					edge: `top`,
					controls: n
				}),
				R.jsx(G, {
					title: `Terminal`,
					icon: R.jsx(i, { name: `code.terminal-window` })
				}),
				R.jsx(`p`, {
					className: `p-3 font-mono text-caption`,
					children: `$ npm test`
				})
			]
		})]
	});
}
var as = {
	title: `Shell`,
	status: `stable`,
	description: `The frame around every Skribly screen: the web layout with a dark sidebar and a top bar, the desktop layout with a title bar, an activity bar, a status bar and a dock, and split panes. It measures its own width, so it reflows the same in a narrow window, at 400% zoom and in a preview, and its sheets hold focus on small screens.`,
	pl: {
		title: `Powłoka`,
		description: `Rama wokół każdego ekranu Skribly: układ webowy z ciemnym panelem bocznym i górnym paskiem, układ desktopowy z paskiem tytułu, paskiem aktywności, paskiem stanu i dokiem oraz podzielone panele. Mierzy własną szerokość, więc układa się tak samo w wąskim oknie, przy powiększeniu 400% i w podglądzie, a jej arkusze trzymają fokus na małych ekranach.`
	},
	demos: [
		{
			name: `AppShell`,
			components: [`AppShell`],
			description: `The one shell of the Skribly apps: the standard SidebarRail the full height of the page, and beside it a top bar with the menu button for phones, the app switcher, search that opens the CommandPalette, Create, a notifications slot for the Inbox, settings and the account. Pick it for every signed-in screen; an app needs nothing else for the rail. The navigate prop plugs the router, so the links move as client navigations, and the open page is marked by activeHref, so a page under a link (WEB-142 under My issues) marks that link. Every word is a prop. The earlier shape with forYou and recent still renders the compact Sidebar and is deprecated.`,
			usage: `<AppShell
  labels={{ …, menu: 'Open navigation', rail: railLabels }}
  apps={registryApps}
  currentAppId="tracker"
  sections={sections}
  current={pathname}
  navigate={router.push}
  commands={commands}
  create={{ label: 'Create', onPress: openCreate }}
  notifications={{ label: 'Notifications, 2 new', title: 'Notifications', badge: 2, content: <Inbox compact … /> }}
  settings={{ label: 'Settings', href: '/settings' }}
  account={{ name, links: [{ href: '/profile', label: 'Profile' }], actions: [{ id: 'out', label: 'Sign out', onPress: signOut }] }}
  rail={{ top: <Logo kind="tracker" size={28} /> }}
>
  <MainContent>…</MainContent>
</AppShell>`,
			accessibility: `Tab goes through the skip links, the rail buttons, the open panel, then the top bar (app switcher, search, Create, notifications, settings, account) and the page. The rail keeps its own keys: arrows, Home and End along it, Enter, Space or the right arrow into a panel, the left arrow or Escape back, and [ to dock or fold the panel. Below 48rem the rail hides and the menu button opens the modal drawer whose levels are screens. Search, Ctrl+K and Cmd+K open the command palette; Escape closes it and focus returns to where it was. The current app carries aria-current and a check mark, and the open page aria-current="page" and a filled pill, never colour alone. Every control is at least 44px on touch, and the shell holds at 320px with no sideways scroll.`,
			pl: {
				description: `Jedna powłoka aplikacji Skribly: standardowy SidebarRail na całą wysokość strony, a obok niego górny pasek z przyciskiem menu na telefony, przełącznikiem aplikacji, wyszukiwaniem, które otwiera CommandPalette, Create, miejscem na powiadomienia dla Inbox, ustawieniami i kontem. Wybierz ją dla każdego ekranu po zalogowaniu; aplikacja nie potrzebuje niczego więcej, żeby mieć pasek. Prop navigate podłącza router, więc linki przechodzą między stronami bez przeładowania, a otwartą stronę oznacza activeHref, więc strona pod linkiem (WEB-142 pod Moimi zgłoszeniami) oznacza ten link. Każde słowo jest propem. Wcześniejszy kształt z forYou i recent nadal renderuje zwarty Sidebar i jest przestarzały.`,
				accessibility: `Klawisz Tab przechodzi przez linki pomijające, przyciski paska, otwarty panel, potem przez górny pasek (przełącznik aplikacji, wyszukiwanie, Create, powiadomienia, ustawienia, konto) i stronę. Pasek ma własne klawisze: strzałki, Home i End wzdłuż niego, Enter, Spacja albo strzałka w prawo do panelu, strzałka w lewo albo Escape z powrotem, a [ przypina albo zwija panel. Poniżej 48 rem pasek się chowa, a przycisk menu otwiera modalną szufladę, której poziomy są ekranami. Wyszukiwanie oraz Ctrl+K i Cmd+K otwierają paletę poleceń. Escape ją zamyka, a fokus wraca tam, gdzie był. Bieżąca aplikacja ma aria-current i znak zaznaczenia, a otwarta strona aria-current="page" i wypełnioną pigułkę, nigdy sam kolor. Każda kontrolka ma co najmniej 44 px na ekranie dotykowym, a powłoka mieści się w 320 px bez przewijania w bok.`
			},
			render: () => R.jsx(no, {})
		},
		{
			name: `Web app layout`,
			components: [`AppLayout`],
			description: `The page frame of the web apps: skip links, a sidebar, a top bar and the main column. Pick it for any signed-in screen; useAppLayout gives a custom control the same state as the menu button.`,
			usage: `<AppLayout
  skipLinkLabel="Skip to content"
  skipToNavLabel="Skip to navigation"
  sidebar={<Sidebar label="Sidebar" closeLabel="Close navigation">…</Sidebar>}
  topbar={<Topbar menuLabel="Open navigation">…</Topbar>}
>
  <MainContent>…</MainContent>
</AppLayout>`,
			accessibility: `The first Tab shows a skip link to the main landmark, and a second one to the navigation, which opens the sheet on a narrow layout. Below 48rem the sidebar becomes a modal sheet: focus moves in, stays in, and returns to the menu button on Escape. Set embedded for previews so the page keeps one set of landmarks.`,
			pl: {
				description: `Rama strony aplikacji webowych: linki pomijające, panel boczny, górny pasek i główna kolumna. Wybierz ją dla każdego ekranu po zalogowaniu; useAppLayout daje własnej kontrolce ten sam stan co przycisk menu.`,
				accessibility: `Pierwszy Tab pokazuje link pomijający do landmarku main, a drugi do nawigacji, która w wąskim układzie otwiera arkusz. Poniżej 48 rem panel boczny staje się arkuszem modalnym: fokus wchodzi do niego, zostaje w środku i wraca na przycisk menu po klawiszu Escape. Ustaw embedded dla podglądów, aby strona zachowała jeden zestaw landmarków.`
			},
			render: () => R.jsx(da, {})
		},
		{
			name: `Desktop app layout`,
			components: [`Titlebar`, `Dock`],
			description: `The frame of the desktop app: a title bar, an activity bar, a status bar and a dock for a side panel such as the agent chat. Pick Dock for a panel that sits beside any view and can be resized or closed.`,
			usage: `<AppLayout skipLinkLabel="Skip to content" titlebar={<Titlebar brand={…} actions={…} />}
  activityBar={<ActivityBar label="Views">…</ActivityBar>} statusBar={<StatusBar label="Status">…</StatusBar>}>
  <MainContent>…</MainContent>
  <Dock label="Agent panel" closeLabel="Close" onClose={close} resizeLabel="Resize the agent panel">…</Dock>
</AppLayout>`,
			accessibility: `The title bar is the banner and the dock a named complementary landmark with a level 2 heading. Its grip is a focusable separator: arrow keys resize by 16px, Home and End go to the limits, Enter collapses and restores. Below 48rem the dock opens as a modal sheet that closes on Escape; on a phone this demo starts with it closed, so the page is not hidden behind a sheet nobody opened.`,
			pl: {
				description: `Rama aplikacji desktopowej: pasek tytułu, pasek aktywności, pasek stanu i dok na panel boczny, taki jak czat agenta. Wybierz Dock dla panelu, który stoi obok dowolnego widoku i można zmieniać jego rozmiar albo go zamykać.`,
				accessibility: `Pasek tytułu jest banerem, a dok nazwanym landmarkiem complementary z nagłówkiem poziomu 2. Jego uchwyt jest separatorem z fokusem: klawisze strzałek zmieniają rozmiar o 16 px, Home i End idą do granic, Enter zwija i przywraca. Poniżej 48 rem dok otwiera się jako arkusz modalny, który zamyka się klawiszem Escape; na telefonie ten przykład startuje z zamkniętym dokiem, żeby strony nie zasłaniał arkusz, którego nikt nie otworzył.`
			},
			render: () => R.jsx(io, {})
		},
		{
			name: `SidebarRail`,
			components: [`SidebarRail`, `AppRouter`],
			description: `The sidebar of the apps: a compact 72 px rail with one button per section. A section opens its panel to the side, a page with children opens another level further to the side, lined up with its row, and a third level the same way; nothing ever expands downward. Pick it for an app with many sections, such as content, delivery, marketing and settings. Wrap the layout in AppRouter with the router's navigate, so its links move without a page load; AppShell does this itself.`,
			usage: `<SidebarRail
  sections={[
    { id: 'home', label: 'Home', icon: <Icon name="nav.home" />, href: '/' },
    { id: 'delivery', label: 'Delivery', icon: <Icon name="ops.deploy" />, count: 12, countLabel: '12 runs to review',
      groups: [{ label: 'Versions', links: [
        { href: '/releases', label: 'Releases', icon: <Icon name="vcs.tag" />,
          children: [{ href: '/releases/changelogs', label: 'Changelogs' }, { href: '/releases/tags', label: 'Tags' }] }
      ] }] }
  ]}
  current={pathname}
  labels={{ rail: 'Sections', pin: 'Keep the panel open', filterLabel: (s) => \`Filter \${s}\`, noMatches: 'No page matches.',
    currentSection: 'holds the open page', back: 'All sections', backTo: (label) => \`Back to \${label}\`, close: 'Close navigation' }}
  top={<SiteSwitcher />}
  bottom={<><ThemeMenu /><UserMenu /></>}
/>
// the app's router, once around the layout: the links move without a page load
<AppRouter navigate={router.push}>…</AppRouter>`,
			accessibility: `The rail is a named navigation of buttons: the up and down arrows, Home and End move between them, and each section button reports aria-expanded and controls the panel. Enter, Space or the right arrow opens the panel and moves focus into it; on a row with a chevron they open the next level to the side and move focus to its first link. The left arrow or Escape closes one level and returns focus to the row or button that opened it. Arrows, Home and End move inside one level. Each rail button is a Tab stop. The open page has aria-current="page", a filled pill and a heavier label, never colour alone; every row on the way to it and its rail button take the accent tone, and the current section is said in words. A mouse opens a level after a 150 ms hover, and a safe triangle keeps the level open while the pointer crosses the rows on its way to it. A floating panel closes on a click outside, Escape or a choice. Targets are at least 44 px. Below 48rem the menu button opens one modal drawer whose levels are screens that slide in, each with a back row such as "Back to Delivery". Motion lasts 180 ms and stops under reduced motion.`,
			pl: {
				description: `Panel boczny aplikacji: zwarty pasek 72 px z jednym przyciskiem na sekcję. Sekcja otwiera swój panel z boku, strona z podstronami otwiera kolejny poziom jeszcze dalej w bok, na wysokości swojego wiersza, a trzeci poziom tak samo; nic nigdy nie rozwija się w dół. Wybierz go dla aplikacji z wieloma sekcjami, takimi jak treści, wdrożenia, marketing i ustawienia. Otocz układ AppRouter z navigate routera, aby jego linki przechodziły bez przeładowania strony; AppShell robi to sam.`,
				accessibility: `Pasek jest nazwaną nawigacją z przyciskami: strzałki w górę i w dół, Home i End przechodzą między nimi, a każdy przycisk sekcji zgłasza aria-expanded i steruje panelem. Enter, Spacja albo strzałka w prawo otwiera panel i przenosi do niego fokus; na wierszu ze strzałką-szewronem otwierają kolejny poziom z boku i przenoszą fokus na jego pierwszy link. Strzałka w lewo albo Escape zamyka jeden poziom i oddaje fokus wierszowi albo przyciskowi, który go otworzył. Strzałki, Home i End poruszają się wewnątrz jednego poziomu. Każdy przycisk paska jest przystankiem klawisza Tab. Otwarta strona ma aria-current="page", wypełnioną pigułkę i grubszą etykietę, nigdy sam kolor; każdy wiersz na drodze do niej i jej przycisk na pasku przyjmują ton akcentu, a bieżąca sekcja jest wypowiedziana słowami. Mysz otwiera poziom po 150 ms najechania, a bezpieczny trójkąt utrzymuje poziom otwarty, gdy wskaźnik mija wiersze w drodze do niego. Unoszący się panel zamyka się po kliknięciu obok, klawiszu Escape albo wyborze. Cele mają co najmniej 44 px. Poniżej 48 rem przycisk menu otwiera jedną modalną szufladę, której poziomy są ekranami wsuwającymi się z boku, każdy z wierszem powrotu, na przykład „Wróć do: Wdrożenia”. Ruch trwa 180 ms i zatrzymuje się przy ograniczonym ruchu.`
			},
			render: () => R.jsx($, {})
		},
		{
			name: `SidebarRail in a desktop app`,
			components: [`SidebarRail`],
			description: `The same sidebar inside an Electron window with a hidden title bar: desktop="mac" leaves a 52 px draggable strip over the rail and the panel, where the traffic lights sit (the grey dots here); "windows" and "linux" leave 32 px under the title bar overlay. titleBarHeight sets another height.`,
			usage: `<SidebarRail desktop="mac" sections={sections} current={pathname} labels={labels} />
// main process: new BrowserWindow({ titleBarStyle: 'hiddenInset' })`,
			accessibility: `The strip is aria-hidden and holds no control, so nothing is lost to the drag region; the keys, names and targets are those of the web rail.`,
			pl: {
				description: `Ten sam panel boczny w oknie Electrona z ukrytym paskiem tytułu: desktop="mac" zostawia nad paskiem i panelem przeciągany pas 52 px, w którym siedzą przyciski okna (tu szare kropki); "windows" i "linux" zostawiają 32 px pod nakładką paska tytułu. titleBarHeight ustawia inną wysokość.`,
				accessibility: `Pas jest aria-hidden i nie ma w nim żadnej kontrolki, więc obszar przeciągania niczego nie zasłania; klawisze, nazwy i cele są takie jak w wersji na stronę.`
			},
			render: () => R.jsx($, { desktop: `mac` })
		},
		{
			name: `SidebarRail on a phone`,
			components: [`SidebarRail`],
			description: `The same sidebar in a 24 rem frame, so the layout switches to the menu button and the drawer. Open the menu: the sections are the first screen, a section is the second, and a page with children opens the next screen, each with a back row that names where it returns to. Nothing expands in place.`,
			usage: "<SidebarRail sections={sections} current={pathname}\n  labels={{ …, back: 'All sections', backTo: (label) => `Back to ${label}` }} />",
			accessibility: `The menu button opens a modal drawer: focus moves in, stays in, and returns to the menu button on Escape. Only the top screen can be reached; the ones under it are inert. A new screen slides in over 180 ms, or appears at once under reduced motion. A row with a chevron opens the next screen. The back row is named by backTo, such as "Back to Delivery". The drawer opens on the screen of the open page.`,
			pl: {
				description: `Ten sam panel boczny w ramce 24 rem, więc układ przełącza się na przycisk menu i szufladę. Otwórz menu: sekcje są pierwszym ekranem, sekcja drugim, a strona z podstronami otwiera kolejny ekran, każdy z wierszem powrotu, który nazywa miejsce, do którego wraca. Nic nie rozwija się w miejscu.`,
				accessibility: `Przycisk menu otwiera modalną szufladę: fokus wchodzi do niej, zostaje w środku i wraca na przycisk menu po klawiszu Escape. Dostępny jest tylko górny ekran; te pod nim są nieaktywne. Nowy ekran wsuwa się przez 180 ms albo pojawia się od razu przy ograniczonym ruchu. Wiersz ze strzałką-szewronem otwiera następny ekran. Wiersz powrotu jest nazwany przez backTo, na przykład „Wróć do: Wdrożenia”. Szuflada otwiera się na ekranie otwartej strony.`
			},
			render: () => R.jsx($, { phone: !0 })
		},
		{
			name: `Sidebar`,
			components: [`SidebarRail`],
			description: `The sidebar of every Skribly app: the compact rail, the panel of a section opening to the side, the flyout of a page with children (Delivery, Releases, Changelogs) and, below it, the same sidebar as the phone drawer with its screens. For nested navigation use SidebarRail. The dark column in the next entry is a flat compact list only.`,
			related: Y,
			usage: `<SidebarRail sections={sections} current={pathname} labels={labels}
  top={<SiteSwitcher />} bottom={<UserMenu />} />`,
			accessibility: `Point at Delivery, then Releases: each level opens to the side and never below. Enter, Space or the right arrow opens a level and moves focus in; the left arrow or Escape closes it and returns focus. Each rail button is a Tab stop. The open page and every row on the way to it take the accent tone, and only the page has aria-current="page". Below 48rem every level is a screen of the drawer with a back row.`,
			pl: {
				description: `Panel boczny każdej aplikacji Skribly: zwarty pasek, panel sekcji otwierany z boku, rozwinięcie strony z podstronami (Wdrożenia, Wydania, Listy zmian) i, pod nim, ten sam panel jako szuflada na telefonie z jej ekranami. Dla zagnieżdżonej nawigacji użyj SidebarRail. Ciemna kolumna w następnym wpisie to tylko płaska, zwarta lista.`,
				related: X,
				accessibility: `Najedź na Wdrożenia, potem na Wydania: każdy poziom otwiera się z boku i nigdy poniżej. Enter, Spacja albo strzałka w prawo otwiera poziom i przenosi do niego fokus; strzałka w lewo albo Escape zamyka go i oddaje fokus. Każdy przycisk paska jest przystankiem klawisza Tab. Otwarta strona i każdy wiersz na drodze do niej przyjmują ton akcentu, a tylko strona ma aria-current="page". Poniżej 48 rem każdy poziom jest ekranem szuflady z wierszem powrotu.`
			},
			render: () => R.jsxs(`div`, {
				className: `flex flex-col gap-8`,
				children: [R.jsx($, {}), R.jsx($, { phone: !0 })]
			})
		},
		{
			name: `Sidebar compact list`,
			components: [`Sidebar`, `SidebarUser`],
			description: `The dark navigation column of the web apps: a flat list of links under plain headings, with the brand on top and the person signed in at the foot. It stays dark in every theme, like the Tracker. It has no nested levels and no collapsible groups; for nested navigation use SidebarRail.`,
			related: Y,
			usage: `<Sidebar label="Sidebar" closeLabel="Close navigation" header={<Brand />}
  footer={<SidebarUser name="Ada Lovelace" description="Admin" signOut={{ label: 'Sign out', onPress: signOut }} />}>
  <SidebarNav label="Main" current={pathname}>…</SidebarNav>
</Sidebar>`,
			accessibility: `A named complementary landmark. The focus ring turns to the nav accent on the dark surface. The sign out button is named by its label and shows it as a tip; long names wrap. In forced colours the sidebar keeps a border.`,
			pl: {
				description: `Ciemna kolumna nawigacji aplikacji webowych: płaska lista linków pod zwykłymi nagłówkami, z marką na górze i zalogowaną osobą u dołu. Zostaje ciemna w każdym motywie, tak jak Tracker. Nie ma poziomów zagnieżdżonych ani zwijanych grup; dla zagnieżdżonej nawigacji użyj SidebarRail.`,
				related: X,
				accessibility: `Nazwany landmark complementary. Obwódka fokusa przechodzi na akcent nawigacji na ciemnej powierzchni. Przycisk wylogowania jest nazwany swoją etykietą i pokazuje ją jako dymek podpowiedzi; długie nazwy się zawijają. W trybie wymuszonych kolorów panel boczny zachowuje ramkę.`
			},
			render: () => R.jsx(es, {})
		},
		{
			name: `SidebarNav`,
			components: [`SidebarNav`],
			description: `The flat list of links in a compact Sidebar. Give it the current route and it marks the matching link. Groups in it are plain headings; for nested navigation use SidebarRail.`,
			related: Y,
			usage: `<SidebarNav label="Main" current={pathname}>
  <NavItem href="/" icon={<Icon name="nav.home" />}>Dashboard</NavItem>
  <NavGroup label="Admin" isCollapsible={false}><NavItem href="/settings">Settings</NavItem></NavGroup>
</SidebarNav>`,
			accessibility: `A navigation landmark holding a list, so screen readers say how many links there are. Links are Tab stops; the current one has aria-current="page".`,
			pl: {
				description: `Płaska lista linków w zwartym Sidebar. Podaj jej bieżącą trasę, a oznaczy pasujący link. Grupy w niej są zwykłymi nagłówkami; dla zagnieżdżonej nawigacji użyj SidebarRail.`,
				related: X,
				accessibility: `Landmark nawigacji z listą, więc czytniki ekranu mówią, ile jest linków. Linki są przystankami Tab; bieżący ma aria-current="page".`
			},
			render: () => R.jsx(ao, {})
		},
		{
			name: `NavItem`,
			components: [`NavItem`, `NavKey`],
			description: `One link of the sidebar with an icon and an optional NavKey or count at the end. NavKey shows a short code, such as a project key.`,
			usage: `<NavItem href="/boards/web" icon={<Icon name="nav.dashboard" tone="duo" />} end={<NavKey>WEB</NavKey>}>Website relaunch</NavItem>`,
			accessibility: `The open page is marked four ways: a rule on the start edge, a lighter slab, a heavier label and an accent glyph, and aria-current="page" for screen readers; in forced colours the rule uses the Highlight colour and the label is underlined. The target is at least 36px tall. Choosing a link closes the sidebar sheet.`,
			pl: {
				description: `Jeden link panelu bocznego z ikoną i opcjonalnym NavKey albo licznikiem na końcu. NavKey pokazuje krótki kod, taki jak klucz projektu.`,
				accessibility: `Otwarta strona jest oznaczona na cztery sposoby: linia na krawędzi początku, jaśniejsza płyta, grubsza etykieta i znak w kolorze akcentu, a dla czytników ekranu aria-current="page"; w trybie wymuszonych kolorów linia używa koloru Highlight, a etykieta jest podkreślona. Cel ma co najmniej 36 px wysokości. Wybranie linku zamyka arkusz panelu bocznego.`
			},
			render: () => R.jsx(oo, {})
		},
		{
			name: `NavGroup`,
			components: [`NavGroup`],
			description: `A titled set of NavItems in a compact Sidebar, shown as a plain heading. The option to collapse exists only for a short compact list; never use it for nested navigation, which is the job of SidebarRail, where deeper pages open to the side.`,
			related: Y,
			usage: `<NavGroup label="Boards" currentLabel="contains the open page" isCollapsible={false}>
  <NavItem href="/boards/web">Website relaunch</NavItem>
</NavGroup>`,
			accessibility: `The heading is plain text and never a toggle, and currentLabel is read after its name when the open page is inside. If you do turn on collapsing for a short compact list, the heading becomes a button with aria-expanded, toggled by Enter or Space, and it opens by itself when the open page moves into it. Nested navigation never collapses: use SidebarRail.`,
			pl: {
				description: `Zestaw NavItem z tytułem w zwartym Sidebar, pokazany jako zwykły nagłówek. Opcja zwijania istnieje tylko dla krótkiej, zwartej listy; nigdy nie używaj jej do zagnieżdżonej nawigacji, którą zajmuje się SidebarRail, gdzie głębsze strony otwierają się z boku.`,
				related: X,
				accessibility: `Nagłówek jest zwykłym tekstem i nigdy przełącznikiem, a currentLabel jest odczytywane po jego nazwie, gdy otwarta strona jest w środku. Jeśli włączysz zwijanie dla krótkiej, zwartej listy, nagłówek staje się przyciskiem z aria-expanded, przełączanym klawiszem Enter lub Spacją, i otwiera się sam, gdy otwarta strona przechodzi do grupy. Zagnieżdżona nawigacja nigdy się nie zwija: użyj SidebarRail.`
			},
			render: () => R.jsx(so, {})
		},
		{
			name: `Topbar`,
			components: [`Topbar`, `TopbarIcon`],
			description: `The bar above the main column with search and icon actions. TopbarIcon is an icon button with a tip; give it isSelected for a toggle such as dark mode, or wrap it in a MenuTrigger.`,
			usage: `<Topbar menuLabel="Open navigation">
  <SearchField … />
  <TopbarIcon label="Notifications, 3 new" badge="3"><Icon name="nav.notifications" /></TopbarIcon>
  <TopbarIcon label="Dark mode" isSelected={dark} onChange={setDark}><Icon name="theme.dark" /></TopbarIcon>
</Topbar>`,
			accessibility: `The top bar is the banner landmark and wraps rather than clipping at 320px. TopbarIcon is named by its label, shows it as a tip on hover and keyboard focus, and a toggle reports aria-pressed. The badge is hidden from screen readers, so the label carries the count.`,
			pl: {
				description: `Pasek nad główną kolumną z wyszukiwaniem i akcjami z ikonami. TopbarIcon to przycisk z ikoną i dymkiem podpowiedzi; nadaj mu isSelected dla przełącznika, takiego jak tryb ciemny, albo owiń go w MenuTrigger.`,
				accessibility: `Górny pasek jest landmarkiem banner i zawija się zamiast ucinać treść przy 320 px. TopbarIcon jest nazwany swoją etykietą, pokazuje ją jako dymek podpowiedzi po najechaniu i przy fokusie z klawiatury, a przełącznik zgłasza aria-pressed. Plakietka jest ukryta przed czytnikami ekranu, więc liczbę niesie etykieta.`
			},
			render: () => R.jsx(Z, {
				className: `flex flex-col gap-3`,
				children: (e) => R.jsx(R.Fragment, { children: R.jsxs(D, {
					className: `rounded-lg border`,
					children: [
						R.jsx(`span`, {
							className: `me-auto text-title font-semibold`,
							children: `Projects`
						}),
						R.jsx(V, {
							label: `Notifications, 12 new`,
							badge: `12`,
							container: e,
							children: R.jsx(i, {
								name: `nav.notifications`,
								"aria-hidden": !0
							})
						}),
						R.jsx(V, {
							label: `Dark mode`,
							defaultSelected: !0,
							container: e,
							children: R.jsx(i, {
								name: `theme.dark`,
								"aria-hidden": !0
							})
						}),
						R.jsx(V, {
							label: `Help`,
							container: e,
							children: R.jsx(i, {
								name: `status.help`,
								"aria-hidden": !0
							})
						}),
						R.jsx(V, {
							label: `Sync is paused`,
							isDisabled: !0,
							container: e,
							children: R.jsx(i, {
								name: `action.refresh`,
								"aria-hidden": !0
							})
						})
					]
				}) })
			})
		},
		{
			name: `PageHeader`,
			components: [`PageHeader`],
			description: `The heading row of a screen: an eyebrow, the title, a description and actions. Use one per screen, at the top of MainContent.`,
			usage: `<PageHeader eyebrow="Projects" title="Website relaunch" description="Issues grouped by status." actions={<Button>New issue</Button>} />`,
			accessibility: `The eyebrow and the title form an hgroup, and the title is a level 1 heading unless level says otherwise. Long titles wrap, and the actions move under the title when space runs out.`,
			pl: {
				description: `Wiersz nagłówka ekranu: nadtytuł, tytuł, opis i akcje. Użyj jednego na ekran, na górze MainContent.`,
				accessibility: `Nadtytuł i tytuł tworzą hgroup, a tytuł jest nagłówkiem poziomu 1, chyba że level mówi inaczej. Długie tytuły się zawijają, a akcje przechodzą pod tytuł, gdy brakuje miejsca.`
			},
			render: () => R.jsxs(`div`, {
				className: `flex flex-col gap-4`,
				children: [R.jsx(U, {
					eyebrow: `Projects`,
					title: `Website relaunch`,
					description: `Issues grouped by status, newest first.`,
					level: 2,
					actions: R.jsxs(R.Fragment, { children: [R.jsx(d, {
						variant: `outline`,
						children: `Export`
					}), R.jsxs(d, { children: [R.jsx(i, {
						name: `action.add`,
						"aria-hidden": !0,
						className: `size-4`
					}), `New issue`] })] })
				}), R.jsx(U, {
					title: `A very long title that needs more than one line on a narrow screen and still reads well`,
					level: 2
				})]
			})
		},
		{
			name: `MainContent`,
			components: [`MainContent`],
			description: `The scrolling main column, the target of the skip link. Pick width wide for boards and tables, full for editors.`,
			usage: `<MainContent width="wide">
  <PageHeader title="Board" />
  …
</MainContent>`,
			accessibility: `The main landmark, with tabindex -1 so the skip link can move focus into it, and a tab stop while its content overflows, so the keyboard can scroll text with nothing focusable in it; its ring shows only for keyboard focus. Padding grows with the layout, and the scrollbar gutter is kept stable so content does not jump.`,
			pl: {
				description: `Przewijana główna kolumna, cel linku pomijającego. Wybierz szerokość wide dla tablic i tabel, full dla edytorów.`,
				accessibility: `Landmark main z tabindex -1, aby link pomijający mógł przenieść do niego fokus, i przystanek Tab, gdy jego zawartość się przepełnia, aby klawiatura mogła przewijać tekst, w którym nic nie ma fokusa; jego obwódka pokazuje się tylko przy fokusie z klawiatury. Wypełnienie rośnie wraz z układem, a rynna paska przewijania jest stała, więc treść nie skacze.`
			},
			render: () => R.jsx(`div`, {
				className: `h-56 overflow-hidden rounded-lg border border-border`,
				children: R.jsx(w, {
					embedded: !0,
					skipLinkLabel: `Skip to content`,
					children: R.jsxs(j, {
						label: `Content`,
						children: [R.jsx(U, {
							title: `Reports`,
							level: 2
						}), Array.from({ length: 6 }, (e, t) => R.jsx(`p`, {
							className: `mb-3 text-body text-muted`,
							children: `Paragraph ${t + 1}. The column scrolls on its own while the bars stay put.`
						}, t))]
					})
				})
			})
		},
		{
			name: `ActivityBar`,
			components: [`ActivityBar`, `ActivityItem`],
			description: `The column of view icons on the start edge of the desktop app. ActivityItem shows a view with a tip, a shortcut and a badge; pin settings and help to the bottom with footer.`,
			usage: `<ActivityBar label="Views" footer={<ActivityItem label="Settings" onPress={…}><Icon name="nav.settings" /></ActivityItem>}>
  <ActivityItem label="Agents" tip="Terminals and chats" shortcut="⌘2" badge={2} badgeLabel="2 waiting" isCurrent><Icon name="agent.bot" /></ActivityItem>
</ActivityBar>`,
			accessibility: `A navigation landmark with a list of 40px buttons named by their labels. The current view has aria-current="page", the accent and a rule on the edge. badgeLabel is read with the name and shown in the tip, so the count never relies on its colour. Tips open on hover and keyboard focus, close on Escape and stay while hovered.`,
			pl: {
				description: `Kolumna ikon widoków na krawędzi początku aplikacji desktopowej. ActivityItem pokazuje widok z dymkiem podpowiedzi, skrótem i plakietką; ustawienia i pomoc przypnij na dole przez footer.`,
				accessibility: `Landmark nawigacji z listą przycisków 40 px nazwanych swoimi etykietami. Bieżący widok ma aria-current="page", akcent i linię na krawędzi. badgeLabel jest odczytywane razem z nazwą i pokazane w dymku podpowiedzi, więc liczba nigdy nie opiera się na swoim kolorze. Dymki otwierają się po najechaniu i przy fokusie z klawiatury, zamykają klawiszem Escape i zostają, gdy są najechane.`
			},
			render: () => R.jsx(Z, {
				className: `flex h-80 overflow-hidden rounded-lg border border-border`,
				children: (e) => R.jsxs(de, {
					label: `Views`,
					footer: R.jsx(z, {
						label: `Settings`,
						container: e,
						children: R.jsx(i, {
							name: `nav.settings`,
							"aria-hidden": !0
						})
					}),
					children: [
						R.jsx(z, {
							label: `Home`,
							shortcut: `⌘1`,
							container: e,
							children: R.jsx(i, {
								name: `nav.dashboard`,
								"aria-hidden": !0
							})
						}),
						R.jsx(z, {
							label: `Agents`,
							tip: `Terminals and chats with agents`,
							shortcut: `⌘2`,
							badge: 3,
							badgeLabel: `3 running`,
							isCurrent: !0,
							container: e,
							children: R.jsx(i, {
								name: `agent.bot`,
								"aria-hidden": !0
							})
						}),
						R.jsx(z, {
							label: `Tasks`,
							badge: 1,
							badgeTone: `warn`,
							badgeLabel: `1 needs a decision`,
							container: e,
							children: R.jsx(i, {
								name: `nav.tasks`,
								"aria-hidden": !0
							})
						}),
						R.jsx(z, {
							label: `Skills`,
							isDisabled: !0,
							container: e,
							children: R.jsx(i, {
								name: `ai.sparkles`,
								"aria-hidden": !0
							})
						})
					]
				})
			})
		},
		{
			name: `StatusBar`,
			components: [
				`StatusBar`,
				`StatusBarItem`,
				`StatusPill`
			],
			description: `The thin bar at the bottom of the desktop app. StatusBarItem shows one fact, as text, a button or a link; StatusPill is a rounded setting such as the theme.`,
			usage: `<StatusBar label="Status" end={<StatusPill icon={<Icon name="theme.dark" />} onPress={cycle} tip="Switch theme">Night</StatusPill>}>
  <StatusBarItem icon={<Icon name="vcs.branch" />}>main</StatusBarItem>
  <StatusBarItem tone="danger" onPress={openDocker} tip="Containers that crashed">2 with problems</StatusBarItem>
</StatusBar>`,
			accessibility: `A named contentinfo landmark that wraps to a second line on a narrow window. Each tone pairs a colour with its own glyph and words: a tick for ok, an i for info, a triangle for warnings and a cross for errors. Interactive items are at least 24px tall. isLive announces an item politely; it is off by default, so counters do not chatter.`,
			pl: {
				description: `Cienki pasek na dole aplikacji desktopowej. StatusBarItem pokazuje jeden fakt, jako tekst, przycisk albo link; StatusPill to zaokrąglone ustawienie, takie jak motyw.`,
				accessibility: `Nazwany landmark contentinfo, który zawija się do drugiej linii w wąskim oknie. Każdy ton łączy kolor z własnym znakiem i słowami: ptaszek dla ok, i dla info, trójkąt dla ostrzeżeń i krzyżyk dla błędów. Elementy interaktywne mają co najmniej 24 px wysokości. isLive ogłasza element w trybie polite; jest domyślnie wyłączone, aby liczniki nie paplały.`
			},
			render: () => R.jsx(Z, {
				className: `flex flex-col gap-3`,
				children: (e) => R.jsxs(R.Fragment, { children: [R.jsxs(na, {
					label: `Status`,
					className: `rounded-lg border`,
					end: R.jsxs(R.Fragment, { children: [R.jsx(J, {
						icon: R.jsx(i, { name: `theme.light` }),
						tip: `Switch: day, night, system`,
						onPress: () => {},
						container: e,
						children: `Auto · day`
					}), R.jsx(I, { children: `Skribly 1.4.0` })] }),
					children: [
						R.jsx(I, {
							icon: R.jsx(i, { name: `vcs.branch` }),
							children: `feature/a-branch-with-a-long-name`
						}),
						R.jsx(I, {
							tone: `ok`,
							children: `Docker OK`
						}),
						R.jsx(I, {
							tone: `danger`,
							icon: R.jsx(i, { name: `ops.container` }),
							onPress: () => {},
							tip: `Containers that crashed or restart in a loop`,
							container: e,
							children: `2 with problems`
						}),
						R.jsx(I, {
							tone: `info`,
							isLive: !0,
							children: `Downloading 1.5.0, 40%`
						}),
						R.jsx(I, {
							tone: `warn`,
							href: `#release`,
							children: `Restart to update`
						})
					]
				}), R.jsxs(`div`, {
					className: `flex flex-wrap items-center gap-2`,
					children: [
						R.jsx(`p`, {
							className: sa,
							children: `Pills`
						}),
						R.jsx(J, {
							tone: `ok`,
							children: `Saved`
						}),
						R.jsx(J, {
							tone: `warn`,
							children: `Offline`
						}),
						R.jsx(J, {
							tone: `danger`,
							children: `Failed`
						}),
						R.jsx(J, {
							tone: `info`,
							children: `Syncing`
						}),
						R.jsx(J, {
							onPress: () => {},
							isDisabled: !0,
							children: `Disabled`
						})
					]
				})] })
			})
		},
		{
			name: `Pane`,
			components: [`Pane`, `PaneHeader`],
			description: `A scrolling panel of a split layout with a sticky header. Use the side variant for a list beside the work and sunken for a panel under it.`,
			usage: `<Pane variant="side">
  <PaneHeader title="Files" icon={<Icon name="folder.closed" />} actions={<IconButton label="Refresh">…</IconButton>} />
  …
</Pane>`,
			accessibility: `The PaneHeader heading names the pane, so it becomes a region. While its content overflows the pane is a Tab stop, so the keyboard can scroll it; its ring is drawn inside so the edge never clips it.`,
			pl: {
				description: `Przewijany panel układu podzielonego z przyklejonym nagłówkiem. Użyj wariantu side dla listy obok pracy, a sunken dla panelu pod nią.`,
				accessibility: `Nagłówek PaneHeader nazywa panel, więc staje się regionem. Gdy jego zawartość się przepełnia, panel jest przystankiem Tab, aby klawiatura mogła go przewijać; jego obwódka jest rysowana wewnątrz, aby krawędź nigdy jej nie ucinała.`
			},
			render: () => R.jsxs(`div`, {
				className: `grid h-56 grid-cols-1 gap-3 sm:grid-cols-2`,
				children: [R.jsx(`div`, {
					className: `overflow-hidden rounded-lg border border-border`,
					children: R.jsxs(W, {
						variant: `side`,
						children: [R.jsx(G, {
							title: `Sessions`,
							icon: R.jsx(i, { name: `agent.bot` })
						}), R.jsx(`ul`, {
							className: `p-2 text-body`,
							children: Array.from({ length: 12 }, (e, t) => R.jsx(`li`, {
								className: `px-2 py-1`,
								children: `Session ${t + 1}`
							}, t))
						})]
					})
				}), R.jsx(`div`, {
					className: `overflow-hidden rounded-lg border border-border`,
					children: R.jsxs(W, {
						variant: `sunken`,
						children: [R.jsx(G, {
							title: `Output`,
							icon: R.jsx(i, { name: `code.terminal-window` }),
							level: 3
						}), R.jsx(`p`, {
							className: `p-3 text-body text-muted`,
							children: `Nothing yet.`
						})]
					})
				})]
			})
		},
		{
			name: `SplitPane`,
			components: [`SplitPane`],
			description: `Two panes with one divider, such as a form beside its live preview. The divider snaps to the given points while it is dragged, and storageKey keeps the width per screen. Use SplitView for three or more panes.`,
			usage: `<SplitPane
  label="Resize the form"
  startLabel="Form"
  endLabel="Preview"
  defaultSize={40}
  snapPoints={[33, 50, 66]}
  storageKey="editor:split:pages"
  start={<PageForm />}
  end={<PreviewFrame … />}
/>`,
			accessibility: `The divider is a focusable separator named by label, with aria-valuenow, aria-valuemin and aria-valuemax in percent of the first pane (valueText adds words), and aria-controls pointing at that pane. Arrow keys move it by step and follow the reading direction, Page Up and Page Down jump between snap points, Home and End go to the limits, Enter collapses and restores, a double click resets. On a touch screen its target is 44 pixels wide. startLabel and endLabel make the panes named regions.`,
			pl: {
				description: `Dwa panele z jednym dzielnikiem, na przykład formularz obok podglądu na żywo. Przeciągany dzielnik przyciąga się do podanych punktów, a storageKey zapamiętuje szerokość dla każdego ekranu. Do trzech i więcej paneli służy SplitView.`,
				accessibility: `Dzielnik jest separatorem z fokusem, nazwanym przez label, z aria-valuenow, aria-valuemin i aria-valuemax w procentach pierwszego panelu (valueText dodaje słowa) oraz aria-controls wskazującym ten panel. Strzałki przesuwają o step i podążają za kierunkiem czytania, Page Up i Page Down skaczą między punktami przyciągania, Home i End do granic, Enter zwija i przywraca, podwójne kliknięcie przywraca początkowy podział. Na ekranie dotykowym jego cel ma 44 piksele szerokości. startLabel i endLabel robią z paneli nazwane regiony.`
			},
			render: () => R.jsx(ns, {})
		},
		{
			name: `SplitView`,
			components: [`SplitView`, `Splitter`],
			description: `Panes divided by splitters that the pointer and the keyboard can move. Side by side panes stack below 40rem, so neither gets too narrow to read.`,
			usage: `<SplitView defaultSizes={[0.3, 0.7]} label="Files and preview">
  <Pane>…</Pane>
  <Splitter label="Resize the file list" />
  <Pane>…</Pane>
</SplitView>`,
			accessibility: `Each Splitter is a focusable separator that reports the share of the pane before it in percent and points at it with aria-controls. Arrow keys move it by 1%, Page Up and Page Down by 10%, Home and End to the limits, Enter collapses and restores; double click restores the starting split. Arrow keys follow the reading direction. When the panes stack on a narrow screen and scroll together, that column becomes a tab stop, named by label, so the keyboard can scroll it.`,
			pl: {
				description: `Panele rozdzielone dzielnikami, które można przesuwać wskaźnikiem i klawiaturą. Panele obok siebie układają się w stos poniżej 40 rem, aby żaden nie był zbyt wąski do czytania.`,
				accessibility: `Każdy Splitter jest separatorem z fokusem, który zgłasza udział panelu przed nim w procentach i wskazuje go przez aria-controls. Klawisze strzałek przesuwają o 1%, Page Up i Page Down o 10%, Home i End do granic, Enter zwija i przywraca; podwójne kliknięcie przywraca początkowy podział. Klawisze strzałek podążają za kierunkiem czytania. Gdy panele układają się w stos na wąskim ekranie i przewijają razem, ta kolumna staje się przystankiem Tab, nazwanym przez label, aby klawiatura mogła ją przewijać.`
			},
			render: () => R.jsx(rs, {})
		},
		{
			name: `DockGrip`,
			components: [`DockGrip`],
			description: `The resize handle on the edge of a panel, such as a terminal under the editor. Dock adds one itself; use DockGrip directly for a panel of your own.`,
			usage: `<section id="terminal" style={{ height }} className="relative">
  <DockGrip label="Resize the terminal" value={height} onChange={setHeight} minValue={80} maxValue={400} edge="top" controls="terminal" />
</section>`,
			accessibility: `A focusable separator named by its label, with its size reported as a percent of the range. Arrow keys move it by 16px, Page Up and Page Down by 160px, Home and End to the limits, Enter collapses and restores. The hit area is 12px wide along the whole edge.`,
			pl: {
				description: `Uchwyt zmiany rozmiaru na krawędzi panelu, takiego jak terminal pod edytorem. Dock dodaje własny; użyj DockGrip bezpośrednio dla własnego panelu.`,
				accessibility: `Separator z fokusem nazwany swoją etykietą, z rozmiarem zgłaszanym jako procent zakresu. Klawisze strzałek przesuwają o 16 px, Page Up i Page Down o 160 px, Home i End do granic, Enter zwija i przywraca. Pole trafienia ma 12 px szerokości wzdłuż całej krawędzi.`
			},
			render: () => R.jsx(is, {})
		}
	]
};
export { oa as t };
