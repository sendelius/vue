import { Fragment as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, normalizeClass as a, normalizeStyle as o, openBlock as s, renderList as c, toDisplayString as l, withCtx as u } from "vue";
import d from "../form/Select.js";
import f from "../form/Input.js";
import { t as p } from "../../InputDate-DiEOJCiJ.js";
import { t as m } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFilters.css';// src/ui/table/TableFilters.vue
var h = { class: "table-column-filters" }, g = { class: "table-column-filters-inner" }, _ = {
	key: 0,
	class: "table-bulk"
}, v = { value: "" }, y = ["value"], b = {
	key: 1,
	class: "table-actions"
}, x = /*#__PURE__*/ m({
	__name: "TableFilters",
	props: {
		columns: {
			type: Array,
			required: !0
		},
		filters: {
			type: Object,
			default: () => ({})
		},
		isBulk: {
			type: Boolean,
			default: !1
		},
		isActions: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:filters"],
	setup(m, { emit: x }) {
		let S = m, C = x, w = (e) => e.filter ? typeof e.filter == "object" ? e.filter : { type: "text" } : null, T = (e) => w(e)?.key || e.key, E = (e) => S.filters[T(e)] ?? "", D = (e) => e.width == null ? {} : {
			width: `${e.width}px`,
			minWidth: `${e.width}px`,
			maxWidth: `${e.width}px`
		}, O = (e, t) => {
			C("update:filters", {
				...S.filters,
				[T(e)]: t
			});
		};
		return (x, S) => (s(), r("div", h, [i("div", g, [
			m.isBulk ? (s(), r("div", _)) : n("", !0),
			(s(!0), r(e, null, c(m.columns, (m) => (s(), r("div", {
				key: m.key,
				class: a({ "table-row__grow": m.grow }),
				style: o(D(m))
			}, [w(m) ? (s(), r(e, { key: 0 }, [w(m).type === "select" ? (s(), t(d, {
				key: 0,
				"model-value": E(m),
				placeholder: w(m).placeholder || "фильтр...",
				"onUpdate:modelValue": (e) => O(m, e)
			}, {
				options: u(() => [i("option", v, l(w(m).placeholder || "Все"), 1), (s(!0), r(e, null, c(w(m).options || [], (e) => (s(), r("option", {
					key: e.value,
					value: e.value
				}, l(e.label), 9, y))), 128))]),
				_: 2
			}, 1032, [
				"model-value",
				"placeholder",
				"onUpdate:modelValue"
			])) : w(m).type === "date" ? (s(), t(p, {
				key: 1,
				type: w(m).type || "text",
				"model-value": E(m),
				placeholder: w(m).placeholder || "фильтр...",
				range: "",
				"onUpdate:modelValue": (e) => O(m, e)
			}, null, 8, [
				"type",
				"model-value",
				"placeholder",
				"onUpdate:modelValue"
			])) : (s(), t(f, {
				key: 2,
				type: w(m).type || "text",
				"model-value": E(m),
				placeholder: w(m).placeholder || "фильтр...",
				"onUpdate:modelValue": (e) => O(m, e)
			}, null, 8, [
				"type",
				"model-value",
				"placeholder",
				"onUpdate:modelValue"
			]))], 64)) : n("", !0)], 6))), 128)),
			m.isActions ? (s(), r("div", b)) : n("", !0)
		])]));
	}
}, [["__scopeId", "data-v-9f25294c"]]);
export { x as default };
