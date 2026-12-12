import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { Bt as t, Ct as n, Et as r, Jt as i, Mt as a, Pt as o, Qt as s, Rt as c, St as l, Tt as u, Vt as ee, Xt as te, Yt as ne, Zt as d, bt as f, en as re, it as ie, nn as ae, nt as p, ot as oe, rt as m, tt as se } from "./useOverflow.7j_41BBS.js";
import { t as ce } from "./useEvent.DQu36jy-.js";
import { n as le } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { n as h } from "./react-dom.B9zIfLd2.js";
import { t as g } from "./useControlledState.DijOhE0s.js";
var ue = `react-aria-clear-focus`, _ = `react-aria-focus`;
function de(e) {
	let t = b(c(e));
	t !== e && (t && v(t, e), e && y(e, t));
}
function v(e, t) {
	e.dispatchEvent(new FocusEvent(`blur`, { relatedTarget: t })), e.dispatchEvent(new FocusEvent(`focusout`, {
		bubbles: !0,
		relatedTarget: t
	}));
}
function y(e, t) {
	e.dispatchEvent(new FocusEvent(`focus`, { relatedTarget: t })), e.dispatchEvent(new FocusEvent(`focusin`, {
		bubbles: !0,
		relatedTarget: t
	}));
}
function b(e) {
	let t = a(e), n = t?.getAttribute(`aria-activedescendant`);
	return n && e.getElementById(n) || t;
}
var x = {};
x = { collectionLabel: `مقترحات` };
var S = {};
S = { collectionLabel: `Предложения` };
var C = {};
C = { collectionLabel: `Návrhy` };
var w = {};
w = { collectionLabel: `Forslag` };
var T = {};
T = { collectionLabel: `Empfehlungen` };
var E = {};
E = { collectionLabel: `Προτάσεις` };
var D = {};
D = { collectionLabel: `Suggestions` };
var O = {};
O = { collectionLabel: `Sugerencias` };
var k = {};
k = { collectionLabel: `Soovitused` };
var A = {};
A = { collectionLabel: `Ehdotukset` };
var j = {};
j = { collectionLabel: `Suggestions` };
var M = {};
M = { collectionLabel: `הצעות` };
var N = {};
N = { collectionLabel: `Prijedlozi` };
var P = {};
P = { collectionLabel: `Javaslatok` };
var F = {};
F = { collectionLabel: `Suggerimenti` };
var I = {};
I = { collectionLabel: `候補` };
var L = {};
L = { collectionLabel: `제안` };
var R = {};
R = { collectionLabel: `Pasiūlymai` };
var z = {};
z = { collectionLabel: `Ieteikumi` };
var B = {};
B = { collectionLabel: `Forslag` };
var V = {};
V = { collectionLabel: `Suggesties` };
var H = {};
H = { collectionLabel: `Sugestie` };
var U = {};
U = { collectionLabel: `Sugestões` };
var W = {};
W = { collectionLabel: `Sugestões` };
var G = {};
G = { collectionLabel: `Sugestii` };
var K = {};
K = { collectionLabel: `Предложения` };
var q = {};
q = { collectionLabel: `Návrhy` };
var fe = {};
fe = { collectionLabel: `Predlogi` };
var pe = {};
pe = { collectionLabel: `Predlozi` };
var me = {};
me = { collectionLabel: `Förslag` };
var he = {};
he = { collectionLabel: `Öneriler` };
var ge = {};
ge = { collectionLabel: `Пропозиції` };
var _e = {};
_e = { collectionLabel: `建议` };
var ve = {};
ve = { collectionLabel: `建議` };
var ye = {};
ye = {
	"ar-AE": x,
	"bg-BG": S,
	"cs-CZ": C,
	"da-DK": w,
	"de-DE": T,
	"el-GR": E,
	"en-US": D,
	"es-ES": O,
	"et-EE": k,
	"fi-FI": A,
	"fr-FR": j,
	"he-IL": M,
	"hr-HR": N,
	"hu-HU": P,
	"it-IT": F,
	"ja-JP": I,
	"ko-KR": L,
	"lt-LT": R,
	"lv-LV": z,
	"nb-NO": B,
	"nl-NL": V,
	"pl-PL": H,
	"pt-BR": U,
	"pt-PT": W,
	"ro-RO": G,
	"ru-RU": K,
	"sk-SK": q,
	"sl-SI": fe,
	"sr-SP": pe,
	"sv-SE": me,
	"tr-TR": he,
	"uk-UA": ge,
	"zh-CN": _e,
	"zh-TW": ve
};
var J = 100, Y = 600, X = {
	isOpen: !1,
	screenWidth: 0,
	screenHeight: 0,
	screenAngle: 0,
	screenTimeout: 0,
	startTimeStamp: 0,
	endTimeStamp: 0,
	resizeTimeStamp: 0,
	resizeTimeout: 0
}, be = new Set([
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
function xe(e) {
	X.resizeTimeStamp <= e.timeStamp + 50 && (X.resizeTimeStamp = e.timeStamp + 150, window.clearTimeout(X.resizeTimeout), X.resizeTimeout = window.setTimeout(Se, 150));
}
function Se() {
	let e = m(`viewport`);
	if (n() && e?.includes(`overlays-content`)) return;
	let t = performance.now(), r = Z(), i = t - X.startTimeStamp, o = X.screenHeight - r.height, s = X.screenAngle - r.angle;
	Math.abs(s) % 180 && X.screenWidth - r.height < J && (X.screenWidth = r.width, X.screenHeight = r.height, X.screenAngle = r.angle, o = 0), i > Y && (window.clearTimeout(X.screenTimeout), X.screenTimeout = window.setTimeout(() => {
		let e = Q(document.hasFocus() ? a() : null), t = Z();
		Math.abs(X.screenAngle - t.angle) % 180 || X.isOpen && e || (X.screenWidth = t.width, X.screenHeight = t.height, X.screenAngle = t.angle, X.isOpen = !1);
	}, Y)), i <= Y && o >= J && (X.endTimeStamp = t), X.isOpen = o >= J;
}
function Ce() {
	let e = Z(), t = X.screenAngle - e.angle;
	if (Math.abs(t) % 180 && !X.isOpen) {
		let e = X.screenWidth;
		X.screenWidth = X.screenHeight, X.screenHeight = e;
	}
	X.isOpen || (X.screenAngle = e.angle);
}
function we(e) {
	let t = Q(o(e)), n = performance.now(), r = Z(), i = X.screenHeight - r.height;
	i < J && t && (X.screenWidth = r.width, X.screenHeight = r.height, X.screenAngle = r.angle, X.startTimeStamp = n), t && window.clearTimeout(X.screenTimeout), i >= J && t && (X.endTimeStamp = n);
}
function Te() {
	let e = Z();
	t(window.visualViewport, `resize`, f() ? Se : xe), t(window.screen.orientation, `change`, Ce), t(window, `focus`, we, {
		capture: !0,
		passive: !0
	}), X.screenWidth = e.width, X.screenHeight = e.height, X.screenAngle = e.angle;
}
typeof document < `u` && (document.readyState === `loading` ? t(document, `DOMContentLoaded`, Te) : Te());
function Ee() {
	let e = m(`viewport`);
	return n() && e?.includes(`overlays-content`) ? !1 : X.isOpen ? !0 : X.startTimeStamp ? X.endTimeStamp >= X.startTimeStamp ? !0 : performance.now() - X.startTimeStamp <= Y ? X.endTimeStamp > 0 || window.navigator.maxTouchPoints > 0 : !1 : window.navigator.maxTouchPoints > 0;
}
function Q(e) {
	if (!(e instanceof Element) || !r(e)) return !1;
	let t = e instanceof HTMLTextAreaElement, n = e instanceof HTMLElement && e.isContentEditable, i = e instanceof HTMLInputElement && !be.has(e.type);
	return t || n || i;
}
function De(e) {
	return l() ? e.metaKey : e.ctrlKey;
}
function Oe() {
	return X.isOpen;
}
var $ = e(h(), 1);
function ke(e) {
	return e && e.__esModule ? e.default : e;
}
function Ae(e, t) {
	let { inputRef: r, collectionRef: i, filter: l, disableAutoFocusFirst: ee = !1, disableVirtualFocus: ne = !1 } = e, f = re(), m = (0, $.useRef)(void 0), h = (0, $.useRef)(!1), g = (0, $.useRef)(null), x = ie() === `virtual` && (u() || n()), [S, C] = (0, $.useState)(!x && !ne), [w, T] = (0, $.useState)(!1), [E, D] = (0, $.useState)(!1);
	(0, $.useEffect)(() => () => clearTimeout(m.current), []);
	let O = p((e) => {
		!e.isTrusted && S && r.current && a(c(r.current)) !== r.current && oe() !== `touch` && r.current.focus();
		let n = o(e);
		!e.isTrusted && n && g.current !== n.id && (clearTimeout(m.current), n === i.current ? g.current && !document.getElementById(g.current) && (g.current = null, t.setFocusedNodeId(null)) : h.current ? (g.current = n.id, m.current = setTimeout(() => {
			t.setFocusedNodeId(n.id);
		}, 500)) : (g.current = n.id, t.setFocusedNodeId(n.id)), h.current = !1);
	}), [k, A] = (0, $.useState)(null), j = (0, $.useCallback)((e) => {
		A(e), e == null ? T(!1) : (e.getAttribute(`tabindex`) != null && C(!1), T(!0));
	}, []);
	ae(() => (k?.addEventListener(`focusin`, O), () => {
		k?.removeEventListener(`focusin`, O);
	}), [k]);
	let M = te((0, $.useMemo)(() => s(i, j), [i, j])), N = (0, $.useCallback)(() => {
		i.current ? (h.current = !0, i.current?.dispatchEvent(new CustomEvent(_, {
			cancelable: !0,
			bubbles: !0,
			detail: { focusStrategy: `first` }
		}))) : D(!0);
	}, [i]), P = (0, $.useCallback)((e) => {
		D(!1), de(a()), g.current = null, t.setFocusedNodeId(null);
		let n = new CustomEvent(ue, {
			cancelable: !0,
			bubbles: !0,
			detail: { clearFocusKey: e }
		});
		clearTimeout(m.current), h.current = !1, i.current?.dispatchEvent(n);
	}, [i, t]), F = (0, $.useRef)(``);
	ce(r, `beforeinput`, (e) => {
		let { inputType: t } = e;
		F.current = t;
	});
	let I = (e) => {
		(F.current === `insertText` || F.current === `insertCompositionText` || F.current === `insertFromComposition`) && !ee ? N() : F.current && (F.current.includes(`insert`) || F.current.includes(`delete`) || F.current.includes(`history`)) && (P(!0), b(document) === r.current && y(r.current, null)), t.setInputValue(e);
	}, L = (0, $.useRef)(null), R = (e) => {
		if (L.current = o(e), e.nativeEvent.isComposing) return;
		let t = g.current;
		switch (t !== null && c(r.current).getElementById(t) == null && (g.current = null, t = null), e.key) {
			case `a`:
				if (De(e)) return;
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
				let n = new CustomEvent(_, {
					cancelable: !0,
					bubbles: !0
				});
				i.current?.dispatchEvent(n);
				break;
			}
		}
		e.isPropagationStopped() || e.stopPropagation();
		let n = !0;
		if (i.current !== null) {
			if (t == null) n = i.current?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent)) || !1;
			else {
				let r = document.getElementById(t);
				r && (n = r?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent)) || !1);
			}
		}
		if (n) switch (e.key) {
			case `ArrowLeft`:
			case `ArrowRight`:
				P();
				break;
			case `Enter`: t != null && document.getElementById(t)?.dispatchEvent(new PointerEvent(`click`, e.nativeEvent));
		}
		else e.preventDefault();
	}, z = p((e) => {
		if (o(e) === L.current) {
			e.stopImmediatePropagation();
			let t = g.current;
			t == null ? i.current?.dispatchEvent(new KeyboardEvent(e.type, e)) : document.getElementById(t)?.dispatchEvent(new KeyboardEvent(e.type, e));
		}
	});
	(0, $.useEffect)(() => (document.addEventListener(`keyup`, z, !0), () => {
		document.removeEventListener(`keyup`, z, !0);
	}), []);
	let B = le(ke(ye), `@react-aria/autocomplete`), V = se({
		id: f,
		"aria-label": B.format(`collectionLabel`)
	}), H = (0, $.useCallback)((e, n) => !l || l(e, t.inputValue, n), [t.inputValue, l]), U = (e) => {
		if (!e.isTrusted) return;
		let t = g.current ? document.getElementById(g.current) : null;
		t && v(t, e.relatedTarget);
	}, W = (e) => {
		if (e.isTrusted && g.current && document.getElementById(g.current)) {
			let t = o(e);
			queueMicrotask(() => {
				v(t, i.current), y(i.current, t);
			});
		}
	}, G = (e) => {
		e.button === 0 && e.pointerType !== `touch` && g.current != null && r.current != null && o(e) === r.current && P();
	}, K = {
		value: t.inputValue,
		onChange: I
	}, q = {
		onKeyDown: R,
		"aria-activedescendant": t.focusedNodeId ?? void 0,
		onBlur: U,
		onFocus: W,
		onPointerDown: G
	};
	return K = {
		...K,
		...S && w && q,
		enterKeyHint: `go`,
		"aria-controls": w ? f : void 0,
		"aria-autocomplete": `list`,
		autoCorrect: `off`,
		spellCheck: `false`,
		autoComplete: `off`
	}, {
		inputProps: K,
		collectionProps: d(V, {
			shouldUseVirtualFocus: S,
			disallowTypeAhead: S,
			autoFocus: E ? `first` : !1
		}),
		collectionRef: M,
		filter: l == null ? void 0 : H
	};
}
function je(e) {
	let { onInputChange: t, inputValue: n, defaultInputValue: r = `` } = e, i = (e) => {
		t && t(e);
	}, [a, o] = (0, $.useState)(null), [s, c] = g(n, r, i);
	return {
		inputValue: s,
		setInputValue: c,
		focusedNodeId: a,
		setFocusedNodeId: o
	};
}
var Me = (0, $.createContext)(null), Ne = (0, $.createContext)(null), Pe = (0, $.createContext)(null), Fe = (0, $.createContext)(null);
function Ie(e) {
	let t = ne(Me, e.slot);
	e = d(t, e);
	let { filter: n, disableAutoFocusFirst: r } = e, a = je(e), o = (0, $.useRef)(null), s = (0, $.useRef)(null), { inputProps: c, collectionProps: l, collectionRef: u, filter: te } = Ae({
		...i(e),
		filter: n,
		disableAutoFocusFirst: r,
		inputRef: o,
		collectionRef: s
	}, a);
	return $.createElement(ee, { values: [
		[Ne, a],
		[Fe, {
			...c,
			ref: o
		}],
		[Pe, {
			...l,
			filter: te,
			ref: u
		}]
	] }, e.children);
}
export { Ee as a, y as c, _ as d, De as i, de as l, Fe as n, Oe as o, Pe as r, Q as s, Ie as t, ue as u };
