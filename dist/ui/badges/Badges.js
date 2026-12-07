import { Fragment as e, createElementBlock as t, normalizeClass as n, openBlock as r, renderList as i, toDisplayString as a } from "vue";
import { t as o } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Badges.css';// src/ui/badges/Badges.vue
var s = { class: "badges" }, c = /*#__PURE__*/ o({
	__name: "Badges",
	props: { items: {
		type: Array,
		default: () => []
	} },
	setup(o) {
		return (c, l) => (r(), t("div", s, [(r(!0), t(e, null, i(o.items, (e, i) => (r(), t("span", {
			key: e.id || i,
			class: n(["badge", `badge--${e.color || "secondary"}`])
		}, a(e.label), 3))), 128))]));
	}
}, [["__scopeId", "data-v-0353cd83"]]);
export { c as default };
