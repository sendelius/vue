import { createCommentVNode as e, createElementBlock as t, createElementVNode as n, createTextVNode as r, createVNode as i, onMounted as a, openBlock as o, ref as s, renderSlot as c, withCtx as l } from "vue";
import u from "../btn/Btn.js";
import { t as d } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Cookie.css';// src/ui/cookie/Cookie.vue
var f = {
	key: 0,
	class: "cookie"
}, p = /*#__PURE__*/ d({
	__name: "Cookie",
	setup(d) {
		let p = s(!1), m = () => {
			localStorage.setItem("snd-cookie-accepted", "1"), p.value = !1;
		};
		return a(() => {
			p.value = localStorage.getItem("snd-cookie-accepted") !== "1";
		}), (a, s) => p.value ? (o(), t("div", f, [n("div", null, [c(a.$slots, "default", {}, void 0, !0)]), i(u, { onClick: m }, {
			default: l(() => [...s[0] ||= [r("Согласен", -1)]]),
			_: 1
		})])) : e("", !0);
	}
}, [["__scopeId", "data-v-3f6955aa"]]);
export { p as default };
