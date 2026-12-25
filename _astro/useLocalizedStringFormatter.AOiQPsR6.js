import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as t } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
var r = Symbol.for(`react-aria.i18n.locale`), i = Symbol.for(`react-aria.i18n.strings`), a = void 0, o = class e {
	constructor(e, t = `en-US`) {
		this.strings = Object.fromEntries(Object.entries(e).filter(([, e]) => e)), this.defaultLocale = t;
	}
	getStringForLocale(e, t) {
		let n = this.getStringsForLocale(t)[e];
		if (!n) throw Error(`Could not find intl message ${e} in ${t} locale`);
		return n;
	}
	getStringsForLocale(e) {
		let t = this.strings[e];
		return t || (t = s(e, this.strings, this.defaultLocale), this.strings[e] = t), t;
	}
	static getGlobalDictionaryForPackage(t) {
		if (typeof window > `u`) return null;
		let n = window[r];
		if (a === void 0) {
			let t = window[i];
			if (!t) return null;
			a = {};
			for (let r in t) a[r] = new e({ [n]: t[r] }, n);
		}
		let o = a?.[t];
		if (!o) throw Error(`Strings for package "${t}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`);
		return o;
	}
};
function s(e, t, n = `en-US`) {
	if (t[e]) return t[e];
	let r = function(e) {
		return Intl.Locale ? new Intl.Locale(e).language : e.split(`-`)[0];
	}(e), i = function(e) {
		if (Intl.Locale) return new Intl.Locale(e).script;
	}(e);
	if (i && t[`${r}-${i}`]) return t[`${r}-${i}`];
	if (t[r]) return t[r];
	for (let e in t) if (e.startsWith(r + `-`)) return t[e];
	return t[n];
}
var c = new Map(), l = new Map(), u = class {
	constructor(e, t) {
		this.locale = e, this.strings = t;
	}
	format(e, t) {
		let n = this.strings.getStringForLocale(e, this.locale);
		return typeof n == `function` ? n(t, this) : n;
	}
	plural(e, t, n = `cardinal`) {
		let r = t[`=` + e];
		if (r) return typeof r == `function` ? r() : r;
		let i = this.locale + `:` + n, a = c.get(i);
		return a || (a = new Intl.PluralRules(this.locale, { type: n }), c.set(i, a)), typeof (r = t[a.select(e)] || t.other) == `function` ? r() : r;
	}
	number(e) {
		let t = l.get(this.locale);
		return t || (t = new Intl.NumberFormat(this.locale), l.set(this.locale, t)), t.format(e);
	}
	select(e, t) {
		let n = e[t] || e.other;
		return typeof n == `function` ? n() : n;
	}
}, d = e(n(), 1), f = new WeakMap();
function p(e, t) {
	return t && o.getGlobalDictionaryForPackage(t) || function(e) {
		let t = f.get(e);
		return t || (t = new o(e), f.set(e, t)), t;
	}(e);
}
function m(e, n) {
	let { locale: r } = t(), i = p(e, n);
	return d.useMemo(() => new u(r, i), [r, i]);
}
export { o as i, m as n, u as r, p as t };
