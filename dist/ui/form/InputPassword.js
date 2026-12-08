import { computed as e, createBlock as t, createElementVNode as n, openBlock as r, ref as i, renderSlot as a, vShow as o, withCtx as s, withDirectives as c, withModifiers as l } from "vue";
import u from "./Input.js";
import { t as d } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../InputPassword.css';// src/ui/form/InputPassword.vue
var f = { class: "input-password-control" }, p = /*#__PURE__*/ d({
	__name: "InputPassword",
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		label: {
			type: String,
			default: ""
		},
		required: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: String,
			default: ""
		},
		autocompleteOff: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: String,
			default: " "
		}
	},
	emits: ["update:modelValue"],
	setup(d, { emit: p }) {
		let m = d, h = p, g = i(!1), _ = e({
			get: () => m.modelValue,
			set: (e) => h("update:modelValue", e)
		});
		return (e, i) => (r(), t(u, {
			modelValue: _.value,
			"onUpdate:modelValue": i[2] ||= (e) => _.value = e,
			type: g.value ? "text" : "password",
			label: d.label,
			required: d.required,
			disabled: d.disabled,
			error: d.error,
			placeholder: d.placeholder,
			autocompleteOff: d.autocompleteOff
		}, {
			after: s(() => [n("div", f, [c(n("button", {
				type: "button",
				class: "show-password",
				title: "показать пароль",
				onClick: i[0] ||= l((e) => g.value = !0, ["prevent"])
			}, [a(e.$slots, "iconEyeOff", {}, () => [i[3] ||= n("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "20",
				height: "20",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				class: "input-password-control-icon"
			}, [
				n("path", { d: "M21 9c-2.4 2.667 -5.4 4 -9 4c-3.6 0 -6.6 -1.333 -9 -4" }),
				n("path", { d: "M3 15l2.5 -3.8" }),
				n("path", { d: "M21 14.976l-2.492 -3.776" }),
				n("path", { d: "M9 17l.5 -4" }),
				n("path", { d: "M15 17l-.5 -4" })
			], -1)], !0)], 512), [[o, !g.value]]), c(n("button", {
				type: "button",
				class: "hide-password",
				title: "скрыть пароль",
				onClick: i[1] ||= l((e) => g.value = !1, ["prevent"])
			}, [a(e.$slots, "iconEyeOn", {}, () => [i[4] ||= n("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "20",
				height: "20",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				class: "input-password-control-icon"
			}, [n("path", { d: "M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }), n("path", { d: "M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" })], -1)], !0)], 512), [[o, g.value]])])]),
			_: 3
		}, 8, [
			"modelValue",
			"type",
			"label",
			"required",
			"disabled",
			"error",
			"placeholder",
			"autocompleteOff"
		]));
	}
}, [["__scopeId", "data-v-b96932a3"]]);
export { p as default };
