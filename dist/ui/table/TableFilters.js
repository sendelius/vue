import { Fragment as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, normalizeClass as i, normalizeStyle as a, openBlock as o, renderList as s, toDisplayString as c } from "vue";
import { t as l } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFilters.css';// src/ui/table/TableFilters.vue
var u = { class: "table-column-filters" }, d = { class: "table-column-filters-inner" }, f = {
	key: 0,
	class: "table-bulk"
}, p = ["value", "onChange"], m = { value: "" }, h = ["value"], g = [
	"type",
	"value",
	"placeholder",
	"onInput"
], _ = {
	key: 1,
	class: "table-actions"
}, v = /*#__PURE__*/ l({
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
		bulk: {
			type: Boolean,
			default: !1
		},
		actions: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:filters"],
	setup(l, { emit: v }) {
		let y = l, b = v, x = (e) => e.filter ? typeof e.filter == "object" ? e.filter : { type: "text" } : null, S = (e) => x(e)?.key || e.key, C = (e) => y.filters[S(e)] ?? "", w = (e) => e.width == null ? {} : {
			width: `${e.width}px`,
			minWidth: `${e.width}px`,
			maxWidth: `${e.width}px`
		}, T = (e, t) => {
			b("update:filters", {
				...y.filters,
				[S(e)]: t
			});
		};
		return (v, y) => (o(), n("div", u, [r("div", d, [
			l.bulk ? (o(), n("div", f)) : t("", !0),
			(o(!0), n(e, null, s(l.columns, (l) => (o(), n("div", {
				key: l.key,
				class: i({ "table-row__grow": l.grow }),
				style: a(w(l))
			}, [x(l) ? (o(), n(e, { key: 0 }, [x(l).type === "select" ? (o(), n("select", {
				key: 0,
				value: C(l),
				onChange: (e) => T(l, e.target.value)
			}, [r("option", m, c(x(l).placeholder || "Все"), 1), (o(!0), n(e, null, s(x(l).options || [], (e) => (o(), n("option", {
				key: e.value,
				value: e.value
			}, c(e.label), 9, h))), 128))], 40, p)) : (o(), n("input", {
				key: 1,
				type: x(l).type || "text",
				value: C(l),
				placeholder: x(l).placeholder || "Фильтр...",
				onInput: (e) => T(l, e.target.value)
			}, null, 40, g))], 64)) : t("", !0)], 6))), 128)),
			l.actions ? (o(), n("div", _)) : t("", !0)
		])]));
	}
}, [["__scopeId", "data-v-6163167d"]]);
export { v as default };
