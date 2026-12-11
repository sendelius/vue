import { Fragment as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createTextVNode as i, openBlock as a, renderList as o, toDisplayString as s, withCtx as c } from "vue";
import l from "../btn/Btn.js";
import { t as u } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFiltersQuick.css';// src/ui/table/TableFiltersQuick.vue
var d = {
	key: 0,
	class: "table-filters"
}, f = /*#__PURE__*/ u({
	__name: "TableFiltersQuick",
	props: {
		filters: {
			type: Object,
			default: () => ({})
		},
		quickFilters: {
			type: Array,
			default: () => []
		}
	},
	emits: ["update:filters"],
	setup(u, { emit: f }) {
		let p = u, m = f, h = (e) => JSON.stringify(p.filters) === JSON.stringify(e.values), g = (e) => {
			h(e) ? m("update:filters", {}) : m("update:filters", { ...e.values });
		};
		return (f, p) => u.quickFilters.length ? (a(), r("div", d, [(a(!0), r(e, null, o(u.quickFilters, (e) => (a(), t(l, {
			key: e.id,
			variant: h(e) ? "" : "gray",
			onClick: (t) => g(e)
		}, {
			default: c(() => [i(s(e.title), 1)]),
			_: 2
		}, 1032, ["variant", "onClick"]))), 128))])) : n("", !0);
	}
}, [["__scopeId", "data-v-023e7fc8"]]);
export { f as default };
