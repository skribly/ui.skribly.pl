import { n as e } from "./strings.C1POu10y.js";
var t = class extends Error {
	name = `AskSkriblyError`;
	status;
	problem;
	constructor(e, t) {
		super(`Ask Skribly answered ${e}`), this.status = e, this.problem = t;
	}
};
function n({ endpoint: e, locale: n, sentText: r, sentHref: i, token: a, fetcher: o = (e, t) => globalThis.fetch(e, t) }) {
	return {
		kind: `team`,
		model: ``,
		provider: ``,
		sentHref: i,
		async ask(i, { signal: s, email: c }) {
			let l = await a(s), u = await o(e, {
				method: `POST`,
				headers: { "Content-Type": `application/json` },
				body: JSON.stringify({
					question: i,
					...c === void 0 ? {} : { email: c },
					locale: n,
					turnstileToken: l
				}),
				credentials: `omit`,
				signal: s
			});
			if (u.status !== 202) throw new t(u.status, await u.json().catch(() => null));
			return { text: r };
		}
	};
}
var r = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`;
function i({ siteKey: e, container: t, action: n = `ask`, doc: i = t.ownerDocument }) {
	let a = null, o = null, s = (e) => {
		let t = o;
		o = null, t && (typeof e == `string` ? t.resolve(e) : t.reject(e));
	}, c = () => ((a ??= function(e) {
		let t = e.defaultView;
		return t?.turnstile ? Promise.resolve(t.turnstile) : new Promise((n, i) => {
			let a = e.querySelector(`script[src="${r}"]`);
			a || (a = e.createElement(`script`), a.src = r, a.async = !0, e.head.append(a)), a.addEventListener(`load`, () => t?.turnstile ? n(t.turnstile) : i(Error(`turnstile`))), a.addEventListener(`error`, () => i(Error(`turnstile`)));
		});
	}(i).then((r) => ({
		api: r,
		id: r.render(t, {
			sitekey: e,
			action: n,
			execution: `execute`,
			appearance: `interaction-only`,
			callback: (e) => s(e),
			"error-callback": () => s(Error(`turnstile`)),
			"expired-callback": () => s(Error(`turnstile`))
		})
	}))).catch(() => {
		a = null;
	}), a), l = () => s(Error(`aborted`));
	return async (e) => {
		let { api: t, id: n } = await c();
		return new Promise((r, i) => {
			e.addEventListener(`abort`, l, { once: !0 }), o = {
				resolve: (i) => {
					e.removeEventListener(`abort`, l), t.reset(n), r(i);
				},
				reject: (r) => {
					e.removeEventListener(`abort`, l), t.reset(n), i(r);
				}
			}, t.execute(n);
		});
	};
}
function a(e, t, n, r) {
	let i = e.createElement(t);
	return n && (i.className = n), r !== void 0 && (i.textContent = r), i;
}
var o = 0;
function s(e, t, n, { doc: r = e.ownerDocument } = {}) {
	let i = `sk-assistant-${++o}`, s = a(r, `button`, `sk-icon-button sk-assistant-button`);
	s.type = `button`, s.setAttribute(`aria-haspopup`, `dialog`), s.setAttribute(`aria-label`, n.open), s.title = n.open, s.innerHTML = `<svg class="sk-icon" data-icon="ai.sparkles" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>`;
	let c = a(r, `dialog`, `sk-assistant`);
	c.setAttribute(`aria-labelledby`, `${i}-title`);
	let l = a(r, `div`, `sk-assistant__head`), u = a(r, `h2`, `sk-assistant__title`, n.title);
	u.id = `${i}-title`;
	let d = a(r, `button`, `sk-icon-button`);
	d.type = `button`, d.setAttribute(`aria-label`, n.close), d.innerHTML = `<svg class="sk-icon" data-icon="action.close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`, l.append(u, d);
	let f = a(r, `div`, `sk-assistant__log`);
	f.setAttribute(`role`, `log`), f.setAttribute(`aria-live`, `polite`), f.setAttribute(`aria-label`, n.log), f.tabIndex = 0;
	let p = a(r, `p`, `sk-assistant__status`);
	p.setAttribute(`role`, `status`);
	let m = a(r, `form`, `sk-assistant__form`);
	m.noValidate = !0;
	let h = a(r, `label`, `sk-assistant__label`, n.questionLabel);
	h.htmlFor = `${i}-question`;
	let g = a(r, `span`, `sk-assistant__hint`, n.questionHint);
	g.id = `${i}-hint`;
	let _ = a(r, `textarea`, `sk-assistant__input`);
	_.id = `${i}-question`, _.rows = 3, _.setAttribute(`aria-describedby`, `${g.id} ${i}-status`), p.id = `${i}-status`;
	let v = a(r, `button`, `sk-assistant__send`, n.send);
	v.type = `submit`, m.append(h, g, _);
	let y = t.kind === `team`, b = null;
	if (y && n.emailLabel) {
		let e = a(r, `label`, `sk-assistant__label`, n.emailLabel);
		if (e.htmlFor = `${i}-email`, b = a(r, `input`, `sk-assistant__input`), b.id = `${i}-email`, b.type = `email`, b.autocomplete = `email`, b.maxLength = 254, m.append(e), n.emailHint) {
			let e = a(r, `span`, `sk-assistant__hint`, n.emailHint);
			e.id = `${i}-email-hint`, b.setAttribute(`aria-describedby`, e.id), m.append(e);
		}
		m.append(b);
	}
	m.append(v);
	let x = a(r, `p`, `sk-assistant__privacy`, n.privacyNote);
	if (y && t.sentHref) {
		let e = a(r, `a`, `sk-assistant__privacy-link`, n.whatIsSent);
		e.href = t.sentHref, x.append(` `, e);
	}
	c.append(l, f, ...y ? [] : [function(e, t, n) {
		let r = a(e, `p`, `sk-ai-note`), i = a(e, `a`, `sk-ai-note__link`, n.whatIsSent);
		return i.href = t.sentHref, r.append(a(e, `span`, `sk-ai-note__badge`, n.aiGenerated), a(e, `span`, `sk-ai-note__model`, `${n.model}: ${t.model}`), a(e, `span`, `sk-ai-note__provider`, `${n.provider}: ${t.provider}`), i), r;
	}(r, t, n)], x, p, m), e.append(s, c);
	let S = null, C = null, w = (e, i, o = [], s) => {
		let c = a(r, `div`, `sk-assistant__message`);
		if (c.append(a(r, `strong`, `sk-assistant__who`, e), a(r, `p`, `sk-assistant__text`, i)), o.length) {
			let e = a(r, `ul`, `sk-assistant__sources`);
			e.setAttribute(`aria-label`, n.sources);
			for (let t of o) {
				let n = a(r, `li`), i = a(r, `a`, void 0, t.title);
				i.href = t.href, n.append(i), e.append(n);
			}
			c.append(e);
		}
		if (s && t.sendToTeam && n.sendToTeam) {
			let e = a(r, `button`, `sk-assistant__escalate`, n.sendToTeam);
			e.type = `button`, e.addEventListener(`click`, () => {
				if (!t.sendToTeam) return;
				e.disabled = !0, p.textContent = n.sending;
				let r = new AbortController(), i = t.sendToTeam;
				(async () => {
					try {
						let e = await i(s.question, { signal: r.signal });
						p.textContent = n.sentToTeam ?? e.text, w(n.assistant, e.text);
					} catch {
						e.disabled = !1, p.textContent = n.error;
					}
				})();
			}), c.append(e);
		}
		f.append(c), f.scrollTop = f.scrollHeight;
	}, T = () => {
		c.open || (S = r.activeElement, c.showModal(), _.focus());
	}, E = () => {
		C?.abort(), C = null, c.close();
	};
	return s.addEventListener(`click`, T), d.addEventListener(`click`, E), c.addEventListener(`keydown`, (e) => {
		if (e.key === `Escape`) {
			e.preventDefault(), E();
			return;
		}
		if (e.key !== `Tab`) return;
		let t = [...c.querySelectorAll(`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])`)];
		if (t.length === 0) return;
		let n = t[0], i = t[t.length - 1];
		e.shiftKey && r.activeElement === n ? (e.preventDefault(), i?.focus()) : !e.shiftKey && r.activeElement === i && (e.preventDefault(), n?.focus());
	}), c.addEventListener(`click`, (e) => {
		e.target === c && E();
	}), c.addEventListener(`close`, () => {
		C?.abort(), C = null, v.removeAttribute(`aria-disabled`), p.textContent = ``, S instanceof HTMLElement && S !== r.body ? S.focus() : s.focus();
	}), m.addEventListener(`submit`, (e) => {
		if (e.preventDefault(), C) return;
		let r = _.value.trim();
		if (!r) {
			p.textContent = n.emptyQuestion, _.setAttribute(`aria-invalid`, `true`), _.focus();
			return;
		}
		_.removeAttribute(`aria-invalid`), w(n.you, r), _.value = ``, p.textContent = n.sending, v.setAttribute(`aria-disabled`, `true`);
		let i = new AbortController();
		C = i, (async () => {
			try {
				let e = b?.value.trim() ?? ``, a = await t.ask(r, {
					signal: i.signal,
					...e === `` ? {} : { email: e }
				});
				if (C !== i) return;
				C = null, v.removeAttribute(`aria-disabled`), p.textContent = ``, w(n.assistant, a.text, a.sources, a.fallbackToTeam ? { question: r } : void 0);
			} catch {
				if (C !== i) return;
				C = null, v.removeAttribute(`aria-disabled`), p.textContent = n.error, _.value = r, _.focus();
			}
		})();
	}), {
		button: s,
		dialog: c,
		destroy() {
			C?.abort(), s.remove(), c.remove();
		}
	};
}
function c(t, n = {}) {
	let r = e(t, n);
	return {
		open: r.assistantOpen,
		title: r.assistantTitle,
		close: r.assistantClose,
		log: r.assistantLog,
		questionLabel: r.assistantQuestion,
		questionHint: r.assistantHint,
		send: r.assistantSend,
		sending: r.assistantSending,
		emptyQuestion: r.assistantEmpty,
		error: r.assistantError,
		you: r.assistantYou,
		assistant: r.assistantName,
		sources: r.assistantSources,
		aiGenerated: r.aiGenerated,
		model: r.aiModel,
		provider: r.aiProvider,
		whatIsSent: r.aiSent,
		privacyNote: r.assistantPrivacy
	};
}
function l(e, t = window) {
	if (`skReady` in e.dataset) return null;
	let n = t.skriblyAssistantAdapter;
	if (!n) return null;
	e.dataset.skReady = ``;
	let r = s(e, n, JSON.parse(e.dataset.labels ?? `{}`));
	return e.hidden = !1, r;
}
function u(t, n = {}) {
	let r = e(t, n);
	return {
		...c(t, n),
		privacyNote: r.askPrivacy,
		emailLabel: r.askEmail,
		emailHint: r.askEmailHint
	};
}
function d(t) {
	if (`skReady` in t.dataset) return null;
	let { endpoint: r, siteKey: a, lang: o, sentHref: c = `` } = t.dataset;
	if (!function(e, t) {
		if (!e || !t) return !1;
		try {
			let t = new URL(e);
			return t.protocol === `https:` || [`localhost`, `127.0.0.1`].includes(t.hostname);
		} catch {
			return !1;
		}
	}(r, a) || r === void 0 || a === void 0) return null;
	let l = o === `pl` ? `pl` : `en`;
	t.dataset.skReady = ``;
	let d = u(l), f = t.ownerDocument.createElement(`div`);
	f.className = `sk-assistant__challenge`;
	let p = s(t, n({
		endpoint: r,
		locale: l,
		sentText: e(l).askSent,
		sentHref: c,
		token: i({
			siteKey: a,
			container: f
		})
	}), d);
	return p.dialog.querySelector(`form`)?.before(f), t.hidden = !1, p;
}
for (let e of document.querySelectorAll(`[data-sk-assistant]`)) e.dataset.endpoint ? d(e) : l(e);
