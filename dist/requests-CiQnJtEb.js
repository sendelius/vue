import e from "axios";
import { n as t } from "./config-n9AKgFpR.js";
// src/api/api.js
var n = {}, r = () => {
	let r = t(), i = {
		withCredentials: !0,
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json"
		}
	};
	return Object.entries(r.api).forEach(([t, r]) => {
		n[t] = e.create({
			...i,
			baseURL: r
		});
	}), n;
}, i = (e = "default") => {
	let t = n[e] || n.default;
	if (!t) throw Error("@sendelius/vue: API-клиенты не инициализированы. Вызови initApi().");
	return t;
}, a = class extends Error {
	constructor({ status: e = null, data: t = null } = {}) {
		let n = t?.error, r = {
			code: n?.code ?? "UNKNOWN_ERROR",
			message: n?.message ?? "неизвестная ошибка",
			field: n?.field ?? null
		};
		super(r.message), this.name = "ApiError", this.status = e, this.data = t, this.error = r, this.field = r.field;
	}
};
// src/api/requests.js
async function o(e, n, r = {}, o = {}, s = "default") {
	let c = i(s), l;
	try {
		l = e === "get" ? await c.get(n, {
			params: r,
			...o
		}) : e === "delete" ? await c.delete(n, {
			data: r,
			...o
		}) : await c[e](n, r, o);
	} catch (e) {
		throw e.response?.status === 401 && t().callbacks.onUnauthorized?.(), new a({
			status: e.response?.status ?? null,
			data: e.response?.data ?? null
		});
	}
	let u = l.data;
	if (u?.status !== "success") throw new a({
		status: l.status,
		data: u
	});
	return u;
}
function s(e = "default") {
	return {
		get: (t, n = {}, r = {}) => o("get", t, n, r, e),
		post: (t, n = {}, r = {}) => o("post", t, n, r, e),
		put: (t, n = {}, r = {}) => o("put", t, n, r, e),
		patch: (t, n = {}, r = {}) => o("patch", t, n, r, e),
		remove: (t, n = {}, r = {}) => o("delete", t, n, r, e),
		request: (t, n, r = {}, i = {}) => o(t, n, r, i, e)
	};
}
export { r as i, a as n, i as r, s as t };
