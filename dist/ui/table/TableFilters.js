import { Fragment as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, createVNode as a, normalizeClass as o, normalizeStyle as s, openBlock as c, renderList as l } from "vue";
import u from "../form/Select.js";
import d from "../form/Input.js";
import { t as f } from "../../InputDate-C7N01PQS.js";
import { t as p } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFilters.css';// src/ui/table/TableFilters.vue
var m = { class: "table-column-filters" }, h = { class: "table-column-filters-inner" }, g = {
	key: 0,
	class: "table-bulk"
}, _ = {
	key: 1,
	class: "table-filter-range"
}, v = {
	key: 1,
	class: "table-actions"
}, y = /*#__PURE__*/ p({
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
	emits: ["update:filters", "search"],
	setup(p, { emit: y }) {
		let b = p, x = y, S = (e) => e.filter ? typeof e.filter == "object" ? e.filter : { type: "text" } : null, C = (e) => S(e)?.key || e.key, w = (e) => {
			let t = b.filters[C(e)];
			return S(e)?.multiple ? Array.isArray(t) ? t : [] : t ?? "";
		}, T = (e) => e.width == null ? {} : {
			width: `${e.width}px`,
			minWidth: `${e.width}px`,
			maxWidth: `${e.width}px`
		}, E = (e, t) => b.filters[C(e)]?.[t] ?? "", D = (e, t, n) => {
			let r = C(e);
			O(e, {
				...b.filters[r],
				[t]: n
			});
		}, O = (e, t) => {
			x("update:filters", {
				...b.filters,
				[C(e)]: t
			});
		};
		return (y, b) => (c(), r("div", m, [i("div", h, [
			p.isBulk ? (c(), r("div", g)) : n("", !0),
			(c(!0), r(e, null, l(p.columns, (i) => (c(), r("div", {
				key: i.key,
				class: o({ "table-row__grow": i.grow }),
				style: s(T(i))
			}, [S(i) ? (c(), r(e, { key: 0 }, [S(i).type === "select" ? (c(), t(u, {
				key: 0,
				"model-value": w(i),
				placeholder: S(i).placeholder || "фильтр...",
				options: S(i).options || [],
				multiple: S(i).multiple || !1,
				searchable: S(i).searchable || !1,
				"search-placeholder": S(i).searchPlaceholder || "Поиск...",
				remote: S(i).remote || !1,
				onSearch: (e) => y.$emit("search", C(i), e),
				"onUpdate:modelValue": (e) => O(i, e)
			}, null, 8, [
				"model-value",
				"placeholder",
				"options",
				"multiple",
				"searchable",
				"search-placeholder",
				"remote",
				"onSearch",
				"onUpdate:modelValue"
			])) : S(i).type === "range" ? (c(), r("div", _, [a(d, {
				type: "number",
				"model-value": E(i, "from"),
				placeholder: "от",
				"onUpdate:modelValue": (e) => D(i, "from", e)
			}, null, 8, ["model-value", "onUpdate:modelValue"]), a(d, {
				type: "number",
				"model-value": E(i, "to"),
				placeholder: "до",
				"onUpdate:modelValue": (e) => D(i, "to", e)
			}, null, 8, ["model-value", "onUpdate:modelValue"])])) : S(i).type === "date" ? (c(), t(f, {
				key: 2,
				type: S(i).type || "text",
				"model-value": w(i),
				placeholder: S(i).placeholder || "фильтр...",
				range: "",
				"onUpdate:modelValue": (e) => O(i, e)
			}, null, 8, [
				"type",
				"model-value",
				"placeholder",
				"onUpdate:modelValue"
			])) : (c(), t(d, {
				key: 3,
				type: S(i).type || "text",
				"model-value": w(i),
				placeholder: S(i).placeholder || "фильтр...",
				"onUpdate:modelValue": (e) => O(i, e)
			}, null, 8, [
				"type",
				"model-value",
				"placeholder",
				"onUpdate:modelValue"
			]))], 64)) : n("", !0)], 6))), 128)),
			p.isActions ? (c(), r("div", v)) : n("", !0)
		])]));
	}
}, [["__scopeId", "data-v-1bd1b932"]]);
export { y as default };
