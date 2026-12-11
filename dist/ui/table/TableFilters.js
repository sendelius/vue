import { Fragment as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, normalizeClass as a, normalizeStyle as o, openBlock as s, renderList as c } from "vue";
import l from "../form/Select.js";
import u from "../form/Input.js";
import { t as d } from "../../InputDate-CxNieHcX.js";
import { t as f } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFilters.css';// src/ui/table/TableFilters.vue
var p = { class: "table-column-filters" }, m = { class: "table-column-filters-inner" }, h = {
	key: 0,
	class: "table-bulk"
}, g = {
	key: 1,
	class: "table-actions"
}, _ = /*#__PURE__*/ f({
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
	setup(f, { emit: _ }) {
		let v = f, y = _, b = (e) => e.filter ? typeof e.filter == "object" ? e.filter : { type: "text" } : null, x = (e) => b(e)?.key || e.key, S = (e) => {
			let t = v.filters[x(e)];
			return b(e)?.multiple ? Array.isArray(t) ? t : [] : t ?? "";
		}, C = (e) => e.width == null ? {} : {
			width: `${e.width}px`,
			minWidth: `${e.width}px`,
			maxWidth: `${e.width}px`
		}, w = (e, t) => {
			y("update:filters", {
				...v.filters,
				[x(e)]: t
			});
		};
		return (_, v) => (s(), r("div", p, [i("div", m, [
			f.isBulk ? (s(), r("div", h)) : n("", !0),
			(s(!0), r(e, null, c(f.columns, (i) => (s(), r("div", {
				key: i.key,
				class: a({ "table-row__grow": i.grow }),
				style: o(C(i))
			}, [b(i) ? (s(), r(e, { key: 0 }, [b(i).type === "select" ? (s(), t(l, {
				key: 0,
				"model-value": S(i),
				placeholder: b(i).placeholder || "фильтр...",
				options: b(i).options || [],
				multiple: b(i).multiple || !1,
				searchable: b(i).searchable || !1,
				"search-placeholder": b(i).searchPlaceholder || "Поиск...",
				clearable: b(i).clearable || !1,
				remote: b(i).remote || !1,
				onSearch: (e) => _.$emit("search", x(i), e),
				"onUpdate:modelValue": (e) => w(i, e)
			}, null, 8, [
				"model-value",
				"placeholder",
				"options",
				"multiple",
				"searchable",
				"search-placeholder",
				"clearable",
				"remote",
				"onSearch",
				"onUpdate:modelValue"
			])) : b(i).type === "date" ? (s(), t(d, {
				key: 1,
				type: b(i).type || "text",
				"model-value": S(i),
				placeholder: b(i).placeholder || "фильтр...",
				range: "",
				"onUpdate:modelValue": (e) => w(i, e)
			}, null, 8, [
				"type",
				"model-value",
				"placeholder",
				"onUpdate:modelValue"
			])) : (s(), t(u, {
				key: 2,
				type: b(i).type || "text",
				"model-value": S(i),
				placeholder: b(i).placeholder || "фильтр...",
				"onUpdate:modelValue": (e) => w(i, e)
			}, null, 8, [
				"type",
				"model-value",
				"placeholder",
				"onUpdate:modelValue"
			]))], 64)) : n("", !0)], 6))), 128)),
			f.isActions ? (s(), r("div", g)) : n("", !0)
		])]));
	}
}, [["__scopeId", "data-v-ef2c85f3"]]);
export { _ as default };
