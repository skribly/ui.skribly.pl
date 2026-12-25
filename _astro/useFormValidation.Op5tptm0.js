import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { $t as n, A as r, Ht as i, Pt as a, Zt as o, at as s, nn as c, nt as l, qt as u } from "./useOverflow.B66oVrUV.js";
var d = e(t(), 1), f = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valueMissing: !1,
	valid: !0
}, p = {
	...f,
	customError: !0,
	valid: !1
}, m = {
	isInvalid: !1,
	validationDetails: f,
	validationErrors: []
}, h = d.createContext({}), g = `__reactAriaFormValidationState`;
function _(e) {
	if (e.__reactAriaFormValidationState) {
		let { realtimeValidation: t, displayValidation: n, updateValidation: r, resetValidation: i, commitValidation: a } = e[g];
		return {
			realtimeValidation: t,
			displayValidation: n,
			updateValidation: r,
			resetValidation: i,
			commitValidation: a
		};
	}
	return function(e) {
		let { isInvalid: t, validationState: n, name: r, value: i, builtinValidation: a, validate: o, validationBehavior: s = `aria` } = e;
		n && (t ||= n === `invalid`);
		let c = t === void 0 ? null : {
			isInvalid: t,
			validationErrors: [],
			validationDetails: p
		}, l = d.useMemo(() => !o || i == null ? null : y(function(e, t) {
			if (typeof e == `function`) {
				let n = e(t);
				if (n && typeof n != `boolean`) return v(n);
			}
			return [];
		}(o, i)), [o, i]);
		a?.validationDetails.valid && (a = void 0);
		let u = d.useContext(h), f = d.useMemo(() => r ? Array.isArray(r) ? r.flatMap((e) => v(u[e])) : v(u[r]) : [], [u, r]), [g, _] = d.useState(u), [x, S] = d.useState(!1);
		u !== g && (_(u), S(!1));
		let C = d.useMemo(() => y(x ? [] : f), [x, f]), w = d.useRef(m), [T, E] = d.useState(m), D = d.useRef(m), O = () => {
			if (!k) return;
			A(!1);
			let e = l || a || w.current;
			b(e, D.current) || (D.current = e, E(e));
		}, [k, A] = d.useState(!1);
		return d.useEffect(O), {
			realtimeValidation: c || C || l || a || m,
			displayValidation: s === `native` ? c || C || T : c || C || l || a || T,
			updateValidation(e) {
				s === `aria` && !b(T, e) ? E(e) : w.current = e;
			},
			resetValidation() {
				let e = m;
				b(e, D.current) || (D.current = e, E(e)), s === `native` && A(!1), S(!0);
			},
			commitValidation() {
				s === `native` && A(!0), S(!0);
			}
		};
	}(e);
}
function v(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function y(e) {
	return e.length ? {
		isInvalid: !0,
		validationErrors: e,
		validationDetails: p
	} : null;
}
function b(e, t) {
	return e === t || !!e && !!t && e.isInvalid === t.isInvalid && e.validationErrors.length === t.validationErrors.length && e.validationErrors.every((e, n) => e === t.validationErrors[n]) && Object.entries(e.validationDetails).every(([e, n]) => t.validationDetails[e] === n);
}
function x(...e) {
	let t = new Set(), n = !1, r = { ...f };
	for (let i of e) {
		for (let e of i.validationErrors) t.add(e);
		n ||= i.isInvalid;
		for (let e in r) r[e] ||= i.validationDetails[e];
	}
	return r.valid = !n, {
		isInvalid: n,
		validationErrors: [...t],
		validationDetails: r
	};
}
var S = d.createContext(null), C = d.forwardRef(function(e, t) {
	[e, t] = i(e, t, S);
	let { validationErrors: n, validationBehavior: r = `native`, children: a, className: o, ...s } = e;
	return d.createElement(u.form, {
		noValidate: r !== `native`,
		...s,
		ref: t,
		className: o || `react-aria-Form`
	}, d.createElement(S.Provider, { value: {
		...e,
		validationBehavior: r
	} }, d.createElement(h.Provider, { value: n ?? {} }, a)));
});
function w(e) {
	let { description: t, errorMessage: i, isInvalid: a, validationState: s } = e, { labelProps: c, fieldProps: l } = r(e), u = n([
		!!t,
		!!i,
		a,
		s
	]), d = n([
		!!t,
		!!i,
		a,
		s
	]);
	return l = o(l, { "aria-describedby": [
		u,
		d,
		e[`aria-describedby`]
	].filter(Boolean).join(` `) || void 0 }), {
		labelProps: c,
		fieldProps: l,
		descriptionProps: { id: u },
		errorMessageProps: { id: d }
	};
}
function T(e, t, n) {
	let { validationBehavior: r, focus: i } = e;
	c(() => {
		if (r === `native` && n?.current && `setCustomValidity` in n.current && !n.current.disabled) {
			let e = t.realtimeValidation.isInvalid ? t.realtimeValidation.validationErrors.join(` `) || `Invalid value.` : ``;
			n.current.setCustomValidity(e), n.current.hasAttribute(`title`) || (n.current.title = ``), t.realtimeValidation.isInvalid || t.updateValidation(function(e) {
				return {
					isInvalid: !e.validity.valid,
					validationDetails: function(e) {
						let t = e.validity;
						return {
							badInput: t.badInput,
							customError: t.customError,
							patternMismatch: t.patternMismatch,
							rangeOverflow: t.rangeOverflow,
							rangeUnderflow: t.rangeUnderflow,
							stepMismatch: t.stepMismatch,
							tooLong: t.tooLong,
							tooShort: t.tooShort,
							typeMismatch: t.typeMismatch,
							valueMissing: t.valueMissing,
							valid: t.valid
						};
					}(e),
					validationErrors: e.validationMessage ? [e.validationMessage] : []
				};
			}(n.current));
		}
	});
	let o = d.useRef(!1), u = l(() => {
		o.current || t.resetValidation();
	}), f = l((e) => {
		t.displayValidation.isInvalid || t.commitValidation();
		let r = n?.current?.form;
		!e.defaultPrevented && n && r && function(e) {
			for (let t = 0; t < e.elements.length; t++) {
				let n = e.elements[t];
				if (n.validity?.valid === !1) return n;
			}
			return null;
		}(r) === n.current && (i ? i() : n.current?.focus(), s(`keyboard`)), e.preventDefault();
	}), p = l(() => {
		t.commitValidation();
	});
	d.useEffect(() => {
		let e = n?.current;
		if (!e) return;
		let t = e.form, r = t?.reset;
		return t && (t.reset = () => {
			o.current = !window.event || window.event.type === `message` && a(window.event) instanceof MessagePort, r?.call(t), o.current = !1;
		}), e.addEventListener(`invalid`, f), e.addEventListener(`change`, p), t?.addEventListener(`reset`, u), () => {
			e.removeEventListener(`invalid`, f), e.removeEventListener(`change`, p), t?.removeEventListener(`reset`, u), t && (t.reset = r);
		};
	}, [n, r]);
}
export { x as a, _ as c, S as i, w as n, g as o, C as r, m as s, T as t };
