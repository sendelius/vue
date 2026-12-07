import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, onBeforeUnmount as i, onMounted as a, openBlock as o, toDisplayString as s, withCtx as c } from "vue";
import l from "../btn/Btn.js";
import { t as u } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Confirm.css';// src/ui/popup/Confirm.vue
var d = { class: "confirm" }, f = { class: "confirm-actions" }, p = /*#__PURE__*/ u({
	__name: "Confirm",
	props: {
		confirmText: {
			type: String,
			default: "Подтвердить"
		},
		cancelText: {
			type: String,
			default: "Отменить"
		},
		confirmVariant: {
			type: String,
			default: "",
			validator: (e) => [
				"outline",
				"gray",
				"red",
				"green"
			].includes(e)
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
	setup(u, { emit: p }) {
		let m = p, h = (e) => {
			e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), m("confirm"));
		};
		return a(() => {
			document.addEventListener("keydown", h);
		}), i(() => {
			document.removeEventListener("keydown", h);
		}), (i, a) => (o(), e("div", d, [t("div", f, [r(l, {
			variant: u.confirmVariant,
			onClick: a[0] ||= (e) => m("confirm")
		}, {
			default: c(() => [n(s(u.confirmText), 1)]),
			_: 1
		}, 8, ["variant"]), r(l, {
			variant: u.cancelVariant,
			onClick: a[1] ||= (e) => m("cancel")
		}, {
			default: c(() => [n(s(u.cancelText), 1)]),
			_: 1
		}, 8, ["variant"])])]));
	}
}, [["__scopeId", "data-v-c7fac921"]]);
export { p as default };
