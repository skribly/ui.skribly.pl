import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { n as t, t as n } from "./react-dom.B9zIfLd2.js";
import { $ as r, $t as i, At as a, F as o, H as s, Kt as c, N as l, P as u, Pt as d, Ut as f, Vt as p, Xt as m, Zt as h, _ as g, a as _, c as v, d as y, en as b, g as x, i as ee, it as S, kt as C, nn as w, o as te, qt as T, s as ne, tn as re, v as ie, y as ae } from "./useOverflow.7j_41BBS.js";
import { n as oe } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { t as se } from "./shim.DIVImME0.js";
import { n as ce, t as E } from "./Text.diwsWZcL.js";
import { n as le, t as ue } from "./PortalProvider.C0xkHnu_.js";
var D = {};
D = {
	close: `إغلاق`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{625}\u{634}\u{639}\u{627}\u{631}`,
		other: () => `${t.number(e.count)} \u{625}\u{634}\u{639}\u{627}\u{631}\u{627}\u{62A}`
	})}.`
};
var O = {};
O = {
	close: `Затвори`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{438}\u{437}\u{432}\u{435}\u{441}\u{442}\u{438}\u{435}`,
		other: () => `${t.number(e.count)} \u{438}\u{437}\u{432}\u{435}\u{441}\u{442}\u{438}\u{44F}`
	})}.`
};
var k = {};
k = {
	close: `Zavřít`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} ozn\xe1men\xed`,
		other: () => `${t.number(e.count)} ozn\xe1men\xed`
	})}.`
};
var A = {};
A = {
	close: `Luk`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} besked`,
		other: () => `${t.number(e.count)} beskeder`
	})}.`
};
var j = {};
j = {
	close: `Schließen`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} Benachrichtigung`,
		other: () => `${t.number(e.count)} Benachrichtigungen`
	})}.`
};
var M = {};
M = {
	close: `Κλείσιμο`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{3B5}\u{3B9}\u{3B4}\u{3BF}\u{3C0}\u{3BF}\u{3AF}\u{3B7}\u{3C3}\u{3B7}`,
		other: () => `${t.number(e.count)} \u{3B5}\u{3B9}\u{3B4}\u{3BF}\u{3C0}\u{3BF}\u{3B9}\u{3AE}\u{3C3}\u{3B5}\u{3B9}\u{3C2}`
	})}.`
};
var N = {};
N = {
	close: `Close`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notification`,
		other: () => `${t.number(e.count)} notifications`
	})}.`
};
var P = {};
P = {
	close: `Cerrar`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notificaci\xf3n`,
		other: () => `${t.number(e.count)} notificaciones`
	})}.`
};
var F = {};
F = {
	close: `Sule`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} teatis`,
		other: () => `${t.number(e.count)} teatist`
	})}.`
};
var I = {};
I = {
	close: `Sulje`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} ilmoitus`,
		other: () => `${t.number(e.count)} ilmoitusta`
	})}.`
};
var L = {};
L = {
	close: `Fermer`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notification`,
		other: () => `${t.number(e.count)} notifications`
	})}.`
};
var R = {};
R = {
	close: `סגור`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{5D4}\u{5EA}\u{5E8}\u{5D0}\u{5D4}`,
		other: () => `${t.number(e.count)} \u{5D4}\u{5EA}\u{5E8}\u{5D0}\u{5D5}\u{5EA}`
	})}.`
};
var z = {};
z = {
	close: `Zatvori`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} obavijest`,
		other: () => `${t.number(e.count)} obavijesti`
	})}.`
};
var B = {};
B = {
	close: `Bezárás`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \xe9rtes\xedt\xe9s`,
		other: () => `${t.number(e.count)} \xe9rtes\xedt\xe9s`
	})}.`
};
var V = {};
V = {
	close: `Chiudi`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notifica`,
		other: () => `${t.number(e.count)} notifiche`
	})}.`
};
var H = {};
H = {
	close: `閉じる`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{500B}\u{306E}\u{901A}\u{77E5}`,
		other: () => `${t.number(e.count)} \u{500B}\u{306E}\u{901A}\u{77E5}`
	})}\u{3002}`
};
var U = {};
U = {
	close: `닫기`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)}\u{AC1C} \u{C54C}\u{B9BC}`,
		other: () => `${t.number(e.count)}\u{AC1C} \u{C54C}\u{B9BC}`
	})}.`
};
var W = {};
W = {
	close: `Uždaryti`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} prane\u{161}imas`,
		other: () => `${t.number(e.count)} prane\u{161}imai`
	})}.`
};
var G = {};
G = {
	close: `Aizvērt`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} pazi\u{146}ojums`,
		other: () => `${t.number(e.count)} pazi\u{146}ojumi`
	})}.`
};
var K = {};
K = {
	close: `Lukk`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} varsling`,
		other: () => `${t.number(e.count)} varsler`
	})}.`
};
var de = {};
de = {
	close: `Sluiten`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} melding`,
		other: () => `${t.number(e.count)} meldingen`
	})}.`
};
var fe = {};
fe = {
	close: `Zamknij`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} powiadomienie`,
		few: () => `${t.number(e.count)} powiadomienia`,
		many: () => `${t.number(e.count)} powiadomie\u{144}`,
		other: () => `${t.number(e.count)} powiadomienia`
	})}.`
};
var pe = {};
pe = {
	close: `Fechar`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notifica\xe7\xe3o`,
		other: () => `${t.number(e.count)} notifica\xe7\xf5es`
	})}.`
};
var me = {};
me = {
	close: `Fechar`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notifica\xe7\xe3o`,
		other: () => `${t.number(e.count)} notifica\xe7\xf5es`
	})}.`
};
var he = {};
he = {
	close: `Închideţi`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notificare`,
		other: () => `${t.number(e.count)} notific\u{103}ri`
	})}.`
};
var ge = {};
ge = {
	close: `Закрыть`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{443}\u{432}\u{435}\u{434}\u{43E}\u{43C}\u{43B}\u{435}\u{43D}\u{438}\u{435}`,
		other: () => `${t.number(e.count)} \u{443}\u{432}\u{435}\u{434}\u{43E}\u{43C}\u{43B}\u{435}\u{43D}\u{438}\u{44F}`
	})}.`
};
var _e = {};
_e = {
	close: `Zatvoriť`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} ozn\xe1menie`,
		few: () => `${t.number(e.count)} ozn\xe1menia`,
		other: () => `${t.number(e.count)} ozn\xe1men\xed`
	})}.`
};
var ve = {};
ve = {
	close: `Zapri`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} obvestilo`,
		two: () => `${t.number(e.count)} obvestili`,
		few: () => `${t.number(e.count)} obvestila`,
		other: () => `${t.number(e.count)} obvestil`
	})}.`
};
var ye = {};
ye = {
	close: `Zatvori`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} obave\u{161}tenje`,
		other: () => `${t.number(e.count)} obave\u{161}tenja`
	})}.`
};
var be = {};
be = {
	close: `Stäng`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} meddelande`,
		other: () => `${t.number(e.count)} meddelanden`
	})}.`
};
var xe = {};
xe = {
	close: `Kapat`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} bildirim`,
		other: () => `${t.number(e.count)} bildirim`
	})}.`
};
var Se = {};
Se = {
	close: `Закрити`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{441}\u{43F}\u{43E}\u{432}\u{456}\u{449}\u{435}\u{43D}\u{43D}\u{44F}`,
		other: () => `${t.number(e.count)} \u{441}\u{43F}\u{43E}\u{432}\u{456}\u{449}\u{435}\u{43D}\u{43D}\u{44F}`
	})}.`
};
var Ce = {};
Ce = {
	close: `关闭`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{4E2A}\u{901A}\u{77E5}`,
		other: () => `${t.number(e.count)} \u{4E2A}\u{901A}\u{77E5}`
	})}\u{3002}`
};
var we = {};
we = {
	close: `關閉`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} \u{500B}\u{901A}\u{77E5}`,
		other: () => `${t.number(e.count)} \u{500B}\u{901A}\u{77E5}`
	})}\u{3002}`
};
var q = {};
q = {
	"ar-AE": D,
	"bg-BG": O,
	"cs-CZ": k,
	"da-DK": A,
	"de-DE": j,
	"el-GR": M,
	"en-US": N,
	"es-ES": P,
	"et-EE": F,
	"fi-FI": I,
	"fr-FR": L,
	"he-IL": R,
	"hr-HR": z,
	"hu-HU": B,
	"it-IT": V,
	"ja-JP": H,
	"ko-KR": U,
	"lt-LT": W,
	"lv-LV": G,
	"nb-NO": K,
	"nl-NL": de,
	"pl-PL": fe,
	"pt-BR": pe,
	"pt-PT": me,
	"ro-RO": he,
	"ru-RU": ge,
	"sk-SK": _e,
	"sl-SI": ve,
	"sr-SP": ye,
	"sv-SE": be,
	"tr-TR": xe,
	"uk-UA": Se,
	"zh-CN": Ce,
	"zh-TW": we
};
var J = e(t(), 1);
function Te(e) {
	return e && e.__esModule ? e.default : e;
}
function Ee(e, t, n) {
	let { key: r, timer: a, timeout: o } = e.toast;
	(0, J.useEffect)(() => {
		if (a != null && o != null) return a.reset(o), () => {
			a.pause();
		};
	}, [a, o]);
	let c = b(), l = i(), u = oe(Te(q), `@react-aria/toast`), [d, f] = (0, J.useState)(!1);
	return w(() => {
		f(!0);
	}, []), {
		toastProps: {
			...s(e, { labelable: !0 }),
			role: `alertdialog`,
			"aria-modal": `false`,
			"aria-labelledby": e[`aria-labelledby`] || c,
			"aria-describedby": e[`aria-describedby`] || l,
			tabIndex: 0
		},
		contentProps: {
			role: `alert`,
			"aria-atomic": `true`,
			"aria-hidden": d ? void 0 : `true`
		},
		titleProps: { id: c },
		descriptionProps: { id: l },
		closeButtonProps: {
			"aria-label": u.format(`close`),
			onPress: () => t.close(r)
		}
	};
}
var De = se(), Oe = 1, Y = Symbol.for(`react-aria-landmark-manager`);
function ke(e) {
	return document.addEventListener(`react-aria-landmark-manager-change`, e), () => document.removeEventListener(`react-aria-landmark-manager-change`, e);
}
function Ae() {
	if (typeof document > `u`) return null;
	let e = document[Y];
	return e && e.version >= Oe ? e : (document[Y] = new Me(), document.dispatchEvent(new CustomEvent(`react-aria-landmark-manager-change`)), document[Y]);
}
function je() {
	return (0, De.useSyncExternalStore)(ke, Ae, Ae);
}
var Me = class {
	constructor() {
		this.landmarks = [], this.isListening = !1, this.refCount = 0, this.version = Oe, this.f6Handler = this.f6Handler.bind(this), this.focusinHandler = this.focusinHandler.bind(this), this.focusoutHandler = this.focusoutHandler.bind(this);
	}
	setupIfNeeded() {
		this.isListening ||= (document.addEventListener(`keydown`, this.f6Handler, { capture: !0 }), document.addEventListener(`focusin`, this.focusinHandler, { capture: !0 }), document.addEventListener(`focusout`, this.focusoutHandler, { capture: !0 }), !0);
	}
	teardownIfNeeded() {
		!this.isListening || this.landmarks.length > 0 || this.refCount > 0 || (document.removeEventListener(`keydown`, this.f6Handler, { capture: !0 }), document.removeEventListener(`focusin`, this.focusinHandler, { capture: !0 }), document.removeEventListener(`focusout`, this.focusoutHandler, { capture: !0 }), this.isListening = !1);
	}
	focusLandmark(e, t) {
		this.landmarks.find((t) => t.ref.current === e)?.focus?.(t);
	}
	getLandmarksByRole(e) {
		return new Set(this.landmarks.filter((t) => t.role === e));
	}
	getLandmarkByRole(e) {
		return this.landmarks.find((t) => t.role === e);
	}
	addLandmark(e) {
		if (this.setupIfNeeded(), this.landmarks.find((t) => t.ref === e.ref) || !e.ref.current) return;
		if (this.landmarks.filter((e) => e.role === `main`).length, this.landmarks.length === 0) {
			this.landmarks = [e], this.checkLabels(e.role);
			return;
		}
		let t = 0, n = this.landmarks.length - 1;
		for (; t <= n;) {
			let r = Math.floor((t + n) / 2), i = e.ref.current.compareDocumentPosition(this.landmarks[r].ref.current);
			i & Node.DOCUMENT_POSITION_PRECEDING || i & Node.DOCUMENT_POSITION_CONTAINS ? t = r + 1 : n = r - 1;
		}
		this.landmarks.splice(t, 0, e), this.checkLabels(e.role);
	}
	updateLandmark(e) {
		let t = this.landmarks.findIndex((t) => t.ref === e.ref);
		t >= 0 && (this.landmarks[t] = {
			...this.landmarks[t],
			...e
		}, this.checkLabels(this.landmarks[t].role));
	}
	removeLandmark(e) {
		this.landmarks = this.landmarks.filter((t) => t.ref !== e), this.teardownIfNeeded();
	}
	checkLabels(e) {
		let t = this.getLandmarksByRole(e);
		t.size > 1 && [...t].filter((e) => !e.label).length;
	}
	closestLandmark(e) {
		let t = new Map(this.landmarks.map((e) => [e.ref.current, e])), n = e;
		for (; n && !t.has(n) && n !== document.body && n.parentElement;) n = n.parentElement;
		return t.get(n);
	}
	getNextLandmark(e, { backward: t }) {
		let n = this.closestLandmark(e), r = t ? this.landmarks.length - 1 : 0;
		n && (r = this.landmarks.indexOf(n) + (t ? -1 : 1));
		let i = () => {
			if (r < 0) {
				if (!e.dispatchEvent(new CustomEvent(`react-aria-landmark-navigation`, {
					detail: { direction: `backward` },
					bubbles: !0,
					cancelable: !0
				}))) return !0;
				r = this.landmarks.length - 1;
			} else if (r >= this.landmarks.length) {
				if (!e.dispatchEvent(new CustomEvent(`react-aria-landmark-navigation`, {
					detail: { direction: `forward` },
					bubbles: !0,
					cancelable: !0
				}))) return !0;
				r = 0;
			}
			return r < 0 || r >= this.landmarks.length;
		};
		if (i()) return;
		let a = r;
		for (; this.landmarks[r].ref.current?.closest(`[aria-hidden=true]`);) {
			if (r += t ? -1 : 1, i()) return;
			if (r === a) break;
		}
		return this.landmarks[r];
	}
	f6Handler(e) {
		e.key === `F6` && (e.altKey ? this.focusMain() : this.navigate(d(e), e.shiftKey)) && (e.preventDefault(), e.stopPropagation());
	}
	focusMain() {
		let e = this.getLandmarkByRole(`main`);
		return e && e.ref.current && e.ref.current.isConnected ? (this.focusLandmark(e.ref.current, `forward`), !0) : !1;
	}
	navigate(e, t) {
		let n = this.getNextLandmark(e, { backward: t });
		if (!n) return !1;
		if (n.lastFocused) {
			let e = n.lastFocused;
			if (a(document.body, e)) return e.focus(), !0;
		}
		return n.ref.current && n.ref.current.isConnected ? (this.focusLandmark(n.ref.current, t ? `backward` : `forward`), !0) : !1;
	}
	focusinHandler(e) {
		let t = this.closestLandmark(d(e));
		t && t.ref.current !== d(e) && this.updateLandmark({
			ref: t.ref,
			lastFocused: d(e)
		});
		let n = e.relatedTarget;
		if (n) {
			let e = this.closestLandmark(n);
			e && e.ref.current === n && e.blur();
		}
	}
	focusoutHandler(e) {
		let t = d(e), n = e.relatedTarget;
		if (!n || n === document) {
			let e = this.closestLandmark(t);
			e && e.ref.current === t && e.blur();
		}
	}
	createLandmarkController() {
		let e = this;
		return e.refCount++, e.setupIfNeeded(), {
			navigate(t, n) {
				let r = n?.from || document.activeElement;
				return e.navigate(r, t === `backward`);
			},
			focusNext(t) {
				let n = t?.from || document.activeElement;
				return e.navigate(n, !1);
			},
			focusPrevious(t) {
				let n = t?.from || document.activeElement;
				return e.navigate(n, !0);
			},
			focusMain() {
				return e.focusMain();
			},
			dispose() {
				e &&= (e.refCount--, e.teardownIfNeeded(), null);
			}
		};
	}
	registerLandmark(e) {
		return this.landmarks.find((t) => t.ref === e.ref) ? this.updateLandmark(e) : this.addLandmark(e), () => this.removeLandmark(e.ref);
	}
};
function Ne(e, t) {
	let { role: n, "aria-label": r, "aria-labelledby": i, focus: a } = e, o = je(), s = r || i, [c, l] = (0, J.useState)(!1), u = (0, J.useCallback)(() => {
		l(!0);
	}, [l]), d = (0, J.useCallback)(() => {
		l(!1);
	}, [l]);
	return w(() => {
		if (o) return o.registerLandmark({
			ref: t,
			label: s,
			role: n,
			focus: a || u,
			blur: d
		});
	}, [
		o,
		s,
		t,
		n,
		a,
		u,
		d
	]), (0, J.useEffect)(() => {
		c && t.current?.focus();
	}, [c, t]), { landmarkProps: {
		role: n,
		tabIndex: c ? -1 : void 0,
		"aria-label": r,
		"aria-labelledby": i
	} };
}
function Pe(e) {
	return e && e.__esModule ? e.default : e;
}
function Fe(e, t, n) {
	let r = oe(Pe(q), `@react-aria/toast`), { landmarkProps: i } = Ne({
		role: `region`,
		"aria-label": e[`aria-label`] || r.format(`notifications`, { count: t.visibleToasts.length })
	}, n), a = (0, J.useRef)(!1), s = (0, J.useRef)(!1), c = (0, J.useCallback)(() => {
		a.current || s.current ? t.pauseAll() : t.resumeAll();
	}, [t]), { hoverProps: u } = l({
		onHoverStart: () => {
			a.current = !0, c();
		},
		onHoverEnd: () => {
			a.current = !1, c();
		}
	}), f = (0, J.useRef)([]), p = (0, J.useRef)(t.visibleToasts), m = (0, J.useRef)(null);
	w(() => {
		if (m.current === -1 || t.visibleToasts.length === 0 || !n.current) {
			f.current = [], p.current = t.visibleToasts;
			return;
		}
		if (f.current = [...n.current.querySelectorAll(`[role="alertdialog"]`)], p.current.length === t.visibleToasts.length && t.visibleToasts.every((e, t) => e.key === p.current[t].key)) {
			p.current = t.visibleToasts;
			return;
		}
		let e = p.current.map((e, n) => ({
			...e,
			i: n,
			isRemoved: !t.visibleToasts.some((t) => e.key === t.key)
		})), r = e.findIndex((e) => e.i === m.current && e.isRemoved);
		if (r > -1) {
			if (S() === `pointer` && g.current?.isConnected) C(g.current);
			else {
				let t = 0, n, i;
				for (; t <= r;) e[t].isRemoved || (i = Math.max(0, t - 1)), t++;
				for (; t < e.length;) {
					if (!e[t].isRemoved) {
						n = t - 1;
						break;
					}
					t++;
				}
				i === void 0 && n === void 0 && (i = 0), i >= 0 && i < f.current.length ? C(f.current[i]) : n >= 0 && n < f.current.length && C(f.current[n]);
			}
		}
		p.current = t.visibleToasts;
	}, [t.visibleToasts, n]);
	let g = (0, J.useRef)(null), { focusWithinProps: _ } = o({
		onFocusWithin: (e) => {
			s.current = !0, g.current = e.relatedTarget, c();
		},
		onBlurWithin: () => {
			s.current = !1, g.current = null, c();
		}
	});
	return (0, J.useEffect)(() => {
		t.visibleToasts.length === 0 && g.current?.isConnected && (S() === `pointer` ? C(g.current) : g.current.focus(), g.current = null);
	}, [n, t.visibleToasts.length]), (0, J.useEffect)(() => () => {
		g.current?.isConnected && (S() === `pointer` ? C(g.current) : g.current.focus(), g.current = null);
	}, [n]), { regionProps: h(i, u, _, {
		tabIndex: -1,
		"data-react-aria-top-layer": !0,
		onFocus: (e) => {
			let t = d(e).closest(`[role="alertdialog"]`);
			m.current = f.current.findIndex((e) => e === t);
		},
		onBlur: () => {
			m.current = -1;
		}
	}) };
}
function Ie(e) {
	let t = (0, J.useCallback)((t) => e.subscribe(t), [e]), n = (0, J.useCallback)(() => e.visibleToasts, [e]);
	return {
		visibleToasts: (0, De.useSyncExternalStore)(t, n, n),
		add: (t, n) => e.add(t, n),
		close: (t) => e.close(t),
		pauseAll: () => e.pauseAll(),
		resumeAll: () => e.resumeAll()
	};
}
var Le = class {
	constructor(e) {
		this.queue = [], this.subscriptions = new Set(), this.visibleToasts = [], this.maxVisibleToasts = e?.maxVisibleToasts ?? 1 / 0, this.wrapUpdate = e?.wrapUpdate;
	}
	runWithWrapUpdate(e, t) {
		this.wrapUpdate ? this.wrapUpdate(e, t) : e();
	}
	subscribe(e) {
		return this.subscriptions.add(e), () => this.subscriptions.delete(e);
	}
	add(e, t = {}) {
		let n = `_` + Math.random().toString(36).slice(2), r = {
			...t,
			content: e,
			key: n,
			timer: t.timeout ? new Re(() => this.close(n), t.timeout) : void 0
		};
		return this.queue.unshift(r), this.updateVisibleToasts(`add`), n;
	}
	close(e) {
		let t = this.queue.findIndex((t) => t.key === e);
		t >= 0 && (this.queue[t].onClose?.(), this.queue.splice(t, 1)), this.updateVisibleToasts(`remove`);
	}
	updateVisibleToasts(e) {
		this.visibleToasts = this.queue.slice(0, this.maxVisibleToasts), this.runWithWrapUpdate(() => {
			for (let e of this.subscriptions) e();
		}, e);
	}
	pauseAll() {
		for (let e of this.visibleToasts) e.timer && e.timer.pause();
	}
	resumeAll() {
		for (let e of this.visibleToasts) e.timer && e.timer.resume();
	}
	clear() {
		this.queue = [], this.updateVisibleToasts(`clear`);
	}
}, Re = class {
	constructor(e, t) {
		this.startTime = null, this.remaining = t, this.callback = e;
	}
	reset(e) {
		this.remaining = e, this.resume();
	}
	pause() {
		this.timerId != null && (clearTimeout(this.timerId), this.timerId = null, this.remaining -= Date.now() - this.startTime);
	}
	resume() {
		this.remaining <= 0 || (this.startTime = Date.now(), this.timerId = setTimeout(() => {
			this.timerId = null, this.remaining = 0, this.callback();
		}, this.remaining));
	}
}, ze = e(n(), 1), X = (0, J.createContext)(null), Be = (0, J.forwardRef)(function(e, t) {
	let n = re(), i = Ie(e.queue), a = m(t), { regionProps: o } = Fe(e, i, a), { focusProps: c, isFocused: d, isFocusVisible: p } = u(), { hoverProps: g, isHovered: _ } = l({}), v = f({
		...e,
		children: void 0,
		defaultClassName: `react-aria-ToastRegion`,
		values: {
			visibleToasts: i.visibleToasts,
			isHovered: _,
			isFocused: d,
			isFocusVisible: p
		}
	}), { direction: y } = r(), b, { getContainer: x } = le();
	n || (b = document.body, x && (b = x()));
	let ee = s(e, { global: !0 }), S = J.createElement(X.Provider, { value: i }, J.createElement(T.div, {
		...h(ee, v, o, c, g),
		dir: y,
		ref: a,
		"data-hovered": _ || void 0,
		"data-focused": d || void 0,
		"data-focus-visible": p || void 0
	}, typeof e.children == `function` ? J.createElement(Ve, {
		...e,
		render: void 0,
		className: void 0,
		style: { display: `contents` }
	}, e.children) : e.children));
	return i.visibleToasts.length > 0 && b ? (0, ze.createPortal)(S, b) : null;
}), Ve = (0, J.forwardRef)(function(e, t) {
	let n = (0, J.useContext)(X), { hoverProps: r, isHovered: i } = l({}), a = f({
		...e,
		children: void 0,
		defaultClassName: `react-aria-ToastList`,
		values: {
			visibleToasts: n.visibleToasts,
			isFocused: !1,
			isFocusVisible: !1,
			isHovered: i
		}
	});
	return J.createElement(T.ol, {
		...r,
		...a,
		ref: t
	}, n.visibleToasts.map((t) => J.createElement(`li`, {
		key: t.key,
		style: { display: `contents` }
	}, e.children({ toast: t }))));
}), He = (0, J.forwardRef)(function(e, t) {
	let n = (0, J.useContext)(X), r = m(t), { toastProps: i, contentProps: a, titleProps: o, descriptionProps: l, closeButtonProps: d } = Ee(e, n, r), { focusProps: g, isFocused: _, isFocusVisible: v } = u(), y = f({
		...e,
		defaultClassName: `react-aria-Toast`,
		values: {
			toast: e.toast,
			isFocused: _,
			isFocusVisible: v
		}
	}), b = s(e, { global: !0 });
	return J.createElement(T.div, {
		...h(b, y, i, g),
		ref: r,
		"data-focused": _ || void 0,
		"data-focus-visible": v || void 0
	}, J.createElement(p, { values: [
		[Ue, a],
		[ce, { slots: {
			[c]: {},
			title: o,
			description: l
		} }],
		[ie, { slots: {
			[c]: {},
			close: d
		} }]
	] }, y.children));
}), Ue = (0, J.createContext)({}), Z = x();
function We({ tone: e = `info`, title: t, toneLabel: n, actions: r, sticky: i = !1, live: a, onDismiss: o, dismissLabel: s, className: c, children: l, ...u }) {
	let d = (0, J.useId)(), f = a === `assertive` ? { role: `alert` } : a === `polite` ? { role: `status` } : {};
	return (0, Z.jsxs)(`section`, {
		"aria-labelledby": d,
		...u,
		...f,
		"data-tone": e,
		className: g(`flex w-full min-w-0 items-start gap-3 border-0 border-b px-4 py-2.5 text-body text-fg`, v[e], i && `sticky top-0 z-(--sk-z-sticky)`, c),
		children: [
			(0, Z.jsx)(te, {
				tone: e,
				className: `mt-0.5`
			}),
			(0, Z.jsxs)(`div`, {
				className: `flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2`,
				children: [(0, Z.jsxs)(`div`, {
					className: `min-w-0 flex-[1_1_16rem] wrap-break-word`,
					children: [(0, Z.jsx)(`p`, {
						id: d,
						className: `font-semibold`,
						children: n ? (0, Z.jsxs)(Z.Fragment, { children: [
							(0, Z.jsx)(`span`, {
								className: `sr-only`,
								children: `${n}:`
							}),
							` `,
							(0, Z.jsx)(`span`, { children: t })
						] }) : t
					}), l ? (0, Z.jsx)(`div`, {
						className: `mt-0.5 [&_a]:underline`,
						children: l
					}) : null]
				}), r ? (0, Z.jsx)(`div`, {
					className: `flex flex-wrap items-center gap-2`,
					children: r
				}) : null]
			}),
			o ? (0, Z.jsx)(_, {
				label: s,
				onPress: o,
				className: `-my-1 -me-2`
			}) : null
		]
	});
}
function Ge() {
	let [e, t] = (0, J.useState)([]), [n, r] = (0, J.useState)([]), i = (0, J.useRef)(new Set()), a = (0, J.useRef)(0);
	(0, J.useEffect)(() => {
		let e = i.current;
		return () => {
			for (let t of e) clearTimeout(t);
			e.clear();
		};
	}, []);
	let o = (0, J.useCallback)((e, t) => {
		let n = setTimeout(() => {
			i.current.delete(n), e();
		}, t);
		i.current.add(n);
	}, []);
	return {
		announce: (0, J.useCallback)((e, n) => {
			if (!e.trim()) return;
			let i = ++a.current, s = n === `assertive` ? r : t;
			o(() => s((t) => [...t, {
				id: i,
				text: e
			}]), 100), o(() => s((e) => e.filter((e) => e.id !== i)), 7e3);
		}, [o]),
		regions: (0, J.useMemo)(() => (0, Z.jsxs)(Z.Fragment, { children: [(0, Z.jsx)(`output`, {
			"aria-live": `polite`,
			"aria-atomic": `false`,
			className: `sr-only`,
			children: e.map((e) => (0, Z.jsx)(`span`, {
				className: `block`,
				children: e.text
			}, e.id))
		}), (0, Z.jsx)(`div`, {
			role: `alert`,
			"aria-live": `assertive`,
			"aria-atomic": `false`,
			className: `sr-only`,
			children: n.map((e) => (0, Z.jsx)(`p`, { children: e.text }, e.id))
		})] }), [e, n])
	};
}
function Ke(...e) {
	return e.filter((e) => !!e?.trim()).map((e) => e.trim().replace(/[.:!?]$/, ``)).join(`. `);
}
function qe({ messages: e, toneLabels: t, onDismiss: n, dismissLabel: r, focusError: i = !1, className: a, ...o }) {
	let { announce: s, regions: c } = Ge(), l = (0, J.useRef)(new Set()), u = (0, J.useRef)(null);
	return (0, J.useEffect)(() => {
		let n = !1;
		for (let r of e) {
			if (l.current.has(r.id)) continue;
			if (l.current.add(r.id), i && !n && r.tone === `danger`) {
				let e = u.current?.querySelector(`[data-flash="${CSS.escape(r.id)}"]`);
				if (e) {
					e.focus(), n = !0;
					continue;
				}
			}
			let e = r.urgent ?? r.tone === `danger`;
			s(Ke(`${t[r.tone]}: ${r.title}`, r.description, ...r.items ?? []), e ? `assertive` : `polite`);
		}
	}, [
		e,
		t,
		i,
		s
	]), (0, Z.jsxs)(`div`, {
		...o,
		ref: u,
		className: g(`flex min-w-0 flex-col gap-2`, a),
		children: [e.map((e) => (0, Z.jsx)(Je, {
			message: e,
			toneLabel: t[e.tone],
			onDismiss: n,
			dismissLabel: r
		}, e.id)), c]
	});
}
function Je({ message: e, toneLabel: t, onDismiss: n, dismissLabel: r }) {
	let i = (0, J.useCallback)(() => n?.(e.id), [n, e.id]), a = n && r ? {
		onDismiss: i,
		dismissLabel: r
	} : {}, o = e.items ?? [];
	return (0, Z.jsx)(ee, {
		"data-flash": e.id,
		tabIndex: -1,
		tone: e.tone,
		toneLabel: t,
		title: e.title,
		...a,
		children: e.description || o.length > 0 ? (0, Z.jsxs)(Z.Fragment, { children: [e.description ? (0, Z.jsx)(`p`, { children: e.description }) : null, o.length > 0 ? (0, Z.jsx)(`ul`, {
			className: `mt-1`,
			children: o.map((e) => (0, Z.jsx)(`li`, { children: e }, e))
		}) : null] }) : null
	});
}
var Ye = (0, J.createContext)(null), Q = 5e3;
function Xe(e, t, n) {
	if (n !== null) {
		if (n !== void 0) return Math.max(Q, n);
		if (!(e.action || e.tone === `warn` || e.tone === `danger`)) return Math.max(Q, t);
	}
}
function Ze({ children: e, maxVisible: t = 3, timeout: n = 6e3 }) {
	let [r] = (0, J.useState)(() => new Le({ maxVisibleToasts: t })), i = (0, J.useMemo)(() => {
		let e = (e, t = {}) => {
			let i = Xe(e, n, t.timeout);
			return r.add(e, {
				...i === void 0 ? {} : { timeout: i },
				...t.onClose ? { onClose: t.onClose } : {}
			});
		}, t = (t) => (n, r = {}, i) => e({
			...r,
			tone: t,
			title: n
		}, i);
		return {
			queue: r,
			api: {
				show: e,
				success: t(`ok`),
				info: t(`info`),
				warning: t(`warn`),
				error: t(`danger`),
				close: (e) => r.close(e),
				clear: () => r.clear()
			}
		};
	}, [r, n]);
	return (0, Z.jsx)(Ye.Provider, {
		value: i,
		children: e
	});
}
function $() {
	let e = (0, J.useContext)(Ye);
	if (!e) throw Error(`useToast and ToastViewport need a ToastProvider above them.`);
	return e;
}
function Qe() {
	return $().api;
}
function $e() {
	return $().queue;
}
var et = {
	"bottom-end": `bottom-4 sm:end-4`,
	"bottom-center": `bottom-4 sm:start-1/2 sm:-translate-x-1/2 rtl:sm:translate-x-1/2`,
	"top-end": `top-4 sm:end-4`,
	"top-center": `top-4 sm:start-1/2 sm:-translate-x-1/2 rtl:sm:translate-x-1/2`
};
function tt(e) {
	return typeof HTMLElement < `u` && e instanceof HTMLElement;
}
function nt(e) {
	return {
		theme: e?.closest(`[data-theme]`)?.getAttribute(`data-theme`) ?? void 0,
		density: e?.closest(`[data-density]`)?.getAttribute(`data-density`) ?? void 0
	};
}
function rt({ toneLabels: e, closeLabel: t, regionLabel: n, placement: r = `bottom-end`, container: i, className: a }) {
	let o = $e(), s = (0, J.useRef)(null), c = (0, J.useRef)(new Set()), l = (0, J.useRef)(e), [u, d] = (0, J.useState)({
		theme: void 0,
		density: void 0
	}), { announce: f, regions: p } = Ge(), m = (0, J.useMemo)(() => tt(i) ? () => i : null, [i]), h = i ? {
		theme: void 0,
		density: void 0
	} : u;
	(0, J.useEffect)(() => {
		l.current = e;
	}, [e]), (0, J.useEffect)(() => {
		let e = () => {
			let e = o.visibleToasts.filter((e) => !c.current.has(e.key));
			if (e.length !== 0) {
				d(nt(s.current));
				for (let t of e.toReversed()) {
					c.current.add(t.key);
					let { tone: e, title: n, description: r, urgent: i } = t.content;
					f(Ke(`${l.current[e]}: ${n}`, r), i ?? e === `danger` ? `assertive` : `polite`);
				}
			}
		};
		return e(), o.subscribe(e);
	}, [o, f]);
	let _ = (0, J.useCallback)((e) => o.close(e), [o]), v = (0, J.useCallback)(({ toast: n }) => (0, Z.jsx)(it, {
		toast: n,
		toneLabel: e[n.content.tone],
		closeLabel: t,
		onClose: _
	}), [
		e,
		t,
		_
	]), y = (0, Z.jsx)(Be, {
		queue: o,
		"aria-label": n,
		...h.theme ? { "data-theme": h.theme } : {},
		...h.density ? { "data-density": h.density } : {},
		className: g(`fixed inset-x-4 z-(--sk-z-toast) flex max-h-[calc(100dvh-2rem)] flex-col gap-2 overflow-y-auto overscroll-contain bg-transparent p-0.5 text-body text-fg outline-none sm:inset-x-auto sm:w-96`, et[r], a),
		children: v
	});
	return (0, Z.jsxs)(Z.Fragment, { children: [
		(0, Z.jsx)(`span`, {
			ref: s,
			hidden: !0
		}),
		p,
		m ? (0, Z.jsx)(ue, {
			getContainer: m,
			children: y
		}) : y
	] });
}
function it({ toast: e, toneLabel: t, closeLabel: n, onClose: r }) {
	let { tone: i, title: a, description: o, action: s } = e.content, c = (0, J.useCallback)(() => {
		s?.onAction(), r(e.key);
	}, [
		s,
		r,
		e.key
	]), l = (0, J.useRef)(null);
	return (0, J.useEffect)(() => {
		let t = l.current;
		if (!t) return;
		let n = (t) => {
			t.key !== `Escape` || t.defaultPrevented || (t.preventDefault(), r(e.key));
		};
		return t.addEventListener(`keydown`, n), () => t.removeEventListener(`keydown`, n);
	}, [r, e.key]), (0, Z.jsxs)(He, {
		ref: l,
		toast: e,
		"data-tone": i,
		className: g(`flex w-full min-w-0 shrink-0 animate-rise items-start gap-3 rounded-lg border border-l-4 border-border bg-surface p-3 text-fg shadow-lg`, ne[i]),
		children: [
			(0, Z.jsx)(te, {
				tone: i,
				className: `mt-0.5`
			}),
			(0, Z.jsxs)(`div`, {
				className: `min-w-0 flex-1 wrap-break-word`,
				children: [
					(0, Z.jsxs)(E, {
						slot: `title`,
						className: `block font-semibold`,
						children: [(0, Z.jsx)(`span`, {
							className: `sr-only`,
							children: `${t}:`
						}), ` ${a}`]
					}),
					o ? (0, Z.jsx)(E, {
						slot: `description`,
						className: `mt-0.5 block text-muted`,
						children: o
					}) : null,
					s ? (0, Z.jsx)(ae, {
						onPress: c,
						className: `mt-2 inline-flex h-control-sm cursor-default items-center rounded-md border border-border-strong bg-surface px-2.5 text-caption font-medium text-fg transition-colors data-hovered:bg-hover data-pressed:bg-selected`,
						children: s.label
					}) : null
				]
			}),
			(0, Z.jsx)(ae, {
				slot: `close`,
				"aria-label": n,
				className: `-my-1 -me-1 inline-flex size-control-sm shrink-0 cursor-default items-center justify-center rounded-md border border-transparent text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`,
				children: (0, Z.jsx)(y, {
					name: `action.close`,
					"aria-hidden": !0,
					focusable: `false`,
					className: `size-4`
				})
			})
		]
	});
}
export { We as a, qe as i, Ze as n, Qe as r, rt as t };
