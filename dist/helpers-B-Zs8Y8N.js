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
// src/helpers/date.js
var o = (e) => {
	if (!e) return "";
	let t = new Date(e);
	return `${t.toLocaleDateString("ru-RU", {
		day: "numeric",
		month: "long",
		year: "numeric"
	})} в ${t.toLocaleTimeString("ru-RU", {
		hour: "numeric",
		minute: "2-digit"
	})}`;
}, s = (e) => e ? `${new Date(e).toLocaleDateString("ru-RU", {
	day: "numeric",
	month: "long",
	year: "numeric"
})}` : "", c = (e) => {
	if (!e) return null;
	let t = e instanceof Date ? e : new Date(e);
	return Number.isNaN(t.getTime()) ? null : t.toISOString().replace(".000Z", "+00:00");
};
// src/helpers/number.js
function l(e) {
	let t = Math.abs(e), n = (e) => e.toFixed(1).replace(/\.0$/, "");
	return t >= 1e15 ? ">999трлн" : t >= 1e12 ? `${n(e / 1e12)}трлн` : t >= 1e9 ? `${n(e / 1e9)}млрд` : t >= 1e6 ? `${n(e / 1e6)}кк` : t >= 1e3 ? `${n(e / 1e3)}к` : e.toString();
}
function u(e, t = 2) {
	return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: t }).format(Number(e) || 0);
}
export { c as a, r as c, o as i, t as l, u as n, a as o, s as r, i as s, l as t, n as u };
