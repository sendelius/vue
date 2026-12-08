import { createCommentVNode as e, createElementBlock as t, createElementVNode as n, createTextVNode as r, createVNode as i, onBeforeUnmount as a, onMounted as o, openBlock as s, renderSlot as c, toDisplayString as l, unref as u, useSlots as d, withCtx as f } from "vue";
import p from "../btn/Btn.js";
import { t as m } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Warning.css';// src/ui/notice/Warning.vue
var h = { class: "warning" }, g = { class: "warning-item" }, _ = { class: "warning-icon" }, v = ["innerHTML"], y = {
	key: 1,
	class: "warning-text"
}, b = {
	key: 0,
	class: "warning-actions"
}, x = /*#__PURE__*/ m({
	__name: "Warning",
	props: {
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
	setup(m, { emit: x }) {
		let S = d(), C = m, w = x, T = (e) => {
			e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), w("confirm"));
		};
		return o(() => {
			C.cancelAction && document.addEventListener("keydown", T);
		}), a(() => {
			C.cancelAction && document.removeEventListener("keydown", T);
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
			class: "icon icon-warning icon-stroke"
		}, [
			n("path", { d: "M12 9v4" }),
			n("path", { d: "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0" }),
			n("path", { d: "M12 16h.01" })
		], -1)], !0)]), m.content ? (s(), t("div", {
			key: 0,
			class: "warning-text",
			innerHTML: m.content
		}, null, 8, v)) : u(S).content ? (s(), t("div", y, [c(a.$slots, "content", {}, void 0, !0)])) : e("", !0)]), m.cancelAction ? (s(), t("div", b, [i(p, {
			variant: m.cancelVariant,
			onClick: o[0] ||= (e) => w("cancel")
		}, {
			default: f(() => [r(l(m.cancelText), 1)]),
			_: 1
		}, 8, ["variant"])])) : e("", !0)]));
	}
}, [["__scopeId", "data-v-c5ce3cb7"]]);
export { x as default };
