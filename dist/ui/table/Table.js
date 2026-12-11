import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, guardReactiveProps as l, nextTick as u, normalizeProps as d, onBeforeUnmount as f, onMounted as p, openBlock as m, ref as h, renderList as g, renderSlot as _, useSlots as v, watch as y, withCtx as b } from "vue";
import { t as x } from "../../helpers-D8BQcaiA.js";
import S from "./TableFilters.js";
import C from "./TableFiltersQuick.js";
import w from "./TableFooter.js";
import T from "./TableHeader.js";
import E from "./TableItems.js";
import { t as D } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Table.css';var O = /*#__PURE__*/ D({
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
	emits: ["update:sort", "update:filters"],
	setup(D, { emit: O }) {
		let k = v(), A = D, j = h({
			quickFilters: [],
			defaultQuickFilter: null,
			columns: {
				order: [],
				hidden: []
			}
		}), M = t(() => {
			let { order: e, hidden: t } = j.value.columns;
			return A.columns.map((e) => ({
				...e,
				visible: e.locked || !t.includes(e.key)
			})).sort((t, n) => {
				let r = e.indexOf(t.key), i = e.indexOf(n.key);
				return r === -1 && i === -1 ? 0 : r === -1 ? 1 : i === -1 ? -1 : r - i;
			});
		}), N = t(() => M.value.filter((e) => e.visible)), P = O, F = h(null), I = h(null), L = h(null), R = h(null), z = h([]), B = t(() => !x(A.bulk)), V = t(() => !!k.actions), H = A.actionsWidth < 50 ? 50 : A.actionsWidth, U = {
			"--table-bulk-width": B.value ? `${A.bulkWidth}px` : null,
			"--table-actions-width": `${H}px`
		}, W = (e) => {
			P("update:filters", e);
		}, G = () => {
			if (!F.value) return;
			let e = F.value.scrollLeft;
			R.value?.syncScroll(e);
		}, K = (e) => {
			F.value && (F.value.scrollLeft = e);
		}, q = (e) => {
			P("update:sort", e);
		}, J = async () => {
			await u(), F.value && (F.value.removeEventListener("scroll", G), F.value.addEventListener("scroll", G));
		}, Y = `snd-table-settings:${A.id}`, X = () => {
			try {
				let e = localStorage.getItem(Y);
				if (!e) return;
				let t = JSON.parse(e);
				j.value = {
					quickFilters: Array.isArray(t.quickFilters) ? t.quickFilters : [],
					defaultQuickFilter: t.defaultQuickFilter || null,
					columns: {
						order: Array.isArray(t.columns?.order) ? t.columns.order : [],
						hidden: Array.isArray(t.columns?.hidden) ? t.columns.hidden : []
					}
				};
			} catch {}
		}, Z = (e) => Array.isArray(e) ? e.some(Z) : e && typeof e == "object" ? Object.values(e).some(Z) : e !== "" && e != null, Q = () => {
			let e = j.value.defaultQuickFilter;
			if (!e || Z(A.filters)) return;
			let t = j.value.quickFilters.find((t) => t.id === e);
			t ? W({ ...t.values }) : j.value.defaultQuickFilter = null;
		}, $ = () => {
			try {
				localStorage.setItem(Y, JSON.stringify(j.value));
			} catch {}
		}, ee = (e) => {
			j.value.quickFilters = e;
		}, te = (e) => {
			j.value.defaultQuickFilter = e;
		}, ne = (e) => {
			j.value.columns = {
				order: e.map((e) => e.key),
				hidden: e.filter((e) => !e.locked && !e.visible).map((e) => e.key)
			};
		}, re = () => {
			P("update:filters", {}), P("update:sort", {}), localStorage.removeItem(`snd-table-sort:${A.id}`);
		};
		return y(() => A.items.length, async () => {
			A.items.length ? await J() : z.value = [];
		}), y(() => [
			A.sort?.key,
			A.sort?.type,
			A.pagination?.page
		], () => {
			z.value = [];
		}), p(async () => {
			X(), await u(), Q(), await J();
		}), y(j, () => {
			$();
		}, { deep: !0 }), f(() => {
			F.value?.removeEventListener("scroll", G);
		}), (t, u) => (m(), i(e, null, [D.allCount ? (m(), n(C, {
			key: 0,
			filters: D.filters,
			"quick-filters": j.value.quickFilters,
			"onUpdate:filters": W
		}, null, 8, ["filters", "quick-filters"])) : r("", !0), D.allCount ? (m(), i("div", {
			key: 1,
			ref_key: "tableWrap",
			ref: F,
			class: "table-wrap",
			style: U
		}, [a("div", {
			ref_key: "table",
			ref: I,
			class: "table"
		}, [
			c(S, {
				columns: N.value,
				filters: D.filters,
				isBulk: B.value,
				isActions: V.value,
				"onUpdate:filters": W
			}, null, 8, [
				"columns",
				"filters",
				"isBulk",
				"isActions"
			]),
			c(T, {
				ref_key: "header",
				ref: L,
				id: D.id,
				columns: N.value,
				"settings-columns": M.value,
				items: D.items,
				"table-wrap": F.value,
				table: I.value,
				sort: D.sort,
				filters: D.filters,
				"quick-filters": j.value.quickFilters,
				"default-quick-filter": j.value.defaultQuickFilter,
				isBulk: B.value,
				"onUpdate:sort": q,
				"onUpdate:quickFilters": ee,
				"onUpdate:defaultQuickFilter": te,
				"onUpdate:columns": ne,
				onApplyFilter: W,
				onResetSettings: re,
				selected: z.value,
				"onUpdate:selected": u[0] ||= (e) => z.value = e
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
				columns: N.value,
				items: D.items,
				isBulk: B.value,
				isActions: V.value,
				selected: z.value,
				"onUpdate:selected": u[1] ||= (e) => z.value = e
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
			])) : _(t.$slots, "notFound", { class: "table-not-found" }, () => [u[3] ||= s("нет записей", -1)], !0, 1),
			c(w, {
				ref_key: "footer",
				ref: R,
				pagination: D.pagination,
				"table-wrap": F.value,
				table: I.value,
				bulk: D.bulk,
				isBulk: B.value,
				selected: z.value,
				"onUpdate:selected": u[2] ||= (e) => z.value = e,
				"onUpdate:scrollLeft": K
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
		], 512)], 512)) : _(t.$slots, "empty", { class: "table-empty" }, () => [u[4] ||= s("нет записей", -1)], !0, 2)], 64));
	}
}, [["__scopeId", "data-v-f1862201"]]);
export { O as default };
