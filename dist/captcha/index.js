import { ref as e } from "vue";
import { defineStore as t } from "pinia";
import { t as n } from "../requests-CiQnJtEb.js";
import { n as r } from "../config-n9AKgFpR.js";
// src/captcha/captcha.js
var { get: i, post: a } = n("auth");
async function o() {
	let e = await s(), t = await l(e.challenge);
	return c(e.id, t);
}
async function s() {
	return i(r().endpoints.captcha.challenge);
}
async function c(e, t) {
	return (await a(r().endpoints.captcha.verify, {
		id: e,
		nonce: t
	}))?.token;
}
async function l(e) {
	let t = "0".repeat(4), n = 0;
	for (;;) {
		if ((await u(`${e}:${n}`)).startsWith(t)) return n;
		n++;
	}
}
async function u(e) {
	let t = new TextEncoder().encode(e), n = await crypto.subtle.digest("SHA-256", t);
	return Array.from(new Uint8Array(n)).map((e) => e.toString(16).padStart(2, "0")).join("");
}
// src/captcha/store.js
var d = t("captcha", () => {
	let t = e(""), n = e(!1), r = e(!1), i = null;
	return {
		token: t,
		isInit: n,
		isLoading: r,
		init: async () => n.value ? t.value : i || (r.value = !0, i = o().then((e) => (t.value = e, n.value = !0, e)).finally(() => {
			r.value = !1, i = null;
		}), i)
	};
});
function f() {
	return d();
}
export { f as useCaptcha };
