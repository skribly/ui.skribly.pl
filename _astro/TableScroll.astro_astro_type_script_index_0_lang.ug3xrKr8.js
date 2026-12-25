import { n as e } from "./strings.C1POu10y.js";
var t = 0;
function n(e) {
	if (!(e instanceof HTMLTableElement) || e.closest(`[data-sk-table="off"], astro-island, .sk-table--stack`) || `skTableReady` in e.dataset) return !1;
	let t = e.rows[0];
	return t !== void 0 && t.cells.length >= 2;
}
function r(e) {
	return Array.from(e.rows).map((e) => Array.from(e.cells));
}
function i(n, i = window, a = {}) {
	let o = i.document, s = e(function(e) {
		return e.documentElement.lang.toLowerCase().startsWith(`pl`) ? `pl` : `en`;
	}(o), a);
	n.dataset.skTableReady = ``, t += 1;
	let c = function(e, t) {
		let n = e.parentElement;
		if (n && n.matches(`.sk-table-wrap, .table-scroll, [data-scroll], .sk-table-scroll__box`) && n.children.length === 1) return n;
		let r = t.createElement(`div`);
		return r.className = `sk-table-scroll__box`, e.replaceWith(r), r.append(e), r;
	}(n, o), l = o.createElement(`div`);
	l.className = `sk-table-scroll`, c.replaceWith(l), l.append(c), c.classList.add(`sk-table-scroll__box`);
	let u = o.createElement(`p`);
	u.className = `sk-table-scroll__hint`, u.id = `sk-table-hint-${t}`, u.textContent = s.tableHint, u.hidden = !0, l.before(u);
	let d = function(e) {
		let t = e.dataset.skTable;
		return t === `cards` || t === `priority` ? t : `scroll`;
	}(n);
	if (d !== `scroll` && (n.dataset.skPhone = d), d === `cards` && function(e) {
		let t = e.tHead?.rows[0];
		if (!t) return;
		let n = Array.from(t.cells).map((e) => e.textContent?.trim() ?? ``);
		e.setAttribute(`role`, `table`);
		for (let t of [
			e.tHead,
			...Array.from(e.tBodies),
			e.tFoot
		]) if (t) {
			t.setAttribute(`role`, `rowgroup`);
			for (let r of Array.from(t.rows)) r.setAttribute(`role`, `row`), Array.from(r.cells).forEach((r, i) => {
				let a = r.tagName === `TH`;
				r.setAttribute(`role`, t === e.tHead ? `columnheader` : a ? `rowheader` : `cell`), t !== e.tHead && !(a && i === 0) && n[i] && r.setAttribute(`data-label`, n[i]);
			});
		}
	}(n), d === `priority`) {
		let e = function(e) {
			let t = e.tHead?.rows[0];
			if (!t) return [];
			let n = Array.from(t.cells).filter((e) => e.dataset.skPriority === `low`), i = n.map((e) => e.cellIndex);
			for (let t of r(e)) for (let e of i) t[e]?.setAttribute(`data-sk-priority`, `low`);
			return n;
		}(n);
		e.length > 0 && l.before(function(e, t, n, i, a) {
			let o = e.rows[0]?.cells.length ?? 0, s = n.createElement(`div`);
			s.className = `sk-table-scroll__tools`;
			let c = n.createElement(`fieldset`);
			c.className = `sk-table-scroll__panel`, c.id = `sk-table-columns-${i}`, c.hidden = !0;
			let l = n.createElement(`legend`);
			l.textContent = a.columns, c.append(l);
			let u = n.createElement(`button`);
			u.type = `button`, u.className = `sk-button sk-button--outline sk-button--sm`, u.setAttribute(`aria-controls`, c.id), u.setAttribute(`aria-expanded`, `false`);
			let d = () => {
				let e = t.filter((e) => !e.hasAttribute(`data-sk-shown`)).length;
				u.textContent = `${a.columns} · ${a.count(o - e, o)}`;
			};
			u.addEventListener(`click`, () => {
				c.hidden = !c.hidden, u.setAttribute(`aria-expanded`, String(!c.hidden));
			});
			for (let i of t) {
				let t = n.createElement(`label`), a = n.createElement(`input`);
				a.type = `checkbox`, a.addEventListener(`change`, () => {
					for (let t of r(e)) t[i.cellIndex]?.toggleAttribute(`data-sk-shown`, a.checked);
					d();
				}), t.append(a, n.createTextNode(i.textContent?.trim() ?? ``)), c.append(t);
			}
			return d(), s.append(u, c), s;
		}(n, e, o, t, {
			columns: s.tableColumns,
			count: (e, t) => s.tableColumnsCount.replace(`{shown}`, String(e)).replace(`{total}`, String(t))
		}));
	}
	(function(e) {
		let t = Array.from(e.tBodies).flatMap((e) => Array.from(e.rows));
		return t.length > 0 && t.every((e) => e.cells[0]?.tagName === `TH`);
	})(n) && d !== `cards` && (n.dataset.skTableSticky = ``);
	let f = c.getAttribute(`aria-label`) ?? c.getAttribute(`aria-labelledby`), p = n.caption;
	p && !p.id && (p.id = `sk-table-caption-${t}`);
	let m = function(e) {
		let t = e;
		for (let e = 0; t && e < 4; e += 1) {
			let e = t.previousElementSibling;
			for (; e;) {
				if (/^H[1-6]$/.test(e.tagName)) return e.textContent?.trim() || null;
				e = e.previousElementSibling;
			}
			t = t.parentElement;
		}
		return null;
	}(l), h = !1, g = 0, _ = () => {
		g = 0;
		let e = getComputedStyle(c).direction === `rtl`, t = c.scrollWidth - c.clientWidth, n = Math.abs(c.scrollLeft), r = t > 1, i = r || c.scrollHeight > c.clientHeight + 1;
		l.toggleAttribute(`data-sk-table-overflow`, r);
		let a = r && n > 1, o = r && n < t - 1;
		l.toggleAttribute(`data-sk-table-start`, e ? o : a), l.toggleAttribute(`data-sk-table-end`, e ? a : o), u.hidden = !r, u.style.visibility = h ? `hidden` : ``, i ? (c.tabIndex = 0, c.hasAttribute(`role`) || c.setAttribute(`role`, `region`), f || (p ? c.setAttribute(`aria-labelledby`, p.id) : c.setAttribute(`aria-label`, m ?? s.tableLabel)), r ? c.setAttribute(`aria-describedby`, u.id) : c.removeAttribute(`aria-describedby`)) : (c.removeAttribute(`tabindex`), c.removeAttribute(`aria-describedby`), f || (c.removeAttribute(`role`), c.removeAttribute(`aria-label`), c.removeAttribute(`aria-labelledby`)));
	}, v = () => {
		g === 0 && (g = i.requestAnimationFrame(_));
	};
	if (c.addEventListener(`scroll`, () => {
		h = !0, v();
	}, { passive: !0 }), typeof ResizeObserver == `function`) {
		let e = new ResizeObserver(v);
		e.observe(c), e.observe(n);
	}
	i.addEventListener(`resize`, v, { passive: !0 }), _();
}
(function(e = window, t = {}) {
	for (let r of e.document.querySelectorAll(`table`)) n(r) && i(r, e, t);
})(window);
