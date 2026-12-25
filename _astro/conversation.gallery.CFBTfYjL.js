import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { M, _ as o, d as i, f as n, g as r, y } from "./useOverflow.B66oVrUV.js";
import { n as c } from "./react-dom.D67QX-DD.js";
import { n as l, r as u, t as d } from "./OutputBox.CIqen3Ul.js";
import { n as f, r as p, t as m } from "./TagGroup.D6XhNvkb.js";
import { n as h } from "./useFormReset.6gptUsZy.js";
import { t as g } from "./FileTrigger.Cpq3KqZx.js";
import { t as _ } from "./Text.h36NFjvb.js";
import { n as v, t as s } from "./TextField.BqOBg4tw.js";
import { t as b, x } from "./useDrop.rI9qI3Ty.js";
import { n as S, t as C } from "./Disclosure.d2eCMdHp.js";
var w = t(c(), 1), T = r(), E = {
	ok: n(`status.ok`),
	info: n(`status.info`),
	warn: n(`status.warning`),
	danger: n(`status.error`)
}, D = {
	ok: `text-ok`,
	info: `text-info`,
	warn: `text-warn`,
	danger: `text-danger`,
	pending: `text-muted`
};
function O({ tone: e, size: t = 14, className: n }) {
	if (e === `pending`) return T.jsx(i, {
		name: `status.loading`,
		size: t,
		"aria-hidden": !0,
		className: o(`shrink-0 motion-safe:animate-spin`, n)
	});
	let r = E[e];
	return T.jsx(r, {
		size: t,
		"aria-hidden": !0,
		className: o(`shrink-0`, n)
	});
}
function k({ status: e, className: t }) {
	return T.jsxs(`span`, {
		className: o(`inline-flex items-center gap-1.5 text-caption font-medium`, D[e.tone], t),
		children: [T.jsx(O, {
			tone: e.tone,
			size: 13
		}), T.jsx(`span`, { children: e.label })]
	});
}
var A = {
	pending: `border-border bg-sunken`,
	ok: `border-ok bg-ok-soft`,
	info: `border-info bg-info-soft`,
	warn: `border-warn bg-warn-soft`,
	danger: `border-danger bg-danger-soft`
};
function j({ items: e, label: t, showLabel: n = !1, onRemove: r, removeLabel: c, onOpen: l, className: u }) {
	let d = w.useCallback((e) => r?.([...e].map(String)), [r]), h = w.useCallback((e) => l?.(String(e)), [l]);
	return e.length === 0 ? null : T.jsxs(f, {
		...r === void 0 ? {} : { onRemove: d },
		...l === void 0 ? {} : { onAction: h },
		...n ? {} : { "aria-label": t },
		className: o(`flex min-w-0 flex-col gap-1`, u),
		children: [n ? T.jsx(M, {
			className: `text-caption font-medium text-fg`,
			children: t
		}) : null, T.jsx(p, {
			items: e,
			className: `flex min-w-0 flex-wrap gap-1.5`,
			children: (e) => T.jsxs(m, {
				id: e.id,
				textValue: [
					e.name,
					e.detail,
					e.status?.label
				].filter(Boolean).join(`, `),
				className: o(`inline-flex h-control-sm max-w-full min-w-0 cursor-default items-center gap-1.5 rounded-full border ps-2.5 text-caption text-fg transition-colors data-hovered:bg-hover`, e.status ? A[e.status.tone] : `border-border bg-surface`, r === void 0 ? `pe-2.5` : `pe-0.5`, l !== void 0 && `cursor-pointer`),
				children: [
					e.status === void 0 ? T.jsx(i, {
						name: `action.attach`,
						size: 13,
						"aria-hidden": !0,
						className: `shrink-0 text-muted`
					}) : T.jsx(O, {
						tone: e.status.tone,
						size: 13,
						className: D[e.status.tone]
					}),
					T.jsx(`span`, {
						title: e.name,
						className: `max-w-[min(16rem,60vw)] min-w-0 truncate font-medium`,
						children: e.name
					}),
					e.detail === void 0 ? null : T.jsx(`span`, {
						className: `shrink-0 text-muted`,
						children: e.detail
					}),
					e.status === void 0 ? null : T.jsx(`span`, {
						className: o(`shrink-0 font-medium`, D[e.status.tone]),
						children: e.status.label
					}),
					r === void 0 ? null : T.jsx(y, {
						slot: `remove`,
						"aria-label": c ?? ``,
						className: `inline-flex size-6 shrink-0 items-center justify-center rounded-full text-muted transition-colors data-hovered:bg-selected data-hovered:text-fg data-pressed:bg-selected`,
						children: T.jsx(i, {
							name: `action.close`,
							size: 13,
							"aria-hidden": !0
						})
					})
				]
			})
		})]
	});
}
var a = `inline-flex h-control-md items-center justify-center gap-2 rounded-md px-3 text-body font-medium transition-colors data-disabled:cursor-not-allowed data-disabled:opacity-50`;
function N({ label: e, writeLabel: t, previewLabel: n, emptyPreview: r, submitLabel: M, description: c, placeholder: u, requiredMessage: d, onSubmit: f, successMessage: p, failedMessage: m, onCancel: h, cancelLabel: g, defaultValue: _ = ``, rows: v = 4, headingOffset: s = 2, isDisabled: b = !1, className: x }) {
	let [S, C] = w.useState(_), [E, D] = w.useState(`write`), [O, k] = w.useState(!1), [A, j] = w.useState(`idle`), N = w.useRef(null), P = A === `busy`, F = w.useCallback((e) => {
		C(e), k(!1), j((e) => e === `busy` ? e : `idle`);
	}, []), I = w.useCallback(async () => {
		if (P || b) return;
		let e = S.trim();
		if (e === ``) k(!0), D(`write`), requestAnimationFrame(() => N.current?.focus());
		else {
			j(`busy`);
			try {
				await f(e), C(``), D(`write`), j(`posted`);
			} catch {
				j(`failed`);
			}
		}
	}, [
		P,
		b,
		f,
		S
	]), L = w.useCallback((e) => {
		e.preventDefault(), I();
	}, [I]), R = w.useCallback((e) => {
		e.key === `Enter` && (e.ctrlKey || e.metaKey) && (e.preventDefault(), I());
	}, [I]);
	return T.jsxs(`form`, {
		onSubmit: L,
		noValidate: !0,
		className: o(`flex min-w-0 flex-col gap-3`, x),
		children: [
			T.jsx(l, {
				label: e,
				writeLabel: t,
				previewLabel: n,
				emptyPreview: r,
				value: S,
				onChange: F,
				tab: E,
				onTabChange: D,
				rows: v,
				headingOffset: s,
				onKeyDown: R,
				textAreaRef: N,
				isRequired: !0,
				isInvalid: O,
				errorMessage: d,
				isDisabled: b,
				isReadOnly: P,
				...c === void 0 ? {} : { description: c },
				...u === void 0 ? {} : { placeholder: u }
			}),
			T.jsx(`output`, {
				className: A === `posted` && p !== void 0 ? `flex items-start gap-1.5 text-caption font-medium text-ok` : `sr-only`,
				children: A === `posted` && p !== void 0 ? T.jsxs(T.Fragment, { children: [T.jsx(i, {
					name: `status.ok`,
					size: 14,
					"aria-hidden": !0,
					className: `mt-px shrink-0`
				}), T.jsx(`span`, { children: p })] }) : null
			}),
			T.jsx(`div`, {
				role: `alert`,
				className: A === `failed` ? `flex items-start gap-2 rounded-md border border-danger bg-danger-soft px-3 py-2 text-caption font-medium text-danger` : `sr-only`,
				children: A === `failed` ? T.jsxs(T.Fragment, { children: [T.jsx(i, {
					name: `status.error`,
					size: 14,
					"aria-hidden": !0,
					className: `mt-px shrink-0`
				}), T.jsx(`span`, { children: m })] }) : null
			}),
			T.jsxs(`div`, {
				className: `flex flex-wrap items-center justify-end gap-2`,
				children: [h !== void 0 && g !== void 0 ? T.jsx(y, {
					onPress: h,
					isDisabled: P,
					className: o(a, `border border-border-strong bg-surface text-fg data-hovered:bg-hover data-pressed:bg-selected`),
					children: g
				}) : null, T.jsxs(y, {
					type: `submit`,
					isDisabled: b,
					isPending: P,
					className: o(a, `border border-transparent bg-accent text-accent-fg data-hovered:bg-accent-strong data-pending:cursor-wait`),
					children: [P ? T.jsx(i, {
						name: `status.loading`,
						size: 15,
						"aria-hidden": !0,
						className: `motion-safe:animate-spin`
					}) : T.jsx(i, {
						name: `action.send`,
						size: 15,
						"aria-hidden": !0
					}), M]
				})]
			})
		]
	});
}
function P({ author: e, avatar: t, authorBadge: n, time: r, timeLabel: i, timeTitle: M, editedLabel: y, children: c, actions: l, status: u, className: d, ...f }) {
	let p = w.useId();
	return T.jsxs(`article`, {
		...f,
		"aria-labelledby": p,
		className: o(`flex min-w-0 scroll-mt-20 gap-3 rounded-lg border border-transparent px-2 py-3 sm:px-3 target:border-accent target:bg-accent-soft`, d),
		children: [T.jsx(`span`, {
			"aria-hidden": !0,
			className: `inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-sunken text-caption font-semibold text-fg`,
			children: t ?? function(e) {
				let t = e.trim().split(/\s+/).filter(Boolean);
				return ((t[0]?.[0] ?? ``) + (t.length > 1 ? t.at(-1)?.[0] ?? `` : ``)).toUpperCase();
			}(e)
		}), T.jsxs(`div`, {
			className: `min-w-0 flex-1`,
			children: [
				T.jsxs(`header`, {
					className: `flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5`,
					children: [
						T.jsx(`span`, {
							id: p,
							className: `min-w-0 truncate text-body font-semibold text-fg`,
							children: e
						}),
						n === void 0 ? null : T.jsx(`span`, {
							className: `rounded-full border border-border px-1.5 text-label font-medium text-muted`,
							children: n
						}),
						i === void 0 ? null : r === void 0 ? T.jsx(`span`, {
							className: `text-caption text-muted`,
							children: i
						}) : T.jsx(`time`, {
							dateTime: r,
							...M === void 0 ? {} : { title: M },
							className: `text-caption text-muted`,
							children: i
						}),
						y === void 0 ? null : T.jsx(`span`, {
							className: `text-caption text-muted`,
							children: `· ${y}`
						}),
						l === void 0 ? null : T.jsx(`div`, {
							className: `ms-auto flex shrink-0 items-center gap-0.5`,
							children: l
						})
					]
				}),
				T.jsx(`div`, {
					className: `mt-1 min-w-0 text-body text-fg [overflow-wrap:anywhere]`,
					children: c
				}),
				u === void 0 ? null : u.tone === `danger` ? T.jsx(`p`, {
					role: `alert`,
					className: `mt-1.5`,
					children: T.jsx(k, { status: u })
				}) : T.jsx(`p`, {
					className: `mt-1.5`,
					children: T.jsx(k, { status: u })
				})
			]
		})]
	});
}
var F = `inline-flex size-control-sm shrink-0 items-center justify-center rounded-md text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50`;
function I({ label: e, showLabel: t = !1, placeholder: n, value: r, defaultValue: c = ``, onChange: l, onSubmit: u, sendLabel: d, hint: f, isInvalid: p = !1, errorMessage: m, isDisabled: S = !1, isBusy: C = !1, stop: E, attach: D, attachments: O, allowEmpty: k = !1, submitOnEnter: A = !0, tools: j, footer: a, rows: N = 2, maxRows: P = 10, className: I }) {
	let [L, R] = function(e, t, n) {
		let [r, i] = w.useState(t), M = e !== void 0;
		return [M ? e : r, w.useCallback((e) => {
			M || i(e), n?.(e);
		}, [M, n])];
	}(r, c, l), z = w.useRef(null), B = w.useRef(null), V = !S && !C && (k || L.trim() !== ``), H = w.useCallback(() => {
		V && (u(L.trim()), r === void 0 && R(``));
	}, [
		V,
		u,
		R,
		L,
		r
	]), U = w.useCallback((e) => {
		e.preventDefault(), H();
	}, [H]), W = w.useCallback((e) => {
		if (e.key !== `Enter` || e.nativeEvent.isComposing) return;
		let t = e.ctrlKey || e.metaKey;
		(A ? !e.shiftKey && !e.altKey : t) && (e.preventDefault(), H());
	}, [H, A]), G = w.useCallback((e) => {
		let t = e.filter((e) => function(e, t) {
			return !t || t.length === 0 || t.some((t) => t.endsWith(`/*`) ? e.type.startsWith(t.slice(0, -1)) : e.type === t);
		}(e, D?.acceptedFileTypes));
		t.length > 0 && D?.onFiles(t);
	}, [D]), K = w.useCallback((e) => {
		let t = [...e.clipboardData.files];
		D && t.length !== 0 && (e.preventDefault(), G(t));
	}, [G, D]), q = w.useCallback((e) => G(e ? [...e] : []), [G]), J = w.useCallback(async (e) => {
		let t = await Promise.all(e.items.filter(x).map((e) => e.getFile()));
		G(t);
	}, [G]), Y = w.useCallback((e) => void J(e), [J]), X = w.useCallback(() => `copy`, []), { dropProps: Z, isDropTarget: Q } = b({
		ref: B,
		onDrop: Y,
		getDropOperation: X,
		isDisabled: !D || S
	});
	w.useLayoutEffect(() => {
		let e = z.current;
		!e || typeof CSS < `u` && CSS.supports?.(`field-sizing`, `content`) || (e.style.height = `auto`, L !== `` && (e.style.height = `${e.scrollHeight}px`));
	}, [L]);
	let $ = w.useMemo(() => ({
		minHeight: `calc(${N * 1.5}em + 0.5rem)`,
		maxHeight: `calc(${P * 1.5}em + 0.5rem)`
	}), [N, P]);
	return T.jsxs(`form`, {
		onSubmit: U,
		className: o(`flex min-w-0 flex-col gap-1`, I),
		children: [T.jsxs(s, {
			value: L,
			onChange: R,
			isDisabled: S,
			isInvalid: p,
			validationBehavior: `aria`,
			className: `flex min-w-0 flex-col gap-1`,
			children: [
				T.jsx(M, {
					className: t ? `text-caption font-medium text-fg` : `sr-only`,
					children: e
				}),
				T.jsxs(`div`, {
					ref: B,
					...Z,
					className: o(`relative flex min-w-0 flex-col gap-1.5 rounded-lg border bg-input p-1.5 transition-colors`, p ? `border-danger` : `border-border-strong`, S && `opacity-60`),
					children: [
						O === void 0 ? null : T.jsx(`div`, {
							className: `px-1 pt-0.5`,
							children: O
						}),
						T.jsx(v, {
							ref: z,
							rows: N,
							onKeyDown: W,
							onPaste: K,
							...n === void 0 ? {} : { placeholder: n },
							style: $,
							className: `block w-full resize-none rounded-md bg-transparent px-1.5 py-1 text-body leading-normal text-fg [field-sizing:content] placeholder:text-muted data-disabled:cursor-not-allowed`
						}),
						T.jsxs(`div`, {
							className: `flex min-w-0 flex-wrap items-center gap-0.5`,
							children: [
								D === void 0 ? null : T.jsx(g, {
									onSelect: q,
									allowsMultiple: !0,
									...D.acceptedFileTypes === void 0 ? {} : { acceptedFileTypes: D.acceptedFileTypes },
									children: T.jsx(y, {
										"aria-label": D.label,
										isDisabled: S,
										className: F,
										children: T.jsx(i, {
											name: `action.attach`,
											size: 15,
											"aria-hidden": !0
										})
									})
								}),
								j,
								T.jsx(`span`, { className: `grow` }),
								C && E !== void 0 ? T.jsxs(y, {
									onPress: E.onStop,
									className: `inline-flex h-control-sm shrink-0 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-2.5 text-caption font-medium text-fg transition-colors data-hovered:bg-hover data-pressed:bg-selected`,
									children: [T.jsx(i, {
										name: `status.unchecked`,
										size: 12,
										"aria-hidden": !0,
										className: `fill-current`
									}), E.label]
								}) : T.jsx(y, {
									type: `submit`,
									"aria-label": d,
									isDisabled: !V,
									className: `inline-flex size-control-sm shrink-0 items-center justify-center rounded-md border border-transparent bg-accent text-accent-fg transition-colors data-hovered:bg-accent-strong data-disabled:cursor-not-allowed data-disabled:opacity-50`,
									children: T.jsx(i, {
										name: `action.send`,
										size: 15,
										"aria-hidden": !0
									})
								})
							]
						}),
						Q && D !== void 0 ? T.jsx(`div`, {
							className: `absolute inset-0 flex items-center justify-center rounded-lg border-2 border-dashed border-accent bg-accent-soft text-body font-medium text-accent-text`,
							children: D.dropLabel
						}) : null
					]
				}),
				f === void 0 ? null : T.jsx(_, {
					slot: `description`,
					className: `text-caption text-muted`,
					children: f
				}),
				T.jsx(h, {
					className: `flex items-start gap-1.5 text-caption font-medium text-danger`,
					children: m === void 0 ? void 0 : T.jsxs(T.Fragment, { children: [T.jsx(i, {
						name: `status.error`,
						size: 14,
						"aria-hidden": !0,
						className: `mt-px shrink-0`
					}), T.jsx(`span`, { children: m })] })
				})
			]
		}), a === void 0 ? null : T.jsx(`div`, {
			className: `flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 px-1 text-caption text-muted tabular-nums`,
			children: a
		})]
	});
}
var L = {
	me: {
		row: `self-end items-end`,
		bubble: `rounded-ee-sm bg-accent text-accent-fg`
	},
	other: {
		row: `self-start items-start`,
		bubble: `rounded-es-sm border-border bg-surface text-fg`
	}
}, R = `size-1.5 rounded-full bg-current motion-safe:animate-pulse forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none`;
function z({ from: e, author: t, hideAuthor: n = !1, time: r, timeLabel: i, children: M, isPending: c = !1, pendingLabel: l, status: u, onRetry: d, retryLabel: f, actions: p, className: m, ...h }) {
	let g = w.useId(), _ = w.useId(), v = L[e], s = typeof M == `string`, b = c && (M == null || M === ``);
	return T.jsxs(`article`, {
		...h,
		"aria-labelledby": i === void 0 ? g : `${g} ${_}`,
		className: o(`flex max-w-[min(88%,42rem)] min-w-0 flex-col gap-1`, v.row, m),
		children: [
			T.jsxs(`header`, {
				className: o(`flex flex-wrap items-baseline gap-x-2 px-1 text-caption text-muted`, n && `sr-only`),
				children: [T.jsx(`span`, {
					id: g,
					className: `font-medium text-fg`,
					children: t
				}), i === void 0 ? null : r === void 0 ? T.jsx(`span`, {
					id: _,
					children: i
				}) : T.jsx(`time`, {
					id: _,
					dateTime: r,
					children: i
				})]
			}),
			T.jsx(`div`, {
				className: o(`max-w-full min-w-0 rounded-xl border border-transparent px-3 py-2 text-body leading-normal [overflow-wrap:anywhere]`, v.bubble, s && `whitespace-pre-wrap`, u?.tone === `danger` && `border-danger`),
				children: b ? T.jsxs(`span`, {
					"data-pending": ``,
					className: `inline-flex items-center gap-1 py-1`,
					children: [
						T.jsx(`span`, {
							"aria-hidden": !0,
							className: R
						}),
						T.jsx(`span`, {
							"aria-hidden": !0,
							className: o(R, `[animation-delay:200ms]`)
						}),
						T.jsx(`span`, {
							"aria-hidden": !0,
							className: o(R, `[animation-delay:400ms]`)
						}),
						T.jsx(`span`, {
							className: `sr-only`,
							children: l
						})
					]
				}) : M
			}),
			u === void 0 && p === void 0 ? null : T.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-x-2 gap-y-1 px-1`,
				children: [
					u === void 0 ? null : u.tone === `danger` ? T.jsx(`span`, {
						role: `alert`,
						children: T.jsx(k, { status: u })
					}) : T.jsx(k, { status: u }),
					u !== void 0 && d !== void 0 && f !== void 0 ? T.jsx(y, {
						onPress: d,
						className: `inline-flex h-6 items-center rounded-sm px-1.5 text-caption font-medium text-accent-text underline underline-offset-2 data-hovered:bg-hover`,
						children: f
					}) : null,
					p
				]
			})
		]
	});
}
var B = 48;
function V({ label: e, children: t, emptyState: n, isBusy: r = !1, busyLabel: M, jumpLabel: c, className: l, ...u }) {
	let d = w.useRef(null), f = w.useRef(!0), [p, m] = w.useState(!1), h = w.Children.toArray(t).length === 0, g = w.useCallback(() => {
		let e = d.current;
		e && (e.scrollTop = e.scrollHeight);
	}, []), _ = w.useCallback(() => {
		let e = d.current;
		e && (f.current = e.scrollHeight - e.scrollTop - e.clientHeight < B, m(!f.current));
	}, []);
	w.useEffect(() => {
		let e = d.current;
		if (!e) return;
		g();
		let t = new MutationObserver(() => {
			f.current ? g() : m(!0);
		});
		return t.observe(e, {
			childList: !0,
			subtree: !0,
			characterData: !0
		}), () => t.disconnect();
	}, [g]);
	let v = w.useCallback(() => {
		f.current = !0, g(), m(!1), d.current?.focus({ preventScroll: !0 });
	}, [g]);
	return T.jsxs(`div`, {
		...u,
		className: o(`relative flex min-h-0 min-w-0 flex-col`, l),
		children: [
			T.jsx(`div`, {
				ref: d,
				...function(e, t) {
					return {
						role: `log`,
						"aria-label": e,
						"aria-busy": t || void 0,
						tabIndex: 0
					};
				}(e, r),
				onScroll: _,
				className: `flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-3 sm:p-4`,
				children: h && n !== void 0 ? T.jsx(`div`, {
					className: `m-auto max-w-sm px-2 py-6 text-center text-body text-muted`,
					children: n
				}) : t
			}),
			T.jsx(`output`, {
				className: r && M !== void 0 ? `flex items-center gap-2 px-4 pb-2 text-caption text-muted` : `sr-only`,
				children: r && M !== void 0 ? T.jsxs(T.Fragment, { children: [T.jsxs(`span`, {
					"aria-hidden": !0,
					className: `inline-flex gap-1`,
					children: [
						T.jsx(`span`, { className: `size-1.5 rounded-full bg-muted motion-safe:animate-pulse forced-colors:bg-[color:CanvasText] forced-colors:forced-color-adjust-none` }),
						T.jsx(`span`, { className: `size-1.5 rounded-full bg-muted [animation-delay:200ms] motion-safe:animate-pulse forced-colors:bg-[color:CanvasText] forced-colors:forced-color-adjust-none` }),
						T.jsx(`span`, { className: `size-1.5 rounded-full bg-muted [animation-delay:400ms] motion-safe:animate-pulse forced-colors:bg-[color:CanvasText] forced-colors:forced-color-adjust-none` })
					]
				}), M] }) : null
			}),
			p ? T.jsxs(y, {
				onPress: v,
				className: `absolute bottom-3 left-1/2 z-(--sk-z-sticky) inline-flex h-control-sm -translate-x-1/2 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3 text-caption font-medium text-fg shadow-md transition-colors data-hovered:bg-hover data-pressed:bg-selected motion-safe:animate-rise`,
				children: [T.jsx(i, {
					name: `arrow.down`,
					size: 14,
					"aria-hidden": !0
				}), c]
			}) : null
		]
	});
}
var H = `flex min-w-0 items-start gap-1.5 border-s-2 py-0.5 ps-2 pe-1 text-start font-mono text-caption leading-5 [overflow-wrap:anywhere]`, U = {
	none: `border-border-strong`,
	pending: `border-border-strong`,
	ok: `border-ok`,
	info: `border-info`,
	warn: `border-warn`,
	danger: `border-danger`
};
function W({ status: e, children: t }) {
	return T.jsxs(T.Fragment, { children: [e === void 0 ? T.jsx(`span`, {
		"aria-hidden": !0,
		className: `shrink-0 text-muted`,
		children: `▸`
	}) : T.jsx(O, {
		tone: e.tone,
		size: 13,
		className: o(`mt-1`, D[e.tone])
	}), T.jsxs(`span`, {
		className: `min-w-0 text-muted`,
		children: [e === void 0 ? null : T.jsx(`span`, {
			className: o(`me-1.5 font-sans font-semibold`, D[e.tone]),
			children: e.label
		}), T.jsx(`span`, {
			className: `text-fg`,
			children: t
		})]
	})] });
}
function G({ children: e, status: t, detail: n, defaultExpanded: r = !1, className: M, ...c }) {
	let l = U[t?.tone ?? `none`];
	return n === void 0 ? T.jsx(`div`, {
		...c,
		className: o(`max-w-full self-start`, M),
		children: T.jsx(`p`, {
			className: o(H, l),
			children: T.jsx(W, {
				status: t,
				children: e
			})
		})
	}) : T.jsx(`div`, {
		...c,
		className: o(`max-w-full self-start`, M),
		children: T.jsxs(C, {
			defaultExpanded: r,
			className: `group flex min-w-0 flex-col gap-1`,
			children: [T.jsxs(y, {
				slot: `trigger`,
				className: o(H, l, `min-h-6 w-full cursor-default rounded-e-sm data-hovered:bg-hover data-pressed:bg-selected`),
				children: [T.jsx(W, {
					status: t,
					children: e
				}), T.jsx(i, {
					name: `chevron.right`,
					size: 14,
					"aria-hidden": !0,
					className: `mt-0.5 ms-auto shrink-0 text-muted transition-transform group-data-expanded:rotate-90 motion-reduce:transition-none`
				})]
			}), T.jsx(S, {
				className: `min-w-0 ps-3`,
				children: n
			})]
		})
	});
}
var K = e({ default: () => ee }), q = [
	{
		id: 1,
		kind: `me`,
		text: `Why does the build fail on CI but not on my machine?`
	},
	{
		id: 2,
		kind: `tool`,
		text: `Read .github/workflows/ci.yml`
	},
	{
		id: 3,
		kind: `tool`,
		text: `Run npm ci`
	},
	{
		id: 4,
		kind: `other`,
		text: `CI runs **Node 22**, and the project needs **Node 26**. Set it in the workflow:

\`\`\`yaml
- uses: actions/setup-node@v4
  with:
    node-version: 26
\`\`\``
	}
], J = `inline-flex size-6 items-center justify-center rounded-sm text-muted transition-colors data-hovered:bg-hover data-hovered:text-fg data-pressed:bg-selected`;
function Y() {
	let [e, t] = w.useState(q), [n, r] = w.useState(!1);
	return T.jsxs(`div`, {
		className: `flex h-[30rem] min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-sunken`,
		children: [T.jsx(V, {
			label: `Chat with Claude Code`,
			isBusy: n,
			busyLabel: `Claude Code is writing`,
			jumpLabel: `Jump to the newest message`,
			emptyState: `Write the first message. The chat resumes from the agent session.`,
			className: `flex-1`,
			children: e.map((e) => e.kind === `tool` ? T.jsx(G, {
				status: {
					tone: `ok`,
					label: `Done`
				},
				children: e.text
			}, e.id) : T.jsx(z, {
				from: e.kind,
				author: e.kind === `me` ? `You` : `Claude Code`,
				hideAuthor: e.kind === `me`,
				children: e.kind === `me` ? e.text : T.jsx(u, { text: e.text })
			}, e.id))
		}), T.jsx(`div`, {
			className: `border-t border-border bg-surface p-2`,
			children: T.jsx(I, {
				label: `Message to Claude Code`,
				placeholder: `Ask about this project…`,
				sendLabel: `Send`,
				hint: `Enter sends, Shift+Enter adds a line.`,
				onSubmit: (e) => {
					let n = Date.now();
					t((t) => [...t, {
						id: n,
						kind: `me`,
						text: e
					}]), r(!0), setTimeout(() => {
						t((e) => [...e, {
							id: n + 1,
							kind: `other`,
							text: `Done. I updated the workflow and the build passes.`
						}]), r(!1);
					}, 1500);
				},
				isBusy: n,
				stop: {
					label: `Stop`,
					onStop: () => r(!1)
				}
			})
		})]
	});
}
var X = [
	{
		id: `a`,
		name: `screenshot-2026-11-08.png`,
		detail: `420 KB`
	},
	{
		id: `b`,
		name: `a-very-long-file-name-for-the-quarterly-error-report-with-details.pdf`,
		detail: `1.2 MB`
	},
	{
		id: `c`,
		name: `trace.zip`,
		status: {
			tone: `pending`,
			label: `Uploading`
		}
	},
	{
		id: `d`,
		name: `video.mov`,
		status: {
			tone: `danger`,
			label: `Too large`
		}
	}
];
function Z() {
	let [e, t] = w.useState(X);
	return T.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [
			T.jsx(j, {
				label: `Attached files`,
				showLabel: !0,
				items: e,
				onRemove: (e) => t((t) => t.filter((t) => !e.includes(t.id))),
				removeLabel: `Remove`
			}),
			e.length === 0 ? T.jsx(y, {
				onPress: () => t(X),
				className: `self-start rounded-md border border-border-strong px-3 py-1 text-caption font-medium text-fg data-hovered:bg-hover`,
				children: `Restore the files`
			}) : null,
			T.jsx(j, {
				label: `Files in this message`,
				items: [{
					id: `x`,
					name: `notes.md`,
					detail: `2 KB`
				}]
			})
		]
	});
}
function Q() {
	let [e, t] = w.useState([]), [n, r] = w.useState(``);
	return T.jsxs(`div`, {
		className: `flex flex-col gap-4`,
		children: [
			T.jsx(I, {
				label: `Message`,
				showLabel: !0,
				placeholder: `Write a message…`,
				sendLabel: `Send`,
				hint: `Enter sends, Shift+Enter adds a line. Paste or drop files to attach them.`,
				allowEmpty: e.length > 0,
				onSubmit: (n) => {
					r(n || `${e.length} file(s)`), t([]);
				},
				attach: {
					label: `Attach files`,
					dropLabel: `Drop to attach`,
					onFiles: (e) => t((t) => [...t, ...e.map((e) => ({
						id: `${e.name}-${e.size}-${e.lastModified}`,
						name: e.name,
						detail: `${Math.ceil(e.size / 1024)} KB`
					}))])
				},
				attachments: T.jsx(j, {
					label: `Files to send`,
					items: e,
					onRemove: (e) => t((t) => t.filter((t) => !e.includes(t.id))),
					removeLabel: `Remove`
				}),
				footer: T.jsxs(T.Fragment, { children: [T.jsx(`span`, { children: `Session 12:04` }), T.jsx(`span`, { children: `Context 18k · 9%` })] })
			}),
			T.jsx(`output`, {
				className: `text-caption text-muted`,
				children: n === `` ? `Nothing sent yet.` : `Sent: ${n}`
			}),
			T.jsx(I, {
				label: `Message (offline)`,
				showLabel: !0,
				sendLabel: `Send`,
				onSubmit: () => void 0,
				defaultValue: `Draft kept while offline`,
				isInvalid: !0,
				errorMessage: `You are offline. The message will wait until you reconnect.`
			}),
			T.jsx(I, {
				label: `Message (disabled)`,
				showLabel: !0,
				sendLabel: `Send`,
				onSubmit: () => void 0,
				isDisabled: !0,
				placeholder: `Pick a project first`
			})
		]
	});
}
function $() {
	let [e, t] = w.useState(!1);
	return T.jsxs(`div`, {
		className: `flex flex-col gap-3`,
		children: [T.jsx(N, {
			label: `Add a comment`,
			writeLabel: `Write`,
			previewLabel: `Preview`,
			emptyPreview: `Nothing to preview yet.`,
			description: `Markdown works. Ctrl+Enter or Cmd+Enter posts.`,
			submitLabel: `Comment`,
			requiredMessage: `Write a comment before you post it.`,
			successMessage: `Comment posted.`,
			failedMessage: `The comment was not posted. Check your connection and try again; your text is kept.`,
			onSubmit: () => new Promise((t, n) => {
				setTimeout(() => e ? n(Error(`offline`)) : t(), 800);
			})
		}), T.jsxs(`label`, {
			className: `flex items-center gap-2 text-caption text-fg`,
			children: [T.jsx(`input`, {
				type: `checkbox`,
				checked: e,
				onChange: (e) => t(e.target.checked),
				className: `size-4 accent-accent`
			}), `Make the next post fail`]
		})]
	});
}
var ee = {
	title: `Conversation`,
	status: `stable`,
	description: `Chats with an agent and comment threads: the message log, bubbles, tool steps, the message box with attachments, and comments with a Markdown form. Every state carries a word and an icon, and failures that block are announced at once.`,
	pl: {
		title: `Rozmowa`,
		description: `Czaty z agentem i wątki komentarzy: dziennik wiadomości, dymki, kroki narzędzi, pole wiadomości z załącznikami oraz komentarze z formularzem Markdown. Każdy stan ma słowo i ikonę, a błędy, które blokują, są ogłaszane od razu.`
	},
	demos: [
		{
			name: `MessageThread`,
			components: [`MessageThread`],
			description: `The scrolling log of a chat. It keeps the newest message in view, shows a jump button when you scroll up, and shows who is writing. Pick it for any back-and-forth with a person or an agent.`,
			usage: `<MessageThread label="Chat with Claude Code" jumpLabel="Jump to the newest message" isBusy={busy} busyLabel="Claude Code is writing">
  {messages.map((m) => <MessageBubble key={m.id} from={m.from} author={m.author}>{m.text}</MessageBubble>)}
</MessageThread>`,
			accessibility: `A named log in the tab order, so arrow keys scroll it. While a reply streams, aria-busy holds the announcement until the reply is complete. The writing state is a polite status. The jump button moves focus back to the log.`,
			pl: {
				description: `Przewijany dziennik czatu. Trzyma najnowszą wiadomość w widoku, pokazuje przycisk skoku po przewinięciu w górę i pokazuje, kto pisze. Wybierz go dla każdej wymiany z osobą lub agentem.`,
				accessibility: `Nazwany dziennik w kolejności klawisza Tab, więc klawisze strzałek go przewijają. Gdy odpowiedź jest strumieniowana, aria-busy wstrzymuje ogłoszenie do końca odpowiedzi. Stan pisania jest statusem typu polite. Przycisk skoku przenosi fokus z powrotem na dziennik.`
			},
			render: () => T.jsx(Y, {})
		},
		{
			name: `MessageBubble`,
			components: [`MessageBubble`],
			description: `One message: your own on the end side in the accent colour, others on the start side. Shows author, time, a typing mark and delivery state with retry.`,
			usage: `<MessageBubble from="me" author="You" hideAuthor time="2026-11-08T14:02" timeLabel="14:02" status={{ tone: 'danger', label: 'Not sent' }} onRetry={retry} retryLabel="Try again">
  Ship it?
</MessageBubble>`,
			accessibility: `Each message is an article named by its author and time, even when the author is hidden on screen. A failed send is read out at once with its word; other states are shown with an icon and a word. The typing mark is read as its required pendingLabel, its dots stop pulsing under reduced motion and stay visible in Windows high contrast. Action buttons stay visible for touch and keyboard.`,
			pl: {
				description: `Jedna wiadomość: twoja po stronie końca w kolorze akcentu, cudze po stronie początku. Pokazuje autora, czas, znacznik pisania oraz stan dostarczenia z ponowieniem.`,
				accessibility: `Każda wiadomość jest elementem article nazwanym przez autora i czas, nawet gdy autor jest ukryty na ekranie. Nieudane wysłanie jest odczytywane od razu razem ze słowem; inne stany są pokazane ikoną i słowem. Znacznik pisania jest odczytywany jako wymagane pendingLabel, jego kropki przestają pulsować przy ograniczonym ruchu i pozostają widoczne w trybie wysokiego kontrastu systemu Windows. Przyciski akcji pozostają widoczne dla dotyku i klawiatury.`
			},
			render: () => T.jsxs(`div`, {
				className: `flex flex-col gap-3`,
				children: [
					T.jsx(z, {
						from: `other`,
						author: `Claude Code`,
						time: `2026-11-08T14:01`,
						timeLabel: `14:01`,
						actions: T.jsx(y, {
							"aria-label": `Copy message`,
							className: J,
							children: T.jsx(i, {
								name: `action.copy`,
								size: 13,
								"aria-hidden": !0
							})
						}),
						children: `The tests pass. Shall I open a pull request?`
					}),
					T.jsx(z, {
						from: `me`,
						author: `You`,
						hideAuthor: !0,
						time: `2026-11-08T14:02`,
						timeLabel: `14:02`,
						status: {
							tone: `ok`,
							label: `Sent`
						},
						children: `Yes, with a short description.`
					}),
					T.jsx(z, {
						from: `me`,
						author: `You`,
						hideAuthor: !0,
						status: {
							tone: `danger`,
							label: `Not sent`
						},
						onRetry: () => void 0,
						retryLabel: `Try again`,
						children: `A long line without spaces wraps inside the bubble: https://github.com/example/app/pull/128/files#diff-0123456789abcdef`
					}),
					T.jsx(z, {
						from: `other`,
						author: `Claude Code`,
						isPending: !0,
						pendingLabel: `Claude Code is writing`
					})
				]
			})
		},
		{
			name: `ToolLine`,
			components: [`ToolLine`],
			description: `One step an agent took between messages, such as reading a file or running a command. Add detail to let people open the output.`,
			usage: `<ToolLine status={{ tone: 'danger', label: 'Failed' }} detail={<OutputBox label="Output" text={log} />}>
  Run npm test
</ToolLine>`,
			accessibility: `The status word comes before the step, with an icon and a coloured edge, so it never rests on colour. With detail the line is a disclosure button with aria-expanded, opened with Enter or Space.`,
			pl: {
				description: `Jeden krok, który agent wykonał między wiadomościami, na przykład odczyt pliku albo uruchomienie polecenia. Dodaj detail, aby pozwolić otworzyć wyjście.`,
				accessibility: `Słowo statusu stoi przed krokiem, z ikoną i kolorową krawędzią, więc nigdy nie opiera się na samym kolorze. Z detail linia jest przyciskiem rozwijania z aria-expanded, otwieranym klawiszem Enter lub Spacją.`
			},
			render: () => T.jsxs(`div`, {
				className: `flex flex-col gap-1.5`,
				children: [
					T.jsx(G, { children: `Read src/content/Markdown.tsx` }),
					T.jsx(G, {
						status: {
							tone: `pending`,
							label: `Running`
						},
						children: `npm run build`
					}),
					T.jsx(G, {
						status: {
							tone: `ok`,
							label: `Done`
						},
						detail: T.jsx(d, {
							label: `Test output`,
							text: ` ✓ 30 tests passed
 Duration 2.5s`,
							maxLines: 4
						}),
						children: `npm test`
					}),
					T.jsx(G, {
						status: {
							tone: `warn`,
							label: `Skipped`
						},
						children: `Lint, because no config was found`
					}),
					T.jsx(G, {
						status: {
							tone: `danger`,
							label: `Failed`
						},
						defaultExpanded: !0,
						detail: T.jsx(d, {
							label: `Error output`,
							text: `Error: EACCES: permission denied, open '/etc/hosts'`,
							status: {
								tone: `danger`,
								label: `Exit code 1`
							}
						}),
						children: `Write /etc/hosts`
					})
				]
			})
		},
		{
			name: `Composer`,
			components: [`Composer`],
			description: `The message box under a chat: it grows with the text, sends on Enter, attaches files by button, paste or drop, and turns into a stop button while the agent answers. Pick CommentForm for longer Markdown posts.`,
			usage: `<Composer
  label="Message to Claude Code"
  sendLabel="Send"
  onSubmit={send}
  isBusy={busy}
  stop={{ label: 'Stop', onStop: stop }}
  attach={{ label: 'Attach files', dropLabel: 'Drop to attach', onFiles: add }}
  attachments={<AttachmentChips … />}
/>`,
			accessibility: `The text area has a label, hidden on screen unless showLabel, and the hint and error are linked with aria-describedby. Enter sends unless an input method is composing; Shift+Enter adds a line. Every button has a name. Dropping files is an extra: the attach button and paste do the same by keyboard.`,
			pl: {
				description: `Pole wiadomości pod czatem: rośnie razem z tekstem, wysyła klawiszem Enter, dołącza pliki przyciskiem, wklejeniem lub upuszczeniem i zamienia się w przycisk zatrzymania, gdy agent odpowiada. Dla dłuższych wpisów w Markdownie wybierz CommentForm.`,
				accessibility: `Pole tekstowe ma etykietę, ukrytą na ekranie, chyba że ustawiono showLabel, a podpowiedź i błąd są powiązane przez aria-describedby. Enter wysyła, chyba że trwa składanie tekstu metodą wprowadzania; Shift+Enter dodaje linię. Każdy przycisk ma nazwę. Upuszczanie plików to dodatek: przycisk załączania i wklejanie robią to samo z klawiatury.`
			},
			render: () => T.jsx(Q, {})
		},
		{
			name: `AttachmentChips`,
			components: [`AttachmentChips`],
			description: `The files attached to a message or a comment, with size, upload state and a remove button. Without onRemove it is a read-only list.`,
			usage: `<AttachmentChips
  label="Attached files"
  items={files}
  onRemove={(ids) => remove(ids)}
  removeLabel="Remove"
/>`,
			accessibility: `A tag group: Tab enters it, arrow keys move between files, and Delete or Backspace removes one. Each remove button is named by its verb and the file, such as "Remove notes.md, 2 KB". Long names are cut on screen and read in full. Upload and error states have an icon and a word.`,
			pl: {
				description: `Pliki dołączone do wiadomości lub komentarza, z rozmiarem, stanem przesyłania i przyciskiem usuwania. Bez onRemove jest to lista tylko do odczytu.`,
				accessibility: `Grupa znaczników: Tab wchodzi do niej, klawisze strzałek przechodzą między plikami, a Delete lub Backspace usuwa jeden. Każdy przycisk usuwania jest nazwany swoim czasownikiem i plikiem, na przykład „Remove notes.md, 2 KB”. Długie nazwy są ucinane na ekranie i odczytywane w całości. Stany przesyłania i błędu mają ikonę i słowo.`
			},
			render: () => T.jsx(Z, {})
		},
		{
			name: `CommentItem`,
			components: [`CommentItem`],
			description: `One comment in a thread, with avatar, author, a badge, time, edited mark and actions. Put the comments of a thread in an ordered list.`,
			usage: `<ol>
  <li>
    <CommentItem id="comment-12" author="Anna Nowak" authorBadge="Author" time={iso} timeLabel="2 hours ago">
      <Markdown text={body} headingOffset={3} />
    </CommentItem>
  </li>
</ol>`,
			accessibility: `Each comment is an article named by its author. The avatar is decorative, because the name is in the text. A link to the comment highlights it with a border and a fill, not only colour. Failed states are read out at once.`,
			pl: {
				description: `Jeden komentarz w wątku, z awatarem, autorem, plakietką, czasem, znacznikiem edycji i akcjami. Komentarze wątku umieść na liście uporządkowanej.`,
				accessibility: `Każdy komentarz jest elementem article nazwanym przez autora. Awatar jest dekoracyjny, bo nazwa jest w tekście. Link do komentarza wyróżnia go ramką i wypełnieniem, nie tylko kolorem. Stany błędu są odczytywane od razu.`
			},
			render: () => T.jsxs(`ol`, {
				className: `flex flex-col divide-y divide-border`,
				children: [
					T.jsx(`li`, { children: T.jsx(P, {
						author: `Anna Nowak`,
						authorBadge: `Author`,
						time: `2026-11-08T12:10:00Z`,
						timeLabel: `2 hours ago`,
						timeTitle: `8 November 2026, 13:10`,
						editedLabel: `edited`,
						actions: T.jsxs(T.Fragment, { children: [T.jsx(y, {
							"aria-label": `Edit comment`,
							className: J,
							children: T.jsx(i, {
								name: `action.edit`,
								size: 13,
								"aria-hidden": !0
							})
						}), T.jsx(y, {
							"aria-label": `Delete comment`,
							className: J,
							children: T.jsx(i, {
								name: `action.delete`,
								size: 13,
								"aria-hidden": !0
							})
						})] }),
						children: T.jsx(u, {
							text: `The fix works on **Firefox** and **Safari**.

- [x] Tested on a phone
- [ ] Tested with a screen reader`,
							headingOffset: 3
						})
					}) }),
					T.jsx(`li`, { children: T.jsx(P, {
						author: `Claude Code`,
						authorBadge: `Agent`,
						time: `2026-11-08T13:40:00Z`,
						timeLabel: `30 minutes ago`,
						children: T.jsx(u, {
							text: `### Work summary\\n\\nUpdated the workflow to Node 26. All checks pass.`,
							headingOffset: 1
						})
					}) }),
					T.jsx(`li`, { children: T.jsx(P, {
						author: `Piotr Wiśniewski`,
						status: {
							tone: `danger`,
							label: `Not posted`
						},
						children: T.jsx(`p`, { children: `Can we ship this on Friday?` })
					}) })
				]
			})
		},
		{
			name: `CommentForm`,
			components: [`CommentForm`],
			description: `Writes a Markdown comment with a preview, checks it is not empty, and shows posting, posted and failed states. Pick it under a comment thread or to edit a comment.`,
			usage: `<CommentForm
  label="Add a comment"
  writeLabel="Write"
  previewLabel="Preview"
  emptyPreview="Nothing to preview yet."
  submitLabel="Comment"
  requiredMessage="Write a comment first."
  successMessage="Comment posted."
  failedMessage="Not posted. Try again."
  onSubmit={(text) => api.comment(text)}
/>`,
			accessibility: `An empty post moves focus to the text area, sets aria-invalid and links the message with aria-describedby. Success is a polite status that stays until you type again; failure is an alert, read out at once, and the text is kept. Ctrl+Enter or Cmd+Enter posts from the text area.`,
			pl: {
				description: `Pisze komentarz w Markdownie z podglądem, sprawdza, czy nie jest pusty, i pokazuje stany wysyłania, wysłania i niepowodzenia. Wybierz go pod wątkiem komentarzy albo do edycji komentarza.`,
				accessibility: `Pusty wpis przenosi fokus na pole tekstowe, ustawia aria-invalid i łączy komunikat przez aria-describedby. Sukces jest statusem typu polite, który zostaje, dopóki nie zaczniesz pisać ponownie; niepowodzenie jest komunikatem typu alert, odczytywanym od razu, a tekst zostaje zachowany. Ctrl+Enter lub Cmd+Enter wysyła z pola tekstowego.`
			},
			render: () => T.jsx($, {})
		}
	]
};
export { K as t };
