import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as c, At as ee, H, Ht as w, Jt as I, P, Pt as s, U as t, Ut as A, Vt as u, Wt as h, X, Yt as p, Zt as m, _, at as g, d, en as x, g as n, j, qt as b, rn as te, v, y } from "./useOverflow.B66oVrUV.js";
import { n as r } from "./react-dom.D67QX-DD.js";
import { i, n as T, r as E, t as D } from "./ListBox.DpyfXM7Z.js";
import { d as O, i as k, l, u as S } from "./Dialog.DW1XNDfu.js";
import { r as ne, t as M } from "./useFormReset.6gptUsZy.js";
import { c as re, i as ie, n as ae, t as N } from "./useFormValidation.Op5tptm0.js";
import { n as C } from "./SearchField.CmMFZEGn.js";
import { n as F } from "./Text.h36NFjvb.js";
import { a, i as oe } from "./useLoadMoreSentinel.BjxyiktT.js";
import { f as se } from "./useCollection.B72urF6F.js";
import { n as L } from "./VisuallyHidden.BbnccEVX.js";
import { n as R } from "./CollectionBuilder.mMqKSd6C.js";
import { t as ce } from "./useListState.BlvwJQnC.js";
import { t as le } from "./useOverlayTriggerState.WnjWp6S5.js";
import { t as ue } from "./useControlledState.CEBVubR6.js";
import { n as z } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { d as B, f, o, s as U, t as de, u as et } from "./styles.Cf-t-_1x.js";
var W = e(r(), 1);
function tt(e = {}) {
	let { locale: t } = c();
	return W.useMemo(() => new Intl.ListFormat(t, e), [t, e]);
}
var G = new WeakMap();
function nt(e) {
	let { state: t, triggerRef: n, label: r, name: w, form: I, isDisabled: P } = e, c = W.useRef(null), A = W.useRef(null), { containerProps: u, selectProps: h } = function(e, t, n) {
		let r = G.get(t) || {}, { autoComplete: w, name: I = r.name, form: P = r.form, isDisabled: c = r.isDisabled } = e, { validationBehavior: A, isRequired: u } = r, { visuallyHiddenProps: h } = L({ style: {
			position: `fixed`,
			top: 0,
			left: 0
		} });
		M(e.selectRef, t.defaultValue, t.setValue), N({
			validationBehavior: A,
			focus: () => n.current?.focus()
		}, t, e.selectRef);
		let X = t.setValue, p = W.useCallback((e) => {
			let t = s(e);
			t.multiple ? X(Array.from(t.selectedOptions, (e) => e.value)) : X(e.currentTarget.value);
		}, [X]);
		return {
			containerProps: {
				...h,
				"aria-hidden": !0,
				"data-react-aria-prevent-focus": !0,
				"data-a11y-ignore": `aria-hidden-focus`
			},
			inputProps: { style: { display: `none` } },
			selectProps: {
				tabIndex: -1,
				autoComplete: w,
				disabled: c,
				multiple: t.selectionManager.selectionMode === `multiple`,
				required: A === `native` && u,
				name: I,
				form: P,
				value: t.value ?? ``,
				onChange: p,
				onInput: p
			}
		};
	}({
		...e,
		selectRef: t.collection.size <= 300 ? c : A
	}, t, n), X = Array.isArray(t.value) ? t.value : [t.value];
	if (t.collection.size <= 300) return W.createElement(`div`, {
		...u,
		"data-testid": `hidden-select-container`
	}, W.createElement(`label`, null, r, W.createElement(`select`, {
		...h,
		ref: c
	}, W.createElement(`option`, {
		value: ``,
		label: `\xA0`
	}, `\xA0`), [...t.collection.getKeys()].map((e) => {
		let n = t.collection.getItem(e);
		if (n && n.type === `item`) return W.createElement(`option`, {
			key: n.key,
			value: n.key
		}, n.textValue);
	}), t.collection.size === 0 && w && X.map((e, t) => W.createElement(`option`, {
		key: t,
		value: e ?? ``
	})))));
	if (w) {
		let { validationBehavior: e } = G.get(t) || {};
		X.length === 0 && (X = [null]);
		let n = X.map((t, n) => {
			let r = {
				type: `hidden`,
				autoComplete: h.autoComplete,
				name: w,
				form: I,
				disabled: P,
				value: t ?? ``
			};
			return e === `native` ? W.createElement(`input`, {
				key: n,
				...r,
				ref: n === 0 ? A : null,
				style: { display: `none` },
				type: `text`,
				required: n === 0 && h.required,
				onChange: () => {}
			}) : W.createElement(`input`, {
				key: n,
				...r,
				ref: n === 0 ? A : null
			});
		});
		return W.createElement(W.Fragment, null, n);
	}
	return null;
}
var K = W.createContext(null), q = W.createContext(null), J = t(function(e, t) {
	[e, t] = w(e, t, K);
	let { children: n, isDisabled: r = !1, isInvalid: I = !1, isRequired: P = !1 } = e, s = W.useMemo(() => typeof n == `function` ? n({
		isOpen: !1,
		isDisabled: r,
		isInvalid: I,
		isRequired: P,
		isFocused: !1,
		isFocusVisible: !1,
		defaultChildren: null
	}) : n, [
		n,
		r,
		I,
		P
	]);
	return W.createElement(R, { content: s }, (n) => W.createElement(it, {
		props: e,
		collection: n,
		selectRef: t
	}));
}), rt = [
	j,
	v,
	F
];
function it({ props: e, selectRef: t, collection: n }) {
	let { validationBehavior: r } = p(ie) || {}, w = e.validationBehavior ?? r ?? `native`, s = function(e) {
		let { selectionMode: t = `single`, shouldCloseOnSelect: n = t === `single` } = e, r = le(e), [w, I] = W.useState(null), P = W.useMemo(() => e.defaultValue === void 0 ? t === `single` ? e.defaultSelectedKey ?? null : [] : e.defaultValue, [
			e.defaultValue,
			e.defaultSelectedKey,
			t
		]), s = W.useMemo(() => e.value === void 0 ? t === `single` ? e.selectedKey : void 0 : e.value, [
			e.value,
			e.selectedKey,
			t
		]), [c, A] = ue(s, P, e.onChange), u = t === `single` && Array.isArray(c) ? c[0] : c, h = (n) => {
			if (t === `single`) {
				let t = Array.isArray(n) ? n[0] ?? null : n;
				A(t), t !== u && e.onSelectionChange?.(t);
			} else {
				let e = [];
				Array.isArray(n) ? e = n : n != null && (e = [n]), A(e);
			}
		}, X = ce({
			...e,
			selectionMode: t,
			disallowEmptySelection: t === `single`,
			allowDuplicateSelectionEvents: !0,
			selectedKeys: W.useMemo(() => function(e) {
				if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
			}(u), [u]),
			onSelectionChange: (e) => {
				if (e !== `all`) {
					if (t === `single`) {
						let t = e.values().next().value ?? null;
						h(t);
					} else h([...e]);
					n && r.close(), _.commitValidation();
				}
			}
		}), p = X.selectionManager.firstSelectedKey, m = W.useMemo(() => [...X.selectionManager.selectedKeys].map((e) => X.collection.getItem(e)).filter((e) => e != null), [X.selectionManager.selectedKeys, X.collection]), _ = re({
			...e,
			value: Array.isArray(u) && u.length === 0 ? null : u
		}), [g, d] = W.useState(!1), [x] = W.useState(u);
		return {
			..._,
			...X,
			...r,
			value: u,
			defaultValue: P ?? x,
			setValue: h,
			selectedKey: p,
			setSelectedKey: h,
			selectedItem: m[0] ?? null,
			selectedItems: m,
			defaultSelectedKey: e.defaultSelectedKey ?? (e.selectionMode === `single` ? x : null),
			focusStrategy: w,
			open(t = null) {
				(X.collection.size !== 0 || e.allowsEmptyCollection) && (I(t), r.open());
			},
			toggle(t = null) {
				(X.collection.size !== 0 || e.allowsEmptyCollection) && (I(t), r.toggle());
			},
			isFocused: g,
			setFocused: d
		};
	}({
		...e,
		collection: n,
		children: void 0,
		validationBehavior: w
	}), { isFocusVisible: c, focusProps: _ } = P({ within: !0 }), d = W.useRef(null), [y, i] = h(!e[`aria-label`] && !e[`aria-labelledby`]), { labelProps: D, triggerProps: S, valueProps: M, menuProps: N, descriptionProps: C, errorMessageProps: L, hiddenSelectProps: R, ...z } = function(e, t, n) {
		let { keyboardDelegate: r, isDisabled: w, isRequired: I, name: P, form: s, validationBehavior: c = `aria` } = e, A = oe({
			usage: `search`,
			sensitivity: `base`
		}), u = W.useMemo(() => r || new a(t.collection, t.disabledKeys, n, A), [
			r,
			t.collection,
			t.disabledKeys,
			A,
			n
		]), { menuTriggerProps: h, menuProps: p } = l({
			isDisabled: w,
			type: `listbox`
		}, t, n), { keyboardProps: _ } = X({
			shortcuts: {
				ArrowLeft: () => {
					if (t.selectionManager.selectionMode === `multiple`) return !1;
					let e = t.selectedKey == null ? u.getFirstKey?.() : u.getKeyAbove?.(t.selectedKey);
					e != null && t.setSelectedKey(e);
				},
				ArrowRight: () => {
					if (t.selectionManager.selectionMode === `multiple`) return !1;
					let e = t.selectedKey == null ? u.getFirstKey?.() : u.getKeyBelow?.(t.selectedKey);
					e != null && t.setSelectedKey(e);
				}
			},
			allowRepeats: !0,
			onKeyDown: e.onKeyDown,
			onKeyUp: e.onKeyUp
		}), { typeSelectProps: d } = se({
			keyboardDelegate: u,
			selectionManager: t.selectionManager,
			onTypeSelect(e) {
				t.setSelectedKey(e);
			}
		}), { isInvalid: j, validationErrors: b, validationDetails: v } = t.displayValidation, { labelProps: y, fieldProps: i, descriptionProps: T, errorMessageProps: E } = ae({
			...e,
			labelElementType: `span`,
			isInvalid: j,
			errorMessage: e.errorMessage || b
		});
		t.selectionManager.selectionMode === `multiple` && (d = {});
		let D = H(e, { labelable: !0 }), O = m(d, h, i), k = x();
		return G.set(t, {
			isDisabled: w,
			isRequired: I,
			name: P,
			form: s,
			validationBehavior: c
		}), {
			labelProps: {
				...y,
				onClick: () => {
					e.isDisabled || (n.current?.focus(), g(`keyboard`));
				}
			},
			triggerProps: m(D, {
				...O,
				isDisabled: w,
				onKeyDown: te(O.onKeyDown, _.onKeyDown),
				onKeyUp: _.onKeyUp,
				"aria-labelledby": [
					k,
					O[`aria-labelledby`],
					O[`aria-label`] && !O[`aria-labelledby`] ? O.id : null
				].filter(Boolean).join(` `),
				onFocus(n) {
					t.isFocused || (e.onFocus && e.onFocus(n), e.onFocusChange && e.onFocusChange(!0), t.setFocused(!0));
				},
				onBlur(n) {
					t.isOpen || (e.onBlur && e.onBlur(n), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
				}
			}),
			valueProps: { id: k },
			menuProps: {
				...p,
				onAction: void 0,
				autoFocus: t.focusStrategy || !0,
				shouldSelectOnPressUp: !0,
				shouldFocusOnHover: !0,
				disallowEmptySelection: !0,
				linkBehavior: `selection`,
				onBlur: (n) => {
					ee(n.currentTarget, n.relatedTarget) || (e.onBlur && e.onBlur(n), e.onFocusChange && e.onFocusChange(!1), t.setFocused(!1));
				},
				"aria-labelledby": [i[`aria-labelledby`], O[`aria-label`] && !i[`aria-labelledby`] ? O.id : null].filter(Boolean).join(` `)
			},
			descriptionProps: T,
			errorMessageProps: E,
			isInvalid: j,
			validationErrors: b,
			validationDetails: v,
			hiddenSelectProps: {
				isDisabled: w,
				name: P,
				label: e.label,
				state: t,
				triggerRef: n,
				form: s
			}
		};
	}({
		...I(e),
		label: i,
		validationBehavior: w
	}, s, d), B = W.useMemo(() => ({
		isOpen: s.isOpen,
		isFocused: s.isFocused,
		isFocusVisible: c,
		isDisabled: e.isDisabled || !1,
		isInvalid: z.isInvalid || !1,
		isRequired: e.isRequired || !1
	}), [
		s.isOpen,
		s.isFocused,
		c,
		e.isDisabled,
		z.isInvalid,
		e.isRequired
	]), f = A({
		...e,
		values: B,
		defaultClassName: `react-aria-Select`
	}), o = H(e, { global: !0 });
	delete o.id;
	let U = W.useRef(null);
	return W.createElement(u, { values: [
		[K, e],
		[q, s],
		[Y, M],
		[j, {
			...D,
			ref: y,
			elementType: `span`
		}],
		[v, {
			...S,
			ref: d,
			isPressed: s.isOpen,
			autoFocus: e.autoFocus
		}],
		[k, s],
		[O, {
			trigger: `Select`,
			triggerRef: d,
			scrollRef: U,
			placement: `bottom start`,
			"aria-labelledby": N[`aria-labelledby`],
			clearContexts: rt
		}],
		[E, {
			...N,
			ref: U
		}],
		[T, s],
		[F, { slots: {
			description: C,
			errorMessage: L
		} }],
		[ne, z]
	] }, W.createElement(b.div, {
		...m(o, f, _),
		ref: t,
		slot: e.slot || void 0,
		"data-focused": s.isFocused || void 0,
		"data-focus-visible": c || void 0,
		"data-open": s.isOpen || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": z.isInvalid || void 0,
		"data-required": e.isRequired || void 0
	}, f.children, W.createElement(nt, {
		...R,
		autoComplete: e.autoComplete
	})));
}
var Y = W.createContext(null), V = t(function(e, t) {
	[e, t] = w(e, t, Y);
	let n = W.useContext(q), { placeholder: r } = p(K), I = n.selectedItems.map((e) => {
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
	}), P = tt(), s = W.useMemo(() => n.selectedItems.map((e) => e?.textValue), [n.selectedItems]), c = n.selectionManager.selectionMode, u = W.useMemo(() => c === `single` ? s[0] ?? `` : P.format(s), [
		c,
		P,
		s
	]), h = W.useMemo(() => {
		if (c === `single`) return I[0];
		let e = P.formatToParts(s);
		if (e.length === 0) return null;
		let t = 0;
		return e.map((e) => e.type === `element` ? W.createElement(W.Fragment, { key: t }, I[t++]) : e.value);
	}, [
		c,
		P,
		s,
		I
	]), X = z(function(e) {
		return e && e.__esModule ? e.default : e;
	}(C), `react-aria-components`), m = A({
		...e,
		defaultChildren: h ?? r ?? X.format(`selectPlaceholder`),
		defaultClassName: `react-aria-SelectValue`,
		values: {
			selectedItem: n.selectedItems[0]?.value ?? null,
			selectedItems: W.useMemo(() => n.selectedItems.map((e) => e.value ?? null), [n.selectedItems]),
			selectedText: u,
			isPlaceholder: n.selectedItems.length === 0,
			state: n
		}
	}), _ = H(e, { global: !0 });
	return W.createElement(b.span, {
		ref: t,
		..._,
		...m,
		"data-placeholder": n.selectedItems.length === 0 || void 0
	}, W.createElement(F.Provider, { value: void 0 }, m.children));
}), Z = n();
function Q({ item: e, multiple: t = !1 }) {
	return Z.jsxs(i, {
		id: e.id,
		value: e,
		textValue: e.label,
		...e.isDisabled ? { isDisabled: !0 } : {},
		className: o,
		children: [
			t ? Z.jsx(`span`, {
				"aria-hidden": `true`,
				className: `grid size-4 shrink-0 place-items-center rounded-sm border border-border-strong bg-input text-accent-fg group-data-selected:border-accent group-data-selected:bg-accent forced-colors:group-data-selected:bg-[Highlight]`,
				children: Z.jsx(d, {
					name: `action.check`,
					className: `invisible size-3 group-data-selected:visible`,
					strokeWidth: 3
				})
			}) : null,
			e.icon ? Z.jsx(`span`, {
				"aria-hidden": `true`,
				className: `flex shrink-0 text-muted [&>svg]:size-4`,
				children: e.icon
			}) : null,
			Z.jsxs(`span`, {
				className: `flex min-w-0 flex-1 flex-col`,
				children: [Z.jsx(`span`, {
					className: `break-words`,
					children: e.label
				}), e.description ? Z.jsxs(Z.Fragment, { children: [` `, Z.jsx(`span`, {
					className: _(`text-caption font-normal break-words text-muted`),
					children: e.description
				})] }) : null]
			}),
			t ? null : Z.jsx(d, {
				name: `action.check`,
				"aria-hidden": `true`,
				className: `invisible size-4 shrink-0 text-accent-text group-data-selected:visible`
			})
		]
	});
}
var $ = `group/trigger flex h-control-md w-full min-w-0 cursor-default items-center gap-2 rounded-md border border-border-strong bg-input px-2.5 text-left text-base text-fg transition-colors sm:text-body data-hovered:border-muted data-pressed:bg-hover group-data-invalid/field:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted`;
function at({ label: e, description: t, errorMessage: n, status: r, requiredLabel: w, optionalLabel: I, items: P, placeholder: s, emptyLabel: c, container: A, className: u, ...h }) {
	let X = W.useCallback(({ isPlaceholder: e, selectedItems: t }) => {
		let n = t[0];
		return e || !n ? s ?? `` : Z.jsxs(Z.Fragment, { children: [n.icon ? Z.jsx(`span`, {
			"aria-hidden": `true`,
			className: `flex shrink-0 text-muted [&>svg]:size-4`,
			children: n.icon
		}) : null, Z.jsx(`span`, {
			className: `truncate`,
			children: n.label
		})] });
	}, [s]), p = W.useCallback(() => Z.jsx(`p`, {
		className: `px-2 py-3 text-body text-muted`,
		children: c
	}), [c]);
	return Z.jsxs(J, {
		...h,
		...c ? { allowsEmptyCollection: !0 } : {},
		className: _(`group/field`, de, u),
		children: [
			Z.jsx(f, {
				isRequired: h.isRequired,
				requiredLabel: w,
				optionalLabel: I,
				children: e
			}),
			Z.jsxs(y, {
				className: $,
				children: [Z.jsx(V, {
					className: `flex min-w-0 flex-1 items-center gap-2 truncate data-placeholder:text-muted`,
					children: X
				}), Z.jsx(d, {
					name: `chevron.down`,
					"aria-hidden": `true`,
					className: `size-4 shrink-0 text-muted transition-transform group-data-pressed/trigger:translate-y-px`
				})]
			}),
			Z.jsx(B, {
				description: t,
				status: r
			}),
			Z.jsx(et, { children: n }),
			Z.jsx(S, {
				...A ? { UNSTABLE_portalContainer: A } : {},
				offset: 4,
				className: _(U, `flex min-w-(--trigger-width) flex-col p-1`),
				children: Z.jsx(D, {
					items: P,
					...c ? { renderEmptyState: p } : {},
					className: `min-h-0 overflow-auto outline-none`,
					children: (e) => Z.jsx(Q, { item: e })
				})
			})
		]
	});
}
export { J as a, V as i, $ as n, Q as r, at as t };
