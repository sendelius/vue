import { Fragment as e, createBlock as t, createElementBlock as n, createElementVNode as r, createSlots as i, createVNode as a, guardReactiveProps as o, nextTick as s, normalizeProps as c, normalizeStyle as l, onBeforeUnmount as u, onMounted as d, openBlock as f, ref as p, renderList as m, renderSlot as h, toDisplayString as g, watch as _, withCtx as v } from "vue";
import y from "./TableFilters.js";
import b from "./TableFiltersQuick.js";
import x from "./TableFooter.js";
import S from "./TableHeader.js";
import C from "./TableItems.js";
import { t as w } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Table.css';// src/ui/table/Table.vue
var T = {
	key: 1,
	class: "table-empty"
}, E = {
	key: 1,
	class: "table-empty"
}, D = /*#__PURE__*/ w({
	__name: "Table",
	props: {
		tableId: {
			type: String,
			required: !0
		},
		columns: {
			type: Array,
			required: !0
		},
		items: {
			type: Array,
			required: !0
		},
		allCount: {
			type: Number,
			default: 0
		},
		pagination: {
			type: Object,
			default: {}
		},
		bulk: {
			type: Boolean,
			default: !1
		},
		actions: {
			type: Boolean,
			default: !1
		},
		bulkActions: {
			type: Array,
			default: () => []
		},
		sort: {
			type: Object,
			default: {}
		},
		textEmpty: {
			type: String,
			default: "нет записей"
		},
		navigate: {
			type: Function,
			default: null
		},
		bulkWidth: {
			type: [Number, String],
			default: 30
		},
		actionsWidth: {
			type: [Number, String],
			default: 100
		},
		filters: {
			type: Object,
			default: () => ({})
		},
		filtersConfig: {
			type: Array,
			default: () => []
		}
	},
	emits: ["update:sort", "update:filters"],
	setup(w, { emit: D }) {
		let O = w, k = D, A = p(null), j = p(null), M = p(null), N = p(null), P = p([]), F = (e) => {
			k("update:filters", e);
		}, I = () => {
			if (!A.value) return;
			let e = A.value.scrollLeft;
			M.value?.syncScroll(e), N.value?.syncScroll(e);
		}, L = (e) => {
			A.value && (A.value.scrollLeft = e);
		}, R = (e) => {
			k("update:sort", e);
		}, z = async () => {
			await s(), A.value && (A.value.removeEventListener("scroll", I), A.value.addEventListener("scroll", I));
		};
		return _(() => O.items.length, async () => {
			O.items.length ? await z() : P.value = [];
		}), _(() => [
			O.sort?.key,
			O.sort?.type,
			O.pagination?.page
		], () => {
			P.value = [];
		}), d(async () => {
			await z();
		}), u(() => {
			A.value?.removeEventListener("scroll", I);
		}), (s, u) => (f(), n(e, null, [a(b, {
			"table-id": w.tableId,
			filters: w.filters,
			"filters-config": w.filtersConfig,
			"onUpdate:filters": F
		}, null, 8, [
			"table-id",
			"filters",
			"filters-config"
		]), w.allCount ? (f(), n("div", {
			key: 0,
			ref_key: "tableWrap",
			ref: A,
			class: "table-wrap",
			style: l({
				"--table-bulk-width": `${w.bulkWidth}px`,
				"--table-actions-width": `${w.actionsWidth}px`
			})
		}, [r("div", {
			ref_key: "table",
			ref: j,
			class: "table"
		}, [
			a(y, {
				columns: w.columns,
				bulk: w.bulk,
				actions: w.actions,
				filters: w.filters,
				"onUpdate:filters": F
			}, null, 8, [
				"columns",
				"bulk",
				"actions",
				"filters"
			]),
			a(S, {
				ref_key: "header",
				ref: M,
				"table-id": w.tableId,
				columns: w.columns,
				items: w.items,
				bulk: w.bulk,
				actions: w.actions,
				"table-wrap": A.value,
				table: j.value,
				sort: w.sort,
				"onUpdate:sort": R,
				selected: P.value,
				"onUpdate:selected": u[0] ||= (e) => P.value = e
			}, {
				iconHeaderSortDesc: v(() => [h(s.$slots, "iconHeaderSortDesc", {}, void 0, !0)]),
				iconHeaderSortAsc: v(() => [h(s.$slots, "iconHeaderSortAsc", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"table-id",
				"columns",
				"items",
				"bulk",
				"actions",
				"table-wrap",
				"table",
				"sort",
				"selected"
			]),
			w.items.length ? (f(), t(C, {
				key: 0,
				columns: w.columns,
				items: w.items,
				bulk: w.bulk,
				actions: w.actions,
				selected: P.value,
				"onUpdate:selected": u[1] ||= (e) => P.value = e
			}, i({
				actions: v((e) => [h(s.$slots, "actions", c(o(e)), void 0, !0)]),
				_: 2
			}, [m(w.columns, (e) => ({
				name: `cell-${e.key}`,
				fn: v((t) => [h(s.$slots, `cell-${e.key}`, c(o(t)), void 0, !0)])
			}))]), 1032, [
				"columns",
				"items",
				"bulk",
				"actions",
				"selected"
			])) : (f(), n("div", T, g(w.textEmpty), 1)),
			a(x, {
				ref_key: "footer",
				ref: N,
				columns: w.columns,
				items: w.items,
				pagination: w.pagination,
				bulk: w.bulk,
				actions: w.actions,
				"bulk-actions": w.bulkActions,
				"table-wrap": A.value,
				table: j.value,
				navigate: w.navigate,
				selected: P.value,
				"onUpdate:selected": u[2] ||= (e) => P.value = e,
				"onUpdate:scrollLeft": L
			}, {
				iconPaginationPrev: v(() => [h(s.$slots, "iconPaginationPrev", {}, void 0, !0)]),
				iconPaginationNext: v(() => [h(s.$slots, "iconPaginationNext", {}, void 0, !0)]),
				iconFooterActions: v(() => [h(s.$slots, "iconFooterActions", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"columns",
				"items",
				"pagination",
				"bulk",
				"actions",
				"bulk-actions",
				"table-wrap",
				"table",
				"navigate",
				"selected"
			])
		], 512)], 4)) : (f(), n("div", E, g(w.textEmpty), 1))], 64));
	}
}, [["__scopeId", "data-v-56e893bc"]]);
export { D as default };
