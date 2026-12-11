import { Fragment as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, normalizeClass as i, openBlock as a, renderList as o, toDisplayString as s } from "vue";
import { t as c } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Tabs.css';// src/ui/tabs/Tabs.vue
var l = {
	class: "tabs",
	role: "tablist"
}, u = [
	"disabled",
	"aria-selected",
	"onClick"
], d = {
	key: 0,
	class: "tabs__badge"
}, f = /*#__PURE__*/ c({
	__name: "Tabs",
	props: {
		modelValue: {
			type: [String, Number],
			default: null
		},
		items: {
			type: Array,
			default: () => []
		}
	},
	emits: ["update:modelValue", "change"],
	setup(c, { emit: f }) {
		let p = c, m = f;
		function h(e) {
			e.disabled || e.value === p.modelValue || (m("update:modelValue", e.value), m("change", e.value, e));
		}
		return (f, p) => (a(), n("div", l, [(a(!0), n(e, null, o(c.items, (e) => (a(), n("button", {
			key: e.value,
			type: "button",
			class: i(["tabs__item", {
				"is-active": e.value === c.modelValue,
				"is-disabled": e.disabled
			}]),
			disabled: e.disabled,
			"aria-selected": e.value === c.modelValue,
			role: "tab",
			onClick: (t) => h(e)
		}, [r("span", null, s(e.label), 1), e.badge !== void 0 && e.badge ? (a(), n("span", d, s(e.badge), 1)) : t("", !0)], 10, u))), 128))]));
	}
}, [["__scopeId", "data-v-cd65311d"]]);
export { f as default };
