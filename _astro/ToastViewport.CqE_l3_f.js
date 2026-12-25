import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t, t as n } from "./react-dom.D67QX-DD.js";
import { $, $t as i, At as a, F as o, H as s, Kt as c, N as l, P, Pt as y, Ut as f, Vt as p, Xt as m, Zt as h, _, a as g, c as v, d, en as ee, g as r, i as x, it as S, kt as C, nn as w, o as T, qt as E, s as te, tn, v as re, y as ie } from "./useOverflow.B66oVrUV.js";
import { n as ae } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { t as oe } from "./shim.PBCpF5KK.js";
import { n as se, t as D } from "./Text.h36NFjvb.js";
import { n as ce, t as le } from "./PortalProvider.C5mMaruI.js";
var O = {};
O = {
	close: `إغلاق`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} إشعار`,
		other: () => `${t.number(e.count)} إشعارات`
	})}.`
};
var k = {};
k = {
	close: `Затвори`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} известие`,
		other: () => `${t.number(e.count)} известия`
	})}.`
};
var A = {};
A = {
	close: `Zavřít`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} oznámení`,
		other: () => `${t.number(e.count)} oznámení`
	})}.`
};
var j = {};
j = {
	close: `Luk`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} besked`,
		other: () => `${t.number(e.count)} beskeder`
	})}.`
};
var M = {};
M = {
	close: `Schließen`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} Benachrichtigung`,
		other: () => `${t.number(e.count)} Benachrichtigungen`
	})}.`
};
var N = {};
N = {
	close: `Κλείσιμο`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} ειδοποίηση`,
		other: () => `${t.number(e.count)} ειδοποιήσεις`
	})}.`
};
var u = {};
u = {
	close: `Close`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notification`,
		other: () => `${t.number(e.count)} notifications`
	})}.`
};
var F = {};
F = {
	close: `Cerrar`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notificación`,
		other: () => `${t.number(e.count)} notificaciones`
	})}.`
};
var I = {};
I = {
	close: `Sule`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} teatis`,
		other: () => `${t.number(e.count)} teatist`
	})}.`
};
var L = {};
L = {
	close: `Sulje`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} ilmoitus`,
		other: () => `${t.number(e.count)} ilmoitusta`
	})}.`
};
var R = {};
R = {
	close: `Fermer`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notification`,
		other: () => `${t.number(e.count)} notifications`
	})}.`
};
var z = {};
z = {
	close: `סגור`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} התראה`,
		other: () => `${t.number(e.count)} התראות`
	})}.`
};
var B = {};
B = {
	close: `Zatvori`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} obavijest`,
		other: () => `${t.number(e.count)} obavijesti`
	})}.`
};
var V = {};
V = {
	close: `Bezárás`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} értesítés`,
		other: () => `${t.number(e.count)} értesítés`
	})}.`
};
var H = {};
H = {
	close: `Chiudi`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notifica`,
		other: () => `${t.number(e.count)} notifiche`
	})}.`
};
var U = {};
U = {
	close: `閉じる`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} 個の通知`,
		other: () => `${t.number(e.count)} 個の通知`
	})}。`
};
var W = {};
W = {
	close: `닫기`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)}개 알림`,
		other: () => `${t.number(e.count)}개 알림`
	})}.`
};
var G = {};
G = {
	close: `Uždaryti`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} pranešimas`,
		other: () => `${t.number(e.count)} pranešimai`
	})}.`
};
var ue = {};
ue = {
	close: `Aizvērt`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} paziņojums`,
		other: () => `${t.number(e.count)} paziņojumi`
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
var et = {};
et = {
	close: `Zamknij`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} powiadomienie`,
		few: () => `${t.number(e.count)} powiadomienia`,
		many: () => `${t.number(e.count)} powiadomień`,
		other: () => `${t.number(e.count)} powiadomienia`
	})}.`
};
var tt = {};
tt = {
	close: `Fechar`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notificação`,
		other: () => `${t.number(e.count)} notificações`
	})}.`
};
var nt = {};
nt = {
	close: `Fechar`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notificação`,
		other: () => `${t.number(e.count)} notificações`
	})}.`
};
var rt = {};
rt = {
	close: `Închideţi`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} notificare`,
		other: () => `${t.number(e.count)} notificări`
	})}.`
};
var it = {};
it = {
	close: `Закрыть`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} уведомление`,
		other: () => `${t.number(e.count)} уведомления`
	})}.`
};
var at = {};
at = {
	close: `Zatvoriť`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} oznámenie`,
		few: () => `${t.number(e.count)} oznámenia`,
		other: () => `${t.number(e.count)} oznámení`
	})}.`
};
var ot = {};
ot = {
	close: `Zapri`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} obvestilo`,
		two: () => `${t.number(e.count)} obvestili`,
		few: () => `${t.number(e.count)} obvestila`,
		other: () => `${t.number(e.count)} obvestil`
	})}.`
};
var st = {};
st = {
	close: `Zatvori`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} obaveštenje`,
		other: () => `${t.number(e.count)} obaveštenja`
	})}.`
};
var ct = {};
ct = {
	close: `Stäng`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} meddelande`,
		other: () => `${t.number(e.count)} meddelanden`
	})}.`
};
var lt = {};
lt = {
	close: `Kapat`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} bildirim`,
		other: () => `${t.number(e.count)} bildirim`
	})}.`
};
var ut = {};
ut = {
	close: `Закрити`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} сповіщення`,
		other: () => `${t.number(e.count)} сповіщення`
	})}.`
};
var dt = {};
dt = {
	close: `关闭`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} 个通知`,
		other: () => `${t.number(e.count)} 个通知`
	})}。`
};
var en = {};
en = {
	close: `關閉`,
	notifications: (e, t) => `${t.plural(e.count, {
		one: () => `${t.number(e.count)} 個通知`,
		other: () => `${t.number(e.count)} 個通知`
	})}。`
};
var q = {};
q = {
	"ar-AE": O,
	"bg-BG": k,
	"cs-CZ": A,
	"da-DK": j,
	"de-DE": M,
	"el-GR": N,
	"en-US": u,
	"es-ES": F,
	"et-EE": I,
	"fi-FI": L,
	"fr-FR": R,
	"he-IL": z,
	"hr-HR": B,
	"hu-HU": V,
	"it-IT": H,
	"ja-JP": U,
	"ko-KR": W,
	"lt-LT": G,
	"lv-LV": ue,
	"nb-NO": K,
	"nl-NL": de,
	"pl-PL": et,
	"pt-BR": tt,
	"pt-PT": nt,
	"ro-RO": rt,
	"ru-RU": it,
	"sk-SK": at,
	"sl-SI": ot,
	"sr-SP": st,
	"sv-SE": ct,
	"tr-TR": lt,
	"uk-UA": ut,
	"zh-CN": dt,
	"zh-TW": en
};
var J = e(t(), 1), ne = oe(), nn = 1, Y = Symbol.for(`react-aria-landmark-manager`);
function rn(e) {
	return document.addEventListener(`react-aria-landmark-manager-change`, e), () => document.removeEventListener(`react-aria-landmark-manager-change`, e);
}
function an() {
	if (typeof document > `u`) return null;
	let e = document[Y];
	return e && e.version >= nn ? e : (document[Y] = new on(), document.dispatchEvent(new CustomEvent(`react-aria-landmark-manager-change`)), document[Y]);
}
var on = class {
	constructor() {
		this.landmarks = [], this.isListening = !1, this.refCount = 0, this.version = nn, this.f6Handler = this.f6Handler.bind(this), this.focusinHandler = this.focusinHandler.bind(this), this.focusoutHandler = this.focusoutHandler.bind(this);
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
		e.key === `F6` && (e.altKey ? this.focusMain() : this.navigate(y(e), e.shiftKey)) && (e.preventDefault(), e.stopPropagation());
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
		let t = this.closestLandmark(y(e));
		t && t.ref.current !== y(e) && this.updateLandmark({
			ref: t.ref,
			lastFocused: y(e)
		});
		let n = e.relatedTarget;
		if (n) {
			let e = this.closestLandmark(n);
			e && e.ref.current === n && e.blur();
		}
	}
	focusoutHandler(e) {
		let t = y(e), n = e.relatedTarget;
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
}, sn = class {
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
			timer: t.timeout ? new cn(() => this.close(n), t.timeout) : void 0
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
}, cn = class {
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
}, ln = e(n(), 1), X = J.createContext(null), un = J.forwardRef(function(e, t) {
	let n = tn(), r = function(e) {
		let t = J.useCallback((t) => e.subscribe(t), [e]), n = J.useCallback(() => e.visibleToasts, [e]);
		return {
			visibleToasts: (0, ne.useSyncExternalStore)(t, n, n),
			add: (t, n) => e.add(t, n),
			close: (t) => e.close(t),
			pauseAll: () => e.pauseAll(),
			resumeAll: () => e.resumeAll()
		};
	}(e.queue), i = m(t), { regionProps: a } = function(e, t, n) {
		let r = ae(function(e) {
			return e && e.__esModule ? e.default : e;
		}(q), `@react-aria/toast`), { landmarkProps: i } = function(e, t) {
			let { role: n, "aria-label": r, "aria-labelledby": i, focus: a } = e, o = (0, ne.useSyncExternalStore)(rn, an, an), s = r || i, [c, l] = J.useState(!1), P = J.useCallback(() => {
				l(!0);
			}, [l]), y = J.useCallback(() => {
				l(!1);
			}, [l]);
			return w(() => {
				if (o) return o.registerLandmark({
					ref: t,
					label: s,
					role: n,
					focus: a || P,
					blur: y
				});
			}, [
				o,
				s,
				t,
				n,
				a,
				P,
				y
			]), J.useEffect(() => {
				c && t.current?.focus();
			}, [c, t]), { landmarkProps: {
				role: n,
				tabIndex: c ? -1 : void 0,
				"aria-label": r,
				"aria-labelledby": i
			} };
		}({
			role: `region`,
			"aria-label": e[`aria-label`] || r.format(`notifications`, { count: t.visibleToasts.length })
		}, n), a = J.useRef(!1), s = J.useRef(!1), c = J.useCallback(() => {
			a.current || s.current ? t.pauseAll() : t.resumeAll();
		}, [t]), { hoverProps: P } = l({
			onHoverStart: () => {
				a.current = !0, c();
			},
			onHoverEnd: () => {
				a.current = !1, c();
			}
		}), f = J.useRef([]), p = J.useRef(t.visibleToasts), m = J.useRef(null);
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
				if (S() === `pointer` && _.current?.isConnected) C(_.current);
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
		let _ = J.useRef(null), { focusWithinProps: g } = o({
			onFocusWithin: (e) => {
				s.current = !0, _.current = e.relatedTarget, c();
			},
			onBlurWithin: () => {
				s.current = !1, _.current = null, c();
			}
		});
		return J.useEffect(() => {
			t.visibleToasts.length === 0 && _.current?.isConnected && (S() === `pointer` ? C(_.current) : _.current.focus(), _.current = null);
		}, [n, t.visibleToasts.length]), J.useEffect(() => () => {
			_.current?.isConnected && (S() === `pointer` ? C(_.current) : _.current.focus(), _.current = null);
		}, [n]), { regionProps: h(i, P, g, {
			tabIndex: -1,
			"data-react-aria-top-layer": !0,
			onFocus: (e) => {
				let t = y(e).closest(`[role="alertdialog"]`);
				m.current = f.current.findIndex((e) => e === t);
			},
			onBlur: () => {
				m.current = -1;
			}
		}) };
	}(e, r, i), { focusProps: c, isFocused: p, isFocusVisible: _ } = P(), { hoverProps: g, isHovered: v } = l({}), d = f({
		...e,
		children: void 0,
		defaultClassName: `react-aria-ToastRegion`,
		values: {
			visibleToasts: r.visibleToasts,
			isHovered: v,
			isFocused: p,
			isFocusVisible: _
		}
	}), { direction: ee } = $(), x, { getContainer: T } = ce();
	n || (x = document.body, T && (x = T()));
	let te = s(e, { global: !0 }), re = J.createElement(X.Provider, { value: r }, J.createElement(E.div, {
		...h(te, d, a, c, g),
		dir: ee,
		ref: i,
		"data-hovered": v || void 0,
		"data-focused": p || void 0,
		"data-focus-visible": _ || void 0
	}, typeof e.children == `function` ? J.createElement(dn, {
		...e,
		render: void 0,
		className: void 0,
		style: { display: `contents` }
	}, e.children) : e.children));
	return r.visibleToasts.length > 0 && x ? ln.createPortal(re, x) : null;
}), dn = J.forwardRef(function(e, t) {
	let n = J.useContext(X), { hoverProps: r, isHovered: i } = l({}), a = f({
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
	return J.createElement(E.ol, {
		...r,
		...a,
		ref: t
	}, n.visibleToasts.map((t) => J.createElement(`li`, {
		key: t.key,
		style: { display: `contents` }
	}, e.children({ toast: t }))));
}), er = J.forwardRef(function(e, t) {
	let n = J.useContext(X), r = m(t), { toastProps: a, contentProps: o, titleProps: l, descriptionProps: y, closeButtonProps: _ } = function(e, t, n) {
		let { key: r, timer: a, timeout: o } = e.toast;
		J.useEffect(() => {
			if (a != null && o != null) return a.reset(o), () => {
				a.pause();
			};
		}, [a, o]);
		let c = ee(), l = i(), P = ae(function(e) {
			return e && e.__esModule ? e.default : e;
		}(q), `@react-aria/toast`), [y, f] = J.useState(!1);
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
				"aria-hidden": y ? void 0 : `true`
			},
			titleProps: { id: c },
			descriptionProps: { id: l },
			closeButtonProps: {
				"aria-label": P.format(`close`),
				onPress: () => t.close(r)
			}
		};
	}(e, n, r), { focusProps: g, isFocused: v, isFocusVisible: d } = P(), $ = f({
		...e,
		defaultClassName: `react-aria-Toast`,
		values: {
			toast: e.toast,
			isFocused: v,
			isFocusVisible: d
		}
	}), x = s(e, { global: !0 });
	return J.createElement(E.div, {
		...h(x, $, a, g),
		ref: r,
		"data-focused": v || void 0,
		"data-focus-visible": d || void 0
	}, J.createElement(p, { values: [
		[tr, o],
		[se, { slots: {
			[c]: {},
			title: l,
			description: y
		} }],
		[re, { slots: {
			[c]: {},
			close: _
		} }]
	] }, $.children));
}), tr = J.createContext({}), Z = r();
function nr({ tone: e = `info`, title: t, toneLabel: n, actions: r, sticky: i = !1, live: a, onDismiss: o, dismissLabel: s, className: c, children: l, ...P }) {
	let y = J.useId(), f = a === `assertive` ? { role: `alert` } : a === `polite` ? { role: `status` } : {};
	return Z.jsxs(`section`, {
		"aria-labelledby": y,
		...P,
		...f,
		"data-tone": e,
		className: _(`flex w-full min-w-0 items-start gap-3 border-0 border-b px-4 py-2.5 text-body text-fg`, v[e], i && `sticky top-0 z-(--sk-z-sticky)`, c),
		children: [
			Z.jsx(T, {
				tone: e,
				className: `mt-0.5`
			}),
			Z.jsxs(`div`, {
				className: `flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2`,
				children: [Z.jsxs(`div`, {
					className: `min-w-0 flex-[1_1_16rem] wrap-break-word`,
					children: [Z.jsx(`p`, {
						id: y,
						className: `font-semibold`,
						children: n ? Z.jsxs(Z.Fragment, { children: [
							Z.jsx(`span`, {
								className: `sr-only`,
								children: `${n}:`
							}),
							` `,
							Z.jsx(`span`, { children: t })
						] }) : t
					}), l ? Z.jsx(`div`, {
						className: `mt-0.5 [&_a]:underline`,
						children: l
					}) : null]
				}), r ? Z.jsx(`div`, {
					className: `flex flex-wrap items-center gap-2`,
					children: r
				}) : null]
			}),
			o ? Z.jsx(g, {
				label: s,
				onPress: o,
				className: `-my-1 -me-2`
			}) : null
		]
	});
}
function rr() {
	let [e, t] = J.useState([]), [n, r] = J.useState([]), i = J.useRef(new Set()), a = J.useRef(0);
	J.useEffect(() => {
		let e = i.current;
		return () => {
			for (let t of e) clearTimeout(t);
			e.clear();
		};
	}, []);
	let o = J.useCallback((e, t) => {
		let n = setTimeout(() => {
			i.current.delete(n), e();
		}, t);
		i.current.add(n);
	}, []);
	return {
		announce: J.useCallback((e, n) => {
			if (!e.trim()) return;
			let i = ++a.current, s = n === `assertive` ? r : t;
			o(() => s((t) => [...t, {
				id: i,
				text: e
			}]), 100), o(() => s((e) => e.filter((e) => e.id !== i)), 7e3);
		}, [o]),
		regions: J.useMemo(() => Z.jsxs(Z.Fragment, { children: [Z.jsx(`output`, {
			"aria-live": `polite`,
			"aria-atomic": `false`,
			className: `sr-only`,
			children: e.map((e) => Z.jsx(`span`, {
				className: `block`,
				children: e.text
			}, e.id))
		}), Z.jsx(`div`, {
			role: `alert`,
			"aria-live": `assertive`,
			"aria-atomic": `false`,
			className: `sr-only`,
			children: n.map((e) => Z.jsx(`p`, { children: e.text }, e.id))
		})] }), [e, n])
	};
}
function Q(...e) {
	return e.filter((e) => !!e?.trim()).map((e) => e.trim().replace(/[.:!?]$/, ``)).join(`. `);
}
function ir({ messages: e, toneLabels: t, onDismiss: n, dismissLabel: r, focusError: i = !1, className: a, ...o }) {
	let { announce: s, regions: c } = rr(), l = J.useRef(new Set()), P = J.useRef(null);
	return J.useEffect(() => {
		let n = !1;
		for (let r of e) {
			if (l.current.has(r.id)) continue;
			if (l.current.add(r.id), i && !n && r.tone === `danger`) {
				let e = P.current?.querySelector(`[data-flash="${CSS.escape(r.id)}"]`);
				if (e) {
					e.focus(), n = !0;
					continue;
				}
			}
			let e = r.urgent ?? r.tone === `danger`;
			s(Q(`${t[r.tone]}: ${r.title}`, r.description, ...r.items ?? []), e ? `assertive` : `polite`);
		}
	}, [
		e,
		t,
		i,
		s
	]), Z.jsxs(`div`, {
		...o,
		ref: P,
		className: _(`flex min-w-0 flex-col gap-2`, a),
		children: [e.map((e) => Z.jsx(ar, {
			message: e,
			toneLabel: t[e.tone],
			onDismiss: n,
			dismissLabel: r
		}, e.id)), c]
	});
}
function ar({ message: e, toneLabel: t, onDismiss: n, dismissLabel: r }) {
	let i = J.useCallback(() => n?.(e.id), [n, e.id]), a = n && r ? {
		onDismiss: i,
		dismissLabel: r
	} : {}, o = e.items ?? [];
	return Z.jsx(x, {
		"data-flash": e.id,
		tabIndex: -1,
		tone: e.tone,
		toneLabel: t,
		title: e.title,
		...a,
		children: e.description || o.length > 0 ? Z.jsxs(Z.Fragment, { children: [e.description ? Z.jsx(`p`, { children: e.description }) : null, o.length > 0 ? Z.jsx(`ul`, {
			className: `mt-1`,
			children: o.map((e) => Z.jsx(`li`, { children: e }, e))
		}) : null] }) : null
	});
}
var or = J.createContext(null), sr = 5e3;
function cr({ children: e, maxVisible: t = 3, timeout: n = 6e3 }) {
	let [r] = J.useState(() => new sn({ maxVisibleToasts: t })), i = J.useMemo(() => {
		let e = (e, t = {}) => {
			let i = function(e, t, n) {
				if (n !== null) {
					if (n !== void 0) return Math.max(sr, n);
					if (!(e.action || e.tone === `warn` || e.tone === `danger`)) return Math.max(sr, t);
				}
			}(e, n, t.timeout);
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
	return Z.jsx(or.Provider, {
		value: i,
		children: e
	});
}
function b() {
	let e = J.useContext(or);
	if (!e) throw Error(`useToast and ToastViewport need a ToastProvider above them.`);
	return e;
}
function lr() {
	return b().api;
}
var ur = {
	"bottom-end": `bottom-4 sm:end-4`,
	"bottom-center": `bottom-4 sm:start-1/2 sm:-translate-x-1/2 rtl:sm:translate-x-1/2`,
	"top-end": `top-4 sm:end-4`,
	"top-center": `top-4 sm:start-1/2 sm:-translate-x-1/2 rtl:sm:translate-x-1/2`
};
function dr({ toneLabels: e, closeLabel: t, regionLabel: n, placement: r = `bottom-end`, container: i, className: a }) {
	let o = b().queue, s = J.useRef(null), c = J.useRef(new Set()), l = J.useRef(e), [P, y] = J.useState({
		theme: void 0,
		density: void 0
	}), { announce: f, regions: p } = rr(), m = J.useMemo(() => function(e) {
		return typeof HTMLElement < `u` && e instanceof HTMLElement;
	}(i) ? () => i : null, [i]), h = i ? {
		theme: void 0,
		density: void 0
	} : P;
	J.useEffect(() => {
		l.current = e;
	}, [e]), J.useEffect(() => {
		let e = () => {
			let e = o.visibleToasts.filter((e) => !c.current.has(e.key));
			if (e.length !== 0) {
				y(function(e) {
					return {
						theme: e?.closest(`[data-theme]`)?.getAttribute(`data-theme`) ?? void 0,
						density: e?.closest(`[data-density]`)?.getAttribute(`data-density`) ?? void 0
					};
				}(s.current));
				for (let t of e.toReversed()) {
					c.current.add(t.key);
					let { tone: e, title: n, description: r, urgent: i } = t.content;
					f(Q(`${l.current[e]}: ${n}`, r), i ?? e === `danger` ? `assertive` : `polite`);
				}
			}
		};
		return e(), o.subscribe(e);
	}, [o, f]);
	let g = J.useCallback((e) => o.close(e), [o]), v = J.useCallback(({ toast: n }) => Z.jsx(ei, {
		toast: n,
		toneLabel: e[n.content.tone],
		closeLabel: t,
		onClose: g
	}), [
		e,
		t,
		g
	]), d = Z.jsx(un, {
		queue: o,
		"aria-label": n,
		...h.theme ? { "data-theme": h.theme } : {},
		...h.density ? { "data-density": h.density } : {},
		className: _(`fixed inset-x-4 z-(--sk-z-toast) flex max-h-[calc(100dvh-2rem)] flex-col gap-2 overflow-y-auto overscroll-contain bg-transparent p-0.5 text-body text-fg outline-none sm:inset-x-auto sm:w-96`, ur[r], a),
		children: v
	});
	return Z.jsxs(Z.Fragment, { children: [
		Z.jsx(`span`, {
			ref: s,
			hidden: !0
		}),
		p,
		m ? Z.jsx(le, {
			getContainer: m,
			children: d
		}) : d
	] });
}
function ei({ toast: e, toneLabel: t, closeLabel: n, onClose: r }) {
	let { tone: i, title: a, description: o, action: s } = e.content, c = J.useCallback(() => {
		s?.onAction(), r(e.key);
	}, [
		s,
		r,
		e.key
	]), l = J.useRef(null);
	return J.useEffect(() => {
		let t = l.current;
		if (!t) return;
		let n = (t) => {
			t.key !== `Escape` || t.defaultPrevented || (t.preventDefault(), r(e.key));
		};
		return t.addEventListener(`keydown`, n), () => t.removeEventListener(`keydown`, n);
	}, [r, e.key]), Z.jsxs(er, {
		ref: l,
		toast: e,
		"data-tone": i,
		className: _(`flex w-full min-w-0 shrink-0 animate-rise items-start gap-3 rounded-lg border border-l-4 border-border bg-surface p-3 text-fg shadow-lg`, te[i]),
		children: [
			Z.jsx(T, {
				tone: i,
				className: `mt-0.5`
			}),
			Z.jsxs(`div`, {
				className: `min-w-0 flex-1 wrap-break-word`,
				children: [
					Z.jsxs(D, {
						slot: `title`,
						className: `block font-semibold`,
						children: [Z.jsx(`span`, {
							className: `sr-only`,
							children: `${t}:`
						}), ` ${a}`]
					}),
					o ? Z.jsx(D, {
						slot: `description`,
						className: `mt-0.5 block text-muted`,
						children: o
					}) : null,
					s ? Z.jsx(ie, {
						onPress: c,
						className: `mt-2 inline-flex h-control-sm cursor-default items-center rounded-md border border-border-strong bg-surface px-2.5 text-caption font-medium text-fg transition-colors data-hovered:bg-hover data-pressed:bg-selected`,
						children: s.label
					}) : null
				]
			}),
			Z.jsx(ie, {
				slot: `close`,
				"aria-label": n,
				className: `-my-1 -me-1 inline-flex size-control-sm shrink-0 cursor-default items-center justify-center rounded-md border border-transparent text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`,
				children: Z.jsx(d, {
					name: `action.close`,
					"aria-hidden": !0,
					focusable: `false`,
					className: `size-4`
				})
			})
		]
	});
}
export { nr as a, ir as i, cr as n, lr as r, dr as t };
