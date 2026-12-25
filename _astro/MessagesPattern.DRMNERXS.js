import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { d, g, i } from "./useOverflow.B66oVrUV.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t } from "./Button.BowyvRdH.js";
import { a, i as y, n as c, r, t as x } from "./ToastViewport.CqE_l3_f.js";
import { t as o } from "./FormErrorSummary.Qn5Zus2_.js";
import { t as m } from "./TextField.DSMwerz7.js";
import { d as _, f, i as h, n as l, p, r as v, s, t as b, u } from "./doc.BrzFd5Td.js";
var S = e(n(), 1), C = g(), w = {
	ok: `Success`,
	info: `Information`,
	warn: `Warning`,
	danger: `Error`
}, T = [
	[
		`Inline field error`,
		`Under the field it is about`,
		`Until the value is fixed`,
		`With the field, through aria-describedby`,
		`One field that needs a change`
	],
	[
		`FormErrorSummary`,
		`At the top of the form`,
		`Until the next submit`,
		`Assertive, and it takes focus`,
		`A submit that failed on one or more fields`
	],
	[
		`Alert`,
		`In the content, next to what it is about`,
		`Until closed, or while the state lasts`,
		`Static, or polite or assertive with live`,
		`A result or condition of one part of the page`
	],
	[
		`Banner`,
		`Full width at the top of a page or panel`,
		`As long as the state lasts`,
		`A named region; live when it appears later`,
		`A state of the whole app, such as offline or read-only`
	],
	[
		`Toast`,
		`At the edge of the screen`,
		`Success and information at least 5 s; warnings and errors until closed`,
		`Polite, or assertive for errors`,
		`The result of an action just taken, when it is not visible elsewhere`
	],
	[
		`FlashMessages`,
		`At the top of the next page`,
		`Until closed`,
		`Written into a live region after the page loads`,
		`A server result after a redirect, such as “Saved”`
	],
	[
		`FormActions status`,
		`Next to the submit buttons`,
		`Until the next submit`,
		`Polite, or assertive for errors`,
		`The save result of a short form`
	]
], E = [
	{
		tone: `ok`,
		name: `Success`,
		icon: C.jsx(d, { name: `status.ok` }),
		means: `It worked, and the result is what the reader asked for.`,
		read: `Polite`,
		stays: `A toast may close after 5 s or more`,
		example: `Invitation sent to ada@example.com`
	},
	{
		tone: `info`,
		name: `Information`,
		icon: C.jsx(d, { name: `status.info` }),
		means: `A neutral fact that helps, with nothing to fix.`,
		read: `Polite`,
		stays: `A toast may close after 5 s or more`,
		example: `Imports run at night`
	},
	{
		tone: `warn`,
		name: `Warning`,
		icon: C.jsx(d, { name: `status.warning` }),
		means: `Something may go wrong or needs a decision soon. Nothing is blocked yet.`,
		read: `Polite`,
		stays: `Until closed`,
		example: `Your draft is kept for 7 more days`
	},
	{
		tone: `danger`,
		name: `Error`,
		icon: C.jsx(d, { name: `status.error` }),
		means: `It failed or is blocked. Say what happened and how to fix it.`,
		read: `Assertive`,
		stays: `Until closed or fixed`,
		example: `Could not publish. The server did not answer.`
	}
];
function D() {
	let [e, d] = S.useState(`idle`);
	return C.jsxs(`div`, {
		className: `grid max-w-xl gap-3`,
		children: [C.jsxs(`div`, {
			className: `flex flex-wrap gap-2`,
			children: [C.jsx(t, {
				variant: `outline`,
				size: `sm`,
				onPress: () => d(`ok`),
				children: `Test the connection`
			}), C.jsx(t, {
				variant: `outline`,
				size: `sm`,
				onPress: () => d(`danger`),
				children: `Test with a wrong token`
			})]
		}), C.jsxs(`div`, {
			"aria-live": `polite`,
			className: `min-h-0`,
			children: [e === `ok` ? C.jsx(i, {
				tone: `ok`,
				toneLabel: `Success`,
				title: `Connected to the tracker`,
				onDismiss: () => d(`idle`),
				dismissLabel: `Close message`
			}) : null, e === `danger` ? C.jsx(i, {
				tone: `danger`,
				toneLabel: `Error`,
				title: `Could not connect to the tracker`,
				onDismiss: () => d(`idle`),
				dismissLabel: `Close message`,
				children: `The token was refused. Create a new token in the tracker settings and paste it here.`
			}) : null]
		})]
	});
}
function O() {
	let e = r();
	return C.jsxs(`div`, {
		className: `flex flex-wrap gap-2`,
		children: [
			C.jsx(t, {
				size: `sm`,
				variant: `outline`,
				onPress: () => e.success(`Changes saved`),
				children: `Success`
			}),
			C.jsx(t, {
				size: `sm`,
				variant: `outline`,
				onPress: () => e.info(`Sync finished`, { description: `12 files are up to date.` }),
				children: `Information`
			}),
			C.jsx(t, {
				size: `sm`,
				variant: `outline`,
				onPress: () => e.warning(`Storage almost full`, { description: `Free some space to keep uploading.` }),
				children: `Warning`
			}),
			C.jsx(t, {
				size: `sm`,
				variant: `outline`,
				onPress: () => e.error(`Could not publish`, { description: `The server did not answer. Try again in a minute.` }),
				children: `Error`
			}),
			C.jsx(t, {
				size: `sm`,
				variant: `outline`,
				onPress: () => e.success(`Project archived`, { action: {
					label: `Undo`,
					onAction: () => e.info(`Project restored`)
				} }),
				children: `With undo`
			})
		]
	});
}
function k() {
	let [e, d] = S.useState([{
		id: `saved`,
		tone: `ok`,
		title: `Profile saved`
	}]);
	return C.jsxs(`div`, {
		className: `grid gap-3`,
		children: [C.jsx(y, {
			messages: e,
			toneLabels: w,
			onDismiss: (e) => d((d) => d.filter((d) => d.id !== e)),
			dismissLabel: `Close message`
		}), C.jsx(`div`, { children: C.jsx(t, {
			size: `sm`,
			variant: `outline`,
			onPress: () => d([{
				id: `error-${Date.now()}`,
				tone: `danger`,
				title: `The form was not sent`,
				description: `Fix these fields and send it again.`,
				items: [`Email address is missing`, `Project name is longer than 80 characters`]
			}]),
			children: `Load the page after a failed submit`
		}) })]
	});
}
function A() {
	let e = S.useId(), [d, g] = S.useState(!1), [n, a] = S.useState([]), [y, c] = S.useState(!1), [r, x] = S.useState(``), [_, f] = S.useState(`ada@`), h = r.trim() ? null : `Enter a project name`, l = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(_) ? null : `Enter an email address like name@example.com`;
	return C.jsxs(`form`, {
		noValidate: !0,
		className: `grid max-w-md gap-4`,
		onSubmit: (d) => {
			d.preventDefault();
			let i = [...h ? [{
				fieldId: `${e}-name`,
				message: h
			}] : [], ...l ? [{
				fieldId: `${e}-email`,
				message: l
			}] : []];
			g(!0), a(i), c(i.length === 0);
		},
		children: [
			n.length > 0 ? C.jsx(o, {
				title: n.length === 1 ? `There is 1 problem with this form` : `There are ${n.length} problems with this form`,
				errors: n,
				headingLevel: 4
			}) : null,
			C.jsx(`div`, {
				"aria-live": `polite`,
				children: y ? C.jsx(i, {
					tone: `ok`,
					toneLabel: `Success`,
					title: `Project created`
				}) : null
			}),
			C.jsx(m, {
				id: `${e}-name`,
				label: `Project name`,
				isRequired: !0,
				value: r,
				onChange: x,
				isInvalid: d && h !== null,
				errorMessage: h ?? ``
			}),
			C.jsx(m, {
				id: `${e}-email`,
				label: `Owner email`,
				type: `email`,
				autoComplete: `email`,
				value: _,
				onChange: f,
				isInvalid: d && l !== null,
				errorMessage: l ?? ``,
				description: `We send the invitation here.`
			}),
			C.jsxs(`div`, {
				className: `flex flex-wrap gap-2`,
				children: [C.jsx(t, {
					type: `submit`,
					children: `Create project`
				}), C.jsx(t, {
					variant: `ghost`,
					onPress: () => {
						g(!1), a([]), c(!1), x(``), f(`ada@`);
					},
					children: `Reset`
				})]
			})
		]
	});
}
function j() {
	return C.jsxs(v, { children: [
		C.jsx(s, {
			eyebrow: `Patterns`,
			title: `Messages: success, information, warning and error`,
			lead: `Every message in Skribly has one of four tones and lives in one of a few places. Pick the place by how long the message matters and how close it is to what it is about, then write it so it says what happened and what to do next.`
		}),
		C.jsxs(u, {
			id: `tones`,
			title: `The four tones`,
			children: [C.jsx(`ul`, {
				className: `grid gap-4 md:grid-cols-2`,
				children: E.map((e) => C.jsxs(`li`, {
					className: `flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface p-5`,
					children: [
						C.jsxs(`p`, {
							className: `flex items-center gap-2 text-title font-semibold text-fg`,
							children: [C.jsx(`span`, {
								"aria-hidden": !0,
								className: `inline-flex [&>svg]:size-5`,
								children: e.icon
							}), e.name]
						}),
						C.jsx(`p`, {
							className: `text-body text-muted`,
							children: e.means
						}),
						C.jsx(i, {
							tone: e.tone,
							toneLabel: e.name,
							title: e.example
						}),
						C.jsxs(`dl`, {
							className: `grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-caption`,
							children: [
								C.jsx(`dt`, {
									className: `text-muted`,
									children: `Read out`
								}),
								C.jsx(`dd`, {
									className: `text-fg`,
									children: e.read
								}),
								C.jsx(`dt`, {
									className: `text-muted`,
									children: `Stays`
								}),
								C.jsx(`dd`, {
									className: `text-fg`,
									children: e.stays
								})
							]
						})
					]
				}, e.tone))
			}), C.jsx(p, { children: C.jsxs(`p`, { children: [
				`Each tone has a colour, an icon of its own shape and a word. The word, such as “Error”, is the `,
				C.jsx(`code`, { children: `toneLabel` }),
				` prop, read before the message so the meaning never rests on colour. Pass it every time.`
			] }) })]
		}),
		C.jsxs(u, {
			id: `choose`,
			title: `Choose the right component`,
			children: [C.jsxs(f, {
				label: `Which message component to use`,
				children: [
					C.jsx(`caption`, {
						className: `sr-only`,
						children: `Message components, where they show, how long they stay, how they are read and what they are for`
					}),
					C.jsx(`thead`, { children: C.jsxs(`tr`, { children: [
						C.jsx(`th`, {
							scope: `col`,
							children: `Component`
						}),
						C.jsx(`th`, {
							scope: `col`,
							children: `Where`
						}),
						C.jsx(`th`, {
							scope: `col`,
							children: `How long`
						}),
						C.jsx(`th`, {
							scope: `col`,
							children: `How it is read`
						}),
						C.jsx(`th`, {
							scope: `col`,
							children: `Use it for`
						})
					] }) }),
					C.jsx(`tbody`, { children: T.map(([e, d, g, i, n]) => C.jsxs(`tr`, { children: [
						C.jsx(`th`, {
							scope: `row`,
							className: `font-semibold whitespace-nowrap`,
							children: e
						}),
						C.jsx(`td`, { children: d }),
						C.jsx(`td`, { children: g }),
						C.jsx(`td`, { children: i }),
						C.jsx(`td`, { children: n })
					] }, e)) })
				]
			}), C.jsx(p, { children: C.jsx(`p`, { children: `A quick rule: the closer the message is to its cause, the better. A field error beats a summary, a summary beats a banner, and a toast is for results the reader would otherwise not see.` }) })]
		}),
		C.jsxs(u, {
			id: `examples`,
			title: `Live examples`,
			children: [
				C.jsxs(_, {
					title: `Alert with a live result`,
					children: [C.jsx(p, { children: C.jsx(`p`, { children: `The live region is in the page before the result arrives, so the result is read out when it appears.` }) }), C.jsx(h, {
						label: `Alert`,
						code: `<div aria-live="polite">
  {result && <Alert tone="ok" toneLabel={t('tone.ok')} title={t('tracker.connected')} />}
</div>`,
						children: C.jsx(D, {})
					})]
				}),
				C.jsx(_, {
					title: `Banner for a state of the whole app`,
					children: C.jsx(h, {
						label: `Banner`,
						code: `<Banner tone="danger" toneLabel={t('tone.error')} title={t('offline.title')} live="assertive">
  {t('offline.text')}
</Banner>`,
						children: C.jsxs(`div`, {
							className: `overflow-hidden rounded-lg border border-border`,
							children: [
								C.jsx(a, {
									tone: `danger`,
									toneLabel: `Error`,
									title: `You are offline`,
									children: `Changes are kept on this device and sent when the connection returns.`
								}),
								C.jsx(a, {
									tone: `warn`,
									toneLabel: `Warning`,
									title: `Read-only mode`,
									actions: C.jsx(t, {
										size: `sm`,
										variant: `outline`,
										children: `Renew plan`
									}),
									children: `The plan has ended, so changes are not saved until it is renewed.`
								}),
								C.jsx(`p`, {
									className: `bg-surface p-4 text-caption text-muted`,
									children: `Page content`
								})
							]
						})
					})
				}),
				C.jsx(_, {
					title: `Toasts for the result of an action`,
					children: C.jsx(h, {
						label: `Toast`,
						code: `const toast = useToast()
toast.success(t('saved'))
toast.error(t('publish.failed'), { description: t('publish.retry') })`,
						children: C.jsxs(c, { children: [C.jsx(O, {}), C.jsx(x, {
							toneLabels: w,
							closeLabel: `Close notification`,
							regionLabel: `Notifications`
						})] })
					})
				}),
				C.jsx(_, {
					title: `Flash messages after a redirect`,
					children: C.jsx(h, {
						label: `FlashMessages`,
						code: `<FlashMessages messages={messagesFromServer} toneLabels={toneLabels} onDismiss={remove} dismissLabel={t('close')} />`,
						children: C.jsx(k, {})
					})
				}),
				C.jsxs(_, {
					title: `Inline errors and the error summary`,
					children: [C.jsx(p, { children: C.jsx(`p`, { children: `Submit the empty form. The summary takes focus and links to each field; each field shows its own error. Fix them and submit again for the success message.` }) }), C.jsx(h, {
						label: `Form messages`,
						code: `<FormErrorSummary title={t('form.problems', { count })} errors={errors} />
<TextField id="name" label={t('name')} isInvalid={!!nameError} errorMessage={nameError} />`,
						children: C.jsx(A, {})
					})]
				})
			]
		}),
		C.jsxs(u, {
			id: `writing`,
			title: `Writing guidelines`,
			children: [
				C.jsx(p, { children: C.jsxs(`ul`, { children: [
					C.jsxs(`li`, { children: [C.jsx(`strong`, { children: `Say what happened, then what to do.` }), ` “Could not save. Check your connection and try again.”`] }),
					C.jsxs(`li`, { children: [C.jsx(`strong`, { children: `Be specific.` }), ` Name the thing and the value: “Enter a date after 1 March”, not “Invalid date”.`] }),
					C.jsxs(`li`, { children: [C.jsx(`strong`, { children: `Use plain words and no blame.` }), ` “That email address is already in use”, not “You entered an invalid email”. No codes unless support needs them, and then after the words.`] }),
					C.jsxs(`li`, { children: [C.jsx(`strong`, { children: `Keep the title short.` }), ` Up to about eight words. Put the detail in the description.`] }),
					C.jsxs(`li`, { children: [C.jsx(`strong`, { children: `Repeat the verb of the button.` }), ` After “Publish”, say “Published”, so the reader connects the two.`] }),
					C.jsxs(`li`, { children: [C.jsx(`strong`, { children: `Stay calm.` }), ` No “Oops”, no exclamation marks, no jokes in errors, and one apology at most when Skribly is at fault.`] }),
					C.jsxs(`li`, { children: [C.jsx(`strong`, { children: `Warnings say the consequence and the way out.` }), ` “Your plan ends in 3 days. Renew it to keep editing.”`] })
				] }) }),
				C.jsx(l, {
					good: C.jsx(i, {
						tone: `danger`,
						toneLabel: `Error`,
						title: `Could not publish the page`,
						children: `The server did not answer. Your changes are saved; try again in a minute.`
					}),
					goodText: `Say what failed, that the work is safe, and what to do.`,
					bad: C.jsx(i, {
						tone: `danger`,
						toneLabel: `Error`,
						title: `Oops! Something went wrong`,
						children: `Error 503.`
					}),
					badText: `Hide the cause behind a code, or leave the reader without a next step.`
				}),
				C.jsx(l, {
					good: C.jsx(i, {
						tone: `ok`,
						toneLabel: `Success`,
						title: `Invitation sent to ada@example.com`
					}),
					goodText: `Confirm the exact thing that happened.`,
					bad: C.jsx(i, {
						tone: `ok`,
						toneLabel: `Success`,
						title: `Success!`
					}),
					badText: `Repeat the tone word as the message.`
				})
			]
		}),
		C.jsxs(u, {
			id: `timing-and-focus`,
			title: `Timing and focus`,
			children: [C.jsx(p, { children: C.jsxs(`ul`, { children: [
				C.jsx(`li`, { children: `Errors and warnings never close on their own. Success and information toasts stay at least 5 seconds and pause while the pointer or focus is on them.` }),
				C.jsx(`li`, { children: `Move focus only for a blocking error after a submit, as FormErrorSummary does. Everything else is announced and leaves focus where it is.` }),
				C.jsx(`li`, { children: `Announce each message once. Render the live region empty first, then fill it; a region that appears with its text is often not read.` }),
				C.jsx(`li`, { children: `Put a toast’s action somewhere else too. A toast may close before a keyboard user reaches it, so Undo needs a second path, such as the item’s menu.` })
			] }) }), C.jsx(b, {
				language: `tsx`,
				title: `Announcing your own message`,
				code: `import { announce } from '@skribly/ui/theme'

announce(t('results', { count }))          // polite
announce(t('upload.failed'), 'assertive')  // errors only`
			})]
		})
	] });
}
export { A as FieldErrorsDemo, k as FlashDemo, D as LiveAlertDemo, j as MessagesPattern, O as ToastButtons, w as toneLabels };
