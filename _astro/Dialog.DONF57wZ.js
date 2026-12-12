import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, $t as n, At as r, Bt as i, F as a, G as o, H as s, Ht as c, I as l, It as u, J as d, Kt as f, Mt as p, N as m, Pt as h, Q as g, Rt as _, St as v, Tt as y, Ut as b, Vt as x, Wt as S, X as C, Xt as w, Yt as T, Zt as E, at as D, bt as O, ct as ee, en as k, ft as te, it as ne, jt as A, kt as j, mt as re, nn as M, nt as N, q as ie, qt as P, rn as F, tn as I, tt as ae, ut as oe, v as se, z as ce } from "./useOverflow.7j_41BBS.js";
import { n as L, t as le } from "./react-dom.B9zIfLd2.js";
import { a as ue, i as de, n as R, r as fe, t as pe } from "./useOverlayTriggerState.pfFp3TQR.js";
import { n as z, t as me } from "./ariaHideOutside.BZq-oB49.js";
import { c as he, n as B, s as ge, t as _e } from "./FocusScope.B2Y9HiZ4.js";
import { c as ve, l as ye, n as be, r as xe, t as Se } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { g as Ce, i as we, l as Te, n as Ee, r as De, u as Oe, v as ke, x as Ae, y as je } from "./useCollection.Bt84NdY_.js";
import { a as Me, n as Ne, o as V, r as Pe, s as Fe } from "./Autocomplete.CNndoq1L.js";
import { n as Ie } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { t as Le } from "./VisuallyHidden.CyBsnN3z.js";
import { n as Re, t as ze } from "./PressResponder.CZITLnQC.js";
import { n as Be } from "./PortalProvider.C0xkHnu_.js";
import { n as Ve, t as He } from "./animation.LM7Lw6Q6.js";
import { n as Ue } from "./Keyboard.BjuBC3YE.js";
import { n as We } from "./Separator.9jSqmTVG.js";
import { n as Ge } from "./Text.diwsWZcL.js";
import { d as Ke, f as qe, i as Je, l as Ye, n as Xe, r as Ze, s as Qe, t as $e } from "./CollectionBuilder.DeELan4F.js";
import { t as et } from "./useTreeState.BcTjqeeQ.js";
var H = e(L(), 1), tt = (0, H.createContext)({}), nt = (0, H.forwardRef)(function(e, t) {
	[e, t] = c(e, t, tt);
	let { children: n, level: r = 3, className: i, ...a } = e, o = P[`h${r}`];
	return H.createElement(o, {
		...a,
		ref: t,
		className: i ?? `react-aria-Heading`
	}, n);
});
function rt(e) {
	let { ref: t, onInteractOutside: n, isDisabled: r, onInteractOutsideStart: i } = e, a = (0, H.useRef)({
		isPointerDown: !1,
		ignoreEmulatedMouseEvents: !1
	}), o = N((e) => {
		n && it(e, t) && (i && i(e), a.current.isPointerDown = !0);
	}), s = N((e) => {
		n && n(e);
	});
	(0, H.useEffect)(() => {
		let e = a.current;
		if (r) return;
		let n = t.current, i = _(n);
		if (typeof PointerEvent < `u`) {
			let n = (n) => {
				e.isPointerDown && it(n, t) && s(n), e.isPointerDown = !1;
			};
			return i.addEventListener(`pointerdown`, o, !0), i.addEventListener(`click`, n, !0), () => {
				i.removeEventListener(`pointerdown`, o, !0), i.removeEventListener(`click`, n, !0);
			};
		}
	}, [t, r]);
}
function it(e, t) {
	if (e.button > 0) return !1;
	let n = h(e);
	if (n) {
		let e = n.ownerDocument;
		if (!e || !r(e.documentElement, n) || n.closest(`[data-react-aria-top-layer]`)) return !1;
	}
	return t.current ? !e.composedPath().includes(t.current) : !1;
}
var U = [];
function at(e, t) {
	let { onClose: n, shouldCloseOnBlur: r, isOpen: i, isDismissable: o = !1, isKeyboardDismissDisabled: s = !1, shouldCloseOnInteractOutside: c } = e, l = (0, H.useRef)(void 0);
	(0, H.useEffect)(() => {
		if (i && !U.includes(t)) return U.push(t), () => {
			let e = U.indexOf(t);
			e >= 0 && U.splice(e, 1);
		};
	}, [i, t]);
	let u = () => {
		U[U.length - 1] === t && n && n();
	}, d = (e) => {
		let n = U[U.length - 1];
		l.current = n, (!c || c(h(e))) && n === t && e.stopPropagation();
	}, f = (e) => {
		(!c || c(h(e))) && (U[U.length - 1] === t && e.stopPropagation(), l.current === t && u()), l.current = void 0;
	}, { keyboardProps: p } = C({ shortcuts: { Escape: () => {
		if (!s) u();
		else return !1;
	} } });
	rt({
		ref: t,
		onInteractOutside: o && i ? f : void 0,
		onInteractOutsideStart: d
	});
	let { focusWithinProps: m } = a({
		isDisabled: !r,
		onBlurWithin: (e) => {
			e.relatedTarget && !_e(e.relatedTarget) && (!c || c(e.relatedTarget)) && n?.();
		}
	});
	return {
		overlayProps: {
			...p,
			...m
		},
		underlayProps: {}
	};
}
var ot = 200, st = 50, ct = 600, W = new WeakMap(), G = new Set(), K = new Set();
function lt(e, t) {
	let n = V();
	if (e !== n || t.aborted) for (let e of K) e(n), K.delete(e);
	if (!e && n && O() && !t.aborted) window.clearInterval(W.get(window)), W.set(window, ut(ot));
	else {
		if (e !== n || t.aborted) for (let e of G) e(n), G.delete(e);
		(K.size + G.size <= 0 || t.aborted) && (window.clearInterval(W.get(window)), W.delete(window));
	}
}
function ut(e = ct) {
	return window.setInterval(lt, st, V(), AbortSignal.timeout(e));
}
function dt(e) {
	if (!Me()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = document.hasFocus() ? p() : null, n = Fe(t);
			if (V() === n || V() && !n) return e(n);
			K.add(e), W.has(window) || W.set(window, ut());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), K.delete(e);
	};
}
function ft(e) {
	if (!Me()) return e(!1), () => {};
	let t = window.requestAnimationFrame(() => {
		t = window.requestAnimationFrame(() => {
			let t = document.hasFocus() ? p() : null, n = Fe(t);
			if (V() === n) return e(n);
			G.add(e), W.has(window) || W.set(window, ut());
		});
	});
	return () => {
		window.cancelAnimationFrame(t), G.delete(e);
	};
}
var pt = typeof document < `u` && window.visualViewport, q = 0, mt;
function ht(e = {}) {
	let { isDisabled: t, UNSTABLE_overrideFocus: n } = e;
	M(() => {
		if (!t) return q++, q === 1 && (mt = y() && O() ? _t() : gt(n)), () => {
			q--, q === 0 && mt();
		};
	}, [t, n]);
}
function gt(e) {
	let t = window.innerWidth - document.documentElement.clientWidth;
	return F(t > 0 && (`scrollbarGutter` in document.documentElement.style ? u(document.documentElement, `scrollbar-gutter`, `stable`) : u(document.documentElement, `padding-right`, `${t}px`)), u(document.documentElement, `overflow`, `hidden`), e && yt(), e && Me() && vt());
}
function _t() {
	let e = u(document.documentElement, `overflow`, `hidden`), t, n = !1, r = (e) => {
		let r = h(e);
		t = Ce(r, !0) ? r : ye(r, !0), n = !1;
		let i = r.ownerDocument.defaultView.getSelection();
		i && !i.isCollapsed && i.containsNode(r, !0) && (n = !0), e.composedPath().some((e) => e instanceof HTMLInputElement && e.type === `range`) && (n = !0), `selectionStart` in r && `selectionEnd` in r && r.selectionStart < r.selectionEnd && r.ownerDocument.activeElement === r && (n = !0);
	}, a = document.createElement(`style`), o = ce();
	o && (a.nonce = o), a.textContent = `@layer {
  * {
    overscroll-behavior: contain;
  }
}`, document.head.prepend(a);
	let s = (e) => {
		e.touches.length === 2 || n || (!t || t === document.documentElement || t === document.body || t.scrollHeight === t.clientHeight && t.scrollWidth === t.clientWidth) && e.preventDefault();
	}, c = yt(), l = F(i(document, `touchstart`, r, {
		passive: !1,
		capture: !0
	}), i(document, `touchmove`, s, {
		passive: !1,
		capture: !0
	}), vt());
	return () => {
		e(), l(), a.remove(), c();
	};
}
function vt() {
	return i(document, `blur`, (e) => {
		let t = h(e), n = e.relatedTarget;
		n && Fe(n) ? n.focus() : n || (t.parentElement?.closest(`[tabindex]`))?.focus({ preventScroll: !0 });
	}, !0);
}
function yt() {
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
					p() === this && bt(this);
				};
				dt((t) => t ? e() : ft(() => e()));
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
function bt(e) {
	let t = document.scrollingElement || document.documentElement, n = e;
	for (; n && n !== t && n.isConnected;) {
		let e = ye(n);
		if (e !== document.documentElement && e !== document.body && e !== n) {
			let t = e.getBoundingClientRect(), r = n.getBoundingClientRect();
			if (r.top < t.top || r.bottom > t.top + n.clientHeight) {
				let n = t.bottom;
				pt && (n = Math.min(n, pt.offsetTop + pt.height));
				let i = r.top - t.top - ((n - t.top) / 2 - r.height / 2);
				e.scrollTo({
					top: Math.max(0, Math.min(e.scrollHeight - e.clientHeight, e.scrollTop + i)),
					behavior: `smooth`
				});
			}
		}
		n = e.parentElement;
	}
}
function xt(e, t) {
	let { triggerRef: n, popoverRef: r, groupRef: i, isNonModal: o, isKeyboardDismissDisabled: s, shouldCloseOnInteractOutside: c, ...l } = e, u = l.trigger === `SubmenuTrigger`, { overlayProps: d, underlayProps: f } = at({
		isOpen: t.isOpen,
		onClose: t.close,
		shouldCloseOnBlur: !0,
		isDismissable: !o || u,
		isKeyboardDismissDisabled: s,
		shouldCloseOnInteractOutside: c
	}, i ?? r), { overlayProps: p, arrowProps: m, placement: h, triggerAnchorPoint: g } = R({
		...l,
		targetRef: n,
		overlayRef: r,
		isOpen: t.isOpen,
		onClose: o && !u ? t.close : null,
		getTargetRect: l.getTargetRect ?? (t.point ? () => new DOMRect(t.point.x, t.point.y, 0, 0) : void 0)
	});
	ht({ isDisabled: o || !t.isOpen }), (0, H.useEffect)(() => {
		if (t.isOpen && r.current) return o ? me(i?.current ?? r.current) : z([i?.current ?? r.current], { shouldUseInert: !0 });
	}, [
		o,
		t.isOpen,
		r,
		i
	]);
	let { focusWithinProps: _ } = a(e);
	return {
		popoverProps: E(d, p, _),
		arrowProps: m,
		underlayProps: f,
		placement: h,
		triggerAnchorPoint: g
	};
}
var St = {};
St = { dismiss: `تجاهل` };
var Ct = {};
Ct = { dismiss: `Отхвърляне` };
var wt = {};
wt = { dismiss: `Odstranit` };
var Tt = {};
Tt = { dismiss: `Luk` };
var Et = {};
Et = { dismiss: `Schließen` };
var Dt = {};
Dt = { dismiss: `Απόρριψη` };
var Ot = {};
Ot = { dismiss: `Dismiss` };
var kt = {};
kt = { dismiss: `Descartar` };
var At = {};
At = { dismiss: `Lõpeta` };
var jt = {};
jt = { dismiss: `Hylkää` };
var Mt = {};
Mt = { dismiss: `Rejeter` };
var Nt = {};
Nt = { dismiss: `התעלם` };
var Pt = {};
Pt = { dismiss: `Odbaci` };
var Ft = {};
Ft = { dismiss: `Elutasítás` };
var It = {};
It = { dismiss: `Ignora` };
var Lt = {};
Lt = { dismiss: `閉じる` };
var Rt = {};
Rt = { dismiss: `무시` };
var zt = {};
zt = { dismiss: `Atmesti` };
var Bt = {};
Bt = { dismiss: `Nerādīt` };
var Vt = {};
Vt = { dismiss: `Lukk` };
var Ht = {};
Ht = { dismiss: `Negeren` };
var Ut = {};
Ut = { dismiss: `Zignoruj` };
var Wt = {};
Wt = { dismiss: `Descartar` };
var Gt = {};
Gt = { dismiss: `Dispensar` };
var Kt = {};
Kt = { dismiss: `Revocare` };
var qt = {};
qt = { dismiss: `Пропустить` };
var Jt = {};
Jt = { dismiss: `Zrušiť` };
var Yt = {};
Yt = { dismiss: `Opusti` };
var Xt = {};
Xt = { dismiss: `Odbaci` };
var Zt = {};
Zt = { dismiss: `Avvisa` };
var Qt = {};
Qt = { dismiss: `Kapat` };
var $t = {};
$t = { dismiss: `Скасувати` };
var en = {};
en = { dismiss: `取消` };
var tn = {};
tn = { dismiss: `關閉` };
var nn = {};
nn = {
	"ar-AE": St,
	"bg-BG": Ct,
	"cs-CZ": wt,
	"da-DK": Tt,
	"de-DE": Et,
	"el-GR": Dt,
	"en-US": Ot,
	"es-ES": kt,
	"et-EE": At,
	"fi-FI": jt,
	"fr-FR": Mt,
	"he-IL": Nt,
	"hr-HR": Pt,
	"hu-HU": Ft,
	"it-IT": It,
	"ja-JP": Lt,
	"ko-KR": Rt,
	"lt-LT": zt,
	"lv-LV": Bt,
	"nb-NO": Vt,
	"nl-NL": Ht,
	"pl-PL": Ut,
	"pt-BR": Wt,
	"pt-PT": Gt,
	"ro-RO": Kt,
	"ru-RU": qt,
	"sk-SK": Jt,
	"sl-SI": Yt,
	"sr-SP": Xt,
	"sv-SE": Zt,
	"tr-TR": Qt,
	"uk-UA": $t,
	"zh-CN": en,
	"zh-TW": tn
};
function rn(e) {
	return e && e.__esModule ? e.default : e;
}
function an(e) {
	let { onDismiss: t, ...n } = e, r = Ie(rn(nn), `@react-aria/overlays`), i = ae(n, r.format(`dismiss`)), a = () => {
		t && t();
	};
	return H.createElement(Le, null, H.createElement(`button`, {
		...i,
		tabIndex: -1,
		onClick: a,
		style: {
			width: 1,
			height: 1
		}
	}));
}
var on = e(le(), 1), sn = H.createContext(null);
function cn(e) {
	let t = I(), { portalContainer: n = t ? null : document.body, isExiting: r } = e, [i, a] = (0, H.useState)(!1), o = (0, H.useMemo)(() => ({
		contain: i,
		setContain: a
	}), [i, a]), { getContainer: s } = Be();
	if (!e.portalContainer && s && (n = s()), !n) return null;
	let c = e.children;
	return e.disableFocusManagement || (c = H.createElement(B, {
		restoreFocus: !0,
		contain: (e.shouldContainFocus || i) && !r
	}, c)), c = H.createElement(sn.Provider, { value: o }, H.createElement(Re, null, H.createElement(d.Provider, { value: null }, c))), on.createPortal(c, n);
}
function ln() {
	let e = (0, H.useContext)(sn)?.setContain;
	M(() => {
		e?.(!0);
	}, [e]);
}
var J = (0, H.createContext)(null), un = (0, H.createContext)(null), dn = (0, H.forwardRef)(function(e, n) {
	[e, n] = c(e, n, J);
	let r = (0, H.useContext)($), i = pe(e), a = e.isOpen != null || e.defaultOpen != null || !r ? i : r, s = He(n, a.isOpen), l = e.isExiting || !e.shouldSkipAnimation && s || !1, u = o(), { direction: d } = t();
	if (u) {
		let t = e.children;
		return typeof t == `function` && (t = t({
			trigger: e.trigger || null,
			placement: `bottom`,
			isEntering: !1,
			isExiting: !1,
			defaultChildren: null
		})), H.createElement(H.Fragment, null, t);
	}
	return a && !a.isOpen && !l ? null : H.createElement(fn, {
		...e,
		triggerRef: e.triggerRef,
		state: a,
		popoverRef: n,
		isExiting: l,
		dir: d
	});
});
function fn({ state: e, isExiting: t, UNSTABLE_portalContainer: n, clearContexts: r, ...i }) {
	let a = (0, H.useRef)(null), o = (0, H.useRef)(null), c = (0, H.useContext)(un), l = c && i.trigger === `SubmenuTrigger`, [u, d] = (0, H.useState)(!1), { popoverProps: f, underlayProps: p, arrowProps: m, placement: h, triggerAnchorPoint: _ } = xt({
		...i,
		offset: i.offset ?? 8,
		arrowRef: a,
		groupRef: l ? c : o
	}, e), v = i.popoverRef, y = Ve(v, !!h && u), x = i.isEntering || !i.shouldSkipAnimation && y || !1, S = b({
		...i,
		defaultClassName: `react-aria-Popover`,
		values: {
			trigger: i.trigger || null,
			placement: h,
			isEntering: x,
			isExiting: t
		}
	}), C = !i.isNonModal || i.trigger === `SubmenuTrigger` || i.trigger === `PreviewTrigger`, [w, T] = (0, H.useState)(i.trigger === `PreviewTrigger`);
	M(() => {
		v.current && T(C && !v.current.querySelector(`[role=dialog]`));
	}, [v, C]), (0, H.useEffect)(() => {
		w && i.trigger !== `PreviewTrigger` && (i.trigger !== `SubmenuTrigger` || ne() !== `pointer`) && v.current && !A(v.current) && g(v.current);
	}, [
		w,
		v,
		i.trigger
	]);
	let D = (0, H.useMemo)(() => {
		let e = S.children;
		for (let t of [J, ...r ?? []]) e = H.createElement(t.Provider, { value: null }, e);
		return e;
	}, [S.children, r]), [O, ee] = (0, H.useState)(null), k = (0, H.useCallback)(() => {
		i.triggerRef.current && ee(i.triggerRef.current.getBoundingClientRect().width + `px`);
	}, [i.triggerRef]);
	M(k, [k]), fe({
		ref: S.style?.[`--trigger-width`] ? void 0 : i.triggerRef,
		onResize: k
	});
	let te = {
		...f.style,
		"--trigger-anchor-point": _ ? `${_.x}px ${_.y}px` : void 0,
		...S.style,
		"--trigger-width": S.style?.[`--trigger-width`] || O
	};
	M(() => dt(() => d(!0)), []);
	let j = H.createElement(P.div, {
		...E(s(i, { global: !0 }), f),
		...S,
		id: w ? i.id : void 0,
		role: w ? `dialog` : void 0,
		tabIndex: w ? -1 : void 0,
		"aria-label": i[`aria-label`],
		"aria-labelledby": i[`aria-labelledby`],
		ref: v,
		slot: i.slot || void 0,
		style: te,
		dir: i.dir,
		"data-trigger": i.trigger,
		"data-placement": h,
		"data-entering": x || void 0,
		"data-exiting": t || void 0
	}, !i.isNonModal && H.createElement(an, { onDismiss: e.close }), H.createElement(ue.Provider, { value: {
		...m,
		placement: h,
		ref: a
	} }, D), H.createElement(an, { onDismiss: e.close }));
	return l ? H.createElement(cn, {
		...i,
		shouldContainFocus: w && i.trigger !== `PreviewTrigger`,
		isExiting: t,
		portalContainer: n ?? c?.current ?? void 0
	}, j) : H.createElement(cn, {
		...i,
		shouldContainFocus: w && i.trigger !== `PreviewTrigger`,
		isExiting: t,
		portalContainer: n
	}, !i.isNonModal && e.isOpen && H.createElement(`div`, {
		"data-testid": `underlay`,
		...p,
		style: {
			position: `fixed`,
			inset: 0
		}
	}), H.createElement(`div`, {
		ref: o,
		style: { display: `contents` }
	}, H.createElement(un.Provider, { value: o }, j)));
}
var pn = {};
pn = { longPressMessage: `اضغط مطولاً أو اضغط على Alt + السهم لأسفل لفتح القائمة` };
var mn = {};
mn = { longPressMessage: `Натиснете продължително или натиснете Alt+ стрелка надолу, за да отворите менюто` };
var hn = {};
hn = { longPressMessage: `Dlouhým stiskem nebo stisknutím kláves Alt + šipka dolů otevřete nabídku` };
var gn = {};
gn = { longPressMessage: `Langt tryk eller tryk på Alt + pil ned for at åbne menuen` };
var _n = {};
_n = { longPressMessage: `Drücken Sie lange oder drücken Sie Alt + Nach-unten, um das Menü zu öffnen` };
var vn = {};
vn = { longPressMessage: `Πιέστε παρατεταμένα ή πατήστε Alt + κάτω βέλος για να ανοίξετε το μενού` };
var yn = {};
yn = { longPressMessage: `Long press or press Alt + ArrowDown to open menu` };
var bn = {};
bn = { longPressMessage: `Mantenga pulsado o pulse Alt + flecha abajo para abrir el menú` };
var xn = {};
xn = { longPressMessage: `Menüü avamiseks vajutage pikalt või vajutage klahve Alt + allanool` };
var Sn = {};
Sn = { longPressMessage: `Avaa valikko painamalla pohjassa tai näppäinyhdistelmällä Alt + Alanuoli` };
var Cn = {};
Cn = { longPressMessage: `Appuyez de manière prolongée ou appuyez sur Alt\xA0+\xA0Flèche vers le bas pour ouvrir le menu.` };
var wn = {};
wn = { longPressMessage: `לחץ לחיצה ארוכה או הקש Alt + ArrowDown כדי לפתוח את התפריט` };
var Tn = {};
Tn = { longPressMessage: `Dugo pritisnite ili pritisnite Alt + strelicu prema dolje za otvaranje izbornika` };
var En = {};
En = { longPressMessage: `Nyomja meg hosszan, vagy nyomja meg az Alt + lefele nyíl gombot a menü megnyitásához` };
var Dn = {};
Dn = { longPressMessage: `Premi a lungo o premi Alt + Freccia giù per aprire il menu` };
var On = {};
On = { longPressMessage: `長押しまたは Alt+下矢印キーでメニューを開く` };
var kn = {};
kn = { longPressMessage: `길게 누르거나 Alt + 아래쪽 화살표를 눌러 메뉴 열기` };
var An = {};
An = { longPressMessage: `Norėdami atidaryti meniu, nuspaudę palaikykite arba paspauskite „Alt + ArrowDown“.` };
var jn = {};
jn = { longPressMessage: `Lai atvērtu izvēlni, turiet nospiestu vai nospiediet taustiņu kombināciju Alt + lejupvērstā bultiņa` };
var Mn = {};
Mn = { longPressMessage: `Langt trykk eller trykk Alt + PilNed for å åpne menyen` };
var Nn = {};
Nn = { longPressMessage: `Druk lang op Alt + pijl-omlaag of druk op Alt om het menu te openen` };
var Pn = {};
Pn = { longPressMessage: `Naciśnij i przytrzymaj lub naciśnij klawisze Alt + Strzałka w dół, aby otworzyć menu` };
var Fn = {};
Fn = { longPressMessage: `Pressione e segure ou pressione Alt + Seta para baixo para abrir o menu` };
var In = {};
In = { longPressMessage: `Prima continuamente ou prima Alt + Seta Para Baixo para abrir o menu` };
var Ln = {};
Ln = { longPressMessage: `Apăsați lung sau apăsați pe Alt + săgeată în jos pentru a deschide meniul` };
var Rn = {};
Rn = { longPressMessage: `Нажмите и удерживайте или нажмите Alt + Стрелка вниз, чтобы открыть меню` };
var zn = {};
zn = { longPressMessage: `Ponuku otvoríte dlhým stlačením alebo stlačením klávesu Alt + klávesu so šípkou nadol` };
var Bn = {};
Bn = { longPressMessage: `Za odprtje menija pritisnite in držite gumb ali pritisnite Alt+puščica navzdol` };
var Vn = {};
Vn = { longPressMessage: `Dugo pritisnite ili pritisnite Alt + strelicu prema dole da otvorite meni` };
var Hn = {};
Hn = { longPressMessage: `Håll nedtryckt eller tryck på Alt + pil nedåt för att öppna menyn` };
var Un = {};
Un = { longPressMessage: `Menüyü açmak için uzun basın veya Alt + Aşağı Ok tuşuna basın` };
var Wn = {};
Wn = { longPressMessage: `Довго або звичайно натисніть комбінацію клавіш Alt і стрілка вниз, щоб відкрити меню` };
var Gn = {};
Gn = { longPressMessage: `长按或按 Alt + 向下方向键以打开菜单` };
var Kn = {};
Kn = { longPressMessage: `長按或按 Alt+向下鍵以開啟功能表` };
var qn = {};
qn = {
	"ar-AE": pn,
	"bg-BG": mn,
	"cs-CZ": hn,
	"da-DK": gn,
	"de-DE": _n,
	"el-GR": vn,
	"en-US": yn,
	"es-ES": bn,
	"et-EE": xn,
	"fi-FI": Sn,
	"fr-FR": Cn,
	"he-IL": wn,
	"hr-HR": Tn,
	"hu-HU": En,
	"it-IT": Dn,
	"ja-JP": On,
	"ko-KR": kn,
	"lt-LT": An,
	"lv-LV": jn,
	"nb-NO": Mn,
	"nl-NL": Nn,
	"pl-PL": Pn,
	"pt-BR": Fn,
	"pt-PT": In,
	"ro-RO": Ln,
	"ru-RU": Rn,
	"sk-SK": zn,
	"sl-SI": Bn,
	"sr-SP": Vn,
	"sv-SE": Hn,
	"tr-TR": Un,
	"uk-UA": Wn,
	"zh-CN": Gn,
	"zh-TW": Kn
};
function Jn(e) {
	let { onContextMenu: t } = e, n = (0, H.useRef)(!1), { longPressProps: r } = Oe({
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
}
function Yn(e, t, n) {
	let { type: r } = e, { isOpen: i } = t;
	(0, H.useEffect)(() => {
		n && n.current && de.set(n.current, t.close);
	});
	let a;
	r === `menu` ? a = !0 : r === `listbox` && (a = `listbox`);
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
function Xn(e) {
	return e && e.__esModule ? e.default : e;
}
function Zn(e, t, n) {
	let { type: r = `menu`, isDisabled: i, trigger: a = `press` } = e, o = k(), { triggerProps: s, overlayProps: c } = Yn({ type: r }, t, n), l = (e, n, r = `first`) => {
		if (!e || n.isDefaultPrevented()) return !1;
		t.toggle(r);
	}, { keyboardProps: u } = C({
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
	}), d = Ie(Xn(qn), `@react-aria/menu`), { longPressProps: f } = Oe({
		isDisabled: i || a !== `longPress`,
		accessibilityDescription: d.format(`longPressMessage`),
		onLongPressStart() {
			t.close();
		},
		onLongPress() {
			t.open(`first`);
		}
	}), p = {
		preventFocusOnPress: !0,
		onPressStart(e) {
			e.pointerType !== `touch` && e.pointerType !== `keyboard` && !i && (j(e.target), t.open(e.pointerType === `virtual` ? `first` : null));
		},
		onPress(e) {
			e.pointerType === `touch` && !i && (j(e.target), t.toggle());
		}
	};
	delete s.onPress;
	let { contextMenuProps: m } = Jn({ onContextMenu(e) {
		let n = e.target.getBoundingClientRect();
		t.setPoint({
			x: n.x + e.x,
			y: n.y + e.y
		}), t.open();
	} });
	(0, H.useEffect)(() => {
		if (t.isOpen && a === `contextMenu`) {
			let e = (e) => {
				(e.button === 2 || e.button === 0 && e.ctrlKey === !0) && h(e) === document.body && t.close();
			};
			return document.addEventListener(`mousedown`, e), () => document.removeEventListener(`mousedown`, e);
		}
	}, [t, a]);
	let g;
	if (a === `press`) g = {
		...p,
		...u
	};
	else if (a === `longPress`) g = {
		...f,
		...u
	};
	else if (a === `contextMenu`) {
		g = m;
		let { "aria-haspopup": e, "aria-expanded": t, "aria-controls": n, ...r } = s;
		s = r;
	}
	return {
		menuTriggerProps: {
			...s,
			...g,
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
var Qn = new WeakMap();
function $n(e, t, n) {
	let { shouldFocusWrap: r = !0, onKeyDown: i, onKeyUp: a, ...o } = e;
	!e[`aria-label`] && e[`aria-labelledby`];
	let c = s(e, { labelable: !0 }), { listProps: l } = xe({
		...o,
		ref: n,
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		shouldFocusWrap: r,
		linkBehavior: `override`
	});
	return Qn.set(t, {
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
}
function er(e, t, r) {
	let { id: i, key: a, closeOnSelect: o, shouldCloseOnSelect: c, isVirtualized: u, "aria-haspopup": d, onPressStart: f, onPressUp: p, onPress: g, onPressChange: _, onPressEnd: v, onClick: y, onHoverStart: b, onHoverChange: x, onHoverEnd: S, onKeyDown: w, onKeyUp: T, onFocus: O, onFocusChange: k, onBlur: ne, selectionManager: A = t.selectionManager } = e, j = !!d, M = j && e[`aria-expanded`] === `true`, N = e.isDisabled ?? A.isDisabled(a), P = e.isSelected ?? A.isSelected(a), F = Qn.get(t), I = t.collection.getItem(a), ae = e.onClose || F.onClose, se = re(), ce = () => {
		if (!j && (I?.props?.onAction ? I.props.onAction() : e.onAction && e.onAction(a), F.onAction)) {
			let e = F.onAction;
			e(a, I?.value);
		}
	}, L = `menuitem`;
	j || (A.selectionMode === `single` ? L = `menuitemradio` : A.selectionMode === `multiple` && (L = `menuitemcheckbox`));
	let le = n(), ue = n(), de = n(), R = {
		id: i,
		"aria-disabled": N || void 0,
		role: L,
		"aria-label": e[`aria-label`],
		"aria-labelledby": le,
		"aria-describedby": [
			e[`aria-describedby`],
			ue,
			de
		].filter(Boolean).join(` `) || void 0,
		"aria-controls": e[`aria-controls`],
		"aria-haspopup": d,
		"aria-expanded": e[`aria-expanded`]
	};
	if (A.selectionMode !== `none` && !j && (R[`aria-checked`] = P), u) {
		let e = Number(I?.index);
		R[`aria-posinset`] = Number.isNaN(e) ? void 0 : e + 1, R[`aria-setsize`] = be(t.collection);
	}
	let fe = (0, H.useRef)(!1), pe = (e) => {
		_?.(e), fe.current = e;
	}, z = (0, H.useRef)(null), me = (e) => {
		e.pointerType !== `keyboard` && (z.current = { pointerType: e.pointerType }), e.pointerType === `mouse` && (fe.current || e.target.click()), p?.(e);
	}, he = (e) => {
		y?.(e), ce(), oe(e, se, I.props.href, I?.props.routerOptions);
		let t = z.current?.pointerType === `keyboard` ? z.current?.key === `Enter` || A.selectionMode === `none` || A.isLink(a) : A.selectionMode !== `multiple` || A.isLink(a);
		t = c ?? o ?? t, ae && !j && t && ae(), z.current = null;
	}, { itemProps: B, isFocused: ge } = Te({
		id: i,
		selectionManager: A,
		key: a,
		ref: r,
		shouldSelectOnPressUp: !0,
		allowsDifferentPressOrigin: !0,
		linkBehavior: `none`,
		shouldUseVirtualFocus: F.shouldUseVirtualFocus
	}), { pressProps: _e, isPressed: ve } = l({
		onPressStart: f,
		onPress: g,
		onPressUp: me,
		onPressChange: pe,
		onPressEnd: v,
		isDisabled: N
	}), { hoverProps: ye } = m({
		isDisabled: N,
		onHoverStart(e) {
			!ee() && !(M && d) && (A.setFocused(!0), A.setFocusedKey(a)), b?.(e);
		},
		onHoverChange: x,
		onHoverEnd: S
	}), { keyboardProps: xe } = C({
		shortcuts: {
			" ": (e) => {
				z.current = {
					pointerType: `keyboard`,
					key: ` `
				}, h(e).click(), D(`keyboard`);
			},
			Enter: (e) => {
				z.current = {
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
		onKeyDown: w,
		onKeyUp: T
	}), { focusableProps: Se } = ie({
		onBlur: ne,
		onFocus: O,
		onFocusChange: k
	}, r), Ce = s(I?.props);
	delete Ce.id;
	let we = te(I?.props);
	return {
		menuItemProps: {
			...R,
			...E(Ce, we, j ? {
				onFocus: B.onFocus,
				"data-collection": B[`data-collection`],
				"data-key": B[`data-key`]
			} : B, _e, ye, xe, Se, F.shouldUseVirtualFocus || j ? { onMouseDown: (e) => e.preventDefault() } : void 0, N ? void 0 : { onClick: he }),
			tabIndex: B.tabIndex != null && M && !F.shouldUseVirtualFocus ? -1 : B.tabIndex
		},
		labelProps: { id: le },
		descriptionProps: { id: ue },
		keyboardShortcutProps: { id: de },
		isFocused: ge,
		isFocusVisible: ge && A.isFocused && ee() && !M,
		isSelected: P,
		isPressed: ve,
		isDisabled: N
	};
}
function tr(e) {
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
}
function nr(e) {
	let t = pe(e), [n, r] = (0, H.useState)(null), [i, a] = (0, H.useState)([]), o = () => {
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
var rr = (0, H.createContext)(null), Y = (0, H.createContext)(null), X = (0, H.createContext)(null), Z = (0, H.createContext)(null);
function ir(e) {
	let t = nr(e), n = (0, H.useRef)(null), { menuTriggerProps: r, menuProps: i } = Zn({
		...e,
		type: `menu`
	}, t, n), a = (0, H.useRef)(null);
	return o() ? null : H.createElement(x, { values: [
		[rr, {
			...i,
			ref: a
		}],
		[$, t],
		[X, t],
		[J, {
			trigger: `MenuTrigger`,
			triggerRef: n,
			scrollRef: a,
			placement: `bottom start`,
			"aria-labelledby": i[`aria-labelledby`],
			offset: e.trigger === `contextMenu` ? 0 : void 0
		}]
	] }, H.createElement(ze, {
		...r,
		ref: n,
		isPressed: t.isOpen
	}, e.children));
}
var ar = (0, H.createContext)(null);
(class extends Ke {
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
var or = (0, H.forwardRef)(function(e, t) {
	return [e, t] = c(e, t, rr), H.createElement(Xe, { content: H.createElement(Je, e) }, (n) => H.createElement(sr, {
		props: e,
		collection: n,
		menuRef: t
	}));
});
function sr({ props: e, collection: t, menuRef: n }) {
	[e, n] = c(e, n, Pe);
	let { filter: r, ...i } = e, a = (0, H.useMemo)(() => r ? t.filter(r) : t, [t, r]), o = et({
		...e,
		collection: a,
		children: void 0
	}), l = (0, H.useContext)(X), { isVirtualized: u, CollectionRoot: d } = (0, H.useContext)(ke), { menuProps: f } = $n({
		...e,
		isVirtualized: u,
		onClose: e.onClose || l?.close
	}, o, n), p = b({
		...e,
		children: void 0,
		defaultClassName: `react-aria-Menu`,
		values: { isEmpty: o.collection.size === 0 }
	}), m = null;
	o.collection.size === 0 && e.renderEmptyState && (m = H.createElement(`div`, {
		role: `menuitem`,
		style: { display: `contents` }
	}, e.renderEmptyState()));
	let h = s(e, { global: !0 });
	return H.createElement(B, null, H.createElement(P.div, {
		...E(h, p, f),
		ref: n,
		slot: e.slot || void 0,
		"data-empty": o.collection.size === 0 || void 0,
		onScroll: e.onScroll
	}, H.createElement(x, { values: [
		[Y, o],
		[We, { elementType: `div` }],
		[Ae, {
			name: `MenuSection`,
			render: lr
		}],
		[ar, {
			parentMenuRef: n,
			shouldUseVirtualFocus: i?.shouldUseVirtualFocus
		}],
		[Q, { shouldCloseOnSelect: e.shouldCloseOnSelect }],
		[Pe, null],
		[Ne, null],
		[Z, o.selectionManager],
		[X, l ?? nr({})]
	] }, H.createElement(he, null, H.createElement(d, {
		collection: o.collection,
		persistedKeys: je(o.selectionManager.focusedKey),
		scrollRef: n
	}))), m));
}
var cr = class extends Ee {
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
function lr(e, t, n, r = `react-aria-MenuSection`) {
	let i = (0, H.useContext)(Y), { CollectionBranch: a } = (0, H.useContext)(ke), [o, c] = S(), { headingProps: l, groupProps: u } = tr({
		heading: c,
		"aria-label": n.props[`aria-label`] ?? void 0
	}), d = b({
		...e,
		id: void 0,
		children: void 0,
		defaultClassName: r,
		className: n.props?.className,
		style: n.props?.style,
		values: void 0
	}), f = (0, H.useContext)(Z), p = De(e), m = e.selectionMode == null ? f : new cr(f, p), h = T(Q)?.shouldCloseOnSelect, g = s(e, { global: !0 });
	return delete g.id, H.createElement(P.section, {
		...E(g, d, u),
		ref: t
	}, H.createElement(x, { values: [
		[ve, {
			...l,
			ref: o
		}],
		[Z, m],
		[Q, { shouldCloseOnSelect: e.shouldCloseOnSelect ?? h }]
	] }, H.createElement(a, {
		collection: i.collection,
		parent: n
	})));
}
var ur = Ze(Qe, lr), Q = (0, H.createContext)(null), dr = $e(qe, function(e, t, n) {
	[e, t] = c(e, t, Q);
	let r = T(Q)?.id, i = (0, H.useContext)(Y), a = w(t), o = (0, H.useContext)(Z), { isVirtualized: l } = (0, H.useContext)(ke), { menuItemProps: u, labelProps: d, descriptionProps: p, keyboardShortcutProps: h, ...g } = er({
		...e,
		id: r,
		key: n.key,
		selectionManager: o,
		isVirtualized: l
	}, i, a), { hoverProps: _, isHovered: v } = m({ isDisabled: g.isDisabled }), y = b({
		...e,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-MenuItem`,
		values: {
			...g,
			isHovered: v,
			isFocusVisible: g.isFocusVisible,
			selectionMode: o.selectionMode,
			selectionBehavior: o.selectionBehavior,
			hasSubmenu: !!e[`aria-haspopup`],
			isOpen: e[`aria-expanded`] === `true`
		}
	}), S = e.href ? P.a : P.div, C = s(e, { global: !0 });
	return delete C.id, delete C.onClick, H.createElement(S, {
		...E(C, y, u, _),
		ref: a,
		"data-disabled": g.isDisabled || void 0,
		"data-hovered": v || void 0,
		"data-focused": g.isFocused || void 0,
		"data-focus-visible": g.isFocusVisible || void 0,
		"data-pressed": g.isPressed || void 0,
		"data-selected": g.isSelected || void 0,
		"data-selection-mode": o.selectionMode === `none` ? void 0 : o.selectionMode,
		"data-has-submenu": !!e[`aria-haspopup`] || void 0,
		"data-open": e[`aria-expanded`] === `true` || void 0
	}, H.createElement(x, { values: [
		[Ge, { slots: {
			[f]: d,
			label: d,
			description: p
		} }],
		[Ue, h],
		[ge, { isSelected: g.isSelected }]
	] }, y.children));
});
$e(Ye, function(e, t, n) {
	let r = (0, H.useContext)(Y), { isLoading: i, onLoadMore: a, scrollOffset: o, ...c } = e, l = (0, H.useRef)(null), u = (0, H.useMemo)(() => ({
		onLoadMore: a,
		collection: r?.collection,
		sentinelRef: l,
		scrollOffset: o
	}), [
		a,
		o,
		r?.collection
	]);
	Se(u, l);
	let d = b({
		...c,
		id: void 0,
		children: n.rendered,
		defaultClassName: `react-aria-MenuLoadingIndicator`,
		values: void 0
	});
	return H.createElement(H.Fragment, null, H.createElement(`div`, {
		style: {
			position: `relative`,
			width: 0,
			height: 0
		},
		inert: we(!0)
	}, H.createElement(`div`, {
		"data-testid": `loadMoreSentinel`,
		ref: l,
		style: {
			position: `absolute`,
			height: 1,
			width: 1
		}
	})), i && d.children && H.createElement(H.Fragment, null, H.createElement(P.div, {
		...E(s(e, { global: !0 }), { tabIndex: -1 }),
		...d,
		role: `menuitem`,
		ref: t
	}, d.children)));
});
function fr(e, t) {
	let { role: r = `dialog`, isEntering: i } = e, a = n();
	a = e[`aria-label`] ? void 0 : a;
	let o = n();
	o = r === `alertdialog` && !e[`aria-describedby`] ? o : void 0;
	let c = (0, H.useRef)(!1);
	(0, H.useEffect)(() => {
		if (!i && t.current && !A(t.current)) {
			g(t.current);
			let e = setTimeout(() => {
				(p() === t.current || p() === document.body) && (c.current = !0, t.current && (t.current.blur(), g(t.current)), c.current = !1);
			}, 500);
			return () => {
				clearTimeout(e);
			};
		}
	}, [t, i]), ln(), (0, H.useRef)(!1), (0, H.useEffect)(() => {});
	let l = e[`aria-describedby`] ?? o;
	return {
		dialogProps: {
			...s(e, { labelable: !0 }),
			role: r,
			tabIndex: -1,
			"aria-labelledby": e[`aria-labelledby`] ?? a,
			"aria-describedby": l,
			onBlur: (e) => {
				c.current && e.stopPropagation();
			}
		},
		titleProps: { id: a },
		contentProps: { id: o }
	};
}
var pr = (0, H.createContext)(null), $ = (0, H.createContext)(null);
function mr(e) {
	let t = nr(e), n = (0, H.useRef)(null), { triggerProps: r, overlayProps: i } = Yn({ type: `dialog` }, t, n);
	return r.id = k(), i[`aria-labelledby`] = r.id, o() ? null : H.createElement(x, { values: [
		[$, t],
		[X, t],
		[pr, i],
		[J, {
			trigger: `DialogTrigger`,
			triggerRef: n,
			id: i.id,
			"aria-labelledby": i[`aria-labelledby`]
		}]
	] }, H.createElement(ze, {
		...r,
		ref: n,
		isPressed: t.isOpen
	}, e.children));
}
var hr = (0, H.forwardRef)(function(e, t) {
	let n = e[`aria-labelledby`];
	[e, t] = c(e, t, pr);
	let { dialogProps: r, titleProps: i, contentProps: a } = fr({
		...e,
		"aria-labelledby": n
	}, t), o = (0, H.useContext)($);
	!r[`aria-label`] && !r[`aria-labelledby`] && e[`aria-labelledby`] && (r[`aria-labelledby`] = e[`aria-labelledby`]);
	let l = b({
		defaultClassName: `react-aria-Dialog`,
		className: e.className,
		style: e.style,
		children: e.children,
		values: { close: o?.close || (() => {}) }
	}), u = s(e, { global: !0 });
	return H.createElement(P.section, {
		...E(u, l, r),
		render: e.render,
		ref: t,
		slot: e.slot || void 0
	}, H.createElement(x, { values: [
		[tt, { slots: {
			[f]: {},
			title: {
				...i,
				level: 2
			}
		} }],
		[Ge, { slots: {
			[f]: {},
			description: a
		} }],
		[se, { slots: {
			[f]: {},
			close: { onPress: () => o?.close() }
		} }]
	] }, l.children));
});
export { at as _, ir as a, or as c, J as d, ln as f, dt as g, ht as h, $ as i, Zn as l, an as m, hr as n, dr as o, cn as p, pr as r, ur as s, mr as t, dn as u, nt as v, tt as y };
