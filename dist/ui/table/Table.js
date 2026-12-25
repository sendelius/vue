import { Comment as e, Fragment as t, Text as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createSlots as c, createTextVNode as l, createVNode as u, guardReactiveProps as d, nextTick as f, normalizeProps as p, normalizeStyle as m, onBeforeUnmount as h, onMounted as g, openBlock as _, ref as v, renderList as y, renderSlot as b, useSlots as x, watch as S, withCtx as C } from "vue";
import { t as w } from "../../helpers-BikzVAzd.js";
import ee from "./TableFilters.js";
import T from "./TableFiltersQuick.js";
import te from "./TableFooter.js";
import E from "./TableHeader.js";
import D from "./TableItems.js";
import { t as O } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Table.css';// src/ui/table/Table.vue
var ne = {
	key: 1,
	class: "table__not-found"
}, k = {
	key: 2,
	class: "table__empty"
}, A = /*#__PURE__*/ O({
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
	setup(O, { emit: A }) {
		let j = x(), M = O, N = v({
			quickFilters: [],
			defaultQuickFilter: null,
			columns: {
				order: [],
				hidden: []
			}
		}), P = r(() => {
			let { order: e, hidden: t } = N.value.columns;
			return M.columns.map((e) => ({
				...e,
				visible: e.locked || !t.includes(e.key)
			})).sort((t, n) => {
				let r = e.indexOf(t.key), i = e.indexOf(n.key);
				return r === -1 && i === -1 ? 0 : r === -1 ? 1 : i === -1 ? -1 : r - i;
			});
		}), F = r(() => P.value.filter((e) => e.visible)), I = A, L = v(null), R = v(null), z = v(null), B = v(null), V = v([]), H = r(() => !w(M.bulk)), U = r(() => !!j.actions), W = (r = []) => r.reduce((r, i) => i.type === e || i.type === n && !i.children?.trim() ? r : i.type === t ? r + W(i.children) : r + 1, 0), G = () => {
			if (M.actionsWidth !== null) return Number(M.actionsWidth);
			let e = j.actions?.({ item: {} }) || [];
			return W(e) * 50;
		}, K = r(() => ({
			"--table-bulk-width": H.value ? `${M.bulkWidth}px` : null,
			"--table-actions-width": `${G()}px`
		})), q = (e) => {
			I("update:filters", e);
		}, J = () => {
			if (!L.value) return;
			let e = L.value.scrollLeft;
			B.value?.syncScroll(e);
		}, Y = (e) => {
			L.value && (L.value.scrollLeft = e);
		}, X = (e) => {
			I("update:sort", e);
		}, Z = async () => {
			await f(), L.value && (L.value.removeEventListener("scroll", J), L.value.addEventListener("scroll", J));
		}, Q = `snd-table-settings:${M.id}`, re = () => {
			try {
				let e = localStorage.getItem(Q);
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
		}, $ = (e) => Array.isArray(e) ? e.some($) : e && typeof e == "object" ? Object.values(e).some($) : e !== "" && e != null, ie = () => {
			let e = N.value.defaultQuickFilter;
			if (!e || $(M.filters)) return;
			let t = N.value.quickFilters.find((t) => t.id === e);
			t ? q({ ...t.values }) : N.value.defaultQuickFilter = null;
		}, ae = () => {
			try {
				localStorage.setItem(Q, JSON.stringify(N.value));
			} catch {}
		}, oe = (e) => {
			N.value.quickFilters = e;
		}, se = (e) => {
			N.value.defaultQuickFilter = e;
		}, ce = (e) => {
			N.value.columns = {
				order: e.map((e) => e.key),
				hidden: e.filter((e) => !e.locked && !e.visible).map((e) => e.key)
			};
		}, le = async () => {
			I("update:filters", {}), I("update:sort", {}), localStorage.removeItem(`snd-table-sort:${M.id}`);
		}, ue = async () => {
			N.value.quickFilters = [], N.value.defaultQuickFilter = null;
		}, de = async () => {
			N.value.columns = {
				order: [],
				hidden: []
			};
		};
		return S(() => M.items.length, async () => {
			M.items.length ? await Z() : V.value = [];
		}), S(() => [
			M.sort?.key,
			M.sort?.type,
			M.pagination?.page
		], () => {
			V.value = [];
		}), g(async () => {
			re(), await f(), ie(), await Z();
		}), S(N, () => {
			ae();
		}, { deep: !0 }), h(() => {
			L.value?.removeEventListener("scroll", J);
		}), (e, n) => (_(), o(t, null, [O.allCount ? (_(), i(T, {
			key: 0,
			filters: O.filters,
			"quick-filters": N.value.quickFilters,
			"onUpdate:filters": q
		}, null, 8, ["filters", "quick-filters"])) : a("", !0), O.allCount ? (_(), o("div", {
			key: 1,
			ref_key: "tableWrap",
			ref: L,
			class: "table__wrap",
			style: m(K.value)
		}, [s("div", {
			ref_key: "table",
			ref: R,
			class: "table"
		}, [
			u(ee, {
				columns: F.value,
				filters: O.filters,
				isBulk: H.value,
				isActions: U.value,
				"onUpdate:filters": q,
				onSearch: n[0] ||= (...e) => I("search", ...e)
			}, null, 8, [
				"columns",
				"filters",
				"isBulk",
				"isActions"
			]),
			u(E, {
				ref_key: "header",
				ref: z,
				id: O.id,
				columns: F.value,
				"settings-columns": P.value,
				items: O.items,
				"table-wrap": L.value,
				table: R.value,
				sort: O.sort,
				filters: O.filters,
				"quick-filters": N.value.quickFilters,
				"default-quick-filter": N.value.defaultQuickFilter,
				isBulk: H.value,
				"onUpdate:sort": X,
				"onUpdate:quickFilters": oe,
				"onUpdate:defaultQuickFilter": se,
				"onUpdate:columns": ce,
				onApplyFilter: q,
				onResetFilter: le,
				onResetQuickFilter: ue,
				onResetSettings: de,
				selected: V.value,
				"onUpdate:selected": n[1] ||= (e) => V.value = e
			}, {
				iconHeaderSortDesc: C(() => [b(e.$slots, "iconHeaderSortDesc", {}, void 0, !0)]),
				iconHeaderSortAsc: C(() => [b(e.$slots, "iconHeaderSortAsc", {}, void 0, !0)]),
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
			O.items.length ? (_(), i(D, {
				key: 0,
				columns: F.value,
				items: O.items,
				isBulk: H.value,
				isActions: U.value,
				selected: V.value,
				"onUpdate:selected": n[2] ||= (e) => V.value = e
			}, c({
				actions: C((t) => [b(e.$slots, "actions", p(d(t)), void 0, !0)]),
				_: 2
			}, [y(O.columns, (t) => ({
				name: `cell-${t.key}`,
				fn: C((n) => [b(e.$slots, `cell-${t.key}`, p(d(n)), void 0, !0)])
			}))]), 1032, [
				"columns",
				"items",
				"isBulk",
				"isActions",
				"selected"
			])) : (_(), o("div", ne, [b(e.$slots, "notFound", {}, () => [n[4] ||= l("нет записей", -1)], !0)])),
			u(te, {
				ref_key: "footer",
				ref: B,
				pagination: O.pagination,
				"table-wrap": L.value,
				table: R.value,
				bulk: O.bulk,
				isBulk: H.value,
				selected: V.value,
				"onUpdate:selected": n[3] ||= (e) => V.value = e,
				"onUpdate:scrollLeft": Y
			}, {
				iconPaginationPrev: C(() => [b(e.$slots, "iconPaginationPrev", {}, void 0, !0)]),
				iconPaginationNext: C(() => [b(e.$slots, "iconPaginationNext", {}, void 0, !0)]),
				iconFooterActions: C(() => [b(e.$slots, "iconFooterActions", {}, void 0, !0)]),
				_: 3
			}, 8, [
				"pagination",
				"table-wrap",
				"table",
				"bulk",
				"isBulk",
				"selected"
			])
		], 512)], 4)) : (_(), o("div", k, [b(e.$slots, "empty", {}, () => [n[5] ||= l("нет записей", -1)], !0)]))], 64));
	}
}, [["__scopeId", "data-v-4418a8d5"]]);
export { A as default };
