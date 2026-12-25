import { r } from "./rolldown-runtime.BLXQ4ufn.js";
import { n } from "./react-dom.D67QX-DD.js";
var t = r(n(), 1), e = t.createContext({});
function i(r) {
	let { getContainer: n } = r, { getContainer: i } = a();
	return t.createElement(e.Provider, { value: { getContainer: n === null ? void 0 : n ?? i } }, r.children);
}
function a() {
	return t.useContext(e) ?? {};
}
export { a as n, i as t };
