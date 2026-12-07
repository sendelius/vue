import { n as e } from "./config-n9AKgFpR.js";
// src/helpers/declension.js
function t(e, t, n, r) {
	let i = Math.abs(e) % 100, a = i % 10, o;
	return o = i >= 11 && i <= 19 ? r : a === 1 ? t : a >= 2 && a <= 4 ? n : r, `${e} ${o}`;
}
// src/helpers/title.js
function n(t, n, r) {
	n ??= e().title.default, r ??= e().title.separator, n || (r = ""), document.title = t ? `${t}${r}${n}` : n;
}
// src/helpers/objects.js
function r(e) {
	return Array.isArray(e) ? e.length === 0 : e && typeof e == "object" ? Object.keys(e).length === 0 : !0;
}
export { n, t as r, r as t };
