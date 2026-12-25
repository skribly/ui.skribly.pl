import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { $ as n } from "./useOverflow.B66oVrUV.js";
var r = e(t(), 1);
function i(e, t) {
	let n = r.useRef(null);
	return e && n.current && t(e, n.current) && (e = n.current), n.current = e, e;
}
var a = new Map(), o = class {
	constructor(e, t = {}) {
		this.formatter = c(e, t), this.options = t;
	}
	format(e) {
		return this.formatter.format(e);
	}
	formatToParts(e) {
		return this.formatter.formatToParts(e);
	}
	formatRange(e, t) {
		if (typeof this.formatter.formatRange == `function`) return this.formatter.formatRange(e, t);
		if (t < e) throw RangeError(`End date must be >= start date`);
		return `${this.formatter.format(e)} – ${this.formatter.format(t)}`;
	}
	formatRangeToParts(e, t) {
		if (typeof this.formatter.formatRangeToParts == `function`) return this.formatter.formatRangeToParts(e, t);
		if (t < e) throw RangeError(`End date must be >= start date`);
		let n = this.formatter.formatToParts(e), r = this.formatter.formatToParts(t);
		return [
			...n.map((e) => ({
				...e,
				source: `startRange`
			})),
			{
				type: `literal`,
				value: ` – `,
				source: `shared`
			},
			...r.map((e) => ({
				...e,
				source: `endRange`
			}))
		];
	}
	resolvedOptions() {
		let e = this.formatter.resolvedOptions();
		return (u ??= new Intl.DateTimeFormat(`fr`, {
			hour: `numeric`,
			hour12: !1
		}).resolvedOptions().hourCycle === `h12`) && (this.resolvedHourCycle ||= function(e, t) {
			if (!t.timeStyle && !t.hour) return;
			e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ``), e += (e.includes(`-u-`) ? `` : `-u`) + `-nu-latn`;
			let n = c(e, {
				...t,
				timeZone: void 0
			}), r = parseInt(n.formatToParts(new Date(2020, 2, 3, 0)).find((e) => e.type === `hour`).value, 10), i = parseInt(n.formatToParts(new Date(2020, 2, 3, 23)).find((e) => e.type === `hour`).value, 10);
			if (r === 0 && i === 23) return `h23`;
			if (r === 24 && i === 23) return `h24`;
			if (r === 0 && i === 11) return `h11`;
			if (r === 12 && i === 11) return `h12`;
			throw Error(`Unexpected hour cycle result`);
		}(e.locale, this.options), e.hourCycle = this.resolvedHourCycle, e.hour12 = this.resolvedHourCycle === `h11` || this.resolvedHourCycle === `h12`), e.calendar === `ethiopic-amete-alem` && (e.calendar = `ethioaa`), e;
	}
}, s = {
	true: { ja: `h11` },
	false: {}
};
function c(e, t = {}) {
	if (typeof t.hour12 == `boolean` && (l ??= new Intl.DateTimeFormat(`en-US`, {
		hour: `numeric`,
		hour12: !1
	}).format(new Date(2020, 2, 3, 0)) === `24`)) {
		t = { ...t };
		let n = s[String(t.hour12)][e.split(`-`)[0]], r = t.hour12 ? `h12` : `h23`;
		t.hourCycle = n ?? r, delete t.hour12;
	}
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ``);
	if (a.has(n)) return a.get(n);
	let r = new Intl.DateTimeFormat(e, t);
	return a.set(n, r), r;
}
var l = null, u = null;
function d(e) {
	e = i(e ?? {}, f);
	let { locale: t } = n();
	return r.useMemo(() => new o(t, e), [t, e]);
}
function f(e, t) {
	if (e === t) return !0;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r of n) if (t[r] !== e[r]) return !1;
	return !0;
}
export { o as n, i as r, d as t };
