import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as se, $t as R, At as ur, Bt as i, F as a, G as o, H as s, Ht as c, I as l, It as u, J, Kt as f, Mt as p, N, Pt as h, Q, Rt as _, St as v, Tt as y, Ut as b, Vt as x, Wt as S, X, Xt as w, Yt as T, Zt as E, at as D, bt as O, ct as ee, en as k, ft as A, it as j, jt as M, kt as m, mt as te, nn as P, nt as F, q as ne, qt as I, rn as L, tn as re, tt as ie, ut as ae, v as oe, z } from "./useOverflow.B66oVrUV.js";
import { n as t, t as n } from "./react-dom.D67QX-DD.js";
import { a as ce, i as le, n as B, r as ue, t as de } from "./useOverlayTriggerState.WnjWp6S5.js";
import { n as V, t as et } from "./ariaHideOutside.CksMZp_t.js";
import { c as tt, n as H, s as nt, t as rt } from "./FocusScope.DUyiifMt.js";
import { c as it, l as at, n as ot, r as st, t as ct } from "./useLoadMoreSentinel.BjxyiktT.js";
import { g as lt, i as ut, l as dt, n as en, r as tn, u as nn, v as rn, x as an, y as on } from "./useCollection.B72urF6F.js";
import { a as sn, n as cn, o as U, r as ln, s as un } from "./Autocomplete.CTpFc7fG.js";
import { n as dn } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { t as er } from "./VisuallyHidden.BbnccEVX.js";
import { n as tr, t as nr } from "./PressResponder.CQzkL9jx.js";
import { n as rr } from "./PortalProvider.C5mMaruI.js";
import { n as ir, t as ar } from "./animation.CIN5H_Sv.js";
import { n as or } from "./Keyboard.CuX_SWYz.js";
import { n as sr } from "./Separator.CpJxPjZ4.js";
import { n as cr } from "./Text.h36NFjvb.js";
import { d as lr, f as r, i as dr, l as ei, n as ti, r as ni, s as ri, t as ii } from "./CollectionBuilder.mMqKSd6C.js";
import { t as ai } from "./useTreeState.CMjwTWVO.js";
var oi = e(n(), 1), W = e(t(), 1), si = W.createContext({}), ci = W.forwardRef(function(e, t) {
	[e, t] = c(e, t, si);
	let { children: n, level: r = 3, className: i, ...a } = e, o = I[`h${r}`];
	return W.createElement(o, {
		...a,
		ref: t,
		className: i ?? `react-aria-Heading`
	}, n);
});
function li(e, t) {
	if (e.button > 0) return !1;
	let n = h(e);
	if (n) {
		let e = n.ownerDocument;
		if (!e || !ur(e.documentElement, n) || n.closest(`[data-react-aria-top-layer]`)) return !1;
	}
	return t.current ? !e.composedPath().includes(t.current) : !1;
}
var G = [];
function ui(e, t) {
	let { onClose: n, shouldCloseOnBlur: r, isOpen: i, isDismissable: o = !1, isKeyboardDismissDisabled: s = !1, shouldCloseOnInteractOutside: c } = e, l = W.useRef(void 0);
	W.useEffect(() => {
		if (i && !G.includes(t)) return G.push(t), () => {
			let e = G.indexOf(t);
			e >= 0 && G.splice(e, 1);
		};
	}, [i, t]);
	let u = () => {
		G[G.length - 1] === t && n && n();
	}, J = (e) => {
		let n = G[G.length - 1];
		l.current = n, (!c || c(h(e))) && n === t && e.stopPropagation();
	}, f = (e) => {
		(!c || c(h(e))) && (G[G.length - 1] === t && e.stopPropagation(), l.current === t && u()), l.current = void 0;
	}, { keyboardProps: p } = X({ shortcuts: { Escape: () => {
		if (!s) u();
		else return !1;
	} } });
	(function(e) {
		let { ref: t, onInteractOutside: n, isDisabled: r, onInteractOutsideStart: i } = e, a = W.useRef({
			isPointerDown: !1,
			ignoreEmulatedMouseEvents: !1
		}), o = F((e) => {
			n && li(e, t) && (i && i(e), a.current.isPointerDown = !0);
		}), s = F((e) => {
			n && n(e);
		});
		W.useEffect(() => {
			let e = a.current;
			if (r) return;
			let n = t.current, i = _(n);
			if (typeof PointerEvent < `u`) {
				let n = (n) => {
					e.isPointerDown && li(n, t) && s(n), e.isPointerDown = !1;
				};
				return i.addEventListener(`pointerdown`, o, !0), i.addEventListener(`click`, n, !0), () => {
					i.removeEventListener(`pointerdown`, o, !0), i.removeEventListener(`click`, n, !0);
				};
			}
		}, [t, r]);
	})({
		ref: t,
		onInteractOutside: o && i ? f : void 0,
		onInteractOutsideStart: J
	});
	let { focusWithinProps: N } = a({
		isDisabled: !r,
		onBlurWithin: (e) => {
			e.relatedTarget && !rt(e.relatedTarget) && (!c || c(e.relatedTarget)) && n?.();
		}
	});
	return {
		overlayProps: {
			...p,
			...N
		},
		underlayProps: {}
	};
}
var di = 200, ea = 50, ta = 600, K = new WeakMap(), q = new Set(), d = new Set();
function na(e, t) {
	let n = U();
	if (e !== n || t.aborted) for (let e of d) e(n), d.delete(e);
	if (!e && n && O() && !t.aborted) window.clearInterval(K.get(window)), K.set(window, ra(di));
	else {
		if (e !== n || t.aborted) for (let e of q) e(n), q.delete(e);
		(d.size + q.size <= 0 || t.aborted) && (window.clearInterval(K.get(window)), K.delete(window));
	}
}
function ra(e = ta) {
	return window.setInterval(na, ea, U(), AbortSignal.timeout(e));
}
function ia(e) {
	if (!sn()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = document.hasFocus() ? p() : null, n = un(t);
			if (U() === n || U() && !n) return e(n);
			d.add(e), K.has(window) || K.set(window, ra());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), d.delete(e);
	};
}
var aa = typeof document < `u` && window.visualViewport, oa = 0, sa;
function ca(e = {}) {
	let { isDisabled: t, UNSTABLE_overrideFocus: n } = e;
	P(() => {
		if (!t) return ++oa === 1 && (sa = y() && O() ? function() {
			let e = u(document.documentElement, `overflow`, `hidden`), t, n = !1, r = (e) => {
				let r = h(e);
				t = lt(r, !0) ? r : at(r, !0), n = !1;
				let i = r.ownerDocument.defaultView.getSelection();
				i && !i.isCollapsed && i.containsNode(r, !0) && (n = !0), e.composedPath().some((e) => e instanceof HTMLInputElement && e.type === `range`) && (n = !0), `selectionStart` in r && `selectionEnd` in r && r.selectionStart < r.selectionEnd && r.ownerDocument.activeElement === r && (n = !0);
			}, a = document.createElement(`style`), o = z();
			o && (a.nonce = o), a.textContent = `@layer {
  * {
    overscroll-behavior: contain;
  }
}`, document.head.prepend(a);
			let s = (e) => {
				e.touches.length === 2 || n || (!t || t === document.documentElement || t === document.body || t.scrollHeight === t.clientHeight && t.scrollWidth === t.clientWidth) && e.preventDefault();
			}, c = ua(), l = L(i(document, `touchstart`, r, {
				passive: !1,
				capture: !0
			}), i(document, `touchmove`, s, {
				passive: !1,
				capture: !0
			}), la());
			return () => {
				e(), l(), a.remove(), c();
			};
		}() : function(e) {
			let t = window.innerWidth - document.documentElement.clientWidth;
			return L(t > 0 && (`scrollbarGutter` in document.documentElement.style ? u(document.documentElement, `scrollbar-gutter`, `stable`) : u(document.documentElement, `padding-right`, `${t}px`)), u(document.documentElement, `overflow`, `hidden`), e && ua(), e && sn() && la());
		}(n)), () => {
			--oa === 0 && sa();
		};
	}, [t, n]);
}
function la() {
	return i(document, `blur`, (e) => {
		let t = h(e), n = e.relatedTarget;
		n && un(n) ? n.focus() : n || (t.parentElement?.closest(`[tabindex]`))?.focus({ preventScroll: !0 });
	}, !0);
}
function ua() {
	let e = HTMLElement.prototype.focus;
	return Reflect.defineProperty(HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: function(t) {
			if (e.call(this, {
				...t,
				preventScroll: !0
			}), !t || !t.preventScroll) {
				let e = () => {
					p() === this && function(e) {
						let t = document.scrollingElement || document.documentElement, n = e;
						for (; n && n !== t && n.isConnected;) {
							let e = at(n);
							if (e !== document.documentElement && e !== document.body && e !== n) {
								let t = e.getBoundingClientRect(), r = n.getBoundingClientRect();
								if (r.top < t.top || r.bottom > t.top + n.clientHeight) {
									let n = t.bottom;
									aa && (n = Math.min(n, aa.offsetTop + aa.height));
									let i = r.top - t.top - ((n - t.top) / 2 - r.height / 2);
									e.scrollTo({
										top: Math.max(0, Math.min(e.scrollHeight - e.clientHeight, e.scrollTop + i)),
										behavior: `smooth`
									});
								}
							}
							n = e.parentElement;
						}
					}(this);
				};
				ia((t) => t ? e() : function(e) {
					if (!sn()) return e(!1), () => {};
					let t = window.requestAnimationFrame(() => {
						t = window.requestAnimationFrame(() => {
							let t = document.hasFocus() ? p() : null, n = un(t);
							if (U() === n) return e(n);
							q.add(e), K.has(window) || K.set(window, ra());
						});
					});
					return () => {
						window.cancelAnimationFrame(t), q.delete(e);
					};
				}(() => e()));
			}
		}
	}), () => {
		Reflect.defineProperty(HTMLElement.prototype, "focus", {
			configurable: !0,
			writable: !0,
			value: e
		});
	};
}
var da = {};
da = { dismiss: `تجاهل` };
var eo = {};
eo = { dismiss: `Отхвърляне` };
var to = {};
to = { dismiss: `Odstranit` };
var no = {};
no = { dismiss: `Luk` };
var ro = {};
ro = { dismiss: `Schließen` };
var io = {};
io = { dismiss: `Απόρριψη` };
var ao = {};
ao = { dismiss: `Dismiss` };
var oo = {};
oo = { dismiss: `Descartar` };
var so = {};
so = { dismiss: `Lõpeta` };
var co = {};
co = { dismiss: `Hylkää` };
var lo = {};
lo = { dismiss: `Rejeter` };
var uo = {};
uo = { dismiss: `התעלם` };
var es = {};
es = { dismiss: `Odbaci` };
var ts = {};
ts = { dismiss: `Elutasítás` };
var ns = {};
ns = { dismiss: `Ignora` };
var rs = {};
rs = { dismiss: `閉じる` };
var is = {};
is = { dismiss: `무시` };
var as = {};
as = { dismiss: `Atmesti` };
var os = {};
os = { dismiss: `Nerādīt` };
var ss = {};
ss = { dismiss: `Lukk` };
var cs = {};
cs = { dismiss: `Negeren` };
var ls = {};
ls = { dismiss: `Zignoruj` };
var us = {};
us = { dismiss: `Descartar` };
var ds = {};
ds = { dismiss: `Dispensar` };
var ec = {};
ec = { dismiss: `Revocare` };
var tc = {};
tc = { dismiss: `Пропустить` };
var nc = {};
nc = { dismiss: `Zrušiť` };
var rc = {};
rc = { dismiss: `Opusti` };
var ic = {};
ic = { dismiss: `Odbaci` };
var ac = {};
ac = { dismiss: `Avvisa` };
var oc = {};
oc = { dismiss: `Kapat` };
var sc = {};
sc = { dismiss: `Скасувати` };
var cc = {};
cc = { dismiss: `取消` };
var lc = {};
lc = { dismiss: `關閉` };
var uc = {};
uc = {
	"ar-AE": da,
	"bg-BG": eo,
	"cs-CZ": to,
	"da-DK": no,
	"de-DE": ro,
	"el-GR": io,
	"en-US": ao,
	"es-ES": oo,
	"et-EE": so,
	"fi-FI": co,
	"fr-FR": lo,
	"he-IL": uo,
	"hr-HR": es,
	"hu-HU": ts,
	"it-IT": ns,
	"ja-JP": rs,
	"ko-KR": is,
	"lt-LT": as,
	"lv-LV": os,
	"nb-NO": ss,
	"nl-NL": cs,
	"pl-PL": ls,
	"pt-BR": us,
	"pt-PT": ds,
	"ro-RO": ec,
	"ru-RU": tc,
	"sk-SK": nc,
	"sl-SI": rc,
	"sr-SP": ic,
	"sv-SE": ac,
	"tr-TR": oc,
	"uk-UA": sc,
	"zh-CN": cc,
	"zh-TW": lc
};
function dc(e) {
	let { onDismiss: t, ...n } = e, r = dn(function(e) {
		return e && e.__esModule ? e.default : e;
	}(uc), `@react-aria/overlays`), i = ie(n, r.format(`dismiss`)), a = () => {
		t && t();
	};
	return W.createElement(er, null, W.createElement(`button`, {
		...i,
		tabIndex: -1,
		onClick: a,
		style: {
			width: 1,
			height: 1
		}
	}));
}
var el = W.createContext(null);
function tl(e) {
	let t = re(), { portalContainer: n = t ? null : document.body, isExiting: r } = e, [i, a] = W.useState(!1), o = W.useMemo(() => ({
		contain: i,
		setContain: a
	}), [i, a]), { getContainer: s } = rr();
	if (!e.portalContainer && s && (n = s()), !n) return null;
	let c = e.children;
	return e.disableFocusManagement || (c = W.createElement(H, {
		restoreFocus: !0,
		contain: (e.shouldContainFocus || i) && !r
	}, c)), c = W.createElement(el.Provider, { value: o }, W.createElement(tr, null, W.createElement(J.Provider, { value: null }, c))), oi.createPortal(c, n);
}
function nl() {
	let e = W.useContext(el)?.setContain;
	P(() => {
		e?.(!0);
	}, [e]);
}
var Y = W.createContext(null), rl = W.createContext(null), il = W.forwardRef(function(e, t) {
	[e, t] = c(e, t, Y);
	let n = W.useContext($), r = de(e), i = e.isOpen != null || e.defaultOpen != null || !n ? r : n, a = ar(t, i.isOpen), s = e.isExiting || !e.shouldSkipAnimation && a || !1, l = o(), { direction: u } = se();
	if (l) {
		let t = e.children;
		return typeof t == `function` && (t = t({
			trigger: e.trigger || null,
			placement: `bottom`,
			isEntering: !1,
			isExiting: !1,
			defaultChildren: null
		})), W.createElement(W.Fragment, null, t);
	}
	return i && !i.isOpen && !s ? null : W.createElement(al, {
		...e,
		triggerRef: e.triggerRef,
		state: i,
		popoverRef: t,
		isExiting: s,
		dir: u
	});
});
function al({ state: e, isExiting: t, UNSTABLE_portalContainer: n, clearContexts: r, ...i }) {
	let o = W.useRef(null), c = W.useRef(null), l = W.useContext(rl), u = l && i.trigger === `SubmenuTrigger`, [J, f] = W.useState(!1), { popoverProps: p, underlayProps: N, arrowProps: h, placement: _, triggerAnchorPoint: v } = function(e, t) {
		let { triggerRef: n, popoverRef: r, groupRef: i, isNonModal: o, isKeyboardDismissDisabled: s, shouldCloseOnInteractOutside: c, ...l } = e, u = l.trigger === `SubmenuTrigger`, { overlayProps: J, underlayProps: f } = ui({
			isOpen: t.isOpen,
			onClose: t.close,
			shouldCloseOnBlur: !0,
			isDismissable: !o || u,
			isKeyboardDismissDisabled: s,
			shouldCloseOnInteractOutside: c
		}, i ?? r), { overlayProps: p, arrowProps: N, placement: h, triggerAnchorPoint: Q } = B({
			...l,
			targetRef: n,
			overlayRef: r,
			isOpen: t.isOpen,
			onClose: o && !u ? t.close : null,
			getTargetRect: l.getTargetRect ?? (t.point ? () => new DOMRect(t.point.x, t.point.y, 0, 0) : void 0)
		});
		ca({ isDisabled: o || !t.isOpen }), W.useEffect(() => {
			if (t.isOpen && r.current) return o ? et(i?.current ?? r.current) : V([i?.current ?? r.current], { shouldUseInert: !0 });
		}, [
			o,
			t.isOpen,
			r,
			i
		]);
		let { focusWithinProps: _ } = a(e);
		return {
			popoverProps: E(J, p, _),
			arrowProps: N,
			underlayProps: f,
			placement: h,
			triggerAnchorPoint: Q
		};
	}({
		...i,
		offset: i.offset ?? 8,
		arrowRef: o,
		groupRef: u ? l : c
	}, e), y = i.popoverRef, x = ir(y, !!_ && J), S = i.isEntering || !i.shouldSkipAnimation && x || !1, X = b({
		...i,
		defaultClassName: `react-aria-Popover`,
		values: {
			trigger: i.trigger || null,
			placement: _,
			isEntering: S,
			isExiting: t
		}
	}), w = !i.isNonModal || i.trigger === `SubmenuTrigger` || i.trigger === `PreviewTrigger`, [T, D] = W.useState(i.trigger === `PreviewTrigger`);
	P(() => {
		y.current && D(w && !y.current.querySelector(`[role=dialog]`));
	}, [y, w]), W.useEffect(() => {
		T && i.trigger !== `PreviewTrigger` && (i.trigger !== `SubmenuTrigger` || j() !== `pointer`) && y.current && !M(y.current) && Q(y.current);
	}, [
		T,
		y,
		i.trigger
	]);
	let O = W.useMemo(() => {
		let e = X.children;
		for (let t of [Y, ...r ?? []]) e = W.createElement(t.Provider, { value: null }, e);
		return e;
	}, [X.children, r]), [ee, k] = W.useState(null), A = W.useCallback(() => {
		i.triggerRef.current && k(i.triggerRef.current.getBoundingClientRect().width + `px`);
	}, [i.triggerRef]);
	P(A, [A]), ue({
		ref: X.style?.[`--trigger-width`] ? void 0 : i.triggerRef,
		onResize: A
	});
	let m = {
		...p.style,
		"--trigger-anchor-point": v ? `${v.x}px ${v.y}px` : void 0,
		...X.style,
		"--trigger-width": X.style?.[`--trigger-width`] || ee
	};
	P(() => ia(() => f(!0)), []);
	let te = W.createElement(I.div, {
		...E(s(i, { global: !0 }), p),
		...X,
		id: T ? i.id : void 0,
		role: T ? `dialog` : void 0,
		tabIndex: T ? -1 : void 0,
		"aria-label": i[`aria-label`],
		"aria-labelledby": i[`aria-labelledby`],
		ref: y,
		slot: i.slot || void 0,
		style: m,
		dir: i.dir,
		"data-trigger": i.trigger,
		"data-placement": _,
		"data-entering": S || void 0,
		"data-exiting": t || void 0
	}, !i.isNonModal && W.createElement(dc, { onDismiss: e.close }), W.createElement(ce.Provider, { value: {
		...h,
		placement: _,
		ref: o
	} }, O), W.createElement(dc, { onDismiss: e.close }));
	return u ? W.createElement(tl, {
		...i,
		shouldContainFocus: T && i.trigger !== `PreviewTrigger`,
		isExiting: t,
		portalContainer: n ?? l?.current ?? void 0
	}, te) : W.createElement(tl, {
		...i,
		shouldContainFocus: T && i.trigger !== `PreviewTrigger`,
		isExiting: t,
		portalContainer: n
	}, !i.isNonModal && e.isOpen && W.createElement(`div`, {
		"data-testid": `underlay`,
		...N,
		style: {
			position: `fixed`,
			inset: 0
		}
	}), W.createElement(`div`, {
		ref: c,
		style: { display: `contents` }
	}, W.createElement(rl.Provider, { value: c }, te)));
}
var ol = {};
ol = { longPressMessage: `اضغط مطولاً أو اضغط على Alt + السهم لأسفل لفتح القائمة` };
var sl = {};
sl = { longPressMessage: `Натиснете продължително или натиснете Alt+ стрелка надолу, за да отворите менюто` };
var cl = {};
cl = { longPressMessage: `Dlouhým stiskem nebo stisknutím kláves Alt + šipka dolů otevřete nabídku` };
var ll = {};
ll = { longPressMessage: `Langt tryk eller tryk på Alt + pil ned for at åbne menuen` };
var ul = {};
ul = { longPressMessage: `Drücken Sie lange oder drücken Sie Alt + Nach-unten, um das Menü zu öffnen` };
var dl = {};
dl = { longPressMessage: `Πιέστε παρατεταμένα ή πατήστε Alt + κάτω βέλος για να ανοίξετε το μενού` };
var eu = {};
eu = { longPressMessage: `Long press or press Alt + ArrowDown to open menu` };
var tu = {};
tu = { longPressMessage: `Mantenga pulsado o pulse Alt + flecha abajo para abrir el menú` };
var nu = {};
nu = { longPressMessage: `Menüü avamiseks vajutage pikalt või vajutage klahve Alt + allanool` };
var ru = {};
ru = { longPressMessage: `Avaa valikko painamalla pohjassa tai näppäinyhdistelmällä Alt + Alanuoli` };
var iu = {};
iu = { longPressMessage: `Appuyez de manière prolongée ou appuyez sur Alt\xA0+\xA0Flèche vers le bas pour ouvrir le menu.` };
var au = {};
au = { longPressMessage: `לחץ לחיצה ארוכה או הקש Alt + ArrowDown כדי לפתוח את התפריט` };
var ou = {};
ou = { longPressMessage: `Dugo pritisnite ili pritisnite Alt + strelicu prema dolje za otvaranje izbornika` };
var su = {};
su = { longPressMessage: `Nyomja meg hosszan, vagy nyomja meg az Alt + lefele nyíl gombot a menü megnyitásához` };
var cu = {};
cu = { longPressMessage: `Premi a lungo o premi Alt + Freccia giù per aprire il menu` };
var lu = {};
lu = { longPressMessage: `長押しまたは Alt+下矢印キーでメニューを開く` };
var uu = {};
uu = { longPressMessage: `길게 누르거나 Alt + 아래쪽 화살표를 눌러 메뉴 열기` };
var du = {};
du = { longPressMessage: `Norėdami atidaryti meniu, nuspaudę palaikykite arba paspauskite „Alt + ArrowDown“.` };
var ed = {};
ed = { longPressMessage: `Lai atvērtu izvēlni, turiet nospiestu vai nospiediet taustiņu kombināciju Alt + lejupvērstā bultiņa` };
var td = {};
td = { longPressMessage: `Langt trykk eller trykk Alt + PilNed for å åpne menyen` };
var nd = {};
nd = { longPressMessage: `Druk lang op Alt + pijl-omlaag of druk op Alt om het menu te openen` };
var rd = {};
rd = { longPressMessage: `Naciśnij i przytrzymaj lub naciśnij klawisze Alt + Strzałka w dół, aby otworzyć menu` };
var id = {};
id = { longPressMessage: `Pressione e segure ou pressione Alt + Seta para baixo para abrir o menu` };
var ad = {};
ad = { longPressMessage: `Prima continuamente ou prima Alt + Seta Para Baixo para abrir o menu` };
var od = {};
od = { longPressMessage: `Apăsați lung sau apăsați pe Alt + săgeată în jos pentru a deschide meniul` };
var sd = {};
sd = { longPressMessage: `Нажмите и удерживайте или нажмите Alt + Стрелка вниз, чтобы открыть меню` };
var cd = {};
cd = { longPressMessage: `Ponuku otvoríte dlhým stlačením alebo stlačením klávesu Alt + klávesu so šípkou nadol` };
var ld = {};
ld = { longPressMessage: `Za odprtje menija pritisnite in držite gumb ali pritisnite Alt+puščica navzdol` };
var ud = {};
ud = { longPressMessage: `Dugo pritisnite ili pritisnite Alt + strelicu prema dole da otvorite meni` };
var dd = {};
dd = { longPressMessage: `Håll nedtryckt eller tryck på Alt + pil nedåt för att öppna menyn` };
var ef = {};
ef = { longPressMessage: `Menüyü açmak için uzun basın veya Alt + Aşağı Ok tuşuna basın` };
var tf = {};
tf = { longPressMessage: `Довго або звичайно натисніть комбінацію клавіш Alt і стрілка вниз, щоб відкрити меню` };
var nf = {};
nf = { longPressMessage: `长按或按 Alt + 向下方向键以打开菜单` };
var rf = {};
rf = { longPressMessage: `長按或按 Alt+向下鍵以開啟功能表` };
var af = {};
af = {
	"ar-AE": ol,
	"bg-BG": sl,
	"cs-CZ": cl,
	"da-DK": ll,
	"de-DE": ul,
	"el-GR": dl,
	"en-US": eu,
	"es-ES": tu,
	"et-EE": nu,
	"fi-FI": ru,
	"fr-FR": iu,
	"he-IL": au,
	"hr-HR": ou,
	"hu-HU": su,
	"it-IT": cu,
	"ja-JP": lu,
	"ko-KR": uu,
	"lt-LT": du,
	"lv-LV": ed,
	"nb-NO": td,
	"nl-NL": nd,
	"pl-PL": rd,
	"pt-BR": id,
	"pt-PT": ad,
	"ro-RO": od,
	"ru-RU": sd,
	"sk-SK": cd,
	"sl-SI": ld,
	"sr-SP": ud,
	"sv-SE": dd,
	"tr-TR": ef,
	"uk-UA": tf,
	"zh-CN": nf,
	"zh-TW": rf
};
function of(e, t, n) {
	let { type: r } = e, { isOpen: i } = t, a;
	W.useEffect(() => {
		n && n.current && le.set(n.current, t.close);
	}), r === `menu` ? a = !0 : r === `listbox` && (a = `listbox`);
	let o = k();
	return {
		triggerProps: {
			"aria-haspopup": a,
			"aria-expanded": i,
			"aria-controls": i ? o : void 0,
			onPress: t.toggle
		},
		overlayProps: { id: o }
	};
}
function sf(e, t, n) {
	let { type: r = `menu`, isDisabled: i, trigger: a = `press` } = e, o = k(), { triggerProps: s, overlayProps: c } = of({ type: r }, t, n), l = (e, n, r = `first`) => {
		if (!e || n.isDefaultPrevented()) return !1;
		t.toggle(r);
	}, { keyboardProps: u } = X({
		isDisabled: i,
		shortcuts: {
			Enter: (e) => l(a !== `longPress`, e, `first`),
			" ": (e) => l(a !== `longPress`, e, `first`),
			ArrowDown: (e) => l(a !== `longPress`, e, `first`),
			ArrowUp: (e) => l(a !== `longPress`, e, `last`),
			"Alt+Enter": (e) => l(a === `longPress`, e, `first`),
			"Alt+ ": (e) => l(a === `longPress`, e, `first`),
			"Alt+ArrowDown": (e) => l(!0, e, `first`),
			"Alt+ArrowUp": (e) => l(!0, e, `last`)
		}
	}), J = dn(function(e) {
		return e && e.__esModule ? e.default : e;
	}(af), `@react-aria/menu`), { longPressProps: f } = nn({
		isDisabled: i || a !== `longPress`,
		accessibilityDescription: J.format(`longPressMessage`),
		onLongPressStart() {
			t.close();
		},
		onLongPress() {
			t.open(`first`);
		}
	}), p = {
		preventFocusOnPress: !0,
		onPressStart(e) {
			e.pointerType !== `touch` && e.pointerType !== `keyboard` && !i && (m(e.target), t.open(e.pointerType === `virtual` ? `first` : null));
		},
		onPress(e) {
			e.pointerType === `touch` && !i && (m(e.target), t.toggle());
		}
	};
	delete s.onPress;
	let { contextMenuProps: N } = function(e) {
		let { onContextMenu: t } = e, n = W.useRef(!1), { longPressProps: r } = nn({
			onLongPressStart() {
				n.current = !1;
			},
			onLongPress(e) {
				n.current ? n.current = !1 : t?.({
					target: e.target,
					x: e.x,
					y: e.y
				});
			}
		});
		return t ? { contextMenuProps: E(y() ? r : {}, {
			onContextMenu(e) {
				e.stopPropagation(), e.preventDefault(), n.current = !0;
				let r = e.currentTarget.getBoundingClientRect();
				t({
					target: e.currentTarget,
					x: e.clientX - r.x,
					y: e.clientY - r.y
				});
			},
			onKeyDown(e) {
				if (v() && e.ctrlKey && e.key === `Enter`) {
					n.current = !1;
					let r = e.currentTarget;
					e.stopPropagation(), setTimeout(() => {
						if (n.current) n.current = !1;
						else {
							let e = r.getBoundingClientRect();
							t({
								target: r,
								x: e.width / 2,
								y: e.height / 2
							});
						}
					}, 10);
				}
			}
		}) } : { contextMenuProps: {} };
	}({ onContextMenu(e) {
		let n = e.target.getBoundingClientRect();
		t.setPoint({
			x: n.x + e.x,
			y: n.y + e.y
		}), t.open();
	} }), Q;
	if (W.useEffect(() => {
		if (t.isOpen && a === `contextMenu`) {
			let e = (e) => {
				(e.button === 2 || e.button === 0 && e.ctrlKey === !0) && h(e) === document.body && t.close();
			};
			return document.addEventListener(`mousedown`, e), () => document.removeEventListener(`mousedown`, e);
		}
	}, [t, a]), a === `press`) Q = {
		...p,
		...u
	};
	else if (a === `longPress`) Q = {
		...f,
		...u
	};
	else if (a === `contextMenu`) {
		Q = N;
		let { "aria-haspopup": e, "aria-expanded": t, "aria-controls": n, ...r } = s;
		s = r;
	}
	return {
		menuTriggerProps: {
			...s,
			...Q,
			id: o
		},
		menuProps: {
			...c,
			"aria-labelledby": o,
			autoFocus: t.focusStrategy || !0,
			onClose: t.close
		}
	};
}
var cf = new WeakMap();
function lf(e) {
	let t = de(e), [n, r] = W.useState(null), [i, a] = W.useState([]), o = () => {
		a([]), t.close();
	}, s = (e, t) => {
		a((n) => t > n.length ? n : [...n.slice(0, t), e]);
	}, c = (e, t) => {
		a((n) => n[t] === e ? n.slice(0, t) : n);
	};
	return {
		focusStrategy: n,
		...t,
		open(e = null) {
			r(e), t.open();
		},
		toggle(e = null) {
			r(e), t.toggle();
		},
		close() {
			o();
		},
		expandedKeysStack: i,
		openSubmenu: s,
		closeSubmenu: c
	};
}
var uf = W.createContext(null), C = W.createContext(null), Z = W.createContext(null), df = W.createContext(null);
function ep(e) {
	let t = lf(e), n = W.useRef(null), { menuTriggerProps: r, menuProps: i } = sf({
		...e,
		type: `menu`
	}, t, n), a = W.useRef(null);
	return o() ? null : W.createElement(x, { values: [
		[uf, {
			...i,
			ref: a
		}],
		[$, t],
		[Z, t],
		[Y, {
			trigger: `MenuTrigger`,
			triggerRef: n,
			scrollRef: a,
			placement: `bottom start`,
			"aria-labelledby": i[`aria-labelledby`],
			offset: e.trigger === `contextMenu` ? 0 : void 0
		}]
	] }, W.createElement(nr, {
		...r,
		ref: n,
		isPressed: t.isOpen
	}, e.children));
}
var tp = W.createContext(null);
(class extends lr {
	static {
		this.type = `submenutrigger`;
	}
	filter(e, t, n) {
		let r = e.getItem(this.firstChildKey);
		if (r && n(r.textValue, this)) {
			let n = this.clone();
			return t.addDescendants(n, e), n;
		}
		return null;
	}
});
var np = W.forwardRef(function(e, t) {
	return [e, t] = c(e, t, uf), W.createElement(ti, { content: W.createElement(dr, e) }, (n) => W.createElement(rp, {
		props: e,
		collection: n,
		menuRef: t
	}));
});
function rp({ props: e, collection: t, menuRef: n }) {
	[e, n] = c(e, n, ln);
	let { filter: r, ...i } = e, a = W.useMemo(() => r ? t.filter(r) : t, [t, r]), o = ai({
		...e,
		collection: a,
		children: void 0
	}), l = W.useContext(Z), { isVirtualized: u, CollectionRoot: J } = W.useContext(rn), { menuProps: f } = function(e, t, n) {
		let { shouldFocusWrap: r = !0, onKeyDown: i, onKeyUp: a, ...o } = e;
		!e[`aria-label`] && e[`aria-labelledby`];
		let c = s(e, { labelable: !0 }), { listProps: l } = st({
			...o,
			ref: n,
			selectionManager: t.selectionManager,
			collection: t.collection,
			disabledKeys: t.disabledKeys,
			shouldFocusWrap: r,
			linkBehavior: `override`
		});
		return cf.set(t, {
			onClose: e.onClose,
			onAction: e.onAction,
			shouldUseVirtualFocus: e.shouldUseVirtualFocus
		}), { menuProps: E(c, {
			onKeyDown: i,
			onKeyUp: a
		}, {
			role: `menu`,
			...l,
			onKeyDown: (t) => {
				(t.key !== `Escape` || e.shouldUseVirtualFocus) && l.onKeyDown?.(t);
			}
		}) };
	}({
		...e,
		isVirtualized: u,
		onClose: e.onClose || l?.close
	}, o, n), p = b({
		...e,
		children: void 0,
		defaultClassName: `react-aria-Menu`,
		values: { isEmpty: o.collection.size === 0 }
	}), N = null;
	o.collection.size === 0 && e.renderEmptyState && (N = W.createElement(`div`, {
		role: `menuitem`,
		style: { display: `contents` }
	}, e.renderEmptyState()));
	let h = s(e, { global: !0 });
	return W.createElement(H, null, W.createElement(I.div, {
		...E(h, p, f),
		ref: n,
		slot: e.slot || void 0,
		"data-empty": o.collection.size === 0 || void 0,
		onScroll: e.onScroll
	}, W.createElement(x, { values: [
		[C, o],
		[sr, { elementType: `div` }],
		[an, {
			name: `MenuSection`,
			render: ap
		}],
		[tp, {
			parentMenuRef: n,
			shouldUseVirtualFocus: i?.shouldUseVirtualFocus
		}],
		[g, { shouldCloseOnSelect: e.shouldCloseOnSelect }],
		[ln, null],
		[cn, null],
		[df, o.selectionManager],
		[Z, l ?? lf({})]
	] }, W.createElement(tt, null, W.createElement(J, {
		collection: o.collection,
		persistedKeys: on(o.selectionManager.focusedKey),
		scrollRef: n
	}))), N));
}
var ip = class extends en {
	constructor(e, t) {
		super(e.collection, t), this.parent = e;
	}
	get focusedKey() {
		return this.parent.focusedKey;
	}
	get isFocused() {
		return this.parent.isFocused;
	}
	setFocusedKey(e, t) {
		return this.parent.setFocusedKey(e, t);
	}
	setFocused(e) {
		this.parent.setFocused(e);
	}
	get childFocusStrategy() {
		return this.parent.childFocusStrategy;
	}
};
function ap(e, t, n, r = `react-aria-MenuSection`) {
	let i = W.useContext(C), { CollectionBranch: a } = W.useContext(rn), [o, c] = S(), { headingProps: l, groupProps: u } = function(e) {
		let { heading: t, "aria-label": n } = e, r = k();
		return {
			itemProps: { role: `presentation` },
			headingProps: t ? {
				id: r,
				role: `presentation`
			} : {},
			groupProps: {
				role: `group`,
				"aria-label": n,
				"aria-labelledby": t ? r : void 0
			}
		};
	}({
		heading: c,
		"aria-label": n.props[`aria-label`] ?? void 0
	}), J = b({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		className: n.props?.className,
		style: n.props?.style,
		values: void 0
	}), f = W.useContext(df), p = tn(e), N = e.selectionMode == null ? f : new ip(f, p), h = T(g)?.shouldCloseOnSelect, Q = s(e, { global: !0 });
	return delete Q.id, W.createElement(I.section, {
		...E(Q, J, u),
		ref: t
	}, W.createElement(x, { values: [
		[it, {
			...l,
			ref: o
		}],
		[df, N],
		[g, { shouldCloseOnSelect: e.shouldCloseOnSelect ?? h }]
	] }, W.createElement(a, {
		collection: i.collection,
		parent: n
	})));
}
var op = ni(ri, ap), g = W.createContext(null), sp = ii(r, function(e, t, n) {
	[e, t] = c(e, t, g);
	let r = T(g)?.id, i = W.useContext(C), a = w(t), o = W.useContext(df), { isVirtualized: u } = W.useContext(rn), { menuItemProps: J, labelProps: p, descriptionProps: Q, keyboardShortcutProps: _, ...v } = function(e, t, n) {
		let { id: r, key: i, closeOnSelect: a, shouldCloseOnSelect: o, isVirtualized: c, "aria-haspopup": u, onPressStart: J, onPressUp: f, onPress: p, onPressChange: Q, onPressEnd: _, onClick: v, onHoverStart: y, onHoverChange: b, onHoverEnd: x, onKeyDown: S, onKeyUp: w, onFocus: T, onFocusChange: O, onBlur: k, selectionManager: j = t.selectionManager } = e, M = !!u, m = M && e[`aria-expanded`] === `true`, P = e.isDisabled ?? j.isDisabled(i), F = e.isSelected ?? j.isSelected(i), I = cf.get(t), L = t.collection.getItem(i), re = e.onClose || I.onClose, ie = te(), oe = () => {
			M || (L?.props?.onAction ? L.props.onAction() : e.onAction && e.onAction(i), I.onAction && (0, I.onAction)(i, L?.value));
		}, z = `menuitem`;
		M || (j.selectionMode === `single` ? z = `menuitemradio` : j.selectionMode === `multiple` && (z = `menuitemcheckbox`));
		let se = R(), ce = R(), le = R(), B = {
			id: r,
			"aria-disabled": P || void 0,
			role: z,
			"aria-label": e[`aria-label`],
			"aria-labelledby": se,
			"aria-describedby": [
				e[`aria-describedby`],
				ce,
				le
			].filter(Boolean).join(` `) || void 0,
			"aria-controls": e[`aria-controls`],
			"aria-haspopup": u,
			"aria-expanded": e[`aria-expanded`]
		};
		if (j.selectionMode !== `none` && !M && (B[`aria-checked`] = F), c) {
			let e = Number(L?.index);
			B[`aria-posinset`] = Number.isNaN(e) ? void 0 : e + 1, B[`aria-setsize`] = ot(t.collection);
		}
		let ue = W.useRef(!1), de = (e) => {
			Q?.(e), ue.current = e;
		}, V = W.useRef(null), et = (e) => {
			e.pointerType !== `keyboard` && (V.current = { pointerType: e.pointerType }), e.pointerType === `mouse` && (ue.current || e.target.click()), f?.(e);
		}, tt = (e) => {
			v?.(e), oe(), ae(e, ie, L.props.href, L?.props.routerOptions);
			let t = V.current?.pointerType === `keyboard` ? V.current?.key === `Enter` || j.selectionMode === `none` || j.isLink(i) : j.selectionMode !== `multiple` || j.isLink(i);
			t = o ?? a ?? t, re && !M && t && re(), V.current = null;
		}, { itemProps: H, isFocused: nt } = dt({
			id: r,
			selectionManager: j,
			key: i,
			ref: n,
			shouldSelectOnPressUp: !0,
			allowsDifferentPressOrigin: !0,
			linkBehavior: `none`,
			shouldUseVirtualFocus: I.shouldUseVirtualFocus
		}), { pressProps: rt, isPressed: it } = l({
			onPressStart: J,
			onPress: p,
			onPressUp: et,
			onPressChange: de,
			onPressEnd: _,
			isDisabled: P
		}), { hoverProps: at } = N({
			isDisabled: P,
			onHoverStart(e) {
				!ee() && !(m && u) && (j.setFocused(!0), j.setFocusedKey(i)), y?.(e);
			},
			onHoverChange: b,
			onHoverEnd: x
		}), { keyboardProps: st } = X({
			shortcuts: {
				" ": (e) => {
					V.current = {
						pointerType: `keyboard`,
						key: ` `
					}, h(e).click(), D(`keyboard`);
				},
				Enter: (e) => {
					V.current = {
						pointerType: `keyboard`,
						key: `Enter`
					};
					let t = h(e);
					if (t.tagName !== `A`) t.click(), D(`keyboard`);
					else return D(`keyboard`), {
						shouldPreventDefault: !1,
						shouldContinuePropagation: !1
					};
				}
			},
			onKeyDown: S,
			onKeyUp: w
		}), { focusableProps: ct } = ne({
			onBlur: k,
			onFocus: T,
			onFocusChange: O
		}, n), lt = s(L?.props);
		delete lt.id;
		let ut = A(L?.props);
		return {
			menuItemProps: {
				...B,
				...E(lt, ut, M ? {
					onFocus: H.onFocus,
					"data-collection": H[`data-collection`],
					"data-key": H[`data-key`]
				} : H, rt, at, st, ct, I.shouldUseVirtualFocus || M ? { onMouseDown: (e) => e.preventDefault() } : void 0, P ? void 0 : { onClick: tt }),
				tabIndex: H.tabIndex != null && m && !I.shouldUseVirtualFocus ? -1 : H.tabIndex
			},
			labelProps: { id: se },
			descriptionProps: { id: ce },
			keyboardShortcutProps: { id: le },
			isFocused: nt,
			isFocusVisible: nt && j.isFocused && ee() && !m,
			isSelected: F,
			isPressed: it,
			isDisabled: P
		};
	}({
		...e,
		id: r,
		key: n.key,
		selectionManager: o,
		isVirtualized: u
	}, i, a), { hoverProps: y, isHovered: S } = N({ isDisabled: v.isDisabled }), O = b({
		...e,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-MenuItem`,
		values: {
			...v,
			isHovered: S,
			isFocusVisible: v.isFocusVisible,
			selectionMode: o.selectionMode,
			selectionBehavior: o.selectionBehavior,
			hasSubmenu: !!e[`aria-haspopup`],
			isOpen: e[`aria-expanded`] === `true`
		}
	}), k = e.href ? I.a : I.div, j = s(e, { global: !0 });
	return delete j.id, delete j.onClick, W.createElement(k, {
		...E(j, O, J, y),
		ref: a,
		"data-disabled": v.isDisabled || void 0,
		"data-hovered": S || void 0,
		"data-focused": v.isFocused || void 0,
		"data-focus-visible": v.isFocusVisible || void 0,
		"data-pressed": v.isPressed || void 0,
		"data-selected": v.isSelected || void 0,
		"data-selection-mode": o.selectionMode === `none` ? void 0 : o.selectionMode,
		"data-has-submenu": !!e[`aria-haspopup`] || void 0,
		"data-open": e[`aria-expanded`] === `true` || void 0
	}, W.createElement(x, { values: [
		[cr, { slots: {
			[f]: p,
			label: p,
			description: Q
		} }],
		[or, _],
		[nt, { isSelected: v.isSelected }]
	] }, O.children));
});
ii(ei, function(e, t, n) {
	let r = W.useContext(C), { isLoading: i, onLoadMore: a, scrollOffset: o, ...c } = e, l = W.useRef(null), u = W.useMemo(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: l,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]);
	ct(u, l);
	let J = b({
		...c,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-MenuLoadingIndicator`,
		values: void 0
	});
	return W.createElement(W.Fragment, null, W.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: ut(!0)
	}, W.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: l,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), i && J.children && W.createElement(W.Fragment, null, W.createElement(I.div, {
		...E(s(e, { global: !0 }), { tabIndex: -1 }),
		...J,
		role: `menuitem`,
		ref: t
	}, J.children)));
});
var cp = W.createContext(null), $ = W.createContext(null);
function lp(e) {
	let t = lf(e), n = W.useRef(null), { triggerProps: r, overlayProps: i } = of({ type: `dialog` }, t, n);
	return r.id = k(), i[`aria-labelledby`] = r.id, o() ? null : W.createElement(x, { values: [
		[$, t],
		[Z, t],
		[cp, i],
		[Y, {
			trigger: `DialogTrigger`,
			triggerRef: n,
			id: i.id,
			"aria-labelledby": i[`aria-labelledby`]
		}]
	] }, W.createElement(nr, {
		...r,
		ref: n,
		isPressed: t.isOpen
	}, e.children));
}
var up = W.forwardRef(function(e, t) {
	let n = e[`aria-labelledby`];
	[e, t] = c(e, t, cp);
	let { dialogProps: r, titleProps: i, contentProps: a } = function(e, t) {
		let { role: n = `dialog`, isEntering: r } = e, i = R();
		i = e[`aria-label`] ? void 0 : i;
		let a = R();
		a = n === `alertdialog` && !e[`aria-describedby`] ? a : void 0;
		let o = W.useRef(!1);
		W.useEffect(() => {
			if (!r && t.current && !M(t.current)) {
				Q(t.current);
				let e = setTimeout(() => {
					(p() === t.current || p() === document.body) && (o.current = !0, t.current && (t.current.blur(), Q(t.current)), o.current = !1);
				}, 500);
				return () => {
					clearTimeout(e);
				};
			}
		}, [t, r]), nl(), W.useRef(!1), W.useEffect(() => {});
		let c = e[`aria-describedby`] ?? a;
		return {
			dialogProps: {
				...s(e, { labelable: !0 }),
				role: n,
				tabIndex: -1,
				"aria-labelledby": e[`aria-labelledby`] ?? i,
				"aria-describedby": c,
				onBlur: (e) => {
					o.current && e.stopPropagation();
				}
			},
			titleProps: { id: i },
			contentProps: { id: a }
		};
	}({
		...e,
		"aria-labelledby": n
	}, t), o = W.useContext($);
	!r[`aria-label`] && !r[`aria-labelledby`] && e[`aria-labelledby`] && (r[`aria-labelledby`] = e[`aria-labelledby`]);
	let l = b({
		defaultClassName: `react-aria-Dialog`,
		className: e.className,
		style: e.style,
		children: e.children,
		values: { close: o?.close || (() => {}) }
	}), u = s(e, { global: !0 });
	return W.createElement(I.section, {
		...E(u, l, r),
		render: e.render,
		ref: t,
		slot: e.slot || void 0
	}, W.createElement(x, { values: [
		[si, { slots: {
			[f]: {},
			title: {
				...i,
				level: 2
			}
		} }],
		[cr, { slots: {
			[f]: {},
			description: a
		} }],
		[oe, { slots: {
			[f]: {},
			close: { onPress: () => o?.close() }
		} }]
	] }, l.children));
});
export { ui as _, ep as a, np as c, Y as d, nl as f, ia as g, ca as h, $ as i, sf as l, dc as m, up as n, sp as o, tl as p, cp as r, op as s, lp as t, il as u, ci as v, si as y };
