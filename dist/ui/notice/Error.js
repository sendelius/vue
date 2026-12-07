import { createCommentVNode as e, createElementBlock as t, createElementVNode as n, createTextVNode as r, createVNode as i, onBeforeUnmount as a, onMounted as o, openBlock as s, renderSlot as c, toDisplayString as l, unref as u, useSlots as d, withCtx as f } from "vue";
import p from "../btn/Btn.js";
import { t as m } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Error.css';// src/ui/notice/Error.vue
var h = { class: "error" }, g = { class: "error-item" }, _ = { class: "error-icon" }, v = { class: "error-text" }, y = {
	key: 0,
	class: "error-title"
}, b = { key: 0 }, x = {
	key: 1,
	class: "error-title"
}, S = ["innerHTML"], C = {
	key: 3,
	class: "error-content"
}, w = {
	key: 0,
	class: "error-actions"
}, T = /*#__PURE__*/ m({
	__name: "Error",
	props: {
		title: {
			type: String,
			default: "Ошибка"
		},
		content: {
			type: String,
			default: ""
		},
		cancelAction: {
			type: Boolean,
			default: !1
		},
		cancelText: {
			type: String,
			default: "Отменить"
		},
		cancelVariant: {
			type: String,
			default: "gray",
			validator: (e) => [
				"outline",
				"gray",
				"red",
				"green"
			].includes(e)
		}
	},
	emits: ["confirm", "cancel"],
	setup(m, { emit: T }) {
		let E = d(), D = m, O = T, k = (e) => {
			e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), O("confirm"));
		};
		return o(() => {
			D.cancelAction && document.addEventListener("keydown", k);
		}), a(() => {
			D.cancelAction && document.removeEventListener("keydown", k);
		}), (a, o) => (s(), t("div", h, [n("div", g, [n("div", _, [c(a.$slots, "icon", {}, () => [o[1] ||= n("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "2",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			class: "icon icon-error icon-stroke"
		}, [
			n("path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }),
			n("path", { d: "M12 9v4" }),
			n("path", { d: "M12 16v.01" })
		], -1)], !0)]), n("div", v, [m.title ? (s(), t("div", y, [r(l(m.title), 1), m.content ? (s(), t("span", b, ":")) : e("", !0)])) : u(E).title ? (s(), t("div", x, [c(a.$slots, "title", {}, void 0, !0)])) : e("", !0), m.content ? (s(), t("div", {
			key: 2,
			class: "error-content",
			innerHTML: m.content
		}, null, 8, S)) : u(E).content ? (s(), t("div", C, [c(a.$slots, "content", {}, void 0, !0)])) : e("", !0)])]), m.cancelAction ? (s(), t("div", w, [i(p, {
			variant: m.cancelVariant,
			onClick: o[0] ||= (e) => O("cancel")
		}, {
			default: f(() => [r(l(m.cancelText), 1)]),
			_: 1
		}, 8, ["variant"])])) : e("", !0)]));
	}
}, [["__scopeId", "data-v-8252cd57"]]);
export { T as default };
