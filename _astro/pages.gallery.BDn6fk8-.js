import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t as r } from "./Button.BowyvRdH.js";
import { t as u } from "./LinkButton.C4vVk47F.js";
import { t as a } from "./Logo.DNT5XlyU.js";
import { M, _, d, g, i } from "./useOverflow.B66oVrUV.js";
import { t as c } from "./VisuallyHidden.S9Pa1b2H.js";
import { r as f } from "./useFormValidation.Op5tptm0.js";
import { t as p } from "./Link.C_AS1Bun.js";
import { n as m } from "./useFormReset.6gptUsZy.js";
import { r as h } from "./useTextField.Cx9944x6.js";
import { t as l } from "./Text.h36NFjvb.js";
import { t as s } from "./TextField.BqOBg4tw.js";
import { t as v } from "./ToggleButton.D_Ym4VsN.js";
import { t as y } from "./Checkbox.Dzyh568_.js";
var b = t(n(), 1), x = g(), S = {
	sm: `max-w-sm`,
	md: `max-w-md`
};
function C({ title: e, description: t, brand: n, footer: r, children: u, as: a = `main`, id: M, titleId: d, headingLevel: g = 1, width: i = `sm`, fullHeight: c = !0, className: f }) {
	let p = b.useId(), m = d ?? p, h = `h${g}`;
	return x.jsx(a, {
		...M === void 0 ? {} : { id: M },
		"aria-labelledby": m,
		className: _(`flex w-full flex-col items-center bg-bg px-4 text-fg`, c ? `min-h-dvh justify-center py-10 sm:py-16` : `py-8`, f),
		children: x.jsxs(`div`, {
			className: _(`w-full min-w-0`, S[i]),
			children: [
				n ? x.jsx(`div`, {
					className: `mb-6 flex flex-col items-center gap-2 text-center`,
					children: n
				}) : null,
				x.jsxs(`div`, {
					className: `rounded-xl border border-border bg-surface p-5 shadow-md sm:p-8 forced-colors:border-[CanvasText]`,
					children: [
						x.jsx(h, {
							id: m,
							className: `text-heading font-semibold tracking-tight break-words text-fg`,
							children: e
						}),
						t ? x.jsx(`p`, {
							className: `mt-1.5 text-body break-words text-muted`,
							children: t
						}) : null,
						x.jsx(`div`, {
							className: `mt-6`,
							children: u
						})
					]
				}),
				r ? x.jsx(`div`, {
					className: `mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-caption text-muted`,
					children: r
				}) : null
			]
		})
	});
}
function w({ code: e, codeLabel: t, title: n, description: r, actions: u, brand: a, children: M, as: d = `main`, id: g, headingLevel: i = 1, fullHeight: f = !0, focusOnMount: p = !1, className: m }) {
	let h = b.useId(), l = b.useRef(null), s = `h${i}`;
	return b.useEffect(() => {
		p && l.current?.focus();
	}, [p]), x.jsx(d, {
		...g === void 0 ? {} : { id: g },
		"aria-labelledby": h,
		className: _(`flex w-full flex-col items-center bg-bg px-4 text-fg`, f ? `min-h-dvh justify-center py-12 sm:py-20` : `py-8`, m),
		children: x.jsxs(`div`, {
			className: `w-full max-w-xl min-w-0`,
			children: [
				a ? x.jsx(`div`, {
					className: `mb-8 flex items-center gap-2`,
					children: a
				}) : null,
				e === void 0 ? null : x.jsx(`p`, {
					"aria-hidden": !0,
					className: `font-display text-[clamp(3.5rem,16vw,6.5rem)] leading-none font-bold tracking-tight text-accent-text tabular-nums`,
					children: e
				}),
				x.jsxs(s, {
					ref: l,
					id: h,
					tabIndex: p ? -1 : void 0,
					className: `mt-4 text-page font-semibold break-words text-fg outline-none sm:text-display`,
					children: [e === void 0 ? null : x.jsx(c, { children: t ? `${t} ${e}. ` : `${e}. ` }), n]
				}),
				r ? x.jsx(`div`, {
					className: `mt-3 max-w-prose text-body leading-relaxed break-words text-muted sm:text-title`,
					children: r
				}) : null,
				u ? x.jsx(`div`, {
					className: `mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center [&>*]:w-full sm:[&>*]:w-auto`,
					children: u
				}) : null,
				M ? x.jsx(`div`, {
					className: `mt-10 border-t border-border pt-6 text-body text-muted`,
					children: M
				}) : null
			]
		})
	});
}
var T = `flex h-control-lg w-full min-w-0 items-center rounded-md border border-border-strong bg-input text-fg transition-colors hover:border-muted has-[input:focus-visible]:outline-(length:--sk-focus-width) has-[input:focus-visible]:outline-offset-(--sk-focus-offset) has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-solid has-[[aria-invalid=true]]:border-danger has-[input:disabled]:cursor-not-allowed has-[input:disabled]:border-border has-[input:disabled]:bg-sunken forced-colors:border-[ButtonText]`, E = `h-full min-w-0 flex-1 bg-transparent px-3 text-base text-fg outline-none placeholder:text-muted sm:text-body disabled:cursor-not-allowed disabled:text-muted`, D = `me-1 inline-grid size-control-sm shrink-0 cursor-pointer place-items-center rounded-sm text-muted transition-colors outline-none data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-selected:text-fg data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-disabled:cursor-not-allowed data-disabled:opacity-50`;
function O({ id: e, name: t, label: n, type: r, autoComplete: u, value: a, onChange: _, description: g, error: i, isRequired: c = !1, isDisabled: f = !1, revealLabel: p, capsLockWarning: y }) {
	let [S, C] = b.useState(!1), [w, O] = b.useState(!1), k = r === `password`, A = b.useCallback((e) => {
		k && y && O(e.getModifierState(`CapsLock`));
	}, [k, y]), j = b.useCallback(() => O(!1), []);
	return x.jsxs(s, {
		id: e,
		name: t,
		type: k && S ? `text` : r,
		autoComplete: u,
		value: a,
		onChange: _,
		isRequired: c,
		isDisabled: f,
		isInvalid: !!i,
		validationBehavior: `aria`,
		className: `flex min-w-0 flex-col gap-1.5`,
		children: [
			x.jsx(M, {
				className: `w-fit text-caption font-medium text-fg`,
				children: n
			}),
			x.jsxs(`div`, {
				className: T,
				children: [x.jsx(h, {
					className: E,
					spellCheck: !1,
					autoCapitalize: r === `text` ? void 0 : `none`,
					onKeyDown: A,
					onKeyUp: A,
					onBlur: j
				}), k && p ? x.jsx(v, {
					"aria-label": p,
					"aria-controls": e,
					isSelected: S,
					onChange: C,
					isDisabled: f,
					className: D,
					children: S ? x.jsx(d, {
						name: `action.hide`,
						"aria-hidden": !0,
						className: `size-4`
					}) : x.jsx(d, {
						name: `action.show`,
						"aria-hidden": !0,
						className: `size-4`
					})
				}) : null]
			}),
			x.jsxs(l, {
				slot: `description`,
				elementType: `div`,
				className: `flex min-w-0 flex-col text-caption break-words text-muted`,
				children: [g ? x.jsx(`span`, { children: g }) : null, x.jsx(`output`, {
					className: `block`,
					children: w && y ? x.jsxs(`span`, {
						className: `flex items-start gap-1.5 pt-1 font-medium text-warn`,
						children: [x.jsx(d, {
							name: `status.warning`,
							"aria-hidden": !0,
							className: `mt-px size-3.5 shrink-0`
						}), x.jsx(`span`, {
							className: `min-w-0`,
							children: y
						})]
					}) : null
				})]
			}),
			x.jsxs(m, {
				className: `flex items-start gap-1.5 text-caption font-medium break-words text-danger`,
				children: [x.jsx(d, {
					name: `status.error`,
					"aria-hidden": !0,
					className: `mt-px size-3.5 shrink-0`
				}), x.jsx(`span`, {
					className: `min-w-0`,
					children: i
				})]
			})
		]
	});
}
var k = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, A = `inline-flex min-h-6 items-center rounded-sm text-body font-medium text-accent-text underline underline-offset-2 hover:decoration-2 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-solid data-focus-visible:outline-focus`;
function j({ notice: e }) {
	let t = e?.tone === `danger`, n = e ? x.jsx(i, {
		tone: e.tone,
		title: e.title,
		...e.toneLabel ? { toneLabel: e.toneLabel } : {},
		className: `mb-5`,
		children: e.text
	}) : null;
	return x.jsxs(x.Fragment, { children: [x.jsx(`div`, {
		"aria-live": `assertive`,
		"aria-atomic": `true`,
		children: t ? n : null
	}), x.jsx(`div`, {
		"aria-live": `polite`,
		"aria-atomic": `true`,
		children: t ? null : n
	})] });
}
function o(e) {
	let t = e.currentTarget.dataset.field, n = t ? e.currentTarget.ownerDocument.getElementById(t) : null;
	n && (e.preventDefault(), n.scrollIntoView?.({ block: `center` }), n.focus({ preventScroll: !0 }));
}
function N({ title: e, toneLabel: t, headingLevel: n, items: r, summaryRef: u }) {
	return x.jsx(`div`, {
		ref: u,
		tabIndex: -1,
		className: `rounded-md`,
		children: r.length > 0 ? x.jsx(i, {
			tone: `danger`,
			title: e,
			headingLevel: n,
			...t ? { toneLabel: t } : {},
			className: `mb-5`,
			children: x.jsx(`ul`, {
				className: `mt-1 flex flex-col gap-0.5`,
				children: r.map((e) => x.jsx(`li`, { children: x.jsx(`a`, {
					href: `#${e.id}`,
					"data-field": e.id,
					onClick: o,
					className: `inline-block min-h-6 py-0.5 font-medium text-fg underline underline-offset-2 hover:decoration-2`,
					children: e.message
				}) }, e.id))
			})
		}) : null
	});
}
function P({ fields: e, validate: t, serverErrors: n, isPending: r }) {
	let u = e.some((e) => !!n?.[e]), [a, M] = b.useState(!1), [_, d] = b.useState(() => new Set()), [g, i] = b.useState(+!!u), c = b.useRef(null), f = JSON.stringify(e.map((e) => n?.[e] ?? ``)), [p, m] = b.useState({
		signature: f,
		isPending: r
	});
	if (p.signature !== f || p.isPending !== r) {
		let e = p.signature !== f || !r;
		m({
			signature: f,
			isPending: r
		}), e && d(new Set()), e && u && i((e) => e + 1);
	}
	let h = a ? t() : {}, l = {};
	for (let t of e) {
		let e = h[t] ?? (_.has(t) ? void 0 : n?.[t]);
		e && (l[t] = e);
	}
	return b.useEffect(() => {
		g > 0 && c.current?.focus();
	}, [g]), {
		errors: l,
		touch: b.useCallback((e) => d((t) => t.has(e) ? t : new Set(t).add(e)), []),
		check: b.useCallback(() => {
			M(!0);
			let n = t(), r = e.every((e) => !n[e]);
			return r || i((e) => e + 1), r;
		}, [e, t]),
		summaryRef: c
	};
}
function F({ name: e, label: t, isSelected: n, onChange: r, isDisabled: u = !1 }) {
	return x.jsxs(y, {
		name: e,
		value: `1`,
		isSelected: n,
		onChange: r,
		isDisabled: u,
		className: `group inline-flex min-h-6 cursor-pointer items-center gap-2 py-1 text-body text-fg data-disabled:cursor-not-allowed data-disabled:opacity-50`,
		children: [x.jsx(`span`, {
			"aria-hidden": !0,
			className: `inline-grid size-[1.125rem] shrink-0 place-items-center rounded-sm border border-border-strong bg-input text-accent-fg transition-colors group-data-hovered:border-muted group-data-selected:border-accent group-data-selected:bg-accent group-data-focus-visible:outline-(length:--sk-focus-width) group-data-focus-visible:outline-offset-(--sk-focus-offset) group-data-focus-visible:outline-focus group-data-focus-visible:outline-solid forced-colors:border-[ButtonText] forced-colors:group-data-selected:bg-[Highlight] forced-colors:group-data-selected:text-[HighlightText]`,
			children: x.jsx(d, {
				name: `action.check`,
				className: `size-3.5 opacity-0 group-data-selected:opacity-100`,
				strokeWidth: 3
			})
		}), x.jsx(`span`, {
			className: `min-w-0`,
			children: t
		})]
	});
}
var I = [`email`, `password`];
function L({ labels: e, onSubmit: t, action: n, method: u = `post`, hiddenFields: a, isPending: M = !1, notice: d, fieldErrors: g, forgotHref: i, defaultEmail: c = ``, "aria-label": m, "aria-labelledby": h, summaryHeadingLevel: l = 2, className: s, children: v }) {
	let y = b.useId(), S = b.useMemo(() => ({
		email: `${y}-email`,
		password: `${y}-password`
	}), [y]), [C, w] = b.useState(c), [T, E] = b.useState(``), [D, o] = b.useState(!1), [L, R] = b.useState(!1), z = M || L, { errors: B, touch: V, check: H, summaryRef: U } = P({
		fields: I,
		validate: b.useCallback(() => {
			let t = {}, n = C.trim();
			return n ? k.test(n) || (t.email = e.emailInvalid) : t.email = e.emailRequired, T || (t.password = e.passwordRequired), t;
		}, [
			C,
			T,
			e.emailRequired,
			e.emailInvalid,
			e.passwordRequired
		]),
		serverErrors: g,
		isPending: z
	}), W = b.useCallback((e) => {
		w(e), V(`email`);
	}, [V]), G = b.useCallback((e) => {
		E(e), V(`password`);
	}, [V]), K = b.useCallback((e) => {
		if (z || !H()) {
			e.preventDefault();
			return;
		}
		if (!t) return;
		e.preventDefault();
		let n = t({
			email: C.trim(),
			password: T,
			remember: D
		});
		n instanceof Promise && (R(!0), n.catch(() => void 0).finally(() => R(!1)));
	}, [
		z,
		H,
		t,
		C,
		T,
		D
	]), q = I.flatMap((e) => {
		let t = B[e];
		return t ? [{
			id: S[e],
			message: t
		}] : [];
	});
	return x.jsxs(f, {
		...n === void 0 ? {} : { action: n },
		method: u,
		onSubmit: K,
		validationBehavior: `aria`,
		...m === void 0 ? {} : { "aria-label": m },
		...h === void 0 ? {} : { "aria-labelledby": h },
		"aria-busy": z || void 0,
		className: _(`flex min-w-0 flex-col`, s),
		children: [
			x.jsx(j, { notice: d }),
			x.jsx(N, {
				title: e.errorSummary,
				toneLabel: e.errorWord,
				headingLevel: l,
				items: q,
				summaryRef: U
			}),
			a ? Object.entries(a).map(([e, t]) => x.jsx(`input`, {
				type: `hidden`,
				name: e,
				value: t
			}, e)) : null,
			x.jsxs(`div`, {
				className: `flex flex-col gap-4`,
				children: [
					x.jsx(O, {
						id: S.email,
						name: `email`,
						type: `email`,
						autoComplete: `username`,
						label: e.email,
						value: C,
						onChange: W,
						error: B.email,
						isRequired: !0
					}),
					x.jsx(O, {
						id: S.password,
						name: `password`,
						type: `password`,
						autoComplete: `current-password`,
						label: e.password,
						value: T,
						onChange: G,
						error: B.password,
						isRequired: !0,
						revealLabel: e.showPassword,
						capsLockWarning: e.capsLock
					}),
					e.remember || i && e.forgot ? x.jsxs(`div`, {
						className: `flex flex-wrap items-center justify-between gap-x-4 gap-y-1`,
						children: [e.remember ? x.jsx(F, {
							name: `remember`,
							label: e.remember,
							isSelected: D,
							onChange: o
						}) : x.jsx(`span`, {}), i && e.forgot ? x.jsx(p, {
							href: i,
							className: A,
							children: e.forgot
						}) : null]
					}) : null,
					x.jsx(r, {
						type: `submit`,
						size: `lg`,
						isPending: z,
						...e.pending ? { pendingLabel: e.pending } : {},
						className: `mt-1 w-full`,
						children: e.submit
					}),
					v ? x.jsx(`div`, {
						className: `text-center text-body text-muted`,
						children: v
					}) : null
				]
			})
		]
	});
}
function R(e) {
	let { labels: t, onSubmit: n, action: u, method: a = `post`, hiddenFields: M, isPending: g = !1, notice: i, fieldErrors: c, backHref: m, defaultEmail: h = ``, "aria-label": l, "aria-labelledby": s, summaryHeadingLevel: v = 2, className: y } = e, S = e.step === `reset` ? e : null, C = S?.minLength ?? 8, w = !S?.hideEmail, T = b.useId(), E = b.useMemo(() => ({
		email: `${T}-email`,
		password: `${T}-password`,
		confirmation: `${T}-confirmation`
	}), [T]), [D, o] = b.useState(h), [F, I] = b.useState(``), [L, R] = b.useState(``), [z, B] = b.useState(!1), V = g || z, H = S !== null, U = b.useMemo(() => {
		let e = w ? [`email`] : [];
		return H ? [
			...e,
			`password`,
			`confirmation`
		] : e;
	}, [w, H]), { errors: W, touch: G, check: K, summaryRef: q } = P({
		fields: U,
		validate: b.useCallback(() => {
			let e = {}, n = D.trim();
			if (w && (n ? k.test(n) || (e.email = t.emailInvalid) : e.email = t.emailRequired), S) {
				let t = S.labels;
				F ? F.length < C && (e.password = t.passwordTooShort) : e.password = t.passwordRequired, L ? F && L !== F && (e.confirmation = t.passwordMismatch) : e.confirmation = t.confirmationRequired;
			}
			return e;
		}, [
			D,
			F,
			L,
			w,
			S,
			C,
			t.emailRequired,
			t.emailInvalid
		]),
		serverErrors: c,
		isPending: V
	}), J = b.useCallback((e) => {
		o(e), G(`email`);
	}, [G]), Y = b.useCallback((e) => {
		I(e), G(`password`);
	}, [G]), X = b.useCallback((e) => {
		R(e), G(`confirmation`);
	}, [G]), Z = b.useCallback((e) => {
		if (V || !K()) {
			e.preventDefault();
			return;
		}
		if (!n) return;
		e.preventDefault();
		let t = n(S ? {
			email: D.trim(),
			password: F
		} : { email: D.trim() });
		t instanceof Promise && (B(!0), t.catch(() => void 0).finally(() => B(!1)));
	}, [
		V,
		K,
		n,
		S,
		D,
		F
	]), Q = U.flatMap((e) => {
		let t = W[e];
		return t ? [{
			id: E[e],
			message: t
		}] : [];
	});
	return x.jsxs(f, {
		...u === void 0 ? {} : { action: u },
		method: a,
		onSubmit: Z,
		validationBehavior: `aria`,
		...l === void 0 ? {} : { "aria-label": l },
		...s === void 0 ? {} : { "aria-labelledby": s },
		"aria-busy": V || void 0,
		className: _(`flex min-w-0 flex-col`, y),
		children: [
			x.jsx(j, { notice: i }),
			x.jsx(N, {
				title: t.errorSummary,
				toneLabel: t.errorWord,
				headingLevel: v,
				items: Q,
				summaryRef: q
			}),
			t.intro ? x.jsx(`p`, {
				className: `mb-5 text-body text-muted`,
				children: t.intro
			}) : null,
			M ? Object.entries(M).map(([e, t]) => x.jsx(`input`, {
				type: `hidden`,
				name: e,
				value: t
			}, e)) : null,
			w ? null : x.jsx(`input`, {
				type: `hidden`,
				name: `email`,
				value: D
			}),
			x.jsxs(`div`, {
				className: `flex flex-col gap-4`,
				children: [
					w ? x.jsx(O, {
						id: E.email,
						name: `email`,
						type: `email`,
						autoComplete: S ? `username` : `email`,
						label: t.email,
						value: D,
						onChange: J,
						error: W.email,
						isRequired: !0
					}) : null,
					S ? x.jsxs(x.Fragment, { children: [x.jsx(O, {
						id: E.password,
						name: `password`,
						type: `password`,
						autoComplete: `new-password`,
						label: S.labels.password,
						description: S.labels.passwordHint,
						value: F,
						onChange: Y,
						error: W.password,
						isRequired: !0,
						revealLabel: S.labels.showPassword,
						capsLockWarning: S.labels.capsLock
					}), x.jsx(O, {
						id: E.confirmation,
						name: `password_confirmation`,
						type: `password`,
						autoComplete: `new-password`,
						label: S.labels.confirmation,
						value: L,
						onChange: X,
						error: W.confirmation,
						isRequired: !0,
						revealLabel: S.labels.showPassword,
						capsLockWarning: S.labels.capsLock
					})] }) : null,
					x.jsx(r, {
						type: `submit`,
						size: `lg`,
						isPending: V,
						...t.pending ? { pendingLabel: t.pending } : {},
						className: `mt-1 w-full`,
						children: t.submit
					}),
					m && t.back ? x.jsxs(p, {
						href: m,
						className: _(A, `gap-1.5 self-center`),
						children: [x.jsx(d, {
							name: `arrow.left`,
							"aria-hidden": !0,
							className: `size-4 shrink-0`
						}), t.back]
					}) : null
				]
			})
		]
	});
}
var z = e({ default: () => Q }), B = {
	email: `Email`,
	password: `Password`,
	submit: `Sign in`,
	pending: `Signing in`,
	remember: `Keep me signed in`,
	forgot: `Forgot your password?`,
	showPassword: `Show password`,
	capsLock: `Caps Lock is on.`,
	emailRequired: `Enter your email address.`,
	emailInvalid: `Enter an email address like name@example.com.`,
	passwordRequired: `Enter your password.`,
	errorSummary: `Check the form`,
	errorWord: `Error`
}, V = {
	email: `Email`,
	submit: `Send reset link`,
	pending: `Sending`,
	intro: `Enter the address you sign in with and we will email you a link to choose a new password.`,
	back: `Back to sign in`,
	emailRequired: `Enter your email address.`,
	emailInvalid: `Enter an email address like name@example.com.`,
	errorSummary: `Check the form`,
	errorWord: `Error`
}, H = {
	...V,
	submit: `Save new password`,
	pending: `Saving`,
	intro: void 0,
	password: `New password`,
	confirmation: `Repeat new password`,
	passwordHint: `At least 12 characters. A short sentence is easy to remember.`,
	showPassword: `Show password`,
	capsLock: `Caps Lock is on.`,
	passwordRequired: `Choose a new password.`,
	passwordTooShort: `Use at least 12 characters.`,
	confirmationRequired: `Repeat the new password.`,
	passwordMismatch: `The two passwords do not match.`
}, U = (e) => new Promise((t) => setTimeout(t, e));
function W() {
	return x.jsxs(x.Fragment, { children: [x.jsx(a, {
		kind: `tracker`,
		size: 48
	}), x.jsxs(`p`, {
		className: `text-title font-semibold`,
		children: [`Skribly `, x.jsx(`span`, {
			className: `text-accent-text`,
			children: `Tracker`
		})]
	})] });
}
function G() {
	let [e, t] = b.useState();
	return {
		notice: e,
		submit: async ({ password: e }) => {
			t(void 0), await U(900), t(e === `skribly` ? {
				tone: `ok`,
				title: `Signed in`,
				text: `Taking you to your projects.`,
				toneLabel: `Success`
			} : {
				tone: `danger`,
				title: `Sign in failed`,
				text: `The email or password is wrong. The demo password is skribly.`,
				toneLabel: `Error`
			});
		}
	};
}
function K() {
	let e = b.useId(), { notice: t, submit: n } = G();
	return x.jsx(C, {
		as: `div`,
		fullHeight: !1,
		headingLevel: 4,
		titleId: e,
		title: `Sign in`,
		description: `Use the account your team invited you with.`,
		brand: x.jsx(W, {}),
		footer: x.jsxs(x.Fragment, { children: [x.jsx(`a`, {
			href: `#language`,
			className: `inline-flex min-h-6 items-center underline underline-offset-2`,
			children: `Polski`
		}), x.jsx(`span`, { children: `© Skribly` })] }),
		className: `rounded-lg`,
		children: x.jsx(L, {
			labels: B,
			"aria-labelledby": e,
			summaryHeadingLevel: 5,
			forgotHref: `#forgot`,
			onSubmit: n,
			...t ? { notice: t } : {}
		})
	});
}
function q() {
	let { notice: e, submit: t } = G();
	return x.jsx(`div`, {
		className: `max-w-sm`,
		children: x.jsxs(L, {
			labels: B,
			"aria-label": `Sign in`,
			summaryHeadingLevel: 4,
			forgotHref: `#forgot`,
			onSubmit: t,
			...e ? { notice: e } : {},
			children: [`No account yet? `, x.jsx(`a`, {
				href: `#invite`,
				className: `font-medium text-accent-text underline underline-offset-2`,
				children: `Ask for an invite`
			})]
		})
	});
}
function J() {
	let [e, t] = b.useState();
	return x.jsx(`div`, {
		className: `max-w-sm`,
		children: x.jsx(R, {
			step: `request`,
			labels: V,
			"aria-label": `Reset password`,
			summaryHeadingLevel: 4,
			backHref: `#login`,
			onSubmit: async () => {
				t(void 0), await U(900), t({
					tone: `ok`,
					title: `Check your inbox`,
					text: `If an account uses that address, a link is on its way. It works for 60 minutes.`,
					toneLabel: `Success`
				});
			},
			...e ? { notice: e } : {}
		})
	});
}
function Y() {
	let [e, t] = b.useState({
		tone: `warn`,
		title: `This link expires in 10 minutes`,
		toneLabel: `Warning`
	});
	return x.jsx(`div`, {
		className: `max-w-sm`,
		children: x.jsx(R, {
			step: `reset`,
			labels: H,
			minLength: 12,
			defaultEmail: `ada@example.com`,
			"aria-label": `Choose a new password`,
			summaryHeadingLevel: 4,
			backHref: `#login`,
			onSubmit: async () => {
				await U(900), t({
					tone: `ok`,
					title: `Password changed`,
					text: `Sign in with your new password.`,
					toneLabel: `Success`
				});
			},
			notice: e
		})
	});
}
function X() {
	return x.jsx(w, {
		as: `div`,
		fullHeight: !1,
		headingLevel: 4,
		code: 404,
		codeLabel: `Error`,
		title: `Page not found`,
		description: `The address may be mistyped, or the page has moved. Your work is safe.`,
		brand: x.jsx(a, {
			size: 28,
			label: `Skribly`
		}),
		actions: x.jsxs(x.Fragment, { children: [x.jsx(u, {
			href: `#home`,
			variant: `primary`,
			children: `Go to the start page`
		}), x.jsx(u, {
			href: `#help`,
			variant: `outline`,
			children: `Get help`
		})] }),
		className: `rounded-lg`,
		children: x.jsxs(`div`, {
			lang: `pl`,
			children: [x.jsx(`p`, {
				className: `font-medium text-fg`,
				children: `Nie znaleziono strony`
			}), x.jsx(`p`, { children: x.jsx(`a`, {
				href: `#pl`,
				className: `inline-flex min-h-6 items-center underline underline-offset-2`,
				children: `Wróć na stronę główną`
			}) })]
		})
	});
}
function Z() {
	return x.jsx(w, {
		as: `div`,
		fullHeight: !1,
		headingLevel: 4,
		code: 503,
		codeLabel: `Error`,
		title: `Back in a few minutes`,
		description: `We are updating the service. Nothing you saved is lost; try again shortly.`,
		actions: x.jsxs(x.Fragment, { children: [x.jsx(r, {
			variant: `primary`,
			children: `Try again`
		}), x.jsx(u, {
			href: `#status`,
			variant: `outline`,
			children: `Service status`
		})] }),
		className: `rounded-lg`,
		children: x.jsxs(`p`, {
			className: `text-caption`,
			children: [`Request id: `, x.jsx(`code`, {
				className: `break-all`,
				children: `a1f9-22c0-7e41`
			})]
		})
	});
}
var Q = {
	title: `Pages`,
	status: `stable`,
	description: `Whole screens for signing in, resetting a password and reporting an error. They reflow from 320px up, keep every message as a tone, an icon and a word, and are built to WCAG 2.2 AA as a target.`,
	pl: {
		title: `Strony`,
		description: `Całe ekrany do logowania, resetowania hasła i zgłaszania błędu. Układają się od 320 px, każdy komunikat mają jako ton, ikonę i słowo, a budowane są z celem WCAG 2.2 AA.`
	},
	demos: [
		{
			name: `AuthLayout`,
			components: [`AuthLayout`],
			description: `The frame of the sign in and password reset screens: a brand on top, one card with the page heading, and room for a language switch underneath. Use it for any short task a reader does before entering an app.`,
			usage: `<AuthLayout id="content" title="Sign in" brand={<Logo kind="tracker" />} titleId="auth-title">
  <LoginForm labels={labels} aria-labelledby="auth-title" onSubmit={signIn} />
</AuthLayout>`,
			accessibility: `Renders the main landmark, named by its heading, so it works as a skip link target. The card grows with its content and the page scrolls instead of clipping, at 200% zoom and at 320px width alike.`,
			pl: {
				description: `Rama ekranów logowania i resetowania hasła: marka na górze, jedna karta z nagłówkiem strony i miejsce na przełącznik języka pod spodem. Użyj jej do każdego krótkiego zadania, które czytelnik wykonuje przed wejściem do aplikacji.`,
				accessibility: `Renderuje landmark main nazwany swoim nagłówkiem, więc działa jako cel linku pomijającego. Karta rośnie razem z zawartością, a strona się przewija zamiast ucinać treść, zarówno przy powiększeniu 200%, jak i przy szerokości 320 px.`
			},
			render: () => x.jsx(K, {})
		},
		{
			name: `LoginForm`,
			components: [`LoginForm`],
			description: `Email and password sign in with remember me, a password reset link and a show password button. Checks run in the browser first; the server adds field errors and a notice. Try any password, then "skribly".`,
			usage: `<LoginForm
  labels={labels}
  forgotHref="/forgot-password"
  onSubmit={async (values) => {
    const result = await signIn(values)
    if (!result.ok) setNotice({ tone: 'danger', title: 'Sign in failed', toneLabel: 'Error' })
  }}
  notice={notice}
/>`,
			accessibility: `A failed submit puts focus on an error summary whose links move focus to each field. Every field error is tied to its input with aria-describedby and aria-invalid and clears as soon as the field is fixed. A failed sign in is read at once from an assertive region; other notices wait their turn. The submit button stays focused while pending and its spinner is named. Caps Lock is reported politely, and the show password button keeps one name with a pressed state.`,
			pl: {
				description: `Logowanie e-mailem i hasłem z opcją zapamiętania, linkiem do resetu hasła i przyciskiem pokazującym hasło. Najpierw sprawdzenia działają w przeglądarce; serwer dodaje błędy pól i komunikat. Wpisz dowolne hasło, a potem „skribly”.`,
				accessibility: `Nieudane wysłanie ustawia fokus na podsumowaniu błędów, którego linki przenoszą fokus do każdego pola. Każdy błąd pola jest powiązany z jego polem przez aria-describedby i aria-invalid i znika, gdy tylko pole zostanie poprawione. Nieudane logowanie jest odczytywane od razu z regionu typu assertive; inne komunikaty czekają na swoją kolej. Przycisk wysyłania zachowuje fokus w trakcie oczekiwania, a jego wskaźnik ładowania ma nazwę. Caps Lock jest zgłaszany w trybie polite, a przycisk pokazujący hasło ma jedną nazwę i stan wciśnięcia.`
			},
			render: () => x.jsx(q, {})
		},
		{
			name: `PasswordResetForm: request a link`,
			components: [`PasswordResetForm`],
			description: `The first step of a reset: the reader asks for a link by email. Say that a link is on its way whether or not the address has an account.`,
			usage: `<PasswordResetForm step="request" labels={labels} backHref="/login" onSubmit={sendLink} notice={notice} />`,
			accessibility: `The same summary, field errors and live notices as LoginForm. The back link is underlined and has a 24px target. The address field uses autocomplete="email".`,
			pl: {
				description: `Pierwszy krok resetu: użytkownik prosi o link e-mailem. Napisz, że link jest w drodze, niezależnie od tego, czy adres ma konto.`,
				accessibility: `To samo podsumowanie, te same błędy pól i komunikaty na żywo co w LoginForm. Link powrotu jest podkreślony i ma rozmiar celu 24 px. Pole adresu używa autocomplete="email".`
			},
			render: () => x.jsx(J, {})
		},
		{
			name: `PasswordResetForm: choose a new password`,
			components: [`PasswordResetForm`],
			description: `The second step, opened from the emailed link: a new password typed twice. Pass the token in hiddenFields, and hideEmail when the link already names the account.`,
			usage: `<PasswordResetForm
  step="reset"
  labels={labels}
  minLength={12}
  defaultEmail={email}
  hiddenFields={{ token }}
  onSubmit={savePassword}
/>`,
			accessibility: `The password rules sit under the field as its description, so they are read before typing. Both fields use autocomplete="new-password", so password managers suggest a strong one. A warning that the link expires is a tone, an icon and a word.`,
			pl: {
				description: `Drugi krok, otwierany z linku z e-maila: nowe hasło wpisane dwa razy. Przekaż token w hiddenFields oraz hideEmail, gdy link już wskazuje konto.`,
				accessibility: `Zasady hasła stoją pod polem jako jego opis, więc są odczytywane przed wpisywaniem. Oba pola używają autocomplete="new-password", dzięki czemu menedżery haseł podpowiadają mocne hasło. Ostrzeżenie, że link wygasa, to ton, ikona i słowo.`
			},
			render: () => x.jsx(Y, {})
		},
		{
			name: `ErrorPage`,
			components: [`ErrorPage`],
			description: `A full page for 404, 403, 500 and 503: what happened in plain words and the ways out. Children add a second language, a request id or a search box.`,
			usage: `<ErrorPage
  code={404}
  codeLabel="Error"
  title="Page not found"
  description="The address may be mistyped."
  actions={<LinkButton href="/" variant="primary">Go to the start page</LinkButton>}
/>`,
			accessibility: `The large number is decoration; the heading reads "Error 404. Page not found". Text in another language carries its lang attribute. In a single page app, focusOnMount moves focus to the heading so screen readers hear the error. The actions stack full width on a phone.`,
			pl: {
				description: `Pełna strona dla błędów 404, 403, 500 i 503: co się stało prostymi słowami oraz wyjścia z sytuacji. Children dodają drugi język, identyfikator żądania albo pole wyszukiwania.`,
				accessibility: `Duża liczba jest dekoracją; nagłówek brzmi „Error 404. Page not found”. Tekst w innym języku ma atrybut lang. W aplikacji jednostronicowej focusOnMount przenosi fokus na nagłówek, aby czytniki ekranu odczytały błąd. Akcje układają się na telefonie w pełnej szerokości.`
			},
			render: () => x.jsx(X, {})
		},
		{
			name: `ErrorPage: service unavailable`,
			components: [`ErrorPage`],
			description: `The same page for a server error, with a retry button and a request id to quote to support.`,
			usage: `<ErrorPage code={503} codeLabel="Error" title="Back in a few minutes" actions={<Button onPress={retry}>Try again</Button>}>
  <p>Request id: <code>{requestId}</code></p>
</ErrorPage>`,
			accessibility: `Retry is a real button and keeps focus; the request id wraps instead of widening the page at 320px.`,
			pl: {
				description: `Ta sama strona dla błędu serwera, z przyciskiem ponowienia i identyfikatorem żądania do podania pomocy technicznej.`,
				accessibility: `Ponów jest prawdziwym przyciskiem i zachowuje fokus; identyfikator żądania się zawija, zamiast poszerzać stronę przy 320 px.`
			},
			render: () => x.jsx(Z, {})
		}
	]
};
export { z as t };
