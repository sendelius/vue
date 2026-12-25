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
], d = /*#__PURE__*/ c({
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
	setup(c, { emit: d }) {
		let f = c, p = d;
		function m(e) {
			e.disabled || e.value === f.modelValue || (p("update:modelValue", e.value), p("change", e.value, e));
		}
		return (d, f) => (a(), n("div", l, [(a(!0), n(e, null, o(c.items, (e) => (a(), n("button", {
			key: e.value,
			type: "button",
			class: i(["tabs__item", {
				"is-active": e.value === c.modelValue,
				"is-disabled": e.disabled
			}]),
			disabled: e.disabled,
			"aria-selected": e.value === c.modelValue,
			role: "tab",
			onClick: (t) => m(e)
		}, [r("span", null, s(e.label), 1), e.badge !== void 0 && e.badge ? (a(), n("span", {
			key: 0,
			class: i(["tabs__badge", {
				"tabs__badge-green": e.badgeType !== void 0 && e.badgeType === "green",
				"tabs__badge-red": e.badgeType !== void 0 && e.badgeType === "red",
				"tabs__badge-blue": e.badgeType !== void 0 && e.badgeType === "blue"
			}])
		}, s(e.badge), 3)) : t("", !0)], 10, u))), 128))]));
	}
}, [["__scopeId", "data-v-a57567d9"]]);
export { d as default };
