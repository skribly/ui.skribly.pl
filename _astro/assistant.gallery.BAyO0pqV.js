import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
import { _ as r, g as i } from "./useOverflow.B66oVrUV.js";
var a = t(n(), 1), o = `<svg class="sk-icon" data-icon="ai.sparkles" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>`, s = `<svg class="sk-icon" data-icon="action.close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
function c(e, t, n, r) {
	let i = e.createElement(t);
	return n && (i.className = n), r !== void 0 && (i.textContent = r), i;
}
var l = 0;
function u(e, t, n, { doc: r = e.ownerDocument } = {}) {
	let i = `sk-assistant-${++l}`, a = c(r, `button`, `sk-icon-button sk-assistant-button`);
	a.type = `button`, a.setAttribute(`aria-haspopup`, `dialog`), a.setAttribute(`aria-label`, n.open), a.title = n.open, a.innerHTML = o;
	let u = c(r, `dialog`, `sk-assistant`);
	u.setAttribute(`aria-labelledby`, `${i}-title`);
	let d = c(r, `div`, `sk-assistant__head`), f = c(r, `h2`, `sk-assistant__title`, n.title);
	f.id = `${i}-title`;
	let p = c(r, `button`, `sk-icon-button`);
	p.type = `button`, p.setAttribute(`aria-label`, n.close), p.innerHTML = s, d.append(f, p);
	let m = c(r, `div`, `sk-assistant__log`);
	m.setAttribute(`role`, `log`), m.setAttribute(`aria-live`, `polite`), m.setAttribute(`aria-label`, n.log), m.tabIndex = 0;
	let h = c(r, `p`, `sk-assistant__status`);
	h.setAttribute(`role`, `status`);
	let g = c(r, `form`, `sk-assistant__form`);
	g.noValidate = !0;
	let _ = c(r, `label`, `sk-assistant__label`, n.questionLabel);
	_.htmlFor = `${i}-question`;
	let v = c(r, `span`, `sk-assistant__hint`, n.questionHint);
	v.id = `${i}-hint`;
	let y = c(r, `textarea`, `sk-assistant__input`);
	y.id = `${i}-question`, y.rows = 3, y.setAttribute(`aria-describedby`, `${v.id} ${i}-status`), h.id = `${i}-status`;
	let b = c(r, `button`, `sk-assistant__send`, n.send);
	b.type = `submit`, g.append(_, v, y);
	let x = t.kind === `team`, S = null;
	if (x && n.emailLabel) {
		let e = c(r, `label`, `sk-assistant__label`, n.emailLabel);
		if (e.htmlFor = `${i}-email`, S = c(r, `input`, `sk-assistant__input`), S.id = `${i}-email`, S.type = `email`, S.autocomplete = `email`, S.maxLength = 254, g.append(e), n.emailHint) {
			let e = c(r, `span`, `sk-assistant__hint`, n.emailHint);
			e.id = `${i}-email-hint`, S.setAttribute(`aria-describedby`, e.id), g.append(e);
		}
		g.append(S);
	}
	g.append(b);
	let C = c(r, `p`, `sk-assistant__privacy`, n.privacyNote);
	if (x && t.sentHref) {
		let e = c(r, `a`, `sk-assistant__privacy-link`, n.whatIsSent);
		e.href = t.sentHref, C.append(` `, e);
	}
	u.append(d, m, ...x ? [] : [function(e, t, n) {
		let r = c(e, `p`, `sk-ai-note`), i = c(e, `a`, `sk-ai-note__link`, n.whatIsSent);
		return i.href = t.sentHref, r.append(c(e, `span`, `sk-ai-note__badge`, n.aiGenerated), c(e, `span`, `sk-ai-note__model`, `${n.model}: ${t.model}`), c(e, `span`, `sk-ai-note__provider`, `${n.provider}: ${t.provider}`), i), r;
	}(r, t, n)], C, h, g), e.append(a, u);
	let w = null, T = null, E = (e, i, a = [], o) => {
		let s = c(r, `div`, `sk-assistant__message`);
		if (s.append(c(r, `strong`, `sk-assistant__who`, e), c(r, `p`, `sk-assistant__text`, i)), a.length) {
			let e = c(r, `ul`, `sk-assistant__sources`);
			e.setAttribute(`aria-label`, n.sources);
			for (let t of a) {
				let n = c(r, `li`), i = c(r, `a`, void 0, t.title);
				i.href = t.href, n.append(i), e.append(n);
			}
			s.append(e);
		}
		if (o && t.sendToTeam && n.sendToTeam) {
			let e = c(r, `button`, `sk-assistant__escalate`, n.sendToTeam);
			e.type = `button`, e.addEventListener(`click`, () => {
				if (!t.sendToTeam) return;
				e.disabled = !0, h.textContent = n.sending;
				let r = new AbortController(), i = t.sendToTeam;
				(async () => {
					try {
						let e = await i(o.question, { signal: r.signal });
						h.textContent = n.sentToTeam ?? e.text, E(n.assistant, e.text);
					} catch {
						e.disabled = !1, h.textContent = n.error;
					}
				})();
			}), s.append(e);
		}
		m.append(s), m.scrollTop = m.scrollHeight;
	}, D = () => {
		u.open || (w = r.activeElement, u.showModal(), y.focus());
	}, O = () => {
		T?.abort(), T = null, u.close();
	};
	return a.addEventListener(`click`, D), p.addEventListener(`click`, O), u.addEventListener(`keydown`, (e) => {
		if (e.key === `Escape`) {
			e.preventDefault(), O();
			return;
		}
		if (e.key !== `Tab`) return;
		let t = [...u.querySelectorAll(`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])`)];
		if (t.length === 0) return;
		let n = t[0], i = t[t.length - 1];
		e.shiftKey && r.activeElement === n ? (e.preventDefault(), i?.focus()) : !e.shiftKey && r.activeElement === i && (e.preventDefault(), n?.focus());
	}), u.addEventListener(`click`, (e) => {
		e.target === u && O();
	}), u.addEventListener(`close`, () => {
		T?.abort(), T = null, b.removeAttribute(`aria-disabled`), h.textContent = ``, w instanceof HTMLElement && w !== r.body ? w.focus() : a.focus();
	}), g.addEventListener(`submit`, (e) => {
		if (e.preventDefault(), T) return;
		let r = y.value.trim();
		if (!r) {
			h.textContent = n.emptyQuestion, y.setAttribute(`aria-invalid`, `true`), y.focus();
			return;
		}
		y.removeAttribute(`aria-invalid`), E(n.you, r), y.value = ``, h.textContent = n.sending, b.setAttribute(`aria-disabled`, `true`);
		let i = new AbortController();
		T = i, (async () => {
			try {
				let e = S?.value.trim() ?? ``, a = await t.ask(r, {
					signal: i.signal,
					...e === `` ? {} : { email: e }
				});
				if (T !== i) return;
				T = null, b.removeAttribute(`aria-disabled`), h.textContent = ``, E(n.assistant, a.text, a.sources, a.fallbackToTeam ? { question: r } : void 0);
			} catch {
				if (T !== i) return;
				T = null, b.removeAttribute(`aria-disabled`), h.textContent = n.error, y.value = r, y.focus();
			}
		})();
	}), {
		button: a,
		dialog: u,
		destroy() {
			T?.abort(), a.remove(), u.remove();
		}
	};
}
var d = i();
function f({ adapter: e, labels: t, inline: n = !1, className: i }) {
	let o = a.useRef(null);
	return a.useEffect(() => {
		let n = o.current;
		if (!n) return;
		let r = u(n, e, t);
		return () => r.destroy();
	}, [e, t]), d.jsx(`div`, {
		ref: o,
		className: r(n && `sk-assistant-host--inline`, i)
	});
}
var p = e({ default: () => g }), m = {
	open: `Ask the assistant`,
	title: `Ask the assistant`,
	close: `Close the assistant`,
	log: `Conversation`,
	questionLabel: `Your question`,
	questionHint: `Write in your own words, then press Send.`,
	send: `Send`,
	sending: `Sending…`,
	emptyQuestion: `Write a question first.`,
	error: `The assistant did not answer. Your question is back in the field.`,
	you: `You`,
	assistant: `Assistant`,
	sources: `Sources`,
	aiGenerated: `AI generated`,
	model: `Model`,
	provider: `Provider`,
	whatIsSent: `What is sent`,
	privacyNote: `Your question is sent to the model named below. This demo sends nothing.`
}, h = {
	model: `Demo model`,
	provider: `Demo provider`,
	sentHref: `#sent`,
	ask: (e, { signal: t }) => new Promise((n, r) => {
		let i = setTimeout(() => n({
			text: `This is a canned answer to "${e}". A real adapter would call a model here.`,
			sources: [{
				title: `Getting started`,
				href: `#start`
			}]
		}), 300);
		t.addEventListener(`abort`, () => {
			clearTimeout(i), r(new DOMException(`Aborted`, `AbortError`));
		});
	})
}, g = {
	title: `Assistant`,
	status: `stable`,
	description: `The assistant widget, interface only: a button, a dialog and a conversation log. It talks to an adapter that the page passes in, and sends nothing itself.`,
	pl: {
		title: `Asystent`,
		description: `Widżet asystenta, tylko interfejs: przycisk, okno dialogowe i dziennik rozmowy. Rozmawia z adapterem, który przekazuje strona, i sam nic nie wysyła.`
	},
	demos: [{
		name: `AssistantWidget`,
		components: [`AssistantWidget`],
		description: `A button that opens a dialog with a question field, the conversation and the AI note. The page passes an adapter with an ask function, the model, the provider and the link to what is sent. Every label is a prop. This demo uses a fake adapter with canned answers.`,
		usage: `const adapter = {
  model: 'Example model 1',
  provider: 'Example provider',
  sentHref: '/privacy#ai',
  ask: async (question, { signal }) => ({ text: await callYourService(question, signal) })
}

<AssistantWidget adapter={adapter} labels={labels} />`,
		accessibility: `The button is a real button that opens a real dialog: focus moves to the question field, stays inside while the dialog is open, and returns to the button on close. Escape closes it. The conversation is a log region, so each answer is read out as it arrives; sending, an empty question and an error are announced in a status region. Reduced motion and the panel's motion switch stop the opening animation. It works at 320 px.`,
		pl: {
			description: `Przycisk, który otwiera okno dialogowe z polem na pytanie, rozmową i notatką o AI. Strona przekazuje adapter z funkcją ask, modelem, dostawcą i linkiem do tego, co jest wysyłane. Każda etykieta jest propem. Ten przykład używa udawanego adaptera z gotowymi odpowiedziami.`,
			accessibility: `Przycisk jest prawdziwym przyciskiem, który otwiera prawdziwe okno dialogowe: fokus przechodzi do pola pytania, zostaje w oknie, dopóki jest otwarte, i wraca na przycisk po zamknięciu. Escape zamyka okno. Rozmowa jest regionem dziennika, więc każda odpowiedź jest odczytywana, gdy się pojawi; wysyłanie, puste pytanie i błąd ogłasza region statusu. Ograniczony ruch i przełącznik ruchu w panelu zatrzymują animację otwarcia. Działa przy 320 px.`
		},
		render: () => d.jsx(f, {
			inline: !0,
			adapter: h,
			labels: m
		})
	}]
};
export { p as t };
