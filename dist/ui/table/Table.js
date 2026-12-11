import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, guardReactiveProps as l, nextTick as u, normalizeProps as d, onBeforeUnmount as f, onMounted as p, openBlock as m, ref as h, renderList as g, renderSlot as _, useSlots as v, watch as y, withCtx as b } from "vue";
import { t as x } from "../../helpers-D8BQcaiA.js";
import S from "./TableFilters.js";
import C from "./TableFiltersQuick.js";
import w from "./TableFooter.js";
import T from "./TableHeader.js";
import E from "./TableItems.js";
import { t as D } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Table.css';// src/ui/table/Table.vue
var O = {
	key: 1,
	class: "table-not-found"
}, k = {
	key: 2,
	class: "table-empty"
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
			default: 100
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
		let j = v(), M = D, N = h({
			quickFilters: [],
			defaultQuickFilter: null,
			columns: {
				order: [],
				hidden: []
			}
		}), P = t(() => {
			let { order: e, hidden: t } = N.value.columns;
			return M.columns.map((e) => ({
				...e,
				visible: e.locked || !t.includes(e.key)
			})).sort((t, n) => {
				let r = e.indexOf(t.key), i = e.indexOf(n.key);
				return r === -1 && i === -1 ? 0 : r === -1 ? 1 : i === -1 ? -1 : r - i;
			});
		}), F = t(() => P.value.filter((e) => e.visible)), I = A, L = h(null), R = h(null), z = h(null), B = h(null), V = h([]), H = t(() => !x(M.bulk)), U = t(() => !!j.actions), W = M.actionsWidth < 50 ? 50 : M.actionsWidth, G = {
			"--table-bulk-width": H.value ? `${M.bulkWidth}px` : null,
			"--table-actions-width": `${W}px`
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
			await u(), L.value && (L.value.removeEventListener("scroll", q), L.value.addEventListener("scroll", q));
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
		}, $ = (e) => Array.isArray(e) ? e.some($) : e && typeof e == "object" ? Object.values(e).some($) : e !== "" && e != null, ee = () => {
			let e = N.value.defaultQuickFilter;
			if (!e || $(M.filters)) return;
			let t = N.value.quickFilters.find((t) => t.id === e);
			t ? K({ ...t.values }) : N.value.defaultQuickFilter = null;
		}, te = () => {
			try {
				localStorage.setItem(Z, JSON.stringify(N.value));
			} catch {}
		}, ne = (e) => {
			N.value.quickFilters = e;
		}, re = (e) => {
			N.value.defaultQuickFilter = e;
		}, ie = (e) => {
			N.value.columns = {
				order: e.map((e) => e.key),
				hidden: e.filter((e) => !e.locked && !e.visible).map((e) => e.key)
			};
		}, ae = async () => {
			I("update:filters", {}), I("update:sort", {}), localStorage.removeItem(`snd-table-sort:${M.id}`);
		}, oe = async () => {
			N.value.quickFilters = [], N.value.defaultQuickFilter = null;
		}, se = async () => {
			N.value.columns = {
				order: [],
				hidden: []
			};
		};
		return y(() => M.items.length, async () => {
			M.items.length ? await X() : V.value = [];
		}), y(() => [
			M.sort?.key,
			M.sort?.type,
			M.pagination?.page
		], () => {
			V.value = [];
		}), p(async () => {
			Q(), await u(), ee(), await X();
		}), y(N, () => {
			te();
		}, { deep: !0 }), f(() => {
			L.value?.removeEventListener("scroll", q);
		}), (t, u) => (m(), i(e, null, [D.allCount ? (m(), n(C, {
			key: 0,
			filters: D.filters,
			"quick-filters": N.value.quickFilters,
			"onUpdate:filters": K
		}, null, 8, ["filters", "quick-filters"])) : r("", !0), D.allCount ? (m(), i("div", {
			key: 1,
			ref_key: "tableWrap",
			ref: L,
			class: "table-wrap",
			style: G
		}, [a("div", {
			ref_key: "table",
			ref: R,
			class: "table"
		}, [
			c(S, {
				columns: F.value,
				filters: D.filters,
				isBulk: H.value,
				isActions: U.value,
				"onUpdate:filters": K,
				onSearch: u[0] ||= (...e) => I("search", ...e)
			}, null, 8, [
				"columns",
				"filters",
				"isBulk",
				"isActions"
			]),
			c(T, {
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
				"onUpdate:quickFilters": ne,
				"onUpdate:defaultQuickFilter": re,
				"onUpdate:columns": ie,
				onApplyFilter: K,
				onResetFilter: ae,
				onResetQuickFilter: oe,
				onResetSettings: se,
				selected: V.value,
				"onUpdate:selected": u[1] ||= (e) => V.value = e
			}, {
				iconHeaderSortDesc: b(() => [_(t.$slots, "iconHeaderSortDesc", {}, void 0, !0)]),
				iconHeaderSortAsc: b(() => [_(t.$slots, "iconHeaderSortAsc", {}, void 0, !0)]),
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
			D.items.length ? (m(), n(E, {
				key: 0,
				columns: F.value,
				items: D.items,
				isBulk: H.value,
				isActions: U.value,
				selected: V.value,
				"onUpdate:selected": u[2] ||= (e) => V.value = e
			}, o({
				actions: b((e) => [_(t.$slots, "actions", d(l(e)), void 0, !0)]),
				_: 2
			}, [g(D.columns, (e) => ({
				name: `cell-${e.key}`,
				fn: b((n) => [_(t.$slots, `cell-${e.key}`, d(l(n)), void 0, !0)])
			}))]), 1032, [
				"columns",
				"items",
				"isBulk",
				"isActions",
				"selected"
			])) : (m(), i("div", O, [_(t.$slots, "notFound", {}, () => [u[4] ||= s("нет записей", -1)], !0)])),
			c(w, {
				ref_key: "footer",
				ref: B,
				pagination: D.pagination,
				"table-wrap": L.value,
				table: R.value,
				bulk: D.bulk,
				isBulk: H.value,
				selected: V.value,
				"onUpdate:selected": u[3] ||= (e) => V.value = e,
				"onUpdate:scrollLeft": J
			}, {
				iconPaginationPrev: b(() => [_(t.$slots, "iconPaginationPrev", {}, void 0, !0)]),
				iconPaginationNext: b(() => [_(t.$slots, "iconPaginationNext", {}, void 0, !0)]),
				iconFooterActions: b(() => [_(t.$slots, "iconFooterActions", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"pagination",
				"table-wrap",
				"table",
				"bulk",
				"isBulk",
				"selected"
			])
		], 512)], 512)) : (m(), i("div", k, [_(t.$slots, "empty", {}, () => [u[5] ||= s("нет записей", -1)], !0)]))], 64));
	}
}, [["__scopeId", "data-v-d0e575a4"]]);
export { A as default };
