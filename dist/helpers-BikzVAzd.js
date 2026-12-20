import { n as e } from "./config-n9AKgFpR.js";
// src/helpers/strings.js
function t(e, t, n, r) {
	let i = Math.abs(e) % 100, a = i % 10, o;
	return o = i >= 11 && i <= 19 ? r : a === 1 ? t : a >= 2 && a <= 4 ? n : r, `${e} ${o}`;
}
function n(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
// src/helpers/seo.js
function r(t, n, r) {
	n ??= e().title.default, r ??= e().title.separator, n || (r = ""), document.title = t ? `${t}${r}${n}` : n;
}
function i(t) {
	document.querySelector("meta[name=\"description\"]")?.setAttribute("content", t ?? e().description.default);
}
// src/helpers/objects.js
function a(e) {
	return Array.isArray(e) ? e.length === 0 : e && typeof e == "object" ? Object.keys(e).length === 0 : !0;
}
export { n as a, t as i, i as n, r, a as t };
