import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { H, Ht as _, Jt as oe, U, Ut as a, Vt as o, Wt as s, X as ee, Yt as c, Zt as te, j, qt as u, v } from "./useOverflow.B66oVrUV.js";
import { r } from "./useFormReset.6gptUsZy.js";
import { n as p } from "./Autocomplete.CTpFc7fG.js";
import { i } from "./useFormValidation.Op5tptm0.js";
import { n as h } from "./Group.Bu8pTxgc.js";
import { n as g, t as ne } from "./useTextField.Cx9944x6.js";
import { n as re } from "./Text.h36NFjvb.js";
import { n as ie } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t as ae } from "./useControlledState.CEBVubR6.js";
var f = {};
f = { "Clear search": `مسح البحث` };
var d = {};
d = { "Clear search": `Изчистване на търсене` };
var y = {};
y = { "Clear search": `Vymazat hledání` };
var b = {};
b = { "Clear search": `Ryd søgning` };
var x = {};
x = { "Clear search": `Suche zurücksetzen` };
var S = {};
S = { "Clear search": `Απαλοιφή αναζήτησης` };
var C = {};
C = { "Clear search": `Clear search` };
var w = {};
w = { "Clear search": `Borrar búsqueda` };
var T = {};
T = { "Clear search": `Tühjenda otsing` };
var E = {};
E = { "Clear search": `Tyhjennä haku` };
var D = {};
D = { "Clear search": `Effacer la recherche` };
var O = {};
O = { "Clear search": `נקה חיפוש` };
var k = {};
k = { "Clear search": `Obriši pretragu` };
var A = {};
A = { "Clear search": `Keresés törlése` };
var l = {};
l = { "Clear search": `Cancella ricerca` };
var M = {};
M = { "Clear search": `検索をクリア` };
var N = {};
N = { "Clear search": `검색 지우기` };
var P = {};
P = { "Clear search": `Išvalyti iešką` };
var F = {};
F = { "Clear search": `Notīrīt meklēšanu` };
var I = {};
I = { "Clear search": `Tøm søk` };
var L = {};
L = { "Clear search": `Zoekactie wissen` };
var R = {};
R = { "Clear search": `Wyczyść zawartość wyszukiwania` };
var z = {};
z = { "Clear search": `Limpar pesquisa` };
var B = {};
B = { "Clear search": `Limpar pesquisa` };
var V = {};
V = { "Clear search": `Ştergeţi căutarea` };
var m = {};
m = { "Clear search": `Очистить поиск` };
var t = {};
t = { "Clear search": `Vymazať vyhľadávanie` };
var W = {};
W = { "Clear search": `Počisti iskanje` };
var G = {};
G = { "Clear search": `Obriši pretragu` };
var K = {};
K = { "Clear search": `Rensa sökning` };
var q = {};
q = { "Clear search": `Aramayı temizle` };
var J = {};
J = { "Clear search": `Очистити пошук` };
var Y = {};
Y = { "Clear search": `清除搜索` };
var X = {};
X = { "Clear search": `清除搜尋條件` };
var Z = {};
Z = {
	"ar-AE": f,
	"bg-BG": d,
	"cs-CZ": y,
	"da-DK": b,
	"de-DE": x,
	"el-GR": S,
	"en-US": C,
	"es-ES": w,
	"et-EE": T,
	"fi-FI": E,
	"fr-FR": D,
	"he-IL": O,
	"hr-HR": k,
	"hu-HU": A,
	"it-IT": l,
	"ja-JP": M,
	"ko-KR": N,
	"lt-LT": P,
	"lv-LV": F,
	"nb-NO": I,
	"nl-NL": L,
	"pl-PL": R,
	"pt-BR": z,
	"pt-PT": B,
	"ro-RO": V,
	"ru-RU": m,
	"sk-SK": t,
	"sl-SI": W,
	"sr-SP": G,
	"sv-SE": K,
	"tr-TR": q,
	"uk-UA": J,
	"zh-CN": Y,
	"zh-TW": X
};
function Q(e) {
	if (e != null) return e.toString();
}
var $ = e(n(), 1), se = $.createContext(null), ce = U(function(e, U) {
	[e, U] = _(e, U, se);
	let { validationBehavior: n } = c(i) || {}, f = e.validationBehavior ?? n ?? `native`, d = $.useRef(null);
	[e, d] = _(e, d, p);
	let [y, b] = s(!e[`aria-label`] && !e[`aria-labelledby`]), x = function(e) {
		let [U, n] = ae(Q(e.value), Q(e.defaultValue) || ``, e.onChange);
		return {
			value: U,
			setValue: n
		};
	}({
		...e,
		validationBehavior: f
	}), { labelProps: S, inputProps: C, clearButtonProps: w, descriptionProps: T, errorMessageProps: E, ...D } = function(e, U, n) {
		let f = ie(function(e) {
			return e && e.__esModule ? e.default : e;
		}(Z), `@react-aria/searchfield`), { isDisabled: H, isReadOnly: a, onSubmit: o, onClear: s, type: c = `search` } = e, { keyboardProps: j } = ee({
			isDisabled: H || a,
			shortcuts: {
				Enter: () => {
					if (o) o(U.value);
					else return !1;
				},
				Escape: () => {
					if (U.value === `` && (!n.current || n.current.value === ``)) return !1;
					U.setValue(``), s?.();
				}
			}
		}), u = () => {
			U.setValue(``), s && s();
		}, v = () => {
			n.current?.focus();
		}, { labelProps: r, inputProps: p, descriptionProps: i, errorMessageProps: h, ...g } = ne({
			...e,
			value: U.value,
			onChange: U.setValue,
			onKeyDown: e.onKeyDown,
			onKeyUp: e.onKeyUp,
			type: c
		}, n);
		return {
			labelProps: r,
			inputProps: te(j, {
				...p,
				defaultValue: void 0
			}),
			clearButtonProps: {
				"aria-label": f.format(`Clear search`),
				excludeFromTabOrder: !0,
				preventFocusOnPress: !0,
				isDisabled: H || a,
				onPress: u,
				onPressStart: v
			},
			descriptionProps: i,
			errorMessageProps: h,
			...g
		};
	}({
		...oe(e),
		label: b,
		validationBehavior: f
	}, x, d), O = a({
		...e,
		values: {
			isEmpty: x.value === ``,
			isDisabled: e.isDisabled || !1,
			isInvalid: D.isInvalid || !1,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1,
			state: x
		},
		defaultClassName: `react-aria-SearchField`
	}), k = H(e, { global: !0 });
	return delete k.id, $.createElement(u.div, {
		...k,
		...O,
		ref: U,
		slot: e.slot || void 0,
		"data-empty": x.value === `` || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": D.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}, $.createElement(o, { values: [
		[j, {
			...S,
			ref: y
		}],
		[g, {
			...C,
			ref: d
		}],
		[v, w],
		[re, { slots: {
			description: T,
			errorMessage: E
		} }],
		[h, {
			isInvalid: D.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[r, D]
	] }, O.children));
});
export { ce as t };
