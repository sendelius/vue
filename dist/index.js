import e from "./ui/progress/Progress.js";
import t from "./ui/btn/Btn.js";
import n from "./ui/cookie/Cookie.js";
import r from "./ui/form/Input.js";
import i from "./ui/form/Autocomplete.js";
import { t as a } from "./InputPhone-BZBSiN5m.js";
import o from "./ui/form/Select.js";
import s from "./ui/form/InputCity.js";
import { t as c } from "./InputDate-D0OmjqZg.js";
import l from "./ui/form/InputPassword.js";
import u from "./ui/form/Checkbox.js";
import d from "./ui/notice/Warning.js";
import f from "./ui/notice/Error.js";
import p from "./ui/notice/Success.js";
import { n as m, t as h } from "./Popup-mMLKTQi2.js";
import g from "./ui/table/Table.js";
import _ from "./ui/theme/ThemeSwitcher.js";
import { n as v, t as y } from "./Preloader-0akzryJ1.js";
import b from "./ui/badges/Badges.js";
import x from "axios";
import { defineStore as S } from "pinia";
import { ref as C } from "vue";
// src/config/config.js
var w = {
	router: null,
	api: { default: "" },
	endpoints: {
		auth: {
			me: "/v1/auth/me",
			login: "/v1/auth/login",
			logout: "/v1/auth/logout"
		},
		captcha: {
			challenge: "/v1/captcha/challenge",
			verify: "/v1/captcha/verify"
		}
	},
	title: {
		default: "",
		separator: " - "
	},
	redirects: {
		afterLogin: "/",
		afterLogout: "/"
	},
	callbacks: {
		onUnauthorized: null,
		onLogout: null
	}
}, T = (e = {}) => {
	w = {
		...w,
		...e
	};
}, E = () => w, D = {}, O = () => {
	let e = E(), t = {
		withCredentials: !0,
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json"
		}
	};
	return Object.entries(e.api).forEach(([e, n]) => {
		D[e] = x.create({
			...t,
			baseURL: n
		});
	}), D;
}, k = (e = "default") => {
	let t = D[e] || D.default;
	if (!t) throw Error("@sendelius/vue: API-клиенты не инициализированы. Вызови initApi().");
	return t;
}, A = class extends Error {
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
async function j(e, t, n = {}, r = {}, i = "default") {
	let a = k(i), o;
	try {
		o = e === "get" ? await a.get(t, {
			params: n,
			...r
		}) : e === "delete" ? await a.delete(t, {
			data: n,
			...r
		}) : await a[e](t, n, r);
	} catch (e) {
		throw e.response?.status === 401 && E().callbacks.onUnauthorized?.(), new A({
			status: e.response?.status ?? null,
			data: e.response?.data ?? null
		});
	}
	let s = o.data;
	if (s?.status !== "success") throw new A({
		status: o.status,
		data: s
	});
	return s;
}
function M(e = "default") {
	return {
		get: (t, n = {}, r = {}) => j("get", t, n, r, e),
		post: (t, n = {}, r = {}) => j("post", t, n, r, e),
		put: (t, n = {}, r = {}) => j("put", t, n, r, e),
		patch: (t, n = {}, r = {}) => j("patch", t, n, r, e),
		remove: (t, n = {}, r = {}) => j("delete", t, n, r, e),
		request: (t, n, r = {}, i = {}) => j(t, n, r, i, e)
	};
}
// src/auth/auth.js
var { get: N, post: P, remove: F } = M("auth"), I = S("auth", {
	state: () => ({
		user: {},
		avatar: {
			color: "#000000",
			initials: "",
			image: ""
		},
		isAuth: !1,
		isInit: !1
	}),
	actions: {
		async init(e = !0) {
			if (this.isInit && e) return this.isAuth;
			try {
				let e = await N(E().endpoints.auth.me);
				e?.user ? (this.user = e.user, this.avatar = e.user.avatar ?? this.avatar, this.isAuth = !0) : this.clear();
			} catch {
				this.clear();
			} finally {
				this.isInit = !0;
			}
			return this.isAuth;
		},
		async login(e, t, n) {
			n ||= "";
			try {
				await P(E().endpoints.auth.login, {
					login: e,
					password: t,
					captcha: n
				}), await this.init(!1);
				let r = E().router;
				return r && await r.push(E().redirects.afterLogin), !0;
			} catch (e) {
				throw e;
			}
		},
		async logout() {
			try {
				await F(E().endpoints.auth.logout);
			} finally {
				this.clear(), E().callbacks.onLogout?.();
				let e = E().router;
				e && await e.push(E().redirects.afterLogout);
			}
		},
		clear() {
			this.user = {}, this.avatar = {
				color: "#000000",
				initials: "",
				image: ""
			}, this.isAuth = !1;
		}
	}
});
function L() {
	return I();
}
// src/captcha/captcha.js
var { get: R, post: z } = M("auth");
async function B() {
	let e = await V(), t = await U(e.challenge);
	return H(e.id, t);
}
async function V() {
	return R(E().endpoints.captcha.challenge);
}
async function H(e, t) {
	return (await z(E().endpoints.captcha.verify, {
		id: e,
		nonce: t
	}))?.token;
}
async function U(e) {
	let t = "0".repeat(4), n = 0;
	for (;;) {
		if ((await W(`${e}:${n}`)).startsWith(t)) return n;
		n++;
	}
}
async function W(e) {
	let t = new TextEncoder().encode(e), n = await crypto.subtle.digest("SHA-256", t);
	return Array.from(new Uint8Array(n)).map((e) => e.toString(16).padStart(2, "0")).join("");
}
// src/captcha/store.js
var G = S("captcha", () => {
	let e = C(""), t = C(!1), n = C(!1), r = null;
	return {
		token: e,
		isInit: t,
		isLoading: n,
		init: async () => t.value ? e.value : r || (n.value = !0, r = B().then((n) => (e.value = n, t.value = !0, n)).finally(() => {
			n.value = !1, r = null;
		}), r)
	};
});
function K() {
	return G();
}
// src/helpers/declension.js
function q(e, t, n, r) {
	let i = Math.abs(e) % 100, a = i % 10, o;
	return o = i >= 11 && i <= 19 ? r : a === 1 ? t : a >= 2 && a <= 4 ? n : r, `${e} ${o}`;
}
// src/helpers/title.js
function J(e, t, n) {
	t ??= E().title.default, n ??= E().title.separator, t || (n = ""), document.title = e ? `${e}${n}${t}` : t;
}
// src/helpers/objects.js
function Y(e) {
	return Array.isArray(e) ? e.length === 0 : e && typeof e == "object" ? Object.keys(e).length === 0 : !0;
}
export { A as ApiError, i as SndAutocomplete, b as SndBadges, t as SndBtn, u as SndCheckbox, n as SndCookie, f as SndError, r as SndInput, s as SndInputCity, c as SndInputDate, l as SndInputPassword, a as SndInputPhone, h as SndPopup, y as SndPreloader, e as SndProgress, o as SndSelect, p as SndSuccess, g as SndTable, _ as SndThemeSwitcher, d as SndWarning, T as configure, q as declension, k as getClient, E as getConfig, O as initApi, Y as isEmpty, v as preloader, J as setTitle, M as useApi, L as useAuth, K as useCaptcha, m as usePopup };
