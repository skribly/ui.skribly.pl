function e(...e) {
	let t = e.filter(Boolean);
	return t.length === 0 ? `/` : `/${t.map(encodeURIComponent).join(`/`)}/`;
}
function t(t) {
	if (!t.startsWith(`#/`)) return null;
	let n = function(e) {
		return e.replace(/^#\/?/, ``).split(`/`).filter(Boolean).map((e) => {
			try {
				return decodeURIComponent(e);
			} catch {
				return e;
			}
		});
	}(t), [r] = n, i = r === `components` ? 3 : r === `patterns` ? 2 : 1, a = n.slice(0, i), o = n[i];
	return `${e(...a)}${o ? `#${encodeURIComponent(o)}` : ``}`;
}
export { e as n, t };
