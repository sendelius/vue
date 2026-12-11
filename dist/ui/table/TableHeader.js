import { Fragment as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createStaticVNode as i, createTextVNode as a, createVNode as o, mergeProps as s, nextTick as c, normalizeClass as l, normalizeStyle as u, onBeforeUnmount as d, onMounted as f, openBlock as p, ref as m, renderList as h, renderSlot as g, toDisplayString as _, withCtx as v } from "vue";
import y from "../form/Checkbox.js";
import b from "../btn/Btn.js";
import x from "../dropdown/Dropdown.js";
import { t as S } from "../../TableSettings-DYTVNfeS.js";
import { t as C } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableHeader.css';// src/ui/table/TableHeader.vue
var w = ["onClick"], T = { class: "table-row__sortable-title" }, E = {
	key: 0,
	xmlns: "http://www.w3.org/2000/svg",
	width: "18",
	height: "18",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "icon icon-setings icon-stroke"
}, D = {
	key: 1,
	xmlns: "http://www.w3.org/2000/svg",
	width: "18",
	height: "18",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	class: "icon icon-close icon-stroke"
}, O = /*#__PURE__*/ C({
	__name: "TableHeader",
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
		selected: {
			type: Array,
			required: !0
		},
		tableWrap: {
			type: Object,
			required: !0
		},
		table: {
			type: Object,
			required: !0
		},
		sort: {
			type: Object,
			default: {}
		},
		isBulk: {
			type: Boolean,
			default: !1
		},
		settingsColumns: {
			type: Array,
			default: () => []
		},
		filters: {
			type: Object,
			default: () => ({})
		},
		quickFilters: {
			type: Array,
			default: () => []
		},
		defaultQuickFilter: {
			type: [String, null],
			default: null
		}
	},
	emits: [
		"update:selected",
		"update:sort",
		"update:quickFilters",
		"update:defaultQuickFilter",
		"update:columns",
		"apply-filter",
		"reset-filter",
		"reset-quick-filter",
		"reset-settings"
	],
	setup(C, { expose: O, emit: k }) {
		let A = C, j = k, M = m(null), N = m(!1), P = m({}), F = m({}), I = m({}), L = m({}), R = m({}), z = m(null), B = `snd-table-sort:${A.id}`, V = (e) => {
			e.target && j("update:selected", e.target.checked ? A.items.map((e) => e.id) : []);
		}, H = (e) => A.columns.find((t) => t.key === e && t.sortable), U = () => {
			try {
				let e = localStorage.getItem(B);
				if (!e) return;
				let t = JSON.parse(e);
				if (!t?.key || !["asc", "desc"].includes(t.type) || !H(t.key)) return;
				j("update:sort", t);
			} catch {}
		}, W = (e) => {
			if (!H(e)) return;
			let t = {
				key: e,
				type: A.sort?.key === e && A.sort?.type === "asc" ? "desc" : "asc"
			};
			localStorage.setItem(B, JSON.stringify(t)), j("update:sort", t);
		}, G = () => {
			M.value && z.value && ((N.value ? z.value.getBoundingClientRect().top : M.value.getBoundingClientRect().top) <= 0 ? N.value || (N.value = !0, F.value = {
				height: `${M.value.offsetHeight}px`,
				display: "block"
			}) : N.value && (N.value = !1, P.value = {}, F.value = { display: "none" }, I.value = { transform: "none" }, L.value = {}, R.value = {}));
		}, K = () => {
			if (!A.tableWrap || !A.table || !N.value) return;
			let e = A.tableWrap, t = A.table, n = e.getBoundingClientRect();
			P.value = {
				width: `${e.clientWidth}px`,
				left: `${n.left}px`,
				overflow: "hidden"
			};
			let r = t.querySelector(".table-bulk")?.offsetWidth || 0;
			I.value = {
				width: `${t.offsetWidth}px`,
				transform: `translate3d(${r - e.scrollLeft}px, 0, 0)`
			};
			let i = t.querySelector(".table-item .table-bulk"), a = t.querySelector(".table-item .table-actions");
			if (i) {
				let t = i.getBoundingClientRect();
				R.value = {
					position: "fixed",
					left: `${t.left - n.left + e.scrollLeft - r}px`
				};
			}
			if (a) {
				let t = a.getBoundingClientRect();
				L.value = {
					position: "fixed",
					right: "auto",
					left: `${t.left - n.left + e.scrollLeft - r}px`
				};
			}
		}, q = () => {
			G(), K();
		};
		O({ position: K });
		let J = null;
		return f(async () => {
			U(), window.addEventListener("scroll", q), window.addEventListener("resize", q), await c(), q(), requestAnimationFrame(q), J = new ResizeObserver(q), A.tableWrap && J.observe(A.tableWrap);
		}), d(() => {
			window.removeEventListener("scroll", q), window.removeEventListener("resize", q), J?.disconnect();
		}), (c, d) => (p(), n(e, null, [r("div", {
			ref_key: "header",
			ref: M,
			class: l(["table-header", { fixed: N.value }]),
			style: u(P.value)
		}, [r("div", {
			class: "table-header-inner",
			style: u(I.value)
		}, [
			C.isBulk ? (p(), n("div", {
				key: 0,
				class: "table-bulk",
				style: u(R.value)
			}, [o(y, {
				"model-value": C.selected.length === C.items.length && C.items.length > 0,
				onChange: V
			}, null, 8, ["model-value"])], 4)) : t("", !0),
			(p(!0), n(e, null, h(C.columns, (o) => (p(), n("div", s({
				key: o.key,
				class: { "table-row__grow": o.grow },
				style: {
					width: o.width + "px",
					minWidth: o.width + "px",
					maxWidth: o.width + "px",
					sortable: o.sortable
				}
			}, { ref_for: !0 }, o.label ? { title: o.label } : {}), [o.sortable ? (p(), n("div", {
				key: 0,
				class: "table-row__sortable",
				onClick: (e) => W(o.key)
			}, [
				r("div", T, _(o.title), 1),
				A.sort?.key === o.key && A.sort?.type === "desc" ? g(c.$slots, "iconHeaderSortDesc", {}, () => [d[7] ||= i("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"table-header-icon\" data-v-93d3eb0d><path d=\"M4 6l9 0\" data-v-93d3eb0d></path><path d=\"M4 12l7 0\" data-v-93d3eb0d></path><path d=\"M4 18l7 0\" data-v-93d3eb0d></path><path d=\"M15 15l3 3l3 -3\" data-v-93d3eb0d></path><path d=\"M18 6l0 12\" data-v-93d3eb0d></path></svg>", 1)], !0, 0) : t("", !0),
				A.sort?.key === o.key && A.sort?.type === "asc" ? g(c.$slots, "iconHeaderSortAsc", {}, () => [d[8] ||= i("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"table-header-icon\" data-v-93d3eb0d><path d=\"M4 6l7 0\" data-v-93d3eb0d></path><path d=\"M4 12l7 0\" data-v-93d3eb0d></path><path d=\"M4 18l9 0\" data-v-93d3eb0d></path><path d=\"M15 9l3 -3l3 3\" data-v-93d3eb0d></path><path d=\"M18 6l0 12\" data-v-93d3eb0d></path></svg>", 1)], !0, 1) : t("", !0)
			], 8, w)) : (p(), n(e, { key: 1 }, [a(_(o.title), 1)], 64))], 16))), 128)),
			r("div", {
				class: "table-actions",
				style: u(L.value)
			}, [o(x, {
				position: "right",
				"max-height": "600"
			}, {
				trigger: v((e) => [o(b, {
					class: l(["btn-settings", { isOpen: e.isOpen }]),
					variant: e.isOpen ? "gray" : "transparent",
					size: "small",
					hover: "gray",
					title: "Настройка таблицы"
				}, {
					default: v(() => [e.isOpen ? (p(), n("svg", D, [...d[10] ||= [r("path", { d: "M18 6l-12 12" }, null, -1), r("path", { d: "M6 6l12 12" }, null, -1)]])) : (p(), n("svg", E, [...d[9] ||= [r("path", { d: "M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065" }, null, -1), r("path", { d: "M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }, null, -1)]]))]),
					_: 2
				}, 1032, ["variant", "class"])]),
				default: v(() => [o(S, {
					filters: C.filters,
					"quick-filters": C.quickFilters,
					"default-quick-filter": C.defaultQuickFilter,
					columns: C.settingsColumns,
					"onUpdate:quickFilters": d[0] ||= (e) => j("update:quickFilters", e),
					"onUpdate:defaultQuickFilter": d[1] ||= (e) => j("update:defaultQuickFilter", e),
					"onUpdate:columns": d[2] ||= (e) => j("update:columns", e),
					onApplyFilter: d[3] ||= (e) => j("apply-filter", e),
					onResetFilter: d[4] ||= (e) => j("reset-filter"),
					onResetQuickFilter: d[5] ||= (e) => j("reset-quick-filter"),
					onResetSettings: d[6] ||= (e) => j("reset-settings")
				}, null, 8, [
					"filters",
					"quick-filters",
					"default-quick-filter",
					"columns"
				])]),
				_: 1
			})], 4)
		], 4)], 6), r("div", {
			ref_key: "placeholder",
			ref: z,
			class: "table-header-placeholder",
			style: u(F.value)
		}, null, 4)], 64));
	}
}, [["__scopeId", "data-v-93d3eb0d"]]);
export { O as default };
