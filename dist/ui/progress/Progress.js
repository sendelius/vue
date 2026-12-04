import { Fragment as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, openBlock as a, toDisplayString as o } from "vue";
import { t as s } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Progress.css';// src/ui/progress/Progress.vue
var c = {
	key: 0,
	class: "progress"
}, l = /*#__PURE__*/ s({
	__name: "Progress",
	props: {
		label: {
			type: String,
			default: ""
		},
		show: {
			type: Boolean,
			default: !1
		}
	},
	setup(s) {
		return (l, u) => s.show ? (a(), n("div", c, [s.label ? (a(), n(e, { key: 0 }, [i(o(s.label) + " ...", 1)], 64)) : t("", !0), u[0] ||= r("span", { class: "progress__spinner" }, null, -1)])) : t("", !0);
	}
}, [["__scopeId", "data-v-c790b17f"]]);
export { l as default };
