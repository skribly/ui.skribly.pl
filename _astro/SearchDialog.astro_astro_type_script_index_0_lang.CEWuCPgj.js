import { t as e } from "./strings.C1POu10y.js";
function t(e, t = document) {
	let n = new DOMParser().parseFromString(`<body>${e}</body>`, `text/html`), r = t.createDocumentFragment();
	for (let e of n.body.childNodes) if (e.nodeType === Node.ELEMENT_NODE && e.tagName === `MARK`) {
		let n = t.createElement(`mark`);
		n.textContent = e.textContent, r.append(n);
	} else r.append(t.createTextNode(e.textContent ?? ``));
	return r;
}
async function n(e) {
	let t = await import(e);
	return await t.options?.({ excerptLength: 24 }), await t.init?.(), t;
}
async function r(e, t, n = 8) {
	let r = e.debouncedSearch ? await e.debouncedSearch(t, {}, 160) : await e.search(t);
	return r ? (await Promise.all(r.results.slice(0, n).map((e) => e.data()))).map((e) => ({
		url: e.url,
		title: e.meta?.title ?? e.url,
		excerpt: e.excerpt
	})) : null;
}
var i = document.querySelector(`[data-sk-search]`);
i && function(i, { load: a = n, doc: o = document } = {}) {
	if (`skReady` in i.dataset) return;
	i.dataset.skReady = ``;
	let s = i.querySelector(`[data-sk-search-input]`), c = i.querySelector(`[data-sk-search-results]`), l = i.querySelector(`[data-sk-search-status]`);
	if (!s || !c || !l) return;
	let u = i.dataset, d = i.dataset.pagefind ?? `/pagefind/pagefind.js`, f = null, p = null, m = 0, h = () => [...c.querySelectorAll(`a`)], g = (n) => {
		c.replaceChildren(...n.map((e) => {
			let n = o.createElement(`li`), r = o.createElement(`a`);
			r.href = e.url, r.className = `sk-search__hit`;
			let i = o.createElement(`span`);
			i.className = `sk-search__title`, i.textContent = e.title;
			let a = o.createElement(`span`);
			return a.className = `sk-search__excerpt`, a.append(t(e.excerpt, o)), r.append(i, a), n.append(r), n;
		})), l.textContent = n.length ? e(n.length, u) : u.searchEmpty;
	}, _ = async () => {
		let e = s.value.trim(), t = ++m;
		if (!e) c.replaceChildren(), l.textContent = ``;
		else {
			l.textContent = u.searchLoading;
			try {
				f ??= a(d);
				let n = await r(await f, e);
				n && t === m && g(n);
			} catch {
				f = null, t === m && (l.textContent = u.searchOffline);
			}
		}
	}, v = () => {
		i.open || (p = o.activeElement, i.showModal(), s.focus(), s.select());
	};
	s.addEventListener(`input`, () => void _()), i.addEventListener(`keydown`, (e) => {
		if (e.key === `Escape`) {
			e.preventDefault(), i.close();
			return;
		}
		let t = h(), n = t.indexOf(o.activeElement);
		e.key === `ArrowDown` && t.length ? (e.preventDefault(), t[Math.min(n + 1, t.length - 1)]?.focus()) : e.key === `ArrowUp` && n !== -1 && (e.preventDefault(), n === 0 ? s.focus() : t[n - 1]?.focus());
	}), i.addEventListener(`close`, () => {
		p instanceof HTMLElement && p !== o.body ? p.focus() : o.activeElement instanceof HTMLElement && i.contains(o.activeElement) && o.activeElement.blur();
	}), i.addEventListener(`click`, (e) => {
		e.target === i && i.close();
	}), i.querySelector(`[data-sk-search-close]`)?.addEventListener(`click`, () => i.close());
	for (let e of o.querySelectorAll(`[data-sk-search-open]`)) e.addEventListener(`click`, v);
	o.addEventListener(`keydown`, (e) => {
		(function(e) {
			if (e.isComposing || e.altKey) return !1;
			let t = e.key.toLowerCase();
			return t === `k` && (e.ctrlKey || e.metaKey) && !e.shiftKey ? !0 : t === `/` && !e.ctrlKey && !e.metaKey && !function(e) {
				if (!e || typeof e.closest != `function`) return !1;
				let t = e;
				return t.isContentEditable ? !0 : !!t.closest(`input, textarea, select, [contenteditable=""], [contenteditable="true"]`);
			}(e.target);
		})(e) && (e.preventDefault(), i.open ? s.focus() : v());
	});
	let y = new URLSearchParams(o.defaultView?.location.search ?? ``).get(`q`)?.trim();
	y && (v(), s.value = y, _());
}(i);
