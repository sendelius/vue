import { Comment as e, Fragment as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createSlots as s, createTextVNode as c, createVNode as l, guardReactiveProps as u, nextTick as d, normalizeProps as f, onBeforeUnmount as p, onMounted as m, openBlock as h, ref as g, renderList as _, renderSlot as v, useSlots as y, watch as b, withCtx as x } from "vue";
import { t as S } from "../../helpers-BikzVAzd.js";
import C from "./TableFilters.js";
import ee from "./TableFiltersQuick.js";
import w from "./TableFooter.js";
import T from "./TableHeader.js";
import E from "./TableItems.js";
import { t as D } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Table.css';// src/ui/table/Table.vue
var O = {
	key: 1,
	class: "table__not-found"
}, k = {
	key: 2,
	class: "table__empty"
}, A = /*#__PURE__*/ D({
	__name: "Table",
	props: {
		id: {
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
		sort: {
			type: Object,
			default: {}
		},
		bulk: {
			type: Array,
			default: () => []
		},
		bulkWidth: {
			type: [Number, String],
			default: 30
		},
		actionsWidth: {
			type: [Number, String],
			default: null
		},
		filters: {
			type: Object,
			default: () => ({})
		}
	},
	emits: [
		"update:sort",
		"update:filters",
		"search"
	],
	setup(D, { emit: A }) {
		let j = y(), M = D, N = g({
			quickFilters: [],
			defaultQuickFilter: null,
			columns: {
				order: [],
				hidden: []
			}
		}), P = n(() => {
			let { order: e, hidden: t } = N.value.columns;
			return M.columns.map((e) => ({
				...e,
				visible: e.locked || !t.includes(e.key)
			})).sort((t, n) => {
				let r = e.indexOf(t.key), i = e.indexOf(n.key);
				return r === -1 && i === -1 ? 0 : r === -1 ? 1 : i === -1 ? -1 : r - i;
			});
		}), F = n(() => P.value.filter((e) => e.visible)), I = A, L = g(null), R = g(null), z = g(null), B = g(null), V = g([]), H = n(() => !S(M.bulk)), U = n(() => !!j.actions), W = n(() => M.actionsWidth === void 0 ? (j.actions?.() || []).filter((t) => t.type !== e).length * 50 : M.actionsWidth), G = {
			"--table-bulk-width": H.value ? `${M.bulkWidth}px` : null,
			"--table-actions-width": n(() => `${Math.max(0, W.value)}px`).value
		}, K = (e) => {
			I("update:filters", e);
		}, q = () => {
			if (!L.value) return;
			let e = L.value.scrollLeft;
			B.value?.syncScroll(e);
		}, J = (e) => {
			L.value && (L.value.scrollLeft = e);
		}, Y = (e) => {
			I("update:sort", e);
		}, X = async () => {
			await d(), L.value && (L.value.removeEventListener("scroll", q), L.value.addEventListener("scroll", q));
		}, Z = `snd-table-settings:${M.id}`, Q = () => {
			try {
				let e = localStorage.getItem(Z);
				if (!e) return;
				let t = JSON.parse(e);
				N.value = {
					quickFilters: Array.isArray(t.quickFilters) ? t.quickFilters : [],
					defaultQuickFilter: t.defaultQuickFilter || null,
					columns: {
						order: Array.isArray(t.columns?.order) ? t.columns.order : [],
						hidden: Array.isArray(t.columns?.hidden) ? t.columns.hidden : []
					}
				};
			} catch {}
		}, $ = (e) => Array.isArray(e) ? e.some($) : e && typeof e == "object" ? Object.values(e).some($) : e !== "" && e != null, te = () => {
			let e = N.value.defaultQuickFilter;
			if (!e || $(M.filters)) return;
			let t = N.value.quickFilters.find((t) => t.id === e);
			t ? K({ ...t.values }) : N.value.defaultQuickFilter = null;
		}, ne = () => {
			try {
				localStorage.setItem(Z, JSON.stringify(N.value));
			} catch {}
		}, re = (e) => {
			N.value.quickFilters = e;
		}, ie = (e) => {
			N.value.defaultQuickFilter = e;
		}, ae = (e) => {
			N.value.columns = {
				order: e.map((e) => e.key),
				hidden: e.filter((e) => !e.locked && !e.visible).map((e) => e.key)
			};
		}, oe = async () => {
			I("update:filters", {}), I("update:sort", {}), localStorage.removeItem(`snd-table-sort:${M.id}`);
		}, se = async () => {
			N.value.quickFilters = [], N.value.defaultQuickFilter = null;
		}, ce = async () => {
			N.value.columns = {
				order: [],
				hidden: []
			};
		};
		return b(() => M.items.length, async () => {
			M.items.length ? await X() : V.value = [];
		}), b(() => [
			M.sort?.key,
			M.sort?.type,
			M.pagination?.page
		], () => {
			V.value = [];
		}), m(async () => {
			Q(), await d(), te(), await X();
		}), b(N, () => {
			ne();
		}, { deep: !0 }), p(() => {
			L.value?.removeEventListener("scroll", q);
		}), (e, n) => (h(), a(t, null, [D.allCount ? (h(), r(ee, {
			key: 0,
			filters: D.filters,
			"quick-filters": N.value.quickFilters,
			"onUpdate:filters": K
		}, null, 8, ["filters", "quick-filters"])) : i("", !0), D.allCount ? (h(), a("div", {
			key: 1,
			ref_key: "tableWrap",
			ref: L,
			class: "table__wrap",
			style: G
		}, [o("div", {
			ref_key: "table",
			ref: R,
			class: "table"
		}, [
			l(C, {
				columns: F.value,
				filters: D.filters,
				isBulk: H.value,
				isActions: U.value,
				"onUpdate:filters": K,
				onSearch: n[0] ||= (...e) => I("search", ...e)
			}, null, 8, [
				"columns",
				"filters",
				"isBulk",
				"isActions"
			]),
			l(T, {
				ref_key: "header",
				ref: z,
				id: D.id,
				columns: F.value,
				"settings-columns": P.value,
				items: D.items,
				"table-wrap": L.value,
				table: R.value,
				sort: D.sort,
				filters: D.filters,
				"quick-filters": N.value.quickFilters,
				"default-quick-filter": N.value.defaultQuickFilter,
				isBulk: H.value,
				"onUpdate:sort": Y,
				"onUpdate:quickFilters": re,
				"onUpdate:defaultQuickFilter": ie,
				"onUpdate:columns": ae,
				onApplyFilter: K,
				onResetFilter: oe,
				onResetQuickFilter: se,
				onResetSettings: ce,
				selected: V.value,
				"onUpdate:selected": n[1] ||= (e) => V.value = e
			}, {
				iconHeaderSortDesc: x(() => [v(e.$slots, "iconHeaderSortDesc", {}, void 0, !0)]),
				iconHeaderSortAsc: x(() => [v(e.$slots, "iconHeaderSortAsc", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"id",
				"columns",
				"settings-columns",
				"items",
				"table-wrap",
				"table",
				"sort",
				"filters",
				"quick-filters",
				"default-quick-filter",
				"isBulk",
				"selected"
			]),
			D.items.length ? (h(), r(E, {
				key: 0,
				columns: F.value,
				items: D.items,
				isBulk: H.value,
				isActions: U.value,
				selected: V.value,
				"onUpdate:selected": n[2] ||= (e) => V.value = e
			}, s({
				actions: x((t) => [v(e.$slots, "actions", f(u(t)), void 0, !0)]),
				_: 2
			}, [_(D.columns, (t) => ({
				name: `cell-${t.key}`,
				fn: x((n) => [v(e.$slots, `cell-${t.key}`, f(u(n)), void 0, !0)])
			}))]), 1032, [
				"columns",
				"items",
				"isBulk",
				"isActions",
				"selected"
			])) : (h(), a("div", O, [v(e.$slots, "notFound", {}, () => [n[4] ||= c("нет записей", -1)], !0)])),
			l(w, {
				ref_key: "footer",
				ref: B,
				pagination: D.pagination,
				"table-wrap": L.value,
				table: R.value,
				bulk: D.bulk,
				isBulk: H.value,
				selected: V.value,
				"onUpdate:selected": n[3] ||= (e) => V.value = e,
				"onUpdate:scrollLeft": J
			}, {
				iconPaginationPrev: x(() => [v(e.$slots, "iconPaginationPrev", {}, void 0, !0)]),
				iconPaginationNext: x(() => [v(e.$slots, "iconPaginationNext", {}, void 0, !0)]),
				iconFooterActions: x(() => [v(e.$slots, "iconFooterActions", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"pagination",
				"table-wrap",
				"table",
				"bulk",
				"isBulk",
				"selected"
			])
		], 512)], 512)) : (h(), a("div", k, [v(e.$slots, "empty", {}, () => [n[5] ||= c("нет записей", -1)], !0)]))], 64));
	}
}, [["__scopeId", "data-v-8d08b464"]]);
export { A as default };
