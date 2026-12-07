import { defineStore as e } from "pinia";
import { t } from "../requests-CiQnJtEb.js";
import { n } from "../config-n9AKgFpR.js";
// src/auth/auth.js
var { get: r, post: i, remove: a } = t("auth"), o = e("auth", {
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
				let e = await r(n().endpoints.auth.me);
				e?.user ? (this.user = e.user, this.avatar = e.user.avatar ?? this.avatar, this.isAuth = !0) : this.clear();
			} catch {
				this.clear();
			} finally {
				this.isInit = !0;
			}
			return this.isAuth;
		},
		async login(e, t, r) {
			r ||= "";
			try {
				await i(n().endpoints.auth.login, {
					login: e,
					password: t,
					captcha: r
				}), await this.init(!1);
				let a = n().router;
				return a && await a.push(n().redirects.afterLogin), !0;
			} catch (e) {
				throw e;
			}
		},
		async logout() {
			try {
				await a(n().endpoints.auth.logout);
			} finally {
				this.clear(), n().callbacks.onLogout?.();
				let e = n().router;
				e && await e.push(n().redirects.afterLogout);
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
function s() {
	return o();
}
export { s as useAuth };
