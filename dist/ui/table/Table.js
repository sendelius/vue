import { createElementBlock as e, createElementVNode as t, createSlots as n, createVNode as r, guardReactiveProps as i, nextTick as a, normalizeProps as o, normalizeStyle as s, onBeforeUnmount as c, onMounted as l, openBlock as u, ref as d, renderList as f, renderSlot as p, toDisplayString as m, watch as h, withCtx as g } from "vue";
import _ from "./TableFooter.js";
import v from "./TableHeader.js";
import y from "./TableItems.js";
import { t as b } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Table.css';// src/ui/table/Table.vue
var x = {
	key: 1,
	class: "table-empty"
}, S = /*#__PURE__*/ b({
	__name: "Table",
	props: {
		columns: {
			type: Array,
			required: !0
		},
		items: {
			type: Array,
			required: !0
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
		}
	},
	emits: ["update:sort"],
	setup(b, { emit: S }) {
		let C = b, w = S, T = d(null), E = d(null), D = d(null), O = d(null), k = d([]), A = () => {
			if (!T.value) return;
			let e = T.value.scrollLeft;
			D.value?.syncScroll(e), O.value?.syncScroll(e);
		}, j = (e) => {
			T.value && (T.value.scrollLeft = e);
		}, M = (e) => {
			w("update:sort", e);
		}, N = async () => {
			await a(), T.value && (T.value.removeEventListener("scroll", A), T.value.addEventListener("scroll", A));
		};
		return h(() => C.items.length, async () => {
			C.items.length ? await N() : k.value = [];
		}), h(() => [
			C.sort?.key,
			C.sort?.type,
			C.pagination?.page
		], () => {
			k.value = [];
		}), l(async () => {
			await N();
		}), c(() => {
			T.value?.removeEventListener("scroll", A);
		}), (a, c) => b.items.length ? (u(), e("div", {
			key: 0,
			ref_key: "tableWrap",
			ref: T,
			class: "table-wrap",
			style: s({
				"--table-bulk-width": `${b.bulkWidth}px`,
				"--table-actions-width": `${b.actionsWidth}px`
			})
		}, [t("div", {
			ref_key: "table",
			ref: E,
			class: "table"
		}, [
			r(v, {
				ref_key: "header",
				ref: D,
				columns: b.columns,
				items: b.items,
				bulk: b.bulk,
				actions: b.actions,
				"table-wrap": T.value,
				table: E.value,
				sort: b.sort,
				"onUpdate:sort": M,
				selected: k.value,
				"onUpdate:selected": c[0] ||= (e) => k.value = e
			}, {
				iconHeaderSortDesc: g(() => [p(a.$slots, "iconHeaderSortDesc", {}, void 0, !0)]),
				iconHeaderSortAsc: g(() => [p(a.$slots, "iconHeaderSortAsc", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"columns",
				"items",
				"bulk",
				"actions",
				"table-wrap",
				"table",
				"sort",
				"selected"
			]),
			r(y, {
				columns: b.columns,
				items: b.items,
				bulk: b.bulk,
				actions: b.actions,
				selected: k.value,
				"onUpdate:selected": c[1] ||= (e) => k.value = e
			}, n({
				actions: g((e) => [p(a.$slots, "actions", o(i(e)), void 0, !0)]),
				_: 2
			}, [f(b.columns, (e) => ({
				name: `cell-${e.key}`,
				fn: g((t) => [p(a.$slots, `cell-${e.key}`, o(i(t)), void 0, !0)])
			}))]), 1032, [
				"columns",
				"items",
				"bulk",
				"actions",
				"selected"
			]),
			r(_, {
				ref_key: "footer",
				ref: O,
				columns: b.columns,
				items: b.items,
				pagination: b.pagination,
				bulk: b.bulk,
				actions: b.actions,
				"bulk-actions": b.bulkActions,
				"table-wrap": T.value,
				table: E.value,
				navigate: b.navigate,
				selected: k.value,
				"onUpdate:selected": c[2] ||= (e) => k.value = e,
				"onUpdate:scrollLeft": j
			}, {
				iconPaginationPrev: g(() => [p(a.$slots, "iconPaginationPrev", {}, void 0, !0)]),
				iconPaginationNext: g(() => [p(a.$slots, "iconPaginationNext", {}, void 0, !0)]),
				iconFooterActions: g(() => [p(a.$slots, "iconFooterActions", {}, void 0, !0)]),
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
		], 512)], 4)) : (u(), e("div", x, m(b.textEmpty), 1));
	}
}, [["__scopeId", "data-v-f7eed0ab"]]);
export { S as default };
