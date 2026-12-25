import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { t as r } from "./Button.BowyvRdH.js";
import { t as i } from "./Link.C_AS1Bun.js";
import { t as a } from "./EmptyState.HVdyF-0a.js";
import { _, d, g } from "./useOverflow.B66oVrUV.js";
import { t as l } from "./safeUrl.OLiFaaCH.js";
import { t as u } from "./useDateFormatter.Df062mD2.js";
import { t as s } from "./IconButton.BjJkKtVw.js";
import { t as f } from "./Badge.DcIR66lV.js";
var p = t(n(), 1), m = [`agent-waiting`];
function h(e) {
	return e.readAt === null;
}
function c(e, t = m) {
	return e.reason !== void 0 && t.includes(e.reason.id);
}
function o(e, t = m) {
	let n = (e) => {
		if (!h(e)) return t.length + 1;
		let n = e.reason ? t.indexOf(e.reason.id) : -1;
		return n === -1 ? t.length : n;
	};
	return e.toSorted((e, t) => n(e) - n(t) || Date.parse(t.createdAt) - Date.parse(e.createdAt) || e.id.localeCompare(t.id));
}
var v = g(), y = {
	success: {
		tone: `ok`,
		icon: `status.ok`,
		text: `text-ok`
	},
	info: {
		tone: `info`,
		icon: `status.info`,
		text: `text-info`
	},
	warning: {
		tone: `warn`,
		icon: `status.warning`,
		text: `text-warn`
	},
	error: {
		tone: `danger`,
		icon: `status.failed`,
		text: `text-danger`
	}
}, b = [
	`http`,
	`https`,
	`mailto`
], x = `rounded-sm text-fg no-underline outline-none data-hovered:underline data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-focus pointer-coarse:inline-block pointer-coarse:min-h-11 pointer-coarse:py-2.5`;
function S({ notification: e, labels: t, isPriority: n = !1, compact: r = !1, onOpen: a, onMarkRead: g, linkComponent: m, formatTime: c, container: o, className: S, ...C }) {
	let w = p.useRef(null), T = p.useRef(!1), E = p.useCallback(() => {
		T.current = !0, g?.(e.id);
	}, [g, e.id]), D = u({
		dateStyle: `medium`,
		timeStyle: `short`
	}), O = h(e);
	p.useEffect(() => {
		!O && T.current && (T.current = !1, (w.current?.querySelector(`a[href]`) ?? w.current)?.focus());
	}, [O]);
	let k = y[e.tone], A = new Date(e.createdAt), j = Number.isNaN(A.getTime()) ? e.createdAt : c ? c(A) : D.format(A), M = m ? (e) => v.jsx(m, { ...e }) : void 0, N = e.url === void 0 ? null : l(e.url, b), P = N ? v.jsx(i, {
		href: N,
		...M ? { render: M } : {},
		...a ? { onPress: () => a(e) } : {},
		className: x,
		children: e.title
	}) : v.jsx(`span`, { children: e.title });
	return v.jsxs(`li`, {
		...C,
		ref: w,
		tabIndex: -1,
		"data-unread": O || void 0,
		"data-priority": n || void 0,
		className: _(`grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-start gap-x-3 rounded-md text-body`, r ? `px-2 py-2` : `px-3 py-3`, `border-s-2`, O ? `border-accent bg-surface` : `border-transparent`, `outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`, S),
		children: [
			v.jsxs(`span`, {
				className: _(`relative mt-0.5 inline-flex size-5 items-center justify-center`, k.text),
				children: [v.jsx(d, {
					name: k.icon,
					"aria-hidden": !0,
					className: `size-4`
				}), t.tones ? v.jsx(`span`, {
					className: `sr-only`,
					children: t.tones[e.tone]
				}) : null]
			}),
			v.jsxs(`div`, {
				className: `min-w-0`,
				children: [
					v.jsxs(`p`, {
						className: _(`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 [overflow-wrap:anywhere]`, O ? `font-semibold text-fg` : `font-normal text-muted`),
						children: [O ? v.jsxs(v.Fragment, { children: [v.jsx(`span`, {
							"aria-hidden": !0,
							className: `size-2 shrink-0 rounded-full bg-accent forced-colors:bg-[Highlight]`
						}), v.jsx(`span`, {
							className: `sr-only`,
							children: `${t.unread}: `
						})] }) : null, P]
					}),
					v.jsxs(`div`, {
						className: `mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-caption text-muted`,
						children: [e.reason ? v.jsx(f, {
							size: `sm`,
							tone: n ? `warn` : `neutral`,
							...n ? { icon: v.jsx(d, { name: `agent.bot` }) } : {},
							...e.reason.description ? { title: e.reason.description } : {},
							children: e.reason.title
						}) : null, v.jsx(`time`, {
							dateTime: e.createdAt,
							className: `tabular-nums`,
							children: j
						})]
					}),
					e.body && !r ? v.jsx(`p`, {
						className: `mt-1.5 text-body text-muted [overflow-wrap:anywhere]`,
						children: e.body
					}) : null
				]
			}),
			O && g ? v.jsx(s, {
				label: t.markRead,
				size: `sm`,
				container: o ?? null,
				onPress: E,
				className: `pointer-coarse:size-11`,
				children: v.jsx(d, {
					name: `action.check`,
					"aria-hidden": !0
				})
			}) : v.jsx(`span`, { "aria-hidden": !0 })
		]
	});
}
var C = v.jsx(d, { name: `nav.inbox` });
function w({ notifications: e, labels: t, variant: n = `full`, priorityReasons: g = m, limit: u, viewAllHref: s, onOpen: f, onMarkRead: y, onMarkAllRead: b, linkComponent: x, formatTime: w, headingLevel: T = 2, hideTitle: E = !1, emptyAction: D, container: O, className: k, ...A }) {
	let j = p.useId(), M = n === `compact`, N = p.useMemo(() => o(e, g), [e, g]), P = u === void 0 ? N : N.slice(0, Math.max(0, u)), F = e.filter(h).length, I = function(e, t) {
		let n = p.useRef(null), r = p.useRef(t), [i, a] = p.useState(``);
		return p.useEffect(() => {
			r.current = t;
		}, [t]), p.useEffect(() => {
			let t = e.map((e) => e.id);
			if (n.current === null) {
				n.current = new Set(t);
				return;
			}
			let i = n.current, _ = e.filter((e) => !i.has(e.id) && h(e)).length;
			for (let e of t) i.add(e);
			_ > 0 && a(r.current(_));
		}, [e]), i;
	}(e, t.newItems), L = `h${T}`, R = p.useRef(null), z = p.useRef(!1);
	p.useEffect(() => {
		F > 0 || !z.current || (z.current = !1, R.current?.focus());
	}, [F]);
	let B = p.useCallback(() => {
		z.current = !0, b?.();
	}, [b]), V = s === void 0 ? null : l(s, [`http`, `https`]), { unread: H, markRead: U, tones: W } = t, G = p.useMemo(() => ({
		unread: H,
		markRead: U,
		...W ? { tones: W } : {}
	}), [
		H,
		U,
		W
	]);
	return v.jsxs(`section`, {
		...A,
		"aria-labelledby": j,
		"data-variant": n,
		className: _(`flex min-w-0 flex-col text-body text-fg`, M ? `gap-1` : `gap-3`, k),
		children: [
			v.jsxs(`div`, {
				className: _(`flex flex-wrap items-center justify-between gap-2`, E && !b && `sr-only`),
				children: [v.jsxs(L, {
					id: j,
					ref: R,
					tabIndex: -1,
					className: _(`flex min-w-0 items-center gap-2 font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`, M ? `text-body` : `text-title`, E && `sr-only`),
					children: [v.jsx(`span`, {
						className: `min-w-0 wrap-break-word`,
						children: t.title
					}), F > 0 && t.unreadCount ? v.jsx(`span`, {
						className: `text-caption font-normal text-muted tabular-nums`,
						children: t.unreadCount(F)
					}) : null]
				}), b && F > 0 ? v.jsxs(r, {
					variant: `ghost`,
					size: `sm`,
					onPress: B,
					className: `pointer-coarse:min-h-11`,
					children: [v.jsx(d, {
						name: `status.checked`,
						"aria-hidden": !0
					}), t.markAllRead]
				}) : null]
			}),
			P.length === 0 ? v.jsx(a, {
				size: M ? `sm` : `md`,
				headingLevel: T === 6 ? 6 : T + 1,
				icon: C,
				title: t.empty,
				...t.emptyDescription ? { description: t.emptyDescription } : {},
				...D ? { actions: D } : {}
			}) : v.jsx(`ul`, {
				"aria-labelledby": j,
				className: _(`m-0 flex list-none flex-col p-0`, M ? `gap-0.5` : `gap-1`),
				children: P.map((e) => v.jsx(S, {
					notification: e,
					labels: G,
					isPriority: h(e) && c(e, g),
					compact: M,
					...f ? { onOpen: f } : {},
					...y ? { onMarkRead: y } : {},
					...x ? { linkComponent: x } : {},
					...w ? { formatTime: w } : {},
					...O === void 0 ? {} : { container: O }
				}, e.id))
			}),
			V && t.viewAll ? v.jsx(i, {
				href: V,
				...x ? { render: (e) => v.jsx(x, { ...e }) } : {},
				className: `inline-flex min-h-control-sm items-center gap-1 self-start rounded-sm text-body text-accent-text underline-offset-2 outline-none data-hovered:underline data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-focus pointer-coarse:min-h-11`,
				children: t.viewAll
			}) : null,
			v.jsx(`output`, {
				className: `sr-only`,
				children: I
			})
		]
	});
}
var T = e({ default: () => M }), E = {
	title: `Notifications`,
	markAllRead: `Mark all as read`,
	markRead: `Mark as read`,
	unread: `Unread`,
	empty: `You are all caught up`,
	emptyDescription: `New notifications from your apps appear here.`,
	newItems: (e) => e === 1 ? `1 new notification` : `${e} new notifications`,
	unreadCount: (e) => `${e} unread`,
	viewAll: `See all notifications`,
	tones: {
		success: `Success`,
		info: `Information`,
		warning: `Warning`,
		error: `Error`
	}
}, D = (e) => new Date(Date.UTC(2026, 10, 19, 9, e)).toISOString(), O = {
	id: `n2`,
	app: `tracker`,
	tone: `warning`,
	title: `The agent waits for your answer on SK-14`,
	body: `It asks which of two migrations to keep.`,
	url: `#/inbox/n2`,
	createdAt: D(10),
	readAt: null,
	reason: {
		id: `agent-waiting`,
		title: `Agent waiting`,
		description: `An agent needs a person to go on`
	}
}, k = [
	{
		id: `n1`,
		app: `tracker`,
		tone: `info`,
		title: `Ola commented on SK-12, Sign-in page`,
		body: `Could the error say which field is wrong?`,
		url: `#/inbox/n1`,
		createdAt: D(40),
		readAt: null,
		reason: {
			id: `comment`,
			title: `Comment`
		}
	},
	O,
	{
		id: `n3`,
		app: `hub`,
		tone: `success`,
		title: `The nightly backup finished`,
		createdAt: D(5),
		readAt: D(20),
		reason: {
			id: `backup`,
			title: `Backup`
		}
	},
	{
		id: `n4`,
		app: `hub`,
		tone: `error`,
		title: `A sign-in from a new device was blocked`,
		url: `#/inbox/n4`,
		createdAt: D(0),
		readAt: D(2),
		reason: {
			id: `security`,
			title: `Security`
		}
	}
], A = (e) => new Intl.DateTimeFormat(`en-GB`, {
	hour: `2-digit`,
	minute: `2-digit`,
	timeZone: `UTC`
}).format(e);
function j({ compact: e = !1 }) {
	let [t, n] = p.useState(k), i = (e) => n((t) => t.map((t) => e === void 0 || t.id === e ? {
		...t,
		readAt: D(59)
	} : t));
	return e ? v.jsx(`div`, {
		className: `w-[min(22rem,100%)] rounded-lg border border-border bg-raised p-2 shadow-md`,
		children: v.jsx(w, {
			notifications: t,
			labels: E,
			variant: `compact`,
			limit: 3,
			viewAllHref: `#/inbox`,
			onMarkAllRead: () => i(),
			formatTime: A
		})
	}) : v.jsxs(`div`, {
		className: `flex max-w-2xl flex-col gap-3`,
		children: [v.jsx(w, {
			notifications: t,
			labels: E,
			onMarkRead: (e) => i(e),
			onMarkAllRead: () => i(),
			formatTime: A
		}), v.jsx(r, {
			variant: `outline`,
			size: `sm`,
			className: `self-start`,
			onPress: () => n((e) => [{
				id: `n${e.length + 1}`,
				app: `tracker`,
				tone: `warning`,
				title: `The agent waits for your answer on SK-${20 + e.length}`,
				url: `#/inbox/n${e.length + 1}`,
				createdAt: D(50),
				readAt: null,
				reason: {
					id: `agent-waiting`,
					title: `Agent waiting`
				}
			}, ...e]),
			children: `Bring a new notification`
		})]
	});
}
var M = {
	title: `Inbox`,
	status: `stable`,
	description: `The notifications of a person across the Skribly apps, newest first, with what waits for them on top.`,
	pl: {
		title: `Skrzynka powiadomień`,
		description: `Powiadomienia użytkownika ze wszystkich aplikacji Skribly, od najnowszych, z tym, co na niego czeka, na górze.`
	},
	demos: [
		{
			name: `Inbox`,
			components: [`Inbox`],
			description: `A list of the notifications the app passes in, typed after the notification contract of core. Unread items come before read ones, and an agent waiting for a person comes before every other reason. Each item shows its reason, its time in the locale of the person and, when it has a link, its title as the link. Mark one or all as read; a new item is announced. The component fetches nothing.`,
			accessibility: `A region named by the title, with the items as a list. Unread items say so in words to a screen reader and show a dot and a bolder title, never colour alone; the tone has a glyph and, with labels.tones, a word. Tab reaches each link and each mark-read button, which has its own label and a tooltip. When a mark-read button goes, the focus moves to the title link of its item (or the item), and after mark all read to the title. New unread items are announced politely, the first render is not. Every target is at least 44px on touch.`,
			pl: {
				description: `Lista powiadomień przekazanych przez aplikację, opisanych typem kontraktu powiadomień z core. Nieprzeczytane są przed przeczytanymi, a agent czekający na użytkownika jest przed każdym innym powodem. Każda pozycja pokazuje powód, czas w formacie regionalnym użytkownika i, gdy ma link, tytuł jako link. Oznacz jedno lub wszystkie jako przeczytane; nową pozycję ogłasza region statusu. Komponent niczego nie pobiera.`,
				accessibility: `Region nazwany tytułem, z pozycjami jako listą. Nieprzeczytane pozycje mówią o tym czytnikowi ekranu słowem i pokazują kropkę oraz grubszy tytuł, nigdy sam kolor; ton ma glif, a z labels.tones także słowo. Tab dochodzi do każdego linku i każdego przycisku oznaczenia jako przeczytane, który ma własną etykietę i dymek podpowiedzi. Gdy przycisk oznaczenia znika, fokus przechodzi na link tytułu tej pozycji (albo na samą pozycję), a po oznaczeniu wszystkich na tytuł. Nowe nieprzeczytane pozycje ogłasza region statusu typu polite, pierwszego wyświetlenia nie. Każdy cel ma co najmniej 44px na ekranie dotykowym.`
			},
			usage: `<Inbox
  notifications={notifications}
  labels={labels}
  onOpen={(item) => markRead(item.id)}
  onMarkRead={markRead}
  onMarkAllRead={markAllRead}
  linkComponent={Link}
/>`,
			render: () => v.jsx(j, {})
		},
		{
			name: `Inbox, compact`,
			components: [`Inbox`],
			description: `The compact variant for the notifications slot of AppShell: shorter rows without the body, a limit and a link to the full inbox.`,
			pl: { description: `Wariant kompaktowy do miejsca na powiadomienia w AppShell: niższe wiersze bez treści, limit i link do pełnej skrzynki.` },
			usage: `<AppShell
  notifications={{
    label: 'Notifications, 2 new',
    title: 'Notifications',
    badge: 2,
    content: <Inbox notifications={items} labels={labels} variant="compact" limit={5} viewAllHref="/inbox" hideTitle />
  }}
/>`,
			render: () => v.jsx(j, { compact: !0 })
		},
		{
			name: `Inbox, empty`,
			components: [`Inbox`],
			description: `With no notifications the inbox shows its empty state, with the words of labels.empty.`,
			pl: { description: `Bez powiadomień skrzynka pokazuje stan pustej listy ze słowami z labels.empty.` },
			render: () => v.jsx(w, {
				notifications: [],
				labels: E
			})
		},
		{
			name: `InboxItem`,
			components: [`InboxItem`],
			description: `One notification on its own, for a list an app lays out itself. isPriority gives the reason its warning badge.`,
			accessibility: `Put it inside a ul or ol: it is a list item. Unread says so in words to a screen reader, with a dot and a bolder title, never colour alone. The title is a link only for an http, https or mailto url or a relative one; any other scheme leaves plain text. The mark-read button has its own label; when it goes, the focus moves to the title link or to the item.`,
			pl: {
				description: `Jedno powiadomienie osobno, do listy, którą aplikacja układa sama. isPriority daje powodowi plakietkę ostrzeżenia.`,
				accessibility: `Umieść je w ul albo ol: to pozycja listy. Nieprzeczytane mówi o tym czytnikowi ekranu słowem, z kropką i grubszym tytułem, nigdy samym kolorem. Tytuł jest linkiem tylko dla adresu http, https, mailto albo względnego; każdy inny schemat zostawia zwykły tekst. Przycisk oznaczenia jako przeczytane ma własną etykietę; gdy znika, fokus przechodzi na link tytułu albo na pozycję.`
			},
			usage: `<ul>
  <InboxItem notification={item} labels={labels} isPriority onMarkRead={markRead} linkComponent={Link} />
</ul>`,
			render: () => v.jsx(`ul`, {
				className: `m-0 max-w-2xl list-none p-0`,
				children: v.jsx(S, {
					notification: O,
					labels: E,
					isPriority: !0,
					formatTime: A,
					onMarkRead: () => {}
				})
			})
		}
	]
};
export { T as t };
