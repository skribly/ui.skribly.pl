import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { _ as n, d as r, g } from "./useOverflow.B66oVrUV.js";
import { n as a } from "./react-dom.D67QX-DD.js";
import { c } from "./ListBox.DpyfXM7Z.js";
import { n as s, r as o } from "./GridList.WnqZ7Zdt.js";
import { t as l } from "./useDragAndDrop.CZDSDwnC.js";
import { t as u } from "./useListData.BM_EXF12.js";
import { t as d } from "./Button.BowyvRdH.js";
import { t as f } from "./Group.Bu8pTxgc.js";
import { t as p } from "./Toolbar.t_d_7qws.js";
import { t as m } from "./CloseButton.MXYoLJ5e.js";
import { t as h } from "./CopyButton.BHyEzcnW.js";
import { t as i } from "./DragHandle.B5b36Ot-.js";
import { n as _, t as v } from "./IconButton.BjJkKtVw.js";
import { t as y } from "./Kbd.B8UQuZPz.js";
import { t as b } from "./Keyboard.CuX_SWYz.js";
import { t as x } from "./LinkButton.C4vVk47F.js";
import { t as S } from "./NudgeButtons.CTS6804_.js";
import { t as C } from "./ToggleButton.D_-IBl54.js";
var w = t(a(), 1), T = g(), E = `gap-0 [&>*+*]:-ms-px [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none [&>[data-hovered]]:z-10 [&>[data-focus-visible]]:z-20`, D = `gap-0 [&>*+*]:-mt-px [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>[data-hovered]]:z-10 [&>[data-focus-visible]]:z-20`;
function O({ label: e, orientation: t = `horizontal`, attached: r = !1, toolbar: g = !1, stackOnNarrow: a = !1, className: c, children: s }) {
	let o = t === `vertical`, l = n(`max-w-full`, o ? `inline-flex flex-col items-stretch` : `inline-flex flex-wrap items-center`, r ? o ? D : E : `gap-2`, a && !r && !o && `max-sm:flex max-sm:w-full max-sm:flex-col max-sm:items-stretch`, c), u = e === void 0 ? {} : { "aria-label": e };
	return g ? T.jsx(p, {
		...u,
		orientation: t,
		className: l,
		children: s
	}) : T.jsx(f, {
		...u,
		className: l,
		children: s
	});
}
var k = `cursor-not-allowed opacity-50 data-pressed:translate-y-0 forced-colors:border-[GrayText] forced-colors:text-[GrayText] forced-colors:opacity-100`, A = w.forwardRef(function({ isGated: e, reason: t, reasonDisplay: g = `inline`, tooltipPlacement: a = `top`, container: c, wrapperClassName: s, onPress: o, type: l, className: u, "aria-describedby": f, ...p }, m) {
	let h = w.useId(), i = w.useCallback((t) => {
		e || o?.(t);
	}, [e, o]), v = T.jsx(d, {
		...p,
		ref: m,
		...e || l === void 0 ? { type: `button` } : { type: l },
		onPress: i,
		"data-gated": e || void 0,
		...e ? { "aria-disabled": !0 } : {},
		...e || f ? { "aria-describedby": n(f, e && h) } : {},
		className: n(e && k, u)
	});
	return g === `tooltip` ? T.jsxs(`span`, {
		className: n(`inline-flex max-w-full`, s),
		children: [T.jsx(_, {
			content: t,
			container: c,
			placement: a,
			isDisabled: !e,
			children: v
		}), e ? T.jsx(`span`, {
			id: h,
			className: `sr-only`,
			children: t
		}) : null]
	}) : T.jsxs(`span`, {
		className: n(`inline-flex max-w-full flex-col items-start gap-1`, s),
		children: [v, e ? T.jsxs(`span`, {
			id: h,
			className: `inline-flex max-w-full items-start gap-1 text-caption text-muted`,
			children: [T.jsx(r, {
				name: `status.info`,
				"aria-hidden": !0,
				className: `mt-px size-3.5 shrink-0`
			}), T.jsx(`span`, {
				className: `min-w-0 wrap-break-word`,
				children: t
			})]
		}) : null]
	});
});
function j(e, t) {
	return `${typeof e == `string` ? e : e.label}-${t}`;
}
function M({ keys: e, separator: t }) {
	return T.jsx(b, {
		className: `inline-flex shrink-0 items-center gap-1`,
		children: e.map((e, n) => T.jsxs(w.Fragment, { children: [n > 0 && t !== void 0 ? T.jsx(`span`, {
			"aria-hidden": !0,
			className: `text-caption text-muted`,
			children: t
		}) : null, typeof e == `string` ? T.jsx(y, { children: e }) : T.jsx(y, {
			label: e.label,
			children: e.key
		})] }, j(e, n)))
	});
}
function N({ keys: e, separator: t, orLabel: r, className: g }) {
	let a = e.length > 0 && Array.isArray(e[0]) ? e : [e];
	return T.jsx(`span`, {
		className: n(`inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-1`, g),
		children: a.map((e, n) => T.jsxs(w.Fragment, { children: [n > 0 ? r === void 0 ? T.jsx(`span`, {
			"aria-hidden": !0,
			className: `text-caption text-muted`,
			children: `/`
		}) : T.jsx(`span`, {
			className: `text-caption text-muted`,
			children: r
		}) : null, T.jsx(M, {
			keys: e,
			separator: t
		})] }, e.map(j).join(` `)))
	});
}
var P = e({ default: () => Z }), F = `text-label font-semibold text-muted uppercase`;
function I({ title: e, children: t }) {
	return T.jsxs(`div`, {
		className: `flex flex-col gap-2`,
		children: [T.jsx(`p`, {
			className: F,
			children: e
		}), T.jsx(`div`, {
			className: `flex flex-wrap items-center gap-2`,
			children: t
		})]
	});
}
function L() {
	let [e, t] = w.useState(`idle`);
	return w.useEffect(() => {
		if (e !== `saving`) return;
		let n = setTimeout(() => t(`saved`), 1600);
		return () => clearTimeout(n);
	}, [e]), T.jsxs(`div`, {
		className: `flex flex-wrap items-center gap-3`,
		children: [T.jsxs(d, {
			isPending: e === `saving`,
			pendingLabel: `Saving`,
			onPress: () => t(`saving`),
			children: [T.jsx(r, {
				name: `action.save`,
				"aria-hidden": !0
			}), `Save changes`]
		}), T.jsx(`output`, {
			"aria-live": `polite`,
			className: `inline-flex items-center gap-1 text-caption text-ok`,
			children: e === `saved` ? T.jsxs(T.Fragment, { children: [T.jsx(`span`, {
				"aria-hidden": !0,
				children: `✓`
			}), ` Saved`] }) : null
		})]
	});
}
function R() {
	return T.jsxs(`div`, {
		className: `flex flex-col gap-4`,
		children: [
			T.jsxs(I, {
				title: `Variants`,
				children: [
					T.jsx(d, { children: `Save` }),
					T.jsx(d, {
						variant: `outline`,
						children: `Cancel`
					}),
					T.jsx(d, {
						variant: `ghost`,
						children: `More`
					}),
					T.jsxs(d, {
						variant: `danger`,
						children: [T.jsx(r, {
							name: `action.delete`,
							"aria-hidden": !0
						}), `Remove`]
					}),
					T.jsx(d, {
						variant: `danger-solid`,
						children: `Delete forever`
					}),
					T.jsx(d, {
						variant: `success`,
						children: `Approve`
					}),
					T.jsx(d, {
						variant: `warning`,
						children: `Retry later`
					})
				]
			}),
			T.jsxs(I, {
				title: `Sizes`,
				children: [
					T.jsx(d, {
						size: `sm`,
						children: `Small`
					}),
					T.jsx(d, {
						size: `md`,
						children: `Medium`
					}),
					T.jsxs(d, {
						size: `lg`,
						children: [`Continue`, T.jsx(r, {
							name: `arrow.right`,
							"aria-hidden": !0,
							className: `rtl:rotate-180`
						})]
					})
				]
			}),
			T.jsxs(I, {
				title: `States`,
				children: [
					T.jsx(d, {
						isDisabled: !0,
						children: `Disabled`
					}),
					T.jsx(d, {
						variant: `outline`,
						isPending: !0,
						pendingLabel: `Loading`,
						children: `Loading`
					}),
					T.jsx(L, {})
				]
			}),
			T.jsxs(`div`, {
				className: `flex flex-col gap-2`,
				children: [T.jsx(`p`, {
					className: F,
					children: `Long label in a narrow box`
				}), T.jsx(`div`, {
					className: `max-w-48 rounded-md border border-dashed border-border p-2`,
					children: T.jsx(d, {
						variant: `outline`,
						children: `Send the release notes to every member of the maintainers team`
					})
				})]
			})
		]
	});
}
function z() {
	return T.jsxs(`div`, {
		className: `flex flex-col gap-4`,
		children: [T.jsxs(I, {
			title: `Outline`,
			children: [
				T.jsxs(C, {
					defaultSelected: !0,
					children: [T.jsx(r, {
						name: `format.wrap`,
						"aria-hidden": !0
					}), `Wrap lines`]
				}),
				T.jsx(C, { children: `Show whitespace` }),
				T.jsx(C, {
					isDisabled: !0,
					children: `Disabled`
				})
			]
		}), T.jsxs(I, {
			title: `Ghost, small`,
			children: [T.jsx(C, {
				variant: `ghost`,
				size: `sm`,
				defaultSelected: !0,
				children: `Only mine`
			}), T.jsx(C, {
				variant: `ghost`,
				size: `sm`,
				children: `Unread`
			})]
		})]
	});
}
function B() {
	let [e, t] = w.useState(null);
	return T.jsxs(`div`, {
		ref: t,
		className: `flex flex-wrap items-center gap-2`,
		children: [
			T.jsx(v, {
				label: `Add item`,
				container: e,
				children: T.jsx(r, {
					name: `action.add`,
					"aria-hidden": !0
				})
			}),
			T.jsx(v, {
				label: `Settings`,
				variant: `outline`,
				container: e,
				children: T.jsx(r, {
					name: `nav.settings`,
					"aria-hidden": !0
				})
			}),
			T.jsx(v, {
				label: `Download report`,
				variant: `primary`,
				container: e,
				children: T.jsx(r, {
					name: `action.download`,
					"aria-hidden": !0
				})
			}),
			T.jsx(v, {
				label: `Delete item`,
				variant: `danger`,
				size: `sm`,
				container: e,
				children: T.jsx(r, {
					name: `action.delete`,
					"aria-hidden": !0
				})
			}),
			T.jsx(v, {
				label: `Saving`,
				isPending: !0,
				pendingLabel: `Saving`,
				variant: `outline`,
				container: e,
				children: T.jsx(r, {
					name: `action.save`,
					"aria-hidden": !0
				})
			}),
			T.jsx(v, {
				label: `Locked`,
				isDisabled: !0,
				container: e,
				children: T.jsx(r, {
					name: `status.locked`,
					"aria-hidden": !0
				})
			})
		]
	});
}
function V() {
	let [e, t] = w.useState(!0);
	return e ? T.jsxs(`div`, {
		className: `flex max-w-md items-start gap-2 rounded-md border border-border bg-surface p-3`,
		children: [T.jsx(`p`, {
			className: `min-w-0 flex-1 text-body`,
			children: `Your export is ready. It stays here until you close it.`
		}), T.jsx(m, {
			label: `Dismiss export notice`,
			onPress: () => t(!1)
		})]
	}) : T.jsx(d, {
		variant: `outline`,
		size: `sm`,
		onPress: () => t(!0),
		children: `Show the notice again`
	});
}
function H() {
	let [e, t] = w.useState(null);
	return T.jsxs(`div`, {
		ref: t,
		className: `flex flex-col gap-4`,
		children: [
			T.jsxs(`div`, {
				className: `flex max-w-full flex-wrap items-center gap-2`,
				children: [T.jsx(`code`, {
					className: `max-w-full min-w-0 rounded-md border border-border bg-sunken px-2 py-1 font-mono text-caption break-all`,
					children: `npm run build`
				}), T.jsx(h, {
					text: `npm run build`,
					label: `Copy`,
					copiedLabel: `Copied`,
					failedLabel: `Copy failed. Select the text and press Ctrl+C.`,
					size: `sm`
				})]
			}),
			T.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-2`,
				children: [T.jsx(`span`, {
					className: `text-caption text-muted`,
					children: `Icon only`
				}), T.jsx(h, {
					iconOnly: !0,
					variant: `ghost`,
					text: `sk_live_9f2c`,
					label: `Copy API key`,
					copiedLabel: `API key copied`,
					failedLabel: `Copy failed. Select the key and press Ctrl+C.`,
					container: e
				})]
			}),
			T.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-2`,
				children: [T.jsx(`span`, {
					className: `text-caption text-muted`,
					children: `When the clipboard refuses`
				}), T.jsx(h, {
					text: () => Promise.reject(Error(`Blocked`)),
					label: `Copy link`,
					copiedLabel: `Link copied`,
					failedLabel: `Copy failed. Select the link and press Ctrl+C.`,
					size: `sm`
				})]
			})
		]
	});
}
function U() {
	return T.jsxs(`div`, {
		className: `flex flex-col gap-4`,
		children: [
			T.jsx(I, {
				title: `Spaced`,
				children: T.jsxs(O, {
					label: `Export`,
					children: [
						T.jsx(d, {
							variant: `outline`,
							children: `CSV`
						}),
						T.jsx(d, {
							variant: `outline`,
							children: `PDF`
						}),
						T.jsx(d, {
							variant: `outline`,
							children: `JSON`
						})
					]
				})
			}),
			T.jsx(I, {
				title: `Attached toolbar`,
				children: T.jsxs(O, {
					label: `Formatting`,
					toolbar: !0,
					attached: !0,
					children: [
						T.jsx(C, {
							"aria-label": `Bold`,
							size: `sm`,
							children: T.jsx(r, {
								name: `format.bold`,
								"aria-hidden": !0
							})
						}),
						T.jsx(C, {
							"aria-label": `Italic`,
							size: `sm`,
							children: T.jsx(r, {
								name: `format.italic`,
								"aria-hidden": !0
							})
						}),
						T.jsx(C, {
							"aria-label": `Code`,
							size: `sm`,
							children: T.jsx(r, {
								name: `code.inline`,
								"aria-hidden": !0
							})
						})
					]
				})
			}),
			T.jsx(I, {
				title: `Vertical, attached`,
				children: T.jsxs(O, {
					label: `Zoom`,
					orientation: `vertical`,
					attached: !0,
					children: [T.jsx(d, {
						variant: `outline`,
						size: `sm`,
						children: `Zoom in`
					}), T.jsx(d, {
						variant: `outline`,
						size: `sm`,
						children: `Zoom out`
					})]
				})
			}),
			T.jsxs(`div`, {
				className: `flex flex-col gap-2`,
				children: [T.jsx(`p`, {
					className: F,
					children: `Form footer, stacks on a phone`
				}), T.jsxs(O, {
					label: `Form actions`,
					stackOnNarrow: !0,
					children: [T.jsx(d, { children: `Save` }), T.jsx(d, {
						variant: `outline`,
						children: `Cancel`
					})]
				})]
			})
		]
	});
}
function W() {
	return T.jsxs(`div`, {
		className: `flex flex-col gap-3 text-body`,
		children: [T.jsxs(`p`, { children: [
			`Press `,
			T.jsx(y, { children: `Esc` }),
			` to close, `,
			T.jsx(y, {
				label: `Enter`,
				children: `↵`
			}),
			` to confirm.`
		] }), T.jsxs(`p`, {
			className: `flex flex-wrap items-center gap-1`,
			children: [
				T.jsx(y, {
					label: `Command`,
					children: `⌘`
				}),
				T.jsx(y, {
					label: `Shift`,
					children: `⇧`
				}),
				T.jsx(y, {
					label: `Up arrow`,
					children: `↑`
				}),
				T.jsx(y, { children: `PgDn` }),
				T.jsx(y, { children: `F12` })
			]
		})]
	});
}
var G = [
	[`Open the command palette`, {
		keys: [[`Ctrl`, `K`], [`/`]],
		separator: `+`,
		orLabel: `or`
	}],
	[`Save`, { keys: [{
		key: `⌘`,
		label: `Command`
	}, `S`] }],
	[`Next tab`, {
		keys: [`Ctrl`, `Tab`],
		separator: `+`
	}],
	[`Go to issues`, {
		keys: [`G`, `I`],
		separator: `then`
	}]
];
function K() {
	return T.jsx(`dl`, {
		className: `grid max-w-lg grid-cols-1 gap-x-4 gap-y-2 text-body sm:grid-cols-[1fr_auto]`,
		children: G.map(([e, t]) => T.jsxs(`div`, {
			className: `contents`,
			children: [T.jsx(`dt`, {
				className: `text-fg`,
				children: e
			}), T.jsx(`dd`, {
				className: `mb-2 sm:mb-0 sm:justify-self-end`,
				children: T.jsx(N, { ...t })
			})]
		}, e))
	});
}
var q = [
	`Home`,
	`Changelog`,
	`Blog`,
	`About`,
	`Contact`
];
function J() {
	let e = u({ initialItems: q.map((e) => ({
		id: e,
		name: e
	})) }), [t, n] = w.useState(``), { dragAndDropHooks: r } = l({
		getItems: (t) => [...t].map((t) => ({ "text/plain": e.getItem(t)?.name ?? `` })),
		onReorder: (t) => {
			t.target.dropPosition === `before` ? e.moveBefore(t.target.key, t.keys) : e.moveAfter(t.target.key, t.keys);
		},
		renderDropIndicator: (e) => T.jsx(c, {
			target: e,
			className: `mx-2 h-0.5 rounded-full bg-accent forced-colors:bg-[Highlight]`
		})
	}), g = (t, r) => {
		let g = e.items[t], a = r === `previous` ? t - 1 : t + 1, c = e.items[a];
		g && c && (r === `previous` ? e.moveBefore(c.id, [g.id]) : e.moveAfter(c.id, [g.id]), n(`${g.name} moved to ${a + 1} of ${e.items.length}`));
	};
	return T.jsxs(`div`, {
		className: `flex max-w-sm flex-col gap-2`,
		children: [T.jsx(s, {
			"aria-label": `Menu order`,
			items: e.items,
			dependencies: [e.items],
			dragAndDropHooks: r,
			className: `flex flex-col gap-1`,
			children: (t) => {
				let n = e.items.findIndex((e) => e.id === t.id);
				return T.jsxs(o, {
					textValue: t.name,
					className: `flex min-w-0 items-center gap-2 rounded-md border border-border bg-surface px-2 py-1 text-body text-fg outline-offset-(--sk-focus-offset) data-dragging:opacity-50 data-focus-visible:outline-solid data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus`,
					children: [
						T.jsx(i, { label: `Drag ${t.name}` }),
						T.jsx(`span`, {
							className: `min-w-0 flex-1 truncate`,
							children: t.name
						}),
						T.jsx(S, {
							orientation: `horizontal`,
							label: `Reorder ${t.name}`,
							previousLabel: `Move ${t.name} up`,
							nextLabel: `Move ${t.name} down`,
							isFirst: n === 0,
							isLast: n === e.items.length - 1,
							onMove: (e) => g(n, e)
						})
					]
				});
			}
		}), T.jsx(`output`, {
			"aria-live": `polite`,
			className: `sr-only`,
			children: t
		})]
	});
}
function Y() {
	let [e, t] = w.useState([
		`Introduction`,
		`Installation`,
		`Configuration`,
		`Troubleshooting`
	]), [n, r] = w.useState(``), g = (n, g) => {
		let a = g === `previous` ? n - 1 : n + 1, c = [...e], [s] = c.splice(n, 1);
		s !== void 0 && (c.splice(a, 0, s), t(c), r(`${s} moved to ${a + 1} of ${c.length}`));
	};
	return T.jsxs(`div`, {
		className: `flex max-w-sm flex-col gap-2`,
		children: [T.jsx(`ol`, {
			className: `flex flex-col divide-y divide-border rounded-md border border-border bg-surface`,
			children: e.map((t, n) => T.jsxs(`li`, {
				className: `flex min-w-0 items-center gap-2 px-2 py-1`,
				children: [
					T.jsx(`span`, {
						className: `w-5 shrink-0 text-caption text-muted tabular-nums`,
						children: `${n + 1}.`
					}),
					T.jsx(`span`, {
						className: `min-w-0 flex-1 text-body wrap-break-word`,
						children: t
					}),
					T.jsx(S, {
						label: `Reorder ${t}`,
						previousLabel: `Move ${t} up`,
						nextLabel: `Move ${t} down`,
						isFirst: n === 0,
						isLast: n === e.length - 1,
						onMove: (e) => g(n, e)
					})
				]
			}, t))
		}), T.jsx(`output`, {
			"aria-live": `polite`,
			className: `text-caption text-muted`,
			children: n
		})]
	});
}
function X() {
	let [e, t] = w.useState(``), [n, g] = w.useState(!1), [a, c] = w.useState(null), s = w.useId();
	return T.jsxs(`div`, {
		ref: c,
		className: `flex max-w-md flex-col gap-4`,
		children: [
			T.jsxs(`div`, {
				className: `flex flex-col gap-1`,
				children: [T.jsx(`label`, {
					htmlFor: s,
					className: `text-caption font-medium text-fg`,
					children: `Title`
				}), T.jsx(`input`, {
					id: s,
					value: e,
					onChange: (e) => {
						t(e.target.value), g(!1);
					},
					className: `h-control-md rounded-md border border-border-strong bg-input px-2 text-body text-fg`
				})]
			}),
			T.jsxs(`div`, {
				className: `flex flex-wrap items-start gap-3`,
				children: [T.jsx(A, {
					isGated: e.trim() === ``,
					reason: `Add a title to publish.`,
					onPress: () => g(!0),
					children: `Publish`
				}), T.jsxs(A, {
					isGated: !0,
					reason: `Only owners can delete this page.`,
					reasonDisplay: `tooltip`,
					variant: `danger`,
					container: a,
					children: [T.jsx(r, {
						name: `action.delete`,
						"aria-hidden": !0
					}), `Delete`]
				})]
			}),
			T.jsx(`output`, {
				"aria-live": `polite`,
				className: `text-caption text-ok`,
				children: n ? `Published “${e.trim()}”.` : null
			})
		]
	});
}
var Z = {
	title: `Actions`,
	status: `stable`,
	description: `Everything a person presses to do something: buttons and their states, links that look like buttons, copy, close, grouped and toggled actions, keyboard hints and the handles that reorder lists. Built to WCAG 2.2 AA as a target: visible focus, 24px minimum targets, keyboard for every action and states said in words, not colour alone.`,
	pl: {
		title: `Akcje`,
		description: `Wszystko, co użytkownik naciska, aby coś zrobić: przyciski i ich stany, linki wyglądające jak przyciski, kopiowanie, zamykanie, akcje grupowane i przełączane, podpowiedzi klawiszy i uchwyty do zmiany kolejności list. Budowane z celem WCAG 2.2 AA: widoczny fokus, cele co najmniej 24 px, klawiatura dla każdej akcji i stany wypowiedziane słowami, a nie samym kolorem.`
	},
	demos: [
		{
			name: `Button`,
			components: [`Button`],
			description: `The default way to run an action. Use primary for the one main action of a view, outline or ghost for the rest, danger for removal and danger-solid only to confirm something that cannot be undone.`,
			usage: `<Button onPress={save} isPending={saving} pendingLabel="Saving">
  <Icon name="action.save" aria-hidden />
  Save changes
</Button>
<Button variant="danger">Remove</Button>`,
			accessibility: `A native button: Tab to reach it, Enter or Space to press. While pending it keeps focus, ignores presses, stops form submission and is read with its pending label. Disabled buttons leave the tab order; when a person needs to know why, use GatedAction. Long labels wrap rather than overflow, and every variant keeps a border so it stays visible in Windows high contrast.`,
			pl: {
				description: `Domyślny sposób uruchamiania akcji. Użyj primary dla jedynej głównej akcji widoku, outline albo ghost dla pozostałych, danger dla usuwania, a danger-solid tylko do potwierdzenia czegoś, czego nie da się cofnąć.`,
				accessibility: `Natywny przycisk: Tab, aby do niego dojść, Enter lub Spacja, aby go nacisnąć. W trakcie oczekiwania zachowuje fokus, ignoruje naciśnięcia, wstrzymuje wysłanie formularza i jest odczytywany z etykietą oczekiwania. Wyłączone przyciski wypadają z kolejności Tab; gdy użytkownik ma wiedzieć dlaczego, użyj GatedAction. Długie etykiety się zawijają zamiast się przepełniać, a każdy wariant zachowuje ramkę, więc pozostaje widoczny w trybie wysokiego kontrastu systemu Windows.`
			},
			render: () => T.jsx(R, {})
		},
		{
			name: `ToggleButton`,
			components: [`ToggleButton`],
			description: `A button that stays on or off, for view options such as wrapping lines or showing only your items. Use a Switch for settings that save.`,
			usage: `<ToggleButton isSelected={wrap} onChange={setWrap}>
  <Icon name="format.wrap" aria-hidden />
  Wrap lines
</ToggleButton>`,
			accessibility: `Exposes aria-pressed, so screen readers say "pressed" or "not pressed". Space or Enter toggles it. The on state changes fill and border width, never colour alone, and uses the system highlight in forced colours.`,
			pl: {
				description: `Przycisk, który zostaje włączony albo wyłączony, dla opcji widoku, takich jak zawijanie linii albo pokazywanie tylko twoich pozycji. Dla ustawień, które się zapisują, użyj Switch.`,
				accessibility: `Udostępnia aria-pressed, więc czytniki ekranu mówią „wciśnięty” albo „niewciśnięty”. Spacja lub Enter go przełącza. Stan włączony zmienia wypełnienie i grubość ramki, nigdy sam kolor, a w trybie wymuszonych kolorów używa wyróżnienia systemowego.`
			},
			render: () => T.jsx(z, {})
		},
		{
			name: `LinkButton`,
			components: [`LinkButton`],
			description: `Navigation that needs the weight of a button, such as "Read the guide" on an empty page. If it changes data rather than the page, use Button.`,
			usage: `<LinkButton href="/docs">Read the guide</LinkButton>
<LinkButton href="https://status.example.com" target="_blank" newTabLabel="opens in a new tab">
  Status page
</LinkButton>`,
			accessibility: `A real link: Enter follows it and the browser context menu works. A new-tab link shows an icon and appends newTabLabel for screen readers, and gets rel="noopener noreferrer".`,
			pl: {
				description: `Nawigacja, która potrzebuje wagi przycisku, na przykład „Read the guide” na pustej stronie. Jeśli zmienia dane, a nie stronę, użyj Button.`,
				accessibility: `Prawdziwy link: Enter go otwiera, a menu kontekstowe przeglądarki działa. Link otwierany w nowej karcie pokazuje ikonę i dopisuje newTabLabel dla czytników ekranu oraz dostaje rel="noopener noreferrer".`
			},
			render: () => T.jsxs(`div`, {
				className: `flex flex-wrap items-center gap-2`,
				children: [
					T.jsx(x, {
						href: `#actions`,
						children: `Read the guide`
					}),
					T.jsxs(x, {
						href: `#actions`,
						variant: `primary`,
						children: [`Get started`, T.jsx(r, {
							name: `arrow.right`,
							"aria-hidden": !0,
							className: `rtl:rotate-180`
						})]
					}),
					T.jsx(x, {
						href: `https://skribly.pl`,
						target: `_blank`,
						newTabLabel: `opens in a new tab`,
						variant: `ghost`,
						children: `Skribly website`
					}),
					T.jsx(x, {
						isDisabled: !0,
						variant: `outline`,
						children: `Not yet available`
					})
				]
			})
		},
		{
			name: `IconButton`,
			components: [`IconButton`],
			description: `A square button with only an icon, for toolbars and dense rows where the icon is well known. Prefer a labelled Button when there is room.`,
			usage: `<IconButton label="Add item" onPress={add}>
  <Icon name="action.add" aria-hidden />
</IconButton>`,
			accessibility: `label is the accessible name and also appears as a tooltip on hover and at once on keyboard focus, so sighted and voice control users know what to call it. Escape hides the tooltip. Each size is at least 24px square.`,
			pl: {
				description: `Kwadratowy przycisk tylko z ikoną, do pasków narzędzi i gęstych wierszy, gdzie ikona jest dobrze znana. Gdy jest miejsce, wybierz Button z etykietą.`,
				accessibility: `label jest nazwą dostępną i pojawia się też jako dymek podpowiedzi po najechaniu i od razu przy fokusie z klawiatury, więc osoby widzące i sterujące głosem wiedzą, jak go nazwać. Escape ukrywa dymek. Każdy rozmiar ma co najmniej 24 px w kwadracie.`
			},
			render: () => T.jsx(B, {})
		},
		{
			name: `CloseButton`,
			components: [`CloseButton`],
			description: `Closes or dismisses the thing it sits in: a notice, a panel or a dialog. Inside a React Aria Dialog, slot="close" closes it with no handler.`,
			usage: `<CloseButton label="Dismiss export notice" onPress={dismiss} />
<CloseButton slot="close" label="Close dialog" />`,
			accessibility: `Name it after what closes, such as "Close settings", so a list of buttons read out of context still makes sense. When it removes the element that had focus, move focus somewhere sensible, as the demo does with the button that brings the notice back.`,
			pl: {
				description: `Zamyka albo odrzuca to, w czym się znajduje: komunikat, panel albo okno dialogowe. Wewnątrz Dialog z React Aria slot="close" zamyka go bez obsługi zdarzenia.`,
				accessibility: `Nazwij go tym, co zamyka, na przykład „Zamknij ustawienia”, aby lista przycisków odczytana bez kontekstu nadal miała sens. Gdy usuwa element, który miał fokus, przenieś fokus w sensowne miejsce, tak jak robi to przykład z przyciskiem, który przywraca komunikat.`
			},
			render: () => T.jsx(V, {})
		},
		{
			name: `CopyButton`,
			components: [`CopyButton`],
			description: `Copies a command, key or link to the clipboard and confirms it. Use it next to text people are likely to paste elsewhere.`,
			usage: `<CopyButton
  text="npm run build"
  label="Copy"
  copiedLabel="Copied"
  failedLabel="Copy failed. Select the text and press Ctrl+C."
/>`,
			accessibility: `Success and failure each have an icon and a word and are announced through a polite live region. The confirmation stays while the button is hovered or focused and goes back afterwards; a failure stays on screen, with what to do instead, until the next press. The icon-only form keeps a stable name.`,
			pl: {
				description: `Kopiuje polecenie, klucz albo link do schowka i to potwierdza. Użyj go obok tekstu, który ludzie prawdopodobnie wkleją gdzie indziej.`,
				accessibility: `Sukces i niepowodzenie mają każde ikonę i słowo i są ogłaszane przez region na żywo typu polite. Potwierdzenie zostaje, dopóki przycisk jest najechany albo ma fokus, a potem wraca do stanu wyjściowego; niepowodzenie zostaje na ekranie, razem z tym, co zrobić zamiast tego, do następnego naciśnięcia. Forma tylko z ikoną zachowuje stałą nazwę.`
			},
			render: () => T.jsx(H, {})
		},
		{
			name: `ButtonGroup`,
			components: [`ButtonGroup`],
			description: `Keeps related buttons together. Spaced for sets of separate actions, attached for a segmented look, toolbar for a strip of tools, and stackOnNarrow for form footers that should go full width on a phone.`,
			usage: `<ButtonGroup label="Formatting" toolbar attached>
  <ToggleButton aria-label="Bold"><Icon name="format.bold" aria-hidden /></ToggleButton>
  <ToggleButton aria-label="Italic"><Icon name="format.italic" aria-hidden /></ToggleButton>
</ButtonGroup>`,
			accessibility: `A plain group has role="group" and label as its name; every button keeps its own Tab stop. A toolbar is one Tab stop: Left and Right (Up and Down when vertical) move between buttons, mirrored in right-to-left text. Groups wrap at narrow widths instead of scrolling.`,
			pl: {
				description: `Trzyma powiązane przyciski razem. Spaced dla zestawów osobnych akcji, attached dla wyglądu segmentowego, toolbar dla paska narzędzi, a stackOnNarrow dla stopek formularzy, które na telefonie mają zająć całą szerokość.`,
				accessibility: `Zwykła grupa ma role="group" i label jako nazwę; każdy przycisk zachowuje własny przystanek Tab. Pasek narzędzi jest jednym przystankiem Tab: strzałka w lewo i w prawo (w górę i w dół w układzie pionowym) przechodzi między przyciskami, odbita w tekście od prawej do lewej. Grupy zawijają się przy wąskich szerokościach zamiast się przewijać.`
			},
			render: () => T.jsx(U, {})
		},
		{
			name: `Kbd`,
			components: [`Kbd`],
			description: `Shows one key in running text or in a hint. Use KeyCombo for a combination.`,
			usage: `Press <Kbd>Esc</Kbd> to close.
<Kbd label="Command">⌘</Kbd>`,
			accessibility: `Renders a kbd element. A symbol key takes label, which screen readers say in place of the glyph, so "⌘" is read as "Command" rather than "place of interest sign".`,
			pl: {
				description: `Pokazuje jeden klawisz w tekście albo w podpowiedzi. Dla kombinacji użyj KeyCombo.`,
				accessibility: `Renderuje element kbd. Klawisz-symbol przyjmuje label, który czytniki ekranu mówią zamiast znaku, więc „⌘” jest odczytywany jako „Command”, a nie pod nazwą znaku z Unicode.`
			},
			render: () => T.jsx(W, {})
		},
		{
			name: `KeyCombo`,
			components: [`KeyCombo`],
			description: `A keyboard shortcut: keys pressed together, a sequence, or several shortcuts that do the same thing. Use it in menus, tooltips and help pages.`,
			usage: `<KeyCombo keys={['Ctrl', 'K']} separator="+" />
<KeyCombo keys={[['Ctrl', 'K'], ['/']]} separator="+" orLabel="or" />`,
			accessibility: `A kbd element wraps one kbd per key, as HTML describes a combination. The separator is hidden from screen readers; the word between alternatives is read. Long combinations wrap, and the shortcut list in the demo stacks under 640px.`,
			pl: {
				description: `Skrót klawiszowy: klawisze naciskane razem, sekwencja albo kilka skrótów robiących to samo. Użyj go w menu, dymkach podpowiedzi i na stronach pomocy.`,
				accessibility: `Element kbd owija po jednym kbd na klawisz, tak jak HTML opisuje kombinację. Separator jest ukryty przed czytnikami ekranu; słowo między alternatywami jest odczytywane. Długie kombinacje się zawijają, a lista skrótów w przykładzie układa się w stos poniżej 640 px.`
			},
			render: () => T.jsx(K, {})
		},
		{
			name: `DragHandle`,
			components: [`DragHandle`],
			description: `The grip that drags an item in a sortable React Aria GridList, Table or Tree. Always pair dragging with a second way to reorder, such as NudgeButtons, for people who cannot drag.`,
			usage: `<GridListItem textValue={page.name}>
  <DragHandle label={\`Drag \${page.name}\`} />
  {page.name}
</GridListItem>`,
			accessibility: `The handle fills the drag slot of the item, so React Aria gives it keyboard dragging (Enter to pick up, arrows to choose a place, Enter to drop, Escape to cancel) and reads the instructions and the drop position aloud. The target is 24px square even though the grip is smaller.`,
			pl: {
				description: `Uchwyt, który przeciąga pozycję w sortowalnym GridList, Table albo Tree z React Aria. Zawsze łącz przeciąganie z drugim sposobem zmiany kolejności, takim jak NudgeButtons, dla osób, które nie mogą przeciągać.`,
				accessibility: `Uchwyt wypełnia slot przeciągania pozycji, więc React Aria daje mu przeciąganie z klawiatury (Enter, aby podnieść, strzałki, aby wybrać miejsce, Enter, aby upuścić, Escape, aby anulować) i odczytuje na głos instrukcje oraz pozycję upuszczenia. Cel ma 24 px w kwadracie, choć sam uchwyt jest mniejszy.`
			},
			render: () => T.jsx(J, {})
		},
		{
			name: `NudgeButtons`,
			components: [`NudgeButtons`],
			description: `One step up and one step down: the keyboard and single-pointer way to reorder a list, next to or in place of dragging (WCAG 2.5.7). Horizontal lists use left and right.`,
			usage: "<NudgeButtons\n  label={`Reorder ${item}`}\n  previousLabel={`Move ${item} up`}\n  nextLabel={`Move ${item} down`}\n  isFirst={index === 0}\n  isLast={index === items.length - 1}\n  onMove={(direction) => move(index, direction)}\n/>",
			accessibility: `Each button names the item. The ends of the list are disabled so the position is visible without trying. Focus follows the moved item, and moves to the partner button when the pressed one reaches an end. The list announces the new position through its own polite live region, as the demo does.`,
			pl: {
				description: `Jeden krok w górę i jeden w dół: sposób zmiany kolejności listy klawiaturą i pojedynczym wskaźnikiem, obok przeciągania albo zamiast niego (WCAG 2.5.7). Listy poziome używają lewej i prawej.`,
				accessibility: `Każdy przycisk nazywa pozycję. Końce listy są wyłączone, więc pozycję widać bez próbowania. Fokus podąża za przesuniętą pozycją i przechodzi na przycisk partnerski, gdy naciśnięty dojdzie do końca. Lista ogłasza nową pozycję przez własny region na żywo typu polite, tak jak robi to przykład.`
			},
			render: () => T.jsx(Y, {})
		},
		{
			name: `GatedAction`,
			components: [`GatedAction`],
			description: `An action that is not available yet, with the reason and what unlocks it. Use it instead of a silently disabled button whenever the person can do something about it.`,
			usage: `<GatedAction isGated={!title} reason="Add a title to publish." onPress={publish}>
  Publish
</GatedAction>`,
			accessibility: `Stays in the tab order with aria-disabled, so keyboard and screen reader users reach it and hear the reason, linked with aria-describedby. Presses and form submission are blocked. The reason is printed under the button, or shown as a tooltip on hover and keyboard focus in tight spaces, and is never colour alone.`,
			pl: {
				description: `Akcja, która nie jest jeszcze dostępna, z powodem i tym, co ją odblokowuje. Użyj jej zamiast po cichu wyłączonego przycisku, gdy użytkownik może coś z tym zrobić.`,
				accessibility: `Zostaje w kolejności Tab z aria-disabled, więc użytkownicy klawiatury i czytników ekranu do niej docierają i słyszą powód, powiązany przez aria-describedby. Naciśnięcia i wysłanie formularza są zablokowane. Powód jest wypisany pod przyciskiem albo pokazany jako dymek podpowiedzi po najechaniu i przy fokusie z klawiatury w ciasnych miejscach i nigdy nie jest samym kolorem.`
			},
			render: () => T.jsx(X, {})
		}
	]
};
export { P as t };
