import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as t, At as n, H as r, Ht as i, Jt as a, P as o, Pt as s, U as c, Ut as l, Vt as u, Wt as d, X as f, Yt as p, Zt as m, _ as h, at as g, d as _, en as v, g as y, j as b, qt as x, rn as S, v as C, y as w } from "./useOverflow.7j_41BBS.js";
import { n as T } from "./react-dom.B9zIfLd2.js";
import { i as E, n as D, r as O, t as k } from "./ListBox.B4StHPdN.js";
import { d as A, i as j, l as M, u as N } from "./Dialog.DONF57wZ.js";
import { r as ee, t as P } from "./useFormReset.B-_g8wwV.js";
import { c as F, i as te, n as I, t as L } from "./useFormValidation.B_U_AIbJ.js";
import { n as ne } from "./SearchField.B8OXZ_7t.js";
import { n as R } from "./Text.diwsWZcL.js";
import { a as re, i as ie } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { f as ae } from "./useCollection.Bt84NdY_.js";
import { n as oe } from "./VisuallyHidden.CyBsnN3z.js";
import { n as se } from "./CollectionBuilder.DeELan4F.js";
import { t as ce } from "./useListState.BwBvl_vl.js";
import { t as le } from "./useOverlayTriggerState.pfFp3TQR.js";
import { t as ue } from "./useControlledState.DijOhE0s.js";
import { n as z } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { d as B, f as V, o as H, s as de, t as fe, u as pe } from "./styles.DP1Vu3kA.js";
var U = e(T(), 1);
function me(e = {}) {
	let { locale: n } = t();
	return (0, U.useMemo)(() => new Intl.ListFormat(n, e), [n, e]);
}
var W = new WeakMap();
function he(e, t, i) {
	let { keyboardDelegate: a, isDisabled: o, isRequired: s, name: c, form: l, validationBehavior: u = `aria` } = e, d = ie({
		usage: `search`,
		sensitivity: `base`
	}), p = (0, U.useMemo)(() => a || new re(t.collection, t.disabledKeys, i, d), [
		a,
		t.collection,
		t.disabledKeys,
		d,
		i
	]), { menuTriggerProps: h, menuProps: _ } = M({
		isDisabled: o,
		type: `listbox`
	}, t, i), { keyboardProps: y } = f({
		shortcuts: {
			ArrowLeft: () => {
				if (t.selectionManager.selectionMode === `multiple`) return !1;
				let e = t.selectedKey == null ? p.getFirstKey?.() : p.getKeyAbove?.(t.selectedKey);
				e != null && t.setSelectedKey(e);
			},
			ArrowRight: () => {
				if (t.selectionManager.selectionMode === `multiple`) return !1;
				let e = t.selectedKey == null ? p.getFirstKey?.() : p.getKeyBelow?.(t.selectedKey);
				e != null && t.setSelectedKey(e);
			}
		},
		allowRepeats: !0,
		onKeyDown: e.onKeyDown,
		onKeyUp: e.onKeyUp
	}), { typeSelectProps: b } = ae({
		keyboardDelegate: p,
		selectionManager: t.selectionManager,
		onTypeSelect(e) {
			t.setSelectedKey(e);
		}
	}), { isInvalid: x, validationErrors: C, validationDetails: w } = t.displayValidation, { labelProps: T, fieldProps: E, descriptionProps: D, errorMessageProps: O } = I({
		...e,
		labelElementType: `span`,
		isInvalid: x,
		errorMessage: e.errorMessage || C
	});
	t.selectionManager.selectionMode === `multiple` && (b = {});
	let k = r(e, { labelable: !0 }), A = m(b, h, E), j = v();
	return W.set(t, {
		isDisabled: o,
		isRequired: s,
		name: c,
		form: l,
		validationBehavior: u
	}), {
		labelProps: {
			...T,
			onClick: () => {
				e.isDisabled || (i.current?.focus(), g(`keyboard`));
			}
		},
		triggerProps: m(k, {
			...A,
			isDisabled: o,
			onKeyDown: S(A.onKeyDown, y.onKeyDown),
			onKeyUp: y.onKeyUp,
			"aria-labelledby": [
				j,
				A[`aria-labelledby`],
				A[`aria-label`] && !A[`aria-labelledby`] ? A.id : null
			].filter(Boolean).join(` `),
			onFocus(n) {
				t.isFocused || (e.onFocus && e.onFocus(n), e.onFocusChange && e.onFocusChange(!0), t.setFocused(!0));
			},
			onBlur(n) {
				t.isOpen || (e.onBlur && e.onBlur(n), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
			}
		}),
		valueProps: { id: j },
		menuProps: {
			..._,
			onAction: void 0,
			autoFocus: t.focusStrategy || !0,
			shouldSelectOnPressUp: !0,
			shouldFocusOnHover: !0,
			disallowEmptySelection: !0,
			linkBehavior: `selection`,
			onBlur: (r) => {
				n(r.currentTarget, r.relatedTarget) || (e.onBlur && e.onBlur(r), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
			},
			"aria-labelledby": [E[`aria-labelledby`], A[`aria-label`] && !E[`aria-labelledby`] ? A.id : null].filter(Boolean).join(` `)
		},
		descriptionProps: D,
		errorMessageProps: O,
		isInvalid: x,
		validationErrors: C,
		validationDetails: w,
		hiddenSelectProps: {
			isDisabled: o,
			name: c,
			label: e.label,
			state: t,
			triggerRef: i,
			form: l
		}
	};
}
function ge(e, t, n) {
	let r = W.get(t) || {}, { autoComplete: i, name: a = r.name, form: o = r.form, isDisabled: c = r.isDisabled } = e, { validationBehavior: l, isRequired: u } = r, { visuallyHiddenProps: d } = oe({ style: {
		position: `fixed`,
		top: 0,
		left: 0
	} });
	P(e.selectRef, t.defaultValue, t.setValue), L({
		validationBehavior: l,
		focus: () => n.current?.focus()
	}, t, e.selectRef);
	let f = t.setValue, p = (0, U.useCallback)((e) => {
		let t = s(e);
		t.multiple ? f(Array.from(t.selectedOptions, (e) => e.value)) : f(e.currentTarget.value);
	}, [f]);
	return {
		containerProps: {
			...d,
			"aria-hidden": !0,
			"data-react-aria-prevent-focus": !0,
			"data-a11y-ignore": `aria-hidden-focus`
		},
		inputProps: { style: { display: `none` } },
		selectProps: {
			tabIndex: -1,
			autoComplete: i,
			disabled: c,
			multiple: t.selectionManager.selectionMode === `multiple`,
			required: l === `native` && u,
			name: a,
			form: o,
			value: t.value ?? ``,
			onChange: p,
			onInput: p
		}
	};
}
function _e(e) {
	let { state: t, triggerRef: n, label: r, name: i, form: a, isDisabled: o } = e, s = (0, U.useRef)(null), c = (0, U.useRef)(null), { containerProps: l, selectProps: u } = ge({
		...e,
		selectRef: t.collection.size <= 300 ? s : c
	}, t, n), d = Array.isArray(t.value) ? t.value : [t.value];
	if (t.collection.size <= 300) return U.createElement(`div`, {
		...l,
		"data-testid": `hidden-select-container`
	}, U.createElement(`label`, null, r, U.createElement(`select`, {
		...u,
		ref: s
	}, U.createElement(`option`, {
		value: ``,
		label: `\xA0`
	}, `\xA0`), [...t.collection.getKeys()].map((e) => {
		let n = t.collection.getItem(e);
		if (n && n.type === `item`) return U.createElement(`option`, {
			key: n.key,
			value: n.key
		}, n.textValue);
	}), t.collection.size === 0 && i && d.map((e, t) => U.createElement(`option`, {
		key: t,
		value: e ?? ``
	})))));
	if (i) {
		let { validationBehavior: e } = W.get(t) || {};
		d.length === 0 && (d = [null]);
		let n = d.map((t, n) => {
			let r = {
				type: `hidden`,
				autoComplete: u.autoComplete,
				name: i,
				form: a,
				disabled: o,
				value: t ?? ``
			};
			return e === `native` ? U.createElement(`input`, {
				key: n,
				...r,
				ref: n === 0 ? c : null,
				style: { display: `none` },
				type: `text`,
				required: n === 0 && u.required,
				onChange: () => {}
			}) : U.createElement(`input`, {
				key: n,
				...r,
				ref: n === 0 ? c : null
			});
		});
		return U.createElement(U.Fragment, null, n);
	}
	return null;
}
function ve(e) {
	let { selectionMode: t = `single`, shouldCloseOnSelect: n = t === `single` } = e, r = le(e), [i, a] = (0, U.useState)(null), o = (0, U.useMemo)(() => e.defaultValue === void 0 ? t === `single` ? e.defaultSelectedKey ?? null : [] : e.defaultValue, [
		e.defaultValue,
		e.defaultSelectedKey,
		t
	]), s = (0, U.useMemo)(() => e.value === void 0 ? t === `single` ? e.selectedKey : void 0 : e.value, [
		e.value,
		e.selectedKey,
		t
	]), [c, l] = ue(s, o, e.onChange), u = t === `single` && Array.isArray(c) ? c[0] : c, d = (n) => {
		if (t === `single`) {
			let t = Array.isArray(n) ? n[0] ?? null : n;
			l(t), t !== u && e.onSelectionChange?.(t);
		} else {
			let e = [];
			Array.isArray(n) ? e = n : n != null && (e = [n]), l(e);
		}
	}, f = ce({
		...e,
		selectionMode: t,
		disallowEmptySelection: t === `single`,
		allowDuplicateSelectionEvents: !0,
		selectedKeys: (0, U.useMemo)(() => ye(u), [u]),
		onSelectionChange: (e) => {
			if (e !== `all`) {
				if (t === `single`) {
					let t = e.values().next().value ?? null;
					d(t);
				} else d([...e]);
				n && r.close(), h.commitValidation();
			}
		}
	}), p = f.selectionManager.firstSelectedKey, m = (0, U.useMemo)(() => [...f.selectionManager.selectedKeys].map((e) => f.collection.getItem(e)).filter((e) => e != null), [f.selectionManager.selectedKeys, f.collection]), h = F({
		...e,
		value: Array.isArray(u) && u.length === 0 ? null : u
	}), [g, _] = (0, U.useState)(!1), [v] = (0, U.useState)(u);
	return {
		...h,
		...f,
		...r,
		value: u,
		defaultValue: o ?? v,
		setValue: d,
		selectedKey: p,
		setSelectedKey: d,
		selectedItem: m[0] ?? null,
		selectedItems: m,
		defaultSelectedKey: e.defaultSelectedKey ?? (e.selectionMode === `single` ? v : null),
		focusStrategy: i,
		open(t = null) {
			(f.collection.size !== 0 || e.allowsEmptyCollection) && (a(t), r.open());
		},
		toggle(t = null) {
			(f.collection.size !== 0 || e.allowsEmptyCollection) && (a(t), r.toggle());
		},
		isFocused: g,
		setFocused: _
	};
}
function ye(e) {
	if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
}
function be(e) {
	return e && e.__esModule ? e.default : e;
}
var G = (0, U.createContext)(null), K = (0, U.createContext)(null), q = c(function(e, t) {
	[e, t] = i(e, t, G);
	let { children: n, isDisabled: r = !1, isInvalid: a = !1, isRequired: o = !1 } = e, s = (0, U.useMemo)(() => typeof n == `function` ? n({
		isOpen: !1,
		isDisabled: r,
		isInvalid: a,
		isRequired: o,
		isFocused: !1,
		isFocusVisible: !1,
		defaultChildren: null
	}) : n, [
		n,
		r,
		a,
		o
	]);
	return U.createElement(se, { content: s }, (n) => U.createElement(J, {
		props: e,
		collection: n,
		selectRef: t
	}));
}), xe = [
	b,
	C,
	R
];
function J({ props: e, selectRef: t, collection: n }) {
	let { validationBehavior: i } = p(te) || {}, s = e.validationBehavior ?? i ?? `native`, c = ve({
		...e,
		collection: n,
		children: void 0,
		validationBehavior: s
	}), { isFocusVisible: f, focusProps: h } = o({ within: !0 }), g = (0, U.useRef)(null), [_, v] = d(!e[`aria-label`] && !e[`aria-labelledby`]), { labelProps: y, triggerProps: S, valueProps: w, menuProps: T, descriptionProps: E, errorMessageProps: k, hiddenSelectProps: M, ...N } = he({
		...a(e),
		label: v,
		validationBehavior: s
	}, c, g), P = (0, U.useMemo)(() => ({
		isOpen: c.isOpen,
		isFocused: c.isFocused,
		isFocusVisible: f,
		isDisabled: e.isDisabled || !1,
		isInvalid: N.isInvalid || !1,
		isRequired: e.isRequired || !1
	}), [
		c.isOpen,
		c.isFocused,
		f,
		e.isDisabled,
		N.isInvalid,
		e.isRequired
	]), F = l({
		...e,
		values: P,
		defaultClassName: `react-aria-Select`
	}), I = r(e, { global: !0 });
	delete I.id;
	let L = (0, U.useRef)(null);
	return U.createElement(u, { values: [
		[G, e],
		[K, c],
		[Y, w],
		[b, {
			...y,
			ref: _,
			elementType: `span`
		}],
		[C, {
			...S,
			ref: g,
			isPressed: c.isOpen,
			autoFocus: e.autoFocus
		}],
		[j, c],
		[A, {
			trigger: `Select`,
			triggerRef: g,
			scrollRef: L,
			placement: `bottom start`,
			"aria-labelledby": T[`aria-labelledby`],
			clearContexts: xe
		}],
		[O, {
			...T,
			ref: L
		}],
		[D, c],
		[R, { slots: {
			description: E,
			errorMessage: k
		} }],
		[ee, N]
	] }, U.createElement(x.div, {
		...m(I, F, h),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": c.isFocused || void 0,
		"data-focus-visible": f || void 0,
		"data-open": c.isOpen || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": N.isInvalid || void 0,
		"data-required": e.isRequired || void 0
	}, F.children, U.createElement(_e, {
		...M,
		autoComplete: e.autoComplete
	})));
}
var Y = (0, U.createContext)(null), X = c(function(e, t) {
	[e, t] = i(e, t, Y);
	let n = (0, U.useContext)(K), { placeholder: a } = p(G), o = n.selectedItems.map((e) => {
		let t = e.props?.children;
		return typeof t == `function` && (t = t({
			isHovered: !1,
			isPressed: !1,
			isSelected: !1,
			isFocused: !1,
			isFocusVisible: !1,
			isDisabled: !1,
			selectionMode: `single`,
			selectionBehavior: `toggle`
		})), t;
	}), s = me(), c = (0, U.useMemo)(() => n.selectedItems.map((e) => e?.textValue), [n.selectedItems]), u = n.selectionManager.selectionMode, d = (0, U.useMemo)(() => u === `single` ? c[0] ?? `` : s.format(c), [
		u,
		s,
		c
	]), f = (0, U.useMemo)(() => {
		if (u === `single`) return o[0];
		let e = s.formatToParts(c);
		if (e.length === 0) return null;
		let t = 0;
		return e.map((e) => e.type === `element` ? U.createElement(U.Fragment, { key: t }, o[t++]) : e.value);
	}, [
		u,
		s,
		c,
		o
	]), m = z(be(ne), `react-aria-components`), h = l({
		...e,
		defaultChildren: f ?? a ?? m.format(`selectPlaceholder`),
		defaultClassName: `react-aria-SelectValue`,
		values: {
			selectedItem: n.selectedItems[0]?.value ?? null,
			selectedItems: (0, U.useMemo)(() => n.selectedItems.map((e) => e.value ?? null), [n.selectedItems]),
			selectedText: d,
			isPlaceholder: n.selectedItems.length === 0,
			state: n
		}
	}), g = r(e, { global: !0 });
	return U.createElement(x.span, {
		ref: t,
		...g,
		...h,
		"data-placeholder": n.selectedItems.length === 0 || void 0
	}, U.createElement(R.Provider, { value: void 0 }, h.children));
}), Z = y();
function Q({ item: e, multiple: t = !1 }) {
	return (0, Z.jsxs)(E, {
		id: e.id,
		value: e,
		textValue: e.label,
		...e.isDisabled ? { isDisabled: !0 } : {},
		className: H,
		children: [
			t ? (0, Z.jsx)(`span`, {
				"aria-hidden": `true`,
				className: `grid size-4 shrink-0 place-items-center rounded-sm border border-border-strong bg-input text-accent-fg group-data-selected:border-accent group-data-selected:bg-accent forced-colors:group-data-selected:bg-[Highlight]`,
				children: (0, Z.jsx)(_, {
					name: `action.check`,
					className: `invisible size-3 group-data-selected:visible`,
					strokeWidth: 3
				})
			}) : null,
			e.icon ? (0, Z.jsx)(`span`, {
				"aria-hidden": `true`,
				className: `flex shrink-0 text-muted [&>svg]:size-4`,
				children: e.icon
			}) : null,
			(0, Z.jsxs)(`span`, {
				className: `flex min-w-0 flex-1 flex-col`,
				children: [(0, Z.jsx)(`span`, {
					className: `break-words`,
					children: e.label
				}), e.description ? (0, Z.jsxs)(Z.Fragment, { children: [` `, (0, Z.jsx)(`span`, {
					className: h(`text-caption font-normal break-words text-muted`),
					children: e.description
				})] }) : null]
			}),
			t ? null : (0, Z.jsx)(_, {
				name: `action.check`,
				"aria-hidden": `true`,
				className: `invisible size-4 shrink-0 text-accent-text group-data-selected:visible`
			})
		]
	});
}
var $ = `group/trigger flex h-control-md w-full min-w-0 cursor-default items-center gap-2 rounded-md border border-border-strong bg-input px-2.5 text-left text-base text-fg transition-colors sm:text-body data-hovered:border-muted data-pressed:bg-hover group-data-invalid/field:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted`;
function Se({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, items: o, placeholder: s, emptyLabel: c, container: l, className: u, ...d }) {
	let f = (0, U.useCallback)(({ isPlaceholder: e, selectedItems: t }) => {
		let n = t[0];
		return e || !n ? s ?? `` : (0, Z.jsxs)(Z.Fragment, { children: [n.icon ? (0, Z.jsx)(`span`, {
			"aria-hidden": `true`,
			className: `flex shrink-0 text-muted [&>svg]:size-4`,
			children: n.icon
		}) : null, (0, Z.jsx)(`span`, {
			className: `truncate`,
			children: n.label
		})] });
	}, [s]), p = (0, U.useCallback)(() => (0, Z.jsx)(`p`, {
		className: `px-2 py-3 text-body text-muted`,
		children: c
	}), [c]);
	return (0, Z.jsxs)(q, {
		...d,
		...c ? { allowsEmptyCollection: !0 } : {},
		className: h(`group/field`, fe, u),
		children: [
			(0, Z.jsx)(V, {
				isRequired: d.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			(0, Z.jsxs)(w, {
				className: $,
				children: [(0, Z.jsx)(X, {
					className: `flex min-w-0 flex-1 items-center gap-2 truncate data-placeholder:text-muted`,
					children: f
				}), (0, Z.jsx)(_, {
					name: `chevron.down`,
					"aria-hidden": `true`,
					className: `size-4 shrink-0 text-muted transition-transform group-data-pressed/trigger:translate-y-px`
				})]
			}),
			(0, Z.jsx)(B, {
				description: t,
				status: r
			}),
			(0, Z.jsx)(pe, { children: n }),
			(0, Z.jsx)(N, {
				...l ? { UNSTABLE_portalContainer: l } : {},
				offset: 4,
				className: h(de, `flex min-w-(--trigger-width) flex-col p-1`),
				children: (0, Z.jsx)(k, {
					items: o,
					...c ? { renderEmptyState: p } : {},
					className: `min-h-0 overflow-auto outline-none`,
					children: (e) => (0, Z.jsx)(Q, { item: e })
				})
			})
		]
	});
}
export { q as a, X as i, $ as n, Q as r, Se as t };
