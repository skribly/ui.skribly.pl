import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { Bt as m, Ct as b, Et as x, Jt as i, Mt as a, Pt as o, Qt as s, Rt as c, St as l, Tt as ee, Vt as te, Xt as ne, Yt as u, Zt as d, bt as f, en, it, nn, nt, ot, rt as p, tt } from "./useOverflow.B66oVrUV.js";
import { t as le } from "./useEvent.CgKw39Dc.js";
import { n as ue } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { t as de } from "./useControlledState.CEBVubR6.js";
var et = `react-aria-clear-focus`, h = `react-aria-focus`;
function g(e) {
	let t = y(c(e));
	t !== e && (t && _(t, e), e && v(e, t));
}
function _(e, t) {
	e.dispatchEvent(new FocusEvent(`blur`, { relatedTarget: t })), e.dispatchEvent(new FocusEvent(`focusout`, {
		bubbles: !0,
		relatedTarget: t
	}));
}
function v(e, t) {
	e.dispatchEvent(new FocusEvent(`focus`, { relatedTarget: t })), e.dispatchEvent(new FocusEvent(`focusin`, {
		bubbles: !0,
		relatedTarget: t
	}));
}
function y(e) {
	let t = a(e), n = t?.getAttribute(`aria-activedescendant`);
	return n && e.getElementById(n) || t;
}
var n = {};
n = { collectionLabel: `مقترحات` };
var r = {};
r = { collectionLabel: `Предложения` };
var S = {};
S = { collectionLabel: `Návrhy` };
var C = {};
C = { collectionLabel: `Forslag` };
var w = {};
w = { collectionLabel: `Empfehlungen` };
var T = {};
T = { collectionLabel: `Προτάσεις` };
var E = {};
E = { collectionLabel: `Suggestions` };
var D = {};
D = { collectionLabel: `Sugerencias` };
var O = {};
O = { collectionLabel: `Soovitused` };
var k = {};
k = { collectionLabel: `Ehdotukset` };
var A = {};
A = { collectionLabel: `Suggestions` };
var j = {};
j = { collectionLabel: `הצעות` };
var M = {};
M = { collectionLabel: `Prijedlozi` };
var N = {};
N = { collectionLabel: `Javaslatok` };
var P = {};
P = { collectionLabel: `Suggerimenti` };
var F = {};
F = { collectionLabel: `候補` };
var I = {};
I = { collectionLabel: `제안` };
var L = {};
L = { collectionLabel: `Pasiūlymai` };
var R = {};
R = { collectionLabel: `Ieteikumi` };
var z = {};
z = { collectionLabel: `Forslag` };
var B = {};
B = { collectionLabel: `Suggesties` };
var V = {};
V = { collectionLabel: `Sugestie` };
var H = {};
H = { collectionLabel: `Sugestões` };
var U = {};
U = { collectionLabel: `Sugestões` };
var W = {};
W = { collectionLabel: `Sugestii` };
var G = {};
G = { collectionLabel: `Предложения` };
var K = {};
K = { collectionLabel: `Návrhy` };
var q = {};
q = { collectionLabel: `Predlogi` };
var ce = {};
ce = { collectionLabel: `Predlozi` };
var oe = {};
oe = { collectionLabel: `Förslag` };
var rt = {};
rt = { collectionLabel: `Öneriler` };
var ie = {};
ie = { collectionLabel: `Пропозиції` };
var at = {};
at = { collectionLabel: `建议` };
var J = {};
J = { collectionLabel: `建議` };
var se = {};
se = {
	"ar-AE": n,
	"bg-BG": r,
	"cs-CZ": S,
	"da-DK": C,
	"de-DE": w,
	"el-GR": T,
	"en-US": E,
	"es-ES": D,
	"et-EE": O,
	"fi-FI": k,
	"fr-FR": A,
	"he-IL": j,
	"hr-HR": M,
	"hu-HU": N,
	"it-IT": P,
	"ja-JP": F,
	"ko-KR": I,
	"lt-LT": L,
	"lv-LV": R,
	"nb-NO": z,
	"nl-NL": B,
	"pl-PL": V,
	"pt-BR": H,
	"pt-PT": U,
	"ro-RO": W,
	"ru-RU": G,
	"sk-SK": K,
	"sl-SI": q,
	"sr-SP": ce,
	"sv-SE": oe,
	"tr-TR": rt,
	"uk-UA": ie,
	"zh-CN": at,
	"zh-TW": J
};
var Y = 600, X = {
	isOpen: !1,
	screenWidth: 0,
	screenHeight: 0,
	screenAngle: 0,
	screenTimeout: 0,
	startTimeStamp: 0,
	endTimeStamp: 0,
	resizeTimeStamp: 0,
	resizeTimeout: 0
}, st = new Set([
	`checkbox`,
	`radio`,
	`range`,
	`color`,
	`file`,
	`image`,
	`button`,
	`submit`,
	`reset`
]);
function Z() {
	let e = Number(window.visualViewport?.width ?? window.innerWidth), t = Number(window.visualViewport?.height ?? window.innerHeight), n = Number(window.visualViewport?.scale ?? 1);
	return {
		width: e * n,
		height: t * n,
		angle: window.screen.orientation?.angle ?? 0
	};
}
function ct(e) {
	X.resizeTimeStamp <= e.timeStamp + 50 && (X.resizeTimeStamp = e.timeStamp + 150, window.clearTimeout(X.resizeTimeout), X.resizeTimeout = window.setTimeout(lt, 150));
}
function lt() {
	let e = p(`viewport`);
	if (b() && e?.includes(`overlays-content`)) return;
	let t = performance.now(), n = Z(), r = t - X.startTimeStamp, i = X.screenHeight - n.height, o = X.screenAngle - n.angle;
	Math.abs(o) % 180 && X.screenWidth - n.height < 100 && (X.screenWidth = n.width, X.screenHeight = n.height, X.screenAngle = n.angle, i = 0), r > Y && (window.clearTimeout(X.screenTimeout), X.screenTimeout = window.setTimeout(() => {
		let e = Q(document.hasFocus() ? a() : null), t = Z();
		Math.abs(X.screenAngle - t.angle) % 180 || X.isOpen && e || (X.screenWidth = t.width, X.screenHeight = t.height, X.screenAngle = t.angle, X.isOpen = !1);
	}, Y)), r <= Y && i >= 100 && (X.endTimeStamp = t), X.isOpen = i >= 100;
}
function ut() {
	let e = Z(), t = X.screenAngle - e.angle;
	if (Math.abs(t) % 180 && !X.isOpen) {
		let e = X.screenWidth;
		X.screenWidth = X.screenHeight, X.screenHeight = e;
	}
	X.isOpen || (X.screenAngle = e.angle);
}
function dt(e) {
	let t = Q(o(e)), n = performance.now(), r = Z(), i = X.screenHeight - r.height;
	i < 100 && t && (X.screenWidth = r.width, X.screenHeight = r.height, X.screenAngle = r.angle, X.startTimeStamp = n), t && window.clearTimeout(X.screenTimeout), i >= 100 && t && (X.endTimeStamp = n);
}
function re() {
	let e = Z();
	m(window.visualViewport, `resize`, f() ? lt : ct), m(window.screen.orientation, `change`, ut), m(window, `focus`, dt, {
		capture: !0,
		passive: !0
	}), X.screenWidth = e.width, X.screenHeight = e.height, X.screenAngle = e.angle;
}
typeof document < `u` && (document.readyState === `loading` ? m(document, `DOMContentLoaded`, re) : re());
function tn() {
	let e = p(`viewport`);
	return b() && e?.includes(`overlays-content`) ? !1 : X.isOpen ? !0 : X.startTimeStamp ? X.endTimeStamp >= X.startTimeStamp ? !0 : performance.now() - X.startTimeStamp <= Y ? X.endTimeStamp > 0 || window.navigator.maxTouchPoints > 0 : !1 : window.navigator.maxTouchPoints > 0;
}
function Q(e) {
	if (!(e instanceof Element) || !x(e)) return !1;
	let t = e instanceof HTMLTextAreaElement, n = e instanceof HTMLElement && e.isContentEditable, r = e instanceof HTMLInputElement && !st.has(e.type);
	return t || n || r;
}
function ae(e) {
	return l() ? e.metaKey : e.ctrlKey;
}
function rn() {
	return X.isOpen;
}
var $ = e(t(), 1), an = $.createContext(null), on = $.createContext(null), sn = $.createContext(null), cn = $.createContext(null);
function ln(e) {
	let t = u(an, e.slot);
	e = d(t, e);
	let { filter: n, disableAutoFocusFirst: r } = e, l = function(e) {
		let { onInputChange: t, inputValue: n, defaultInputValue: r = `` } = e, i = (e) => {
			t && t(e);
		}, [a, o] = $.useState(null), [s, c] = de(n, r, i);
		return {
			inputValue: s,
			setInputValue: c,
			focusedNodeId: a,
			setFocusedNodeId: o
		};
	}(e), f = $.useRef(null), p = $.useRef(null), { inputProps: m, collectionProps: x, collectionRef: S, filter: C } = function(e, t) {
		let { inputRef: n, collectionRef: r, filter: i, disableAutoFocusFirst: l = !1, disableVirtualFocus: te = !1 } = e, u = en(), f = $.useRef(void 0), p = $.useRef(!1), m = $.useRef(null), de = it() === `virtual` && (ee() || b()), [x, S] = $.useState(!de && !te), [C, w] = $.useState(!1), [T, E] = $.useState(!1);
		$.useEffect(() => () => clearTimeout(f.current), []);
		let D = nt((e) => {
			!e.isTrusted && x && n.current && a(c(n.current)) !== n.current && ot() !== `touch` && n.current.focus();
			let i = o(e);
			!e.isTrusted && i && m.current !== i.id && (clearTimeout(f.current), i === r.current ? m.current && !document.getElementById(m.current) && (m.current = null, t.setFocusedNodeId(null)) : p.current ? (m.current = i.id, f.current = setTimeout(() => {
				t.setFocusedNodeId(i.id);
			}, 500)) : (m.current = i.id, t.setFocusedNodeId(i.id)), p.current = !1);
		}), [O, k] = $.useState(null), A = $.useCallback((e) => {
			k(e), e == null ? w(!1) : (e.getAttribute(`tabindex`) != null && S(!1), w(!0));
		}, []);
		nn(() => (O?.addEventListener(`focusin`, D), () => {
			O?.removeEventListener(`focusin`, D);
		}), [O]);
		let j = ne($.useMemo(() => s(r, A), [r, A])), M = $.useCallback(() => {
			r.current ? (p.current = !0, r.current?.dispatchEvent(new CustomEvent(h, {
				cancelable: !0,
				bubbles: !0,
				detail: { focusStrategy: `first` }
			}))) : E(!0);
		}, [r]), N = $.useCallback((e) => {
			E(!1), g(a()), m.current = null, t.setFocusedNodeId(null);
			let n = new CustomEvent(et, {
				cancelable: !0,
				bubbles: !0,
				detail: { clearFocusKey: e }
			});
			clearTimeout(f.current), p.current = !1, r.current?.dispatchEvent(n);
		}, [r, t]), P = $.useRef(``);
		le(n, `beforeinput`, (e) => {
			let { inputType: t } = e;
			P.current = t;
		});
		let F = (e) => {
			(P.current === `insertText` || P.current === `insertCompositionText` || P.current === `insertFromComposition`) && !l ? M() : P.current && (P.current.includes(`insert`) || P.current.includes(`delete`) || P.current.includes(`history`)) && (N(!0), y(document) === n.current && v(n.current, null)), t.setInputValue(e);
		}, I = $.useRef(null), L = (e) => {
			if (I.current = o(e), e.nativeEvent.isComposing) return;
			let t = m.current;
			switch (t !== null && c(n.current).getElementById(t) == null && (m.current = null, t = null), e.key) {
				case `a`:
					if (ae(e)) return;
					break;
				case `Escape`:
					if (e.isDefaultPrevented()) return;
					break;
				case ` `: return;
				case `Tab`:
					`continuePropagation` in e && e.continuePropagation();
					return;
				case `Home`:
				case `End`:
				case `PageDown`:
				case `PageUp`:
				case `ArrowUp`:
				case `ArrowDown`:
				case `ArrowRight`:
				case `ArrowLeft`: {
					if ((e.key === `Home` || e.key === `End`) && t == null && e.shiftKey) return;
					if (e.key === `ArrowRight` || e.key === `ArrowLeft`) {
						if (t == null) {
							e.isPropagationStopped() || e.stopPropagation();
							return;
						}
						break;
					}
					e.preventDefault();
					let n = new CustomEvent(h, {
						cancelable: !0,
						bubbles: !0
					});
					r.current?.dispatchEvent(n);
				}
			}
			e.isPropagationStopped() || e.stopPropagation();
			let i = !0;
			if (r.current !== null) {
				if (t == null) i = r.current?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent)) || !1;
				else {
					let n = document.getElementById(t);
					n && (i = n?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent)) || !1);
				}
			}
			if (i) switch (e.key) {
				case `ArrowLeft`:
				case `ArrowRight`:
					N();
					break;
				case `Enter`: t != null && document.getElementById(t)?.dispatchEvent(new PointerEvent(`click`, e.nativeEvent));
			}
			else e.preventDefault();
		}, R = nt((e) => {
			if (o(e) === I.current) {
				e.stopImmediatePropagation();
				let t = m.current;
				t == null ? r.current?.dispatchEvent(new KeyboardEvent(e.type, e)) : document.getElementById(t)?.dispatchEvent(new KeyboardEvent(e.type, e));
			}
		});
		$.useEffect(() => (document.addEventListener(`keyup`, R, !0), () => {
			document.removeEventListener(`keyup`, R, !0);
		}), []);
		let z = ue(function(e) {
			return e && e.__esModule ? e.default : e;
		}(se), `@react-aria/autocomplete`), B = tt({
			id: u,
			"aria-label": z.format(`collectionLabel`)
		}), V = $.useCallback((e, n) => !i || i(e, t.inputValue, n), [t.inputValue, i]), H = (e) => {
			if (!e.isTrusted) return;
			let t = m.current ? document.getElementById(m.current) : null;
			t && _(t, e.relatedTarget);
		}, U = (e) => {
			if (e.isTrusted && m.current && document.getElementById(m.current)) {
				let t = o(e);
				queueMicrotask(() => {
					_(t, r.current), v(r.current, t);
				});
			}
		}, W = (e) => {
			e.button === 0 && e.pointerType !== `touch` && m.current != null && n.current != null && o(e) === n.current && N();
		}, G = {
			value: t.inputValue,
			onChange: F
		}, K = {
			onKeyDown: L,
			"aria-activedescendant": t.focusedNodeId ?? void 0,
			onBlur: H,
			onFocus: U,
			onPointerDown: W
		};
		return G = {
			...G,
			...x && C && K,
			enterKeyHint: `go`,
			"aria-controls": C ? u : void 0,
			"aria-autocomplete": `list`,
			autoCorrect: `off`,
			spellCheck: `false`,
			autoComplete: `off`
		}, {
			inputProps: G,
			collectionProps: d(B, {
				shouldUseVirtualFocus: x,
				disallowTypeAhead: x,
				autoFocus: T ? `first` : !1
			}),
			collectionRef: j,
			filter: i == null ? void 0 : V
		};
	}({
		...i(e),
		filter: n,
		disableAutoFocusFirst: r,
		inputRef: f,
		collectionRef: p
	}, l);
	return $.createElement(te, { values: [
		[on, l],
		[cn, {
			...m,
			ref: f
		}],
		[sn, {
			...x,
			filter: C,
			ref: S
		}]
	] }, e.children);
}
export { tn as a, v as c, h as d, ae as i, g as l, cn as n, rn as o, sn as r, Q as s, ln as t, et as u };
