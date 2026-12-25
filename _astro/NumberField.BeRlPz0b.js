import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $, Ct as R, D, F as i, H as a, Ht as o, Jt as s, L as c, Mt as l, O as u, Pt as d, S, T, Tt as m, Ut as h, Vt as g, Wt as _, X, Yt as y, Z, Zt as x, en as f, j, k, nn as p, nt as E, qt as K, v, vt as ee, x as te } from "./useOverflow.B66oVrUV.js";
import { r as w, t as ne } from "./useFormReset.6gptUsZy.js";
import { c as A, i as C, o as M } from "./useFormValidation.Op5tptm0.js";
import { n as N } from "./Group.Bu8pTxgc.js";
import { n as P, t as F } from "./useTextField.Cx9944x6.js";
import { n as I } from "./Text.h36NFjvb.js";
import { n as t, t as n } from "./react-dom.D67QX-DD.js";
import { n as re } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { t as z } from "./useEvent.CgKw39Dc.js";
import { t as B } from "./useControlledState.CEBVubR6.js";
var ie = RegExp(`^.*\\(.*\\).*$`), V = [
	`latn`,
	`arab`,
	`hanidec`,
	`deva`,
	`beng`,
	`fullwide`
], ae = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return oe(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return oe(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return oe(this.locale, this.options, e).options.numberingSystem;
	}
}, H = new Map();
function oe(e, t, n) {
	let r = U(e, t);
	if (!e.includes(`-nu-`) && !r.isValidPartialNumber(n)) {
		for (let i of V) if (i !== r.options.numberingSystem) {
			let r = U(e + (e.includes(`-u-`) ? `-nu-` : `-u-nu-`) + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function U(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ``), r = H.get(n);
	return r || (r = new se(e, t), H.set(n, r)), r;
}
var se = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = function(e, t, n, r) {
			let i = new Intl.NumberFormat(e, {
				...n,
				minimumSignificantDigits: 1,
				maximumSignificantDigits: 21,
				roundingIncrement: 1,
				roundingPriority: `auto`,
				roundingMode: `halfExpand`,
				useGrouping: !0
			}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = le.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
				let n = e.find((e) => e.type === `unit`);
				return n && !e.some((e) => e.type === `integer` || e.type === `fraction`) ? {
					unit: n.value,
					value: le[t]
				} : null;
			}).filter((e) => !!e), l = a.find((e) => e.type === `minusSign`)?.value ?? `-`, u = o.find((e) => e.type === `plusSign`)?.value;
			u || r?.signDisplay !== `exceptZero` && r?.signDisplay !== `always` || (u = `+`);
			let d = new Intl.NumberFormat(e, {
				...n,
				minimumFractionDigits: 2,
				maximumFractionDigits: 2
			}).formatToParts(.001).find((e) => e.type === `decimal`)?.value, S = a.find((e) => e.type === `group`)?.value, T = a.filter((e) => !ce.has(e.type)).map((e) => ue(e.value)), m = s.flatMap((e) => e.filter((e) => !ce.has(e.type)).map((e) => ue(e.value))), h = [...new Set([...T, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? RegExp(`\\p{White_Space}|\\p{Cf}`, `gu`) : RegExp(`${h.join(`|`)}|\\p{White_Space}|\\p{Cf}`, `gu`), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), X = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join(``)}]`, `g`);
			return {
				minusSign: l,
				plusSign: u,
				decimal: d,
				group: S,
				literals: g,
				numeral: y,
				numerals: _,
				index: (e) => String(X.get(e)),
				noNumeralUnits: c
			};
		}(e, this.formatter, this.options, t), this.options.style === `percent` && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn(`NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.`);
	}
	parse(e) {
		let t = this.formatter.resolvedOptions().useGrouping, n = this.sanitize(e);
		if (!t && this.symbols.group && n.includes(this.symbols.group)) return NaN;
		if (this.symbols.group && (n = n.replaceAll(this.symbols.group, ``)), this.symbols.decimal && (n = n.replace(this.symbols.decimal, `.`)), this.symbols.minusSign && (n = n.replace(this.symbols.minusSign, `-`)), n = n.replace(this.symbols.numeral, this.symbols.index), this.options.style === `percent`) {
			let e = n.indexOf(`-`);
			n = n.replace(`-`, ``), n = n.replace(`+`, ``);
			let t = n.indexOf(`.`);
			t === -1 && (t = n.length), n = n.replace(`.`, ``), n = t - 2 == 0 ? `0.${n}` : t - 2 == -1 ? `0.0${n}` : t - 2 == -2 ? `0.00` : `${n.slice(0, t - 2)}.${n.slice(t - 2)}`, e > -1 && (n = `-${n}`);
		}
		let r = n ? +n : NaN;
		if (isNaN(r)) return NaN;
		if (this.options.style === `percent`) {
			let e = {
				...this.options,
				style: `decimal`,
				minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
				maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
			};
			return new ae(this.locale, e).parse(new k(this.locale, e).format(r));
		}
		return this.options.currencySign === `accounting` && ie.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ``), this.symbols.minusSign && (e = e.replace(`-`, this.symbols.minusSign)), this.options.numberingSystem === `arab` && (this.symbols.decimal && (e = W(e, `,`, this.symbols.decimal), e = W(e, `،`, this.symbols.decimal)), this.symbols.group && t && (e = W(e, `.`, this.symbols.group))), this.symbols.group === `’` && e.includes(`'`) && t && (e = W(e, `'`, this.symbols.group)), this.symbols.group === `'` && e.includes(`’`) && t && (e = W(e, `’`, this.symbols.group)), this.options.locale === `fr-FR` && this.symbols.group && t && (e = W(e, ` `, this.symbols.group), e = W(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -1 / 0, n = 1 / 0) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = W(e, this.symbols.group, ``)), e = e.replace(this.symbols.numeral, ``), this.symbols.decimal && (e = e.replace(this.symbols.decimal, ``)), e.length === 0);
	}
}, ce = new Set([
	`decimal`,
	`fraction`,
	`integer`,
	`minusSign`,
	`plusSign`,
	`group`
]), le = [
	0,
	4,
	2,
	1,
	11,
	20,
	3,
	7,
	100,
	21,
	.1,
	1.1
];
function W(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function ue(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
var G = e(t(), 1);
function de() {
	return typeof window < `u` && window.InputEvent && typeof InputEvent.prototype.getTargetRanges == `function`;
}
function et(e, t, n) {
	let r = E((e) => {
		let r = n.current;
		if (!r) return;
		let i = null;
		switch (e.inputType) {
			case `historyUndo`:
			case `historyRedo`:
			case `insertLineBreak`: return;
			case `deleteContent`:
			case `deleteByCut`:
			case `deleteByDrag`:
				i = r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd);
				break;
			case `deleteContentForward`:
				i = r.selectionEnd === r.selectionStart ? r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd + 1) : r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd);
				break;
			case `deleteContentBackward`:
				i = r.selectionEnd === r.selectionStart ? r.value.slice(0, r.selectionStart - 1) + r.value.slice(r.selectionStart) : r.value.slice(0, r.selectionStart) + r.value.slice(r.selectionEnd);
				break;
			case `deleteSoftLineBackward`:
			case `deleteHardLineBackward`:
				i = r.value.slice(r.selectionStart);
				break;
			default: e.data != null && (i = r.value.slice(0, r.selectionStart) + e.data + r.value.slice(r.selectionEnd));
		}
		i != null && t.validate(i) || e.preventDefault();
	});
	G.useEffect(() => {
		if (!de() || !n.current) return;
		let e = n.current;
		return e.addEventListener(`beforeinput`, r, !1), () => {
			e.removeEventListener(`beforeinput`, r, !1);
		};
	}, [n]);
	let i = de() ? null : (e) => {
		let n = d(e).value.slice(0, d(e).selectionStart) + e.data + d(e).value.slice(d(e).selectionEnd);
		t.validate(n) || e.preventDefault();
	}, { labelProps: a, inputProps: o, descriptionProps: s, errorMessageProps: c, ...l } = F(e, n), u = G.useRef(null);
	return {
		inputProps: x(o, {
			onBeforeInput: i,
			onCompositionStart() {
				let { value: e, selectionStart: t, selectionEnd: r } = n.current;
				u.current = {
					value: e,
					selectionStart: t,
					selectionEnd: r
				};
			},
			onCompositionEnd() {
				if (n.current && !t.validate(n.current.value)) {
					let { value: e, selectionStart: r, selectionEnd: i } = u.current;
					n.current.value = e, n.current.setSelectionRange(r, i), t.setInputValue(e);
				}
			}
		}),
		labelProps: a,
		descriptionProps: s,
		errorMessageProps: c,
		...l
	};
}
function tt(e, t) {
	let { onScroll: n, isDisabled: r } = e, i = G.useCallback((e) => {
		e.ctrlKey || (e.preventDefault(), e.stopPropagation(), n && n({
			deltaX: e.deltaX,
			deltaY: e.deltaY
		}));
	}, [n]);
	z(t, `wheel`, r ? void 0 : i);
}
var r = {};
r = { Empty: `فارغ` };
var nt = {};
nt = { Empty: `Изпразни` };
var rt = {};
rt = { Empty: `Prázdné` };
var it = {};
it = { Empty: `Tom` };
var q = {};
q = { Empty: `Leer` };
var at = {};
at = { Empty: `Άδειο` };
var J = {};
J = { Empty: `Empty` };
var ot = {};
ot = { Empty: `Vacío` };
var st = {};
st = { Empty: `Tühjenda` };
var ct = {};
ct = { Empty: `Tyhjä` };
var lt = {};
lt = { Empty: `Vide` };
var Y = {};
Y = { Empty: `ריק` };
var ut = {};
ut = { Empty: `Prazno` };
var dt = {};
dt = { Empty: `Üres` };
var O = {};
O = { Empty: `Vuoto` };
var en = {};
en = { Empty: `空` };
var tn = {};
tn = { Empty: `비어 있음` };
var nn = {};
nn = { Empty: `Tuščias` };
var rn = {};
rn = { Empty: `Tukšs` };
var an = {};
an = { Empty: `Tom` };
var on = {};
on = { Empty: `Leeg` };
var b = {};
b = { Empty: `Pusty` };
var Q = {};
Q = { Empty: `Vazio` };
var sn = {};
sn = { Empty: `Vazio` };
var cn = {};
cn = { Empty: `Gol` };
var ln = {};
ln = { Empty: `Не заполнено` };
var un = {};
un = { Empty: `Prázdne` };
var dn = {};
dn = { Empty: `Prazen` };
var er = {};
er = { Empty: `Prazno` };
var tr = {};
tr = { Empty: `Tomt` };
var nr = {};
nr = { Empty: `Boş` };
var rr = {};
rr = { Empty: `Пусто` };
var ir = {};
ir = { Empty: `空` };
var ar = {};
ar = { Empty: `空白` };
var or = {};
or = {
	"ar-AE": r,
	"bg-BG": nt,
	"cs-CZ": rt,
	"da-DK": it,
	"de-DE": q,
	"el-GR": at,
	"en-US": J,
	"es-ES": ot,
	"et-EE": st,
	"fi-FI": ct,
	"fr-FR": lt,
	"he-IL": Y,
	"hr-HR": ut,
	"hu-HU": dt,
	"it-IT": O,
	"ja-JP": en,
	"ko-KR": tn,
	"lt-LT": nn,
	"lv-LV": rn,
	"nb-NO": an,
	"nl-NL": on,
	"pl-PL": b,
	"pt-BR": Q,
	"pt-PT": sn,
	"ro-RO": cn,
	"ru-RU": ln,
	"sk-SK": un,
	"sl-SI": dn,
	"sr-SP": er,
	"sv-SE": tr,
	"tr-TR": nr,
	"uk-UA": rr,
	"zh-CN": ir,
	"zh-TW": ar
};
var sr = () => {};
function cr(e) {
	let t = G.useRef(void 0), { value: n, textValue: r, minValue: i, maxValue: a, isDisabled: o, isReadOnly: s, isRequired: l, onIncrement: u, onIncrementPage: d, onDecrement: T, onDecrementPage: m, onDecrementToMin: h, onIncrementToMax: g } = e, _ = re(function(e) {
		return e && e.__esModule ? e.default : e;
	}(or), `@react-aria/spinbutton`), y = G.useRef(!1), Z = G.useCallback(() => {
		clearTimeout(t.current), y.current = !1;
	}, []), x = E(() => {
		Z();
	});
	G.useEffect(() => () => x(), []);
	let { keyboardProps: f } = X({
		isDisabled: o || s,
		shortcuts: {
			PageUp: () => {
				if (d) d();
				else if (u) u();
				else return !1;
			},
			ArrowUp: () => {
				if (u) u();
				else return !1;
			},
			PageDown: () => {
				if (m) m();
				else if (T) T();
				else return !1;
			},
			ArrowDown: () => {
				if (T) T();
				else return !1;
			},
			Home: () => {
				if (h) h();
				else return !1;
			},
			End: () => {
				if (g) g();
				else return !1;
			}
		},
		allowRepeats: !0
	}), j = G.useRef(!1), k = () => {
		j.current = !0;
	}, p = () => {
		j.current = !1;
	}, K = r === `` ? _.format(`Empty`) : (r || `${n}`).replace(`-`, `−`);
	G.useEffect(() => {
		j.current && (S(`assertive`), te(K, `assertive`));
	}, [K]);
	let v = G.useCallback(() => {
		Z();
	}, [Z]), ee = E(u ?? sr), w = E(T ?? sr), ne = E(() => {
		(a === void 0 || isNaN(a) || n === void 0 || isNaN(n) || n < a) && (ee(), A(60));
	}), A = E((e) => {
		x(), y.current = !0, t.current = window.setTimeout(ne, e);
	}), C = E(() => {
		(i === void 0 || isNaN(i) || n === void 0 || isNaN(n) || n > i) && (w(), M(60));
	}), M = E((e) => {
		x(), y.current = !0, t.current = window.setTimeout(C, e);
	}), N = (e) => {
		e.preventDefault();
	}, { addGlobalListener: P, removeAllGlobalListeners: F } = c(), I = G.useRef(!1), [$, R] = G.useState(null);
	G.useEffect(() => {
		$ === `touch` ? A(600) : $ ? A(400) : $ || x();
	}, [$]);
	let [z, B] = G.useState(null);
	return G.useEffect(() => {
		z === `touch` ? M(600) : z ? M(400) : z || x();
	}, [z]), {
		spinButtonProps: {
			role: `spinbutton`,
			"aria-valuenow": n !== void 0 && !isNaN(n) ? n : void 0,
			"aria-valuetext": K,
			"aria-valuemin": i,
			"aria-valuemax": a,
			"aria-disabled": o || void 0,
			"aria-readonly": s || void 0,
			"aria-required": l || void 0,
			...f,
			onFocus: k,
			onBlur: p
		},
		incrementButtonProps: {
			onPressStart: (e) => {
				Z(), e.pointerType === `touch` ? (P(window, `pointercancel`, v, { capture: !0 }), I.current = !1, R(`touch`)) : (u?.(), R(`mouse`)), P(window, `contextmenu`, N);
			},
			onPressUp: (e) => {
				Z(), e.pointerType === `touch` && (I.current = !0), F(), R(null);
			},
			onPressEnd: (e) => {
				Z(), e.pointerType === `touch` && !y.current && I.current && u?.(), I.current = !1, R(null);
			},
			onFocus: k,
			onBlur: p
		},
		decrementButtonProps: {
			onPressStart: (e) => {
				Z(), e.pointerType === `touch` ? (P(window, `pointercancel`, v, { capture: !0 }), I.current = !1, B(`touch`)) : (T?.(), B(`mouse`));
			},
			onPressUp: (e) => {
				Z(), e.pointerType === `touch` && (I.current = !0), F(), B(null);
			},
			onPressEnd: (e) => {
				Z(), e.pointerType === `touch` && !y.current && I.current && T?.(), I.current = !1, B(null);
			},
			onFocus: k,
			onBlur: p
		}
	};
}
var lr = {};
lr = {
	decrease: (e) => `خفض ${e.fieldLabel}`,
	increase: (e) => `زيادة ${e.fieldLabel}`,
	numberField: `حقل رقمي`
};
var ur = {};
ur = {
	decrease: (e) => `Намаляване ${e.fieldLabel}`,
	increase: (e) => `Усилване ${e.fieldLabel}`,
	numberField: `Номер на полето`
};
var dr = {};
dr = {
	decrease: (e) => `Snížit ${e.fieldLabel}`,
	increase: (e) => `Zvýšit ${e.fieldLabel}`,
	numberField: `Číselné pole`
};
var ei = {};
ei = {
	decrease: (e) => `Reducer ${e.fieldLabel}`,
	increase: (e) => `Øg ${e.fieldLabel}`,
	numberField: `Talfelt`
};
var ti = {};
ti = {
	decrease: (e) => `${e.fieldLabel} verringern`,
	increase: (e) => `${e.fieldLabel} erhöhen`,
	numberField: `Nummernfeld`
};
var ni = {};
ni = {
	decrease: (e) => `Μείωση ${e.fieldLabel}`,
	increase: (e) => `Αύξηση ${e.fieldLabel}`,
	numberField: `Πεδίο αριθμού`
};
var ri = {};
ri = {
	decrease: (e) => `Decrease ${e.fieldLabel}`,
	increase: (e) => `Increase ${e.fieldLabel}`,
	numberField: `Number field`
};
var ii = {};
ii = {
	decrease: (e) => `Reducir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: `Campo de número`
};
var ai = {};
ai = {
	decrease: (e) => `Vähenda ${e.fieldLabel}`,
	increase: (e) => `Suurenda ${e.fieldLabel}`,
	numberField: `Numbri väli`
};
var oi = {};
oi = {
	decrease: (e) => `Vähennä ${e.fieldLabel}`,
	increase: (e) => `Lisää ${e.fieldLabel}`,
	numberField: `Numerokenttä`
};
var si = {};
si = {
	decrease: (e) => `Diminuer ${e.fieldLabel}`,
	increase: (e) => `Augmenter ${e.fieldLabel}`,
	numberField: `Champ de nombre`
};
var ci = {};
ci = {
	decrease: (e) => `הקטן ${e.fieldLabel}`,
	increase: (e) => `הגדל ${e.fieldLabel}`,
	numberField: `שדה מספר`
};
var li = {};
li = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Povećaj ${e.fieldLabel}`,
	numberField: `Polje broja`
};
var ui = {};
ui = {
	decrease: (e) => `${e.fieldLabel} csökkentése`,
	increase: (e) => `${e.fieldLabel} növelése`,
	numberField: `Számmező`
};
var di = {};
di = {
	decrease: (e) => `Riduci ${e.fieldLabel}`,
	increase: (e) => `Aumenta ${e.fieldLabel}`,
	numberField: `Campo numero`
};
var ea = {};
ea = {
	decrease: (e) => `${e.fieldLabel}を縮小`,
	increase: (e) => `${e.fieldLabel}を拡大`,
	numberField: `数値フィールド`
};
var ta = {};
ta = {
	decrease: (e) => `${e.fieldLabel} 감소`,
	increase: (e) => `${e.fieldLabel} 증가`,
	numberField: `번호 필드`
};
var na = {};
na = {
	decrease: (e) => `Sumažinti ${e.fieldLabel}`,
	increase: (e) => `Padidinti ${e.fieldLabel}`,
	numberField: `Numerio laukas`
};
var ra = {};
ra = {
	decrease: (e) => `Samazināšana ${e.fieldLabel}`,
	increase: (e) => `Palielināšana ${e.fieldLabel}`,
	numberField: `Skaitļu lauks`
};
var ia = {};
ia = {
	decrease: (e) => `Reduser ${e.fieldLabel}`,
	increase: (e) => `Øk ${e.fieldLabel}`,
	numberField: `Tallfelt`
};
var aa = {};
aa = {
	decrease: (e) => `${e.fieldLabel} verlagen`,
	increase: (e) => `${e.fieldLabel} verhogen`,
	numberField: `Getalveld`
};
var oa = {};
oa = {
	decrease: (e) => `Zmniejsz ${e.fieldLabel}`,
	increase: (e) => `Zwiększ ${e.fieldLabel}`,
	numberField: `Pole numeru`
};
var sa = {};
sa = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: `Campo de número`
};
var ca = {};
ca = {
	decrease: (e) => `Diminuir ${e.fieldLabel}`,
	increase: (e) => `Aumentar ${e.fieldLabel}`,
	numberField: `Campo numérico`
};
var la = {};
la = {
	decrease: (e) => `Scădere ${e.fieldLabel}`,
	increase: (e) => `Creștere ${e.fieldLabel}`,
	numberField: `Câmp numeric`
};
var ua = {};
ua = {
	decrease: (e) => `Уменьшение ${e.fieldLabel}`,
	increase: (e) => `Увеличение ${e.fieldLabel}`,
	numberField: `Числовое поле`
};
var da = {};
da = {
	decrease: (e) => `Znížiť ${e.fieldLabel}`,
	increase: (e) => `Zvýšiť ${e.fieldLabel}`,
	numberField: `Číselné pole`
};
var eo = {};
eo = {
	decrease: (e) => `Upadati ${e.fieldLabel}`,
	increase: (e) => `Povečajte ${e.fieldLabel}`,
	numberField: `Številčno polje`
};
var to = {};
to = {
	decrease: (e) => `Smanji ${e.fieldLabel}`,
	increase: (e) => `Povećaj ${e.fieldLabel}`,
	numberField: `Polje broja`
};
var no = {};
no = {
	decrease: (e) => `Minska ${e.fieldLabel}`,
	increase: (e) => `Öka ${e.fieldLabel}`,
	numberField: `Nummerfält`
};
var ro = {};
ro = {
	decrease: (e) => `${e.fieldLabel} azalt`,
	increase: (e) => `${e.fieldLabel} arttır`,
	numberField: `Sayı alanı`
};
var io = {};
io = {
	decrease: (e) => `Зменшити ${e.fieldLabel}`,
	increase: (e) => `Збільшити ${e.fieldLabel}`,
	numberField: `Поле номера`
};
var ao = {};
ao = {
	decrease: (e) => `降低 ${e.fieldLabel}`,
	increase: (e) => `提高 ${e.fieldLabel}`,
	numberField: `数字字段`
};
var oo = {};
oo = {
	decrease: (e) => `縮小 ${e.fieldLabel}`,
	increase: (e) => `放大 ${e.fieldLabel}`,
	numberField: `數字欄位`
};
var so = {};
so = {
	"ar-AE": lr,
	"bg-BG": ur,
	"cs-CZ": dr,
	"da-DK": ei,
	"de-DE": ti,
	"el-GR": ni,
	"en-US": ri,
	"es-ES": ii,
	"et-EE": ai,
	"fi-FI": oi,
	"fr-FR": si,
	"he-IL": ci,
	"hr-HR": li,
	"hu-HU": ui,
	"it-IT": di,
	"ja-JP": ea,
	"ko-KR": ta,
	"lt-LT": na,
	"lv-LV": ra,
	"nb-NO": ia,
	"nl-NL": aa,
	"pl-PL": oa,
	"pt-BR": sa,
	"pt-PT": ca,
	"ro-RO": la,
	"ru-RU": ua,
	"sk-SK": da,
	"sl-SI": eo,
	"sr-SP": to,
	"sv-SE": no,
	"tr-TR": ro,
	"uk-UA": io,
	"zh-CN": ao,
	"zh-TW": oo
};
var co = e(n(), 1);
function lo(e, t, n) {
	let { id: r, decrementAriaLabel: o, incrementAriaLabel: s, isDisabled: c, isReadOnly: S, isRequired: T, minValue: h, maxValue: g, autoFocus: _, label: y, formatOptions: j, onBlur: k = () => {}, onFocus: E, onFocusChange: K, onKeyDown: v, onKeyUp: w, description: A, errorMessage: C, isWheelDisabled: N, ...P } = e, { increment: F, incrementToMax: I, decrement: $, decrementToMin: z, numberValue: B, inputValue: ie, commit: V, commitValidation: ae } = t, H = re(function(e) {
		return e && e.__esModule ? e.default : e;
	}(so), `@react-aria/numberfield`), oe = G.useCallback(() => {
		let e = n.current?.value ?? ``;
		co.flushSync(() => {
			V();
		}), n.current?.value !== e && te(n.current?.value ?? ``, `assertive`);
	}, [V, n]), U = f(r), { focusProps: se } = Z({ onBlur() {
		oe();
	} }), ce = u(j), le = G.useMemo(() => ce.resolvedOptions(), [ce]), W = u({
		...j,
		currencySign: void 0
	}), { spinButtonProps: ue, incrementButtonProps: de, decrementButtonProps: D } = cr({
		isDisabled: c,
		isReadOnly: S,
		isRequired: T,
		maxValue: g,
		minValue: h,
		onIncrement: F,
		onIncrementToMax: I,
		onDecrement: $,
		onDecrementToMin: z,
		value: B,
		textValue: G.useMemo(() => isNaN(B) ? `` : W.format(B), [W, B])
	}), [nt, rt] = G.useState(!1), { focusWithinProps: it } = i({
		isDisabled: c,
		onFocusWithinChange: rt
	});
	tt({
		onScroll: G.useCallback((e) => {
			Math.abs(e.deltaY) <= Math.abs(e.deltaX) || (e.deltaY > 0 ? F() : e.deltaY < 0 && $());
		}, [$, F]),
		isDisabled: N || c || S || !nt
	}, n);
	let q = (le.maximumFractionDigits ?? 0) > 0, at = t.minValue === void 0 || isNaN(t.minValue) || t.minValue < 0, J = `numeric`;
	ee() ? at ? J = `text` : q && (J = `decimal`) : R() && (at ? J = `numeric` : q && (J = `decimal`));
	let ot = (e) => {
		t.validate(e) && t.setInputValue(e);
	}, st = (t) => {
		e.onPaste?.(t);
		let n = d(t);
		n && (n.selectionEnd ?? -1) - (n.selectionStart ?? 0) === n.value.length && (t.preventDefault(), V(t.clipboardData?.getData?.(`text/plain`)?.trim() ?? ``));
	}, ct = a(e), { keyboardProps: lt } = X({
		isDisabled: c || S,
		shortcuts: { Enter: () => (co.flushSync(() => {
			V();
		}), ae(), { shouldPreventDefault: !1 }) },
		onKeyDown: v,
		onKeyUp: w
	}), { isInvalid: Y, validationErrors: ut, validationDetails: dt } = t.displayValidation, { labelProps: O, inputProps: en, descriptionProps: tn, errorMessageProps: nn } = et({
		...P,
		...ct,
		name: void 0,
		form: void 0,
		label: y,
		autoFocus: _,
		isDisabled: c,
		isReadOnly: S,
		isRequired: T,
		validate: void 0,
		[M]: t,
		value: ie,
		defaultValue: `!`,
		autoComplete: `off`,
		"aria-label": e[`aria-label`] || void 0,
		"aria-labelledby": e[`aria-labelledby`] || void 0,
		id: U,
		type: `text`,
		inputMode: J,
		onChange: ot,
		onBlur: k,
		onFocus: E,
		onFocusChange: K,
		onPaste: st,
		description: A,
		errorMessage: C
	}, t, n), rn = x(lt, en);
	ne(n, t.defaultNumberValue, t.setNumberValue), function(e, t, n, r, i, a, o, s) {
		p(() => {
			let c = r.current;
			if (n !== `validate` || e.realtimeValidation.isInvalid || !c || c.disabled || (!L && typeof document < `u` && (L = document.createElement(`input`), L.type = `number`), !L)) return;
			L.min = i != null && !isNaN(i) ? String(i) : ``, L.max = a != null && !isNaN(a) ? String(a) : ``, L.step = o != null && !isNaN(o) ? String(o) : ``, L.value = s != null && !isNaN(s) ? String(s) : ``;
			let l = c.validity.valid && L.validity.valid, u = c.validationMessage || L.validationMessage, d = {
				isInvalid: !l,
				validationErrors: u ? [u] : [],
				validationDetails: {
					badInput: c.validity.badInput,
					customError: c.validity.customError,
					patternMismatch: c.validity.patternMismatch,
					rangeOverflow: L.validity.rangeOverflow,
					rangeUnderflow: L.validity.rangeUnderflow,
					stepMismatch: L.validity.stepMismatch,
					tooLong: c.validity.tooLong,
					tooShort: c.validity.tooShort,
					typeMismatch: c.validity.typeMismatch,
					valueMissing: c.validity.valueMissing,
					valid: l
				}
			};
			e.updateValidation(d), t === `native` && !L.validity.valid && c.setCustomValidity(L.validationMessage);
		});
	}(t, e.validationBehavior, e.commitBehavior, n, t.minValue, t.maxValue, e.step, t.numberValue);
	let an = x(ue, se, rn, {
		role: null,
		"aria-roledescription": m() ? null : H.format(`numberField`),
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuenow": null,
		"aria-valuetext": null,
		autoCorrect: `off`,
		spellCheck: `false`
	});
	e.validationBehavior === `native` && (an[`aria-required`] = void 0);
	let on = (e) => {
		l() !== n.current && (e.pointerType === `mouse` ? n.current?.focus() : e.target.focus());
	}, b = e[`aria-label`] || (typeof e.label == `string` ? e.label : ``), Q;
	b || (Q = e.label == null ? e[`aria-labelledby`] : O.id);
	let sn = f(), cn = f(), ln = x(de, {
		"aria-label": s || H.format(`increase`, { fieldLabel: b }).trim(),
		id: Q && !s ? sn : null,
		"aria-labelledby": Q && !s ? `${sn} ${Q}` : null,
		"aria-controls": U,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canIncrement,
		onPressStart: on
	}), un = x(D, {
		"aria-label": o || H.format(`decrease`, { fieldLabel: b }).trim(),
		id: Q && !o ? cn : null,
		"aria-labelledby": Q && !o ? `${cn} ${Q}` : null,
		"aria-controls": U,
		excludeFromTabOrder: !0,
		preventFocusOnPress: !0,
		allowFocusWhenDisabled: !0,
		isDisabled: !t.canDecrement,
		onPressStart: on
	});
	return {
		groupProps: {
			...it,
			role: `group`,
			"aria-disabled": c,
			"aria-invalid": Y ? `true` : void 0
		},
		labelProps: O,
		inputProps: an,
		incrementButtonProps: ln,
		decrementButtonProps: un,
		errorMessageProps: nn,
		descriptionProps: tn,
		isInvalid: Y,
		validationErrors: ut,
		validationDetails: dt
	};
}
var L = null;
function uo(e) {
	let { minValue: t, maxValue: n, step: r, formatOptions: i, value: a, defaultValue: o = NaN, onChange: s, locale: c, isDisabled: l, isReadOnly: u, commitBehavior: d = `snap` } = e;
	a === null && (a = NaN);
	let S = G.useCallback((e) => r === void 0 || isNaN(r) ? T(e, t, n) : D(e, t, n, r), [
		r,
		t,
		n
	]);
	a !== void 0 && !isNaN(a) && d === `snap` && (a = S(a)), !isNaN(o) && d === `snap` && (o = S(o));
	let [m, h] = B(a, isNaN(o) ? NaN : o, s), [g] = G.useState(m), [_, X] = G.useState(() => isNaN(m) ? `` : new k(c, i).format(m)), y = G.useMemo(() => new ae(c, i), [c, i]), Z = G.useMemo(() => y.getNumberingSystem(_), [y, _]), x = G.useMemo(() => new k(c, {
		...i,
		numberingSystem: Z
	}), [
		c,
		i,
		Z
	]), f = G.useMemo(() => x.resolvedOptions(), [x]), j = G.useCallback((e) => isNaN(e) || e === null ? `` : x.format(e), [x]), p = A({
		...e,
		value: m
	}), E = r !== void 0 && !isNaN(r) ? r : 1;
	f.style === `percent` && (r === void 0 || isNaN(r)) && (E = .01);
	let [K, v] = G.useState(m), [ee, te] = G.useState(c), [w, ne] = G.useState(i);
	Object.is(m, K) && c === ee && function(e, t) {
		if (e === t) return !0;
		if (!e || !t) return !1;
		let n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (let r of n) if (t[r] !== e[r]) return !1;
		return !0;
	}(i, w) || (X(j(m)), v(m), te(c), ne(i));
	let C = G.useMemo(() => y.parse(_), [y, _]), M = (e) => {
		let t = e === void 0 ? _ : e, n = C;
		if (e !== void 0 && (n = y.parse(t)), !t.length) {
			h(NaN), X(a === void 0 ? `` : j(m));
			return;
		}
		if (isNaN(n)) {
			X(j(m));
			return;
		}
		let r = d === `snap` ? S(n) : n;
		r = y.parse(j(r));
		let i = r !== m;
		h(r), X(j(a === void 0 ? r : m)), i && p.commitValidation();
	}, N = (e, r = 0) => {
		let i = C;
		if (isNaN(i)) return D(isNaN(r) ? 0 : r, t, n, E);
		{
			let r = D(i, t, n, E);
			return e === `+` && r > i || e === `-` && r < i ? r : D(es(e, i, E), t, n, E);
		}
	}, P = () => {
		let e = N(`+`, t);
		e === m && X(j(e)), h(e), p.commitValidation();
	}, F = () => {
		let e = N(`-`, n);
		e === m && X(j(e)), h(e), p.commitValidation();
	}, I = () => {
		n != null && (h(D(n, t, n, E)), p.commitValidation());
	}, $ = () => {
		t != null && (h(t), p.commitValidation());
	}, R = G.useMemo(() => !l && !u && (isNaN(C) || n === void 0 || isNaN(n) || D(C, t, n, E) > C || es(`+`, C, E) <= n), [
		l,
		u,
		t,
		n,
		E,
		C
	]), re = G.useMemo(() => !l && !u && (isNaN(C) || t === void 0 || isNaN(t) || D(C, t, n, E) < C || es(`-`, C, E) >= t), [
		l,
		u,
		t,
		n,
		E,
		C
	]), z = (e) => y.isValidPartialNumber(e, t, n);
	return {
		...p,
		validate: z,
		increment: P,
		incrementToMax: I,
		decrement: F,
		decrementToMin: $,
		canIncrement: R,
		canDecrement: re,
		minValue: t,
		maxValue: n,
		numberValue: C,
		defaultNumberValue: isNaN(o) ? g : o,
		setNumberValue: h,
		setInputValue: X,
		inputValue: _,
		commit: M
	};
}
function es(e, t, n) {
	let r = e === `+` ? t + n : t - n;
	if (t % 1 != 0 || n % 1 != 0) {
		let i = t.toString().split(`.`), a = n.toString().split(`.`), o = i[1] && i[1].length || 0, s = a[1] && a[1].length || 0, c = 10 ** Math.max(o, s);
		t = Math.round(t * c), n = Math.round(n * c), r = e === `+` ? t + n : t - n, r /= c;
	}
	return r;
}
var ts = G.createContext(null), ns = G.createContext(null), rs = G.forwardRef(function(e, t) {
	[e, t] = o(e, t, ts);
	let { validationBehavior: n } = y(C) || {}, r = e.validationBehavior ?? n ?? `native`, { locale: i } = $(), c = uo({
		...e,
		locale: i,
		validationBehavior: r
	}), l = G.useRef(null), [u, d] = _(!e[`aria-label`] && !e[`aria-labelledby`]), { labelProps: S, groupProps: T, inputProps: m, incrementButtonProps: X, decrementButtonProps: Z, descriptionProps: x, errorMessageProps: f, ...k } = lo({
		...s(e),
		label: d,
		validationBehavior: r
	}, c, l), p = h({
		...e,
		values: {
			state: c,
			isDisabled: e.isDisabled || !1,
			isInvalid: k.isInvalid || !1,
			isRequired: e.isRequired || !1,
			isReadOnly: e.isReadOnly || !1
		},
		defaultClassName: `react-aria-NumberField`
	}), E = a(e, { global: !0 });
	return delete E.id, G.createElement(g, { values: [
		[ns, c],
		[N, T],
		[P, {
			...m,
			ref: l
		}],
		[j, {
			...S,
			ref: u
		}],
		[v, { slots: {
			increment: X,
			decrement: Z
		} }],
		[I, { slots: {
			description: x,
			errorMessage: f
		} }],
		[w, k]
	] }, G.createElement(K.div, {
		...E,
		...p,
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-invalid": k.isInvalid || void 0
	}), e.name && G.createElement(`input`, {
		type: `hidden`,
		name: e.name,
		form: e.form,
		value: isNaN(c.numberValue) ? `` : c.numberValue,
		disabled: e.isDisabled || void 0
	}));
});
export { tt as a, cr as i, uo as n, et as o, lo as r, ae as s, rs as t };
